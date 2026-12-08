"use client";

import { useState, type ReactNode } from "react";

export function Ring({ value, size = 120, label }: { value: number; size?: number; label?: string }) {
  const r = size / 2 - 9;
  const c = 2 * Math.PI * r;
  const tone = value >= 80 ? "var(--md-green)" : value >= 60 ? "var(--md-amber)" : "var(--md-red)";
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`${label ?? "Score"} ${value}`}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--md-rule)" strokeWidth="9" />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={tone}
        strokeWidth="9"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - value / 100)}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        style={{ transition: "stroke-dashoffset .6s ease, stroke .3s" }}
      />
      <text x="50%" y="50%" textAnchor="middle" dominantBaseline="central" className="md-ring-num" fontSize={size * 0.3}>
        {value}
      </text>
    </svg>
  );
}

export function Spark({ values, w = 220, h = 56, line = 70 }: { values: number[]; w?: number; h?: number; line?: number }) {
  if (values.length < 2) return null;
  const pad = 6;
  const min = 30;
  const max = 100;
  const x = (i: number) => pad + (i * (w - pad * 2)) / (values.length - 1);
  const y = (v: number) => h - pad - ((v - min) / (max - min)) * (h - pad * 2);
  const pts = values.map((v, i) => `${x(i)},${y(v)}`).join(" ");
  return (
    <svg width="100%" viewBox={`0 0 ${w} ${h}`} role="img" aria-label="Score over time" preserveAspectRatio="none" style={{ maxWidth: w }}>
      <line x1={pad} x2={w - pad} y1={y(line)} y2={y(line)} stroke="var(--md-rule)" strokeDasharray="3 3" />
      <polyline points={pts} fill="none" stroke="var(--md-ink)" strokeWidth="2" strokeLinejoin="round" />
      {values.map((v, i) => (
        <circle key={i} cx={x(i)} cy={y(v)} r={i === values.length - 1 ? 4 : 2.5} fill={v >= line ? "var(--md-green)" : "var(--md-red)"} />
      ))}
    </svg>
  );
}

export function Bar({ label, value }: { label: string; value: number }) {
  const tone = value >= 80 ? "var(--md-green)" : value >= 60 ? "var(--md-amber)" : "var(--md-red)";
  return (
    <div className="md-bar">
      <span>{label}</span>
      <div className="md-bar-track">
        <div style={{ width: `${value}%`, background: tone }} />
      </div>
      <b>{value}</b>
    </div>
  );
}

export function Copy({ text, label = "Copy", done = "Copied" }: { text: string; label?: string; done?: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      className="md-btn md-btn-ghost"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
        } catch {
          const t = document.createElement("textarea");
          t.value = text;
          document.body.appendChild(t);
          t.select();
          document.execCommand("copy");
          t.remove();
        }
        setOk(true);
        setTimeout(() => setOk(false), 1800);
      }}
    >
      {ok ? done : label}
    </button>
  );
}

export function Story({ items }: { items: { k: string; h: string; p: ReactNode }[] }) {
  return (
    <ol className="md-story">
      {items.map((it, i) => (
        <li key={it.k}>
          <span className="md-story-n">{i + 1}</span>
          <small>{it.k}</small>
          <h3>{it.h}</h3>
          <p>{it.p}</p>
        </li>
      ))}
    </ol>
  );
}
