import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { createStage } from "./scene";
import { extras, clamp } from "./drawing";

const one = (s: string, root: ParentNode = document) =>
  root.querySelector<HTMLElement>(s)!;
const all = (s: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<HTMLElement>(s));
function opacity(el: HTMLElement, a: number) {
  el.style.opacity = String(a);
  const hidden = a < 0.05;
  if (el.dataset.visible !== String(!hidden))
    el.dataset.visible = String(!hidden);
  if (el.inert !== hidden) el.inert = hidden;
}
function textScene(el: HTMLElement) {
  const title = one("text", el),
    lines = all("li", el),
    note = one("p", el);
  let travel = 0,
    ink = 0;
  return (show: number, hide: number, dt: number) => {
    const visible = show > 0.02 && hide < 0.98;

    const alpha = clamp(1 - hide * 2);
    opacity(el, visible ? alpha : 0);
    el.style.filter = "blur(" + 10 * (1 - alpha) + "px)";
    travel += (show - travel) * dt * 8;
    ink += (0.7 * travel + 0.3 * Math.round(travel) - ink) * dt * 8;
    title.style.strokeDasharray = "500";
    title.style.strokeDashoffset = String(500 * (1 - ink));
    title.style.setProperty("--fill", String(clamp((ink - 0.55) / 0.45)));
    el.style.setProperty("--mask-height", Math.max(0, show * 100 - 1.5) + "%");
    note.style.opacity = String(ink);
    lines.forEach((line, i) => {
      const offset = Math.pow(
        1 - clamp((ink - (0.8 * i) / lines.length) * 10),
        3,
      );
      line.style.opacity = String(1 - offset);
      line.style.transform = "translateY(" + offset * 8 + "px)";
    });
  };
}
export type Frame = {
  intro: number;
  work: number;
  outro: number;
  mission: number;
  vision: number;
  dive: number;
  service: number;
  peel: number;
  end: number;
  velocity: number;
  scroll: number;
  section: string;
};

