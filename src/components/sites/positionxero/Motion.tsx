"use client";
import { useLayoutEffect } from "react";
import { startLoader } from "./drawing";

export default function Motion() {
  useLayoutEffect(() => {
    const { body, documentElement: html } = document;
    const events = new AbortController(),
      options = { signal: events.signal };
    const button = document.querySelector<HTMLButtonElement>(
      "[aria-controls=directory]",
    )!;
    const panel = document.querySelector<HTMLElement>("#directory")!;
    function menu(open: boolean) {
      if (body.dataset.menuOpen === String(open)) return;
      body.dataset.menuOpen = String(open);
      button.setAttribute("aria-expanded", String(open));
      button.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      if (!open && panel.contains(document.activeElement)) button.focus();
    }
    button.addEventListener(
      "click",
      () => menu(body.dataset.menuOpen !== "true"),
      options,
    );
    panel.addEventListener(
      "click",
      (e) => {
        if (e.target === panel || (e.target as Element).closest("a"))
          menu(false);
      },
      options,
    );
    document.addEventListener(
      "keydown",
      (e) => {
        if (body.dataset.menuOpen !== "true") return;
        if (e.key === "Escape") {
          menu(false);
          button.focus();
        }
        if (e.key === "Tab") {
          const last = Array.from(panel.querySelectorAll("a")).at(-1)!;
          if (e.shiftKey && document.activeElement === button) {
            e.preventDefault();
            last.focus();
          }
          if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            button.focus();
          }
        }
      },
      options,
    );
    window.addEventListener(
      "resize",
      () => {
        if (innerWidth > 768) menu(false);
      },
      options,
    );

    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const loading = document.querySelector<HTMLElement>("#loading")!;
    html.classList.add("js");
    body.classList.add("js-enabled");
    let cleanup: (() => void) | undefined;
    let generation = 0;
    const reading = document.querySelector<HTMLButtonElement>("#reading")!;
    let linear = false;
    reading.addEventListener(
      "click",
      () => {
        linear = !linear;
        reading.textContent = linear
          ? "Restore animation"
          : "Read without animation";
        window.scrollTo(0, 0);
        mount();
      },
      options,
    );
    function fallback() {
      body.classList.add("no-3d");
      body.dataset.glReady = "true";
      loading.dataset.done = "true";
    }
    async function mount() {
      const id = ++generation;
      cleanup?.();
      cleanup = undefined;
      reading.hidden = reduce.matches;
      if (reduce.matches || linear) {
        fallback();
        return;
      }
      body.classList.remove("no-3d");
      body.dataset.glReady = "false";
      let first = true;
      try {
        first = !sessionStorage.getItem("xero-intro");
      } catch {}
      loading.dataset.done = String(!first);
      const loader = startLoader(first);
      cleanup = loader.cancel;
      try {
        const { start } = await import("./timeline");
        if (id !== generation) return;
        const stop = start(first, loader.ready);
        cleanup = () => {
          loader.cancel();
          stop();
        };
      } catch (error) {
        if (id === generation) {
          reading.hidden = true;
          console.warn("Using the linear experience", error);
          loader.cancel();
          fallback();
        }
      }
    }
    mount();
    reduce.addEventListener("change", mount, options);
    return () => {
      generation++;
      cleanup?.();
      events.abort();
      html.classList.remove("js");
      body.classList.remove("js-enabled", "no-3d");
      delete body.dataset.glReady;
    };
  }, []);
  return null;
}
