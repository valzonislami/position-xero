"use client";
import { useState, useSyncExternalStore, type CSSProperties } from "react";

function currency() {
  try {
    const preference = localStorage.getItem("px-currency");
    if (preference === "zar" || preference === "usd") return preference;
  } catch {}
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return /^Africa\/(Johannesburg|Maseru|Mbabane|Windhoek)$/.test(zone) ||
    ((!zone || /^(Etc\/|UTC$|GMT$|UCT$|Universal$|Zulu$)/.test(zone)) &&
      navigator.language.endsWith("-ZA"))
    ? "zar"
    : "usd";
}
function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}
export function Price({ rand }: { rand: number }) {
  const local = useSyncExternalStore(subscribe, currency, () => "zar");
  const amount = Math.round(rand);
  return (
    <span data-price="">
      {local === "zar"
        ? "R" + amount.toLocaleString("en-US")
        : "$" +
          (amount / 10).toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
    </span>
  );
}

// Only package prices are localized. Calculator inputs and results stay in rand.
const zar = (n: number) => "R" + Math.round(n).toLocaleString("en-US");
const inputs = [
  {
    key: "worth",
    label: "What’s a new customer worth to you?",
    min: 250,
    max: 20000,
    step: 250,
  },
  {
    key: "leads",
    label: "How many qualified leads a month?",
    min: 5,
    max: 100,
    step: 1,
  },
  {
    key: "close",
    label: "What share of those do you close?",
    min: 1,
    max: 50,
    step: 1,
  },
];
export function Calculator() {
  const [values, setValues] = useState([2500, 30, 15]);
  const [worth, leads, rate] = values;
  const customers = (leads * rate) / 100;
  const monthly = customers * worth;
  return (
    <section id="estimate" aria-labelledby="estimate-title">
      <small>FREE TOOL</small>
      <h2 id="estimate-title">
        How much revenue are missed leads costing you?
      </h2>
      <p>
        Set your own three numbers to see what a month of qualified leads would
        be worth to your business.
      </p>
      <fieldset>
        {inputs.map(({ key, min, max, step, label }, index) => {
          const value = values[index],
            id = "calc-" + key;
          const format = (n: number) =>
            index === 0 ? zar(n) : index === 2 ? n + "%" : String(n);
          return (
            <div key={key}>
              <label htmlFor={id}>{label}</label>
              <output htmlFor={id}>{format(value)}</output>
              <input
                type="range"
                {...{ min, max, step, id, value }}
                aria-valuetext={format(value)}
                style={
                  {
                    "--amount": ((value - min) * 100) / (max - min) + "%",
                  } as CSSProperties
                }
                onChange={(event) => {
                  const next = values.slice();
                  next[index] = event.currentTarget.valueAsNumber;
                  setValues(next);
                }}
              />
              <span>{format(min)}</span>
              <span>
                {format(max)}
                {index === 0 && "+"}
              </span>
            </div>
          );
        })}
      </fieldset>
      <div aria-live="polite" aria-atomic="true">
        <strong id="calc-annual">{zar(monthly * 12)}</strong> <span>/year</span>
        <p>in revenue at the numbers you entered</p>
        <small>
          <b>{zar(monthly)}</b>/mo ·{" "}
          <b>
            {customers >= 10
              ? Math.round(customers)
              : Math.round(customers * 10) / 10}
          </b>{" "}
          new customers/mo
        </small>
      </div>
      <aside>
        This is arithmetic on the three numbers you set above (customer value ×
        leads × close rate), not a projection of what we would deliver. If you
        don’t know your close rate yet, that’s the first thing worth measuring.
        See{" "}
        <a href="https://www.positionxero.com/blog/conversion-tracking-for-lead-generation">
          how to count your enquiries
        </a>{" "}
        for realistic starting inputs.
      </aside>
      <a href="https://www.positionxero.com/contact">
        Talk through your numbers →
      </a>
    </section>
  );
}