export function start(first: boolean, ready: Promise<void>) {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  const stage = createStage(one("#gl-canvas"));
  const events = new AbortController(),
    options = { signal: events.signal };
  // Let short screens scroll the calculator before advancing the story.
  const lenis = new Lenis({ allowNestedScroll: true });
  lenis.on("scroll", ScrollTrigger.update);
  const { body } = document;
  // body overflow:hidden does not stop Lenis, which scrolls the root element.
  const lock = () =>
    body.dataset.menuOpen === "true" ? lenis.stop() : lenis.start();
  const menuObserver = new MutationObserver(lock);
  menuObserver.observe(body, { attributeFilter: ["data-menu-open"] });
  lock();
  const track = Object.fromEntries(
    all("[data-chapter]").map((el) => [el.dataset.chapter!, el]),
  );
  const snaps: ScrollTrigger[] = [];
  function snap(
    from: string,
    to: string,
    points: number | number[],
    start = "top top",
    end = "bottom bottom",
  ) {
    snaps.push(
      ScrollTrigger.create({
        trigger: track[from],
        endTrigger: track[to],
        start,
        end,
        snap: { snapTo: points, duration: 1, directional: false },
      }),
    );
  }
  const items = all("#portfolio article"),
    titles = items.map(
      (el) =>
        new SplitText(one("h2 a", el), { type: "chars", smartWrap: true }),
    );
  snap("works", "works", 1 / (items.length - 1));
  snap(
    "works_outro",
    "vision",
    [0.5, 1.4, 2.4, 4.5, 7.1].map((n) => n / 7.9),
  );
  snap("vision_out", "service_in", [0, 1], "top bottom", "bottom top");
  snap("service", "service", [0, 0.4]);
  snap("cognexa", "cognexa", [0.9], "top bottom");
  const landing = one("#pitch"),
    claim = one("#promise"),
    stakes = one("#question");
  const news = one("#bulletin"),
    hint = one("#cue"),
    rail = one("#chapters"),
    buttons = all("#chapters button");
  const works = one("#portfolio"),
    service = one("#expertise"),
    services = all("#expertise article"),
    calc = one("#estimate"),
    cognexa = one("#partner"),
    frame = cognexa;
  const mission = textScene(one("#position")),
    method = textScene(one("#plan"));
  const effects = extras();
  // Each chapter lands where its own rail bar is active and its scene shows.
  const steps = [
    "works_intro",
    "works",
    "mission",
    "calc",
    "vision",
    "service",
  ];
  const header = one("#masthead");
  let layout: Record<string, { top: number; height: number }> = {};
  let lastChange = 0;
  function measure() {
    lastChange = performance.now();
    layout = Object.fromEntries(
      Object.entries(track).map(([k, node]) => [
        k,
        { top: node.offsetTop, height: node.offsetHeight },
      ]),
    );
    stage.resize();
    effects.resize();
  }
  measure();
  const observer = new ResizeObserver(measure);
  observer.observe(document.body);
  window.addEventListener("resize", measure, options);
  buttons.forEach((btn, i) =>
    btn.addEventListener(
      "click",
      () => {
        const { top, height } = layout[steps[i]];
        lenis.scrollTo(i ? top : top - innerHeight + height * 0.2);
      },
      options,
    ),
  );
  let disposed = false,
    showTime = Infinity,
    raf = 0,
    prev = performance.now(),
    lastY = scrollY,
    direction = 0,
    current = -1,
    calcIn = 0;
  Promise.all([ready, stage.ready]).then(() => {
    if (disposed) return;
    try {
      sessionStorage.setItem("xero-intro", "1");
    } catch {}
    showTime = performance.now();
    one("#loading").dataset.done = "true";
  });
  function tick(now: number) {
    const dt = Math.min(0.05, (now - prev) / 1000);
    prev = now;
    lenis.raf(now);
    const elapsed = (now - showTime) / 1000;
    if (elapsed >= (first ? 0.3 : 0) && body.dataset.glReady !== "true")
      body.dataset.glReady = "true";
    const y = lenis.scroll,
      h = innerHeight;
    const progress = (key: string, span = layout[key].height, lead = h) =>
      clamp((y + lead - layout[key].top) / span);
    const intro = progress("works_intro"),
      work = progress("works", layout.works.height + h),
      outro = progress("works_outro");
    const light = progress("mission_in", h),
      calculator = progress("calc", h),
      vision = progress("vision", h),
      exit = progress("vision_out", h);
    const dive = progress("service_in", 2 * h, 2.5 * h),
      reels = progress("service", layout.service.height + h);
    const peel = clamp(
      (y + h - layout.service.top - (layout.service.height * 2) / 3) /
        (layout.service.height / 3),
    );
    const end = progress("cognexa");
    let section = "kv";
    for (const key of Object.keys(layout)) if (progress(key) > 0) section = key;
    if (peel > 0) section = "cognexa";
    if (end >= 1) section = "footer";
    if (dive > 0 && section === "vision_out") section = "service_in";
    const kv = section === "kv",
      late = section === "cognexa" || section === "footer";
    const lightMode = light > 0 && dive === 0;
    if (body.dataset.section !== section) body.dataset.section = section;
    const delta = y - lastY;
    if (delta) lastChange = now;
    direction =
      Math.sign(direction) === Math.sign(delta) || delta === 0
        ? direction + delta
        : delta;
    lastY = y;
    if (Math.abs(direction) >= 8 || !late)
      body.dataset.headerHidden = String(
        late && direction > 0 && !header.contains(document.activeElement),
      );
    if (header.contains(document.activeElement))
      body.dataset.headerHidden = "false";
    // After the easing tails have settled, keep only the canvas clock running.
    if (now - lastChange < 2200) {
      body.dataset.light = String(lightMode);
      news.dataset.hidden = hint.dataset.hidden = String(!kv);
      news.inert = !kv;
      rail.dataset.hidden = String(kv || late);
      rail.inert = kv || late;
      const bars = [
        intro,
        Math.max(work, outro, light),
        progress("mission"),
        calculator,
        Math.max(vision, exit),
        Math.max(dive, reels, end),
      ];
      let active = 0;
      bars.forEach((a, i) => {
        if (a > 0) active = i;
      });
      buttons.forEach((el, i) => {
        if (el.dataset.active !== String(i === active)) {
          el.dataset.active = String(i === active);
          if (i === active) el.setAttribute("aria-current", "step");
          else el.removeAttribute("aria-current");
        }
        const ticks = el.lastElementChild!.children;
        for (let j = 0; j < 2; j++)
          (ticks[j] as HTMLElement).dataset.active = String(
            bars[i] * 2 >= j + 1,
          );
      });
      opacity(landing, clamp(1 - intro / 0.035));
      opacity(claim, clamp(intro / 0.08) * clamp((0.44 - intro) / 0.1));
      opacity(stakes, clamp((intro - 0.52) / 0.08) * clamp((1 - intro) / 0.14));
      const gallery = section === "works" || section === "works_outro";
      works.dataset.visible = String(gallery);
      works.inert = !gallery;
      const index = Math.min(
        items.length - 1,
        Math.floor(
          ((y + h / 2 - layout.works.top) / layout.works.height) * items.length,
        ),
      );
      if (current !== index || !items[0].dataset.current) {
        // Transfer keyboard focus before the outgoing project becomes inert.
        const followProject =
          gallery &&
          current >= 0 &&
          index >= 0 &&
          items[current].contains(document.activeElement);
        items.forEach((el, i) => {
          el.inert = i !== index;
          el.dataset.current = String(i === index);
        });
        if (followProject)
          one("h2 a", items[index]).focus({ preventScroll: true });
        if (current >= 0)
          gsap.to(titles[current].chars, {
            opacity: 0,
            y: -10,
            duration: 0.4,
            ease: "power2.in",
            stagger: 0.001,
            overwrite: true,
          });
        if (index >= 0)
          gsap.fromTo(
            titles[index].chars,
            { opacity: 0, y: 10 },
            {
              opacity: 1,
              y: 0,
              ease: "power4.out",
              stagger: 0.01,
              duration: 0.7,
              overwrite: true,
            },
          );
        current = index;
      }
      mission(light, calculator, dt);
      method(vision, exit, dt);
      calcIn += (clamp(calculator * 1.6) - calcIn) * dt * 8;
      const alpha = clamp(Math.min(calcIn, 1 - vision * 2));
      opacity(calc, calculator > 0.02 && vision < 0.98 ? alpha : 0);
      calc.style.filter = "blur(" + 8 * (1 - alpha) + "px)";
      const selected = Math.round((reels * 7 + 1) / 2) - 1;

      opacity(service, dive > 0.9 && end < 1 ? dive : 0);
      services.forEach((el, i) => {
        el.dataset.current = String(selected === i);
        el.inert = selected !== i;
      });
      const a = clamp((end - 0.18) / 0.42) * clamp((1 - end) / 0.08);
      opacity(cognexa, a);

      frame.style.setProperty("--progress", String(a));
    }
    effects.draw(now, lightMode, section);
    if (
      y < layout.cognexa.top + layout.cognexa.height &&
      (light < 1 || now - lastChange < 2200 || elapsed < 3.1)
    )
      stage.draw(
        {
          intro,
          work,
          outro,
          mission: light,
          vision,
          dive,
          service: reels,
          peel,
          end,
          velocity: lenis.velocity,
          scroll: y / h,
          section,
        },
        dt,
        1 - (1 - clamp(elapsed / (first ? 3 : 1.2))) ** 3,
      );
    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);
  return () => {
    disposed = true;
    cancelAnimationFrame(raf);
    observer.disconnect();
    menuObserver.disconnect();
    events.abort();
    snaps.forEach((t) => t.kill());
    lenis.destroy();
    titles.forEach((t) => {
      gsap.killTweensOf(t.chars);
      t.revert();
    });
    effects.destroy();
    stage.destroy();
    for (const el of [
      landing,
      claim,
      stakes,
      news,
      rail,
      works,
      ...items,
      service,
      ...services,
      calc,
      cognexa,
      ...all(".paper,.paper text,.paper li,.paper p"),
    ]) {
      el.inert = false;
      el.removeAttribute("style");
      delete el.dataset.current;
      delete el.dataset.visible;
    }
    delete news.dataset.hidden;
    delete hint.dataset.hidden;
    body.dataset.light = body.dataset.headerHidden = "false";
  };
}
