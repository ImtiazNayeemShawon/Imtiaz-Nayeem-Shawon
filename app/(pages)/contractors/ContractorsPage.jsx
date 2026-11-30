"use client";

/* ============================================================================================
   EDIT ME: links used across the page.
   - bookingUrl:   every "Book a 15-min call" button
   - demoVideoUrl: a YouTube or Loom link (watch/share URL is fine, it's converted to an embed).
                   Leave empty to show the "demo coming soon" placeholder.
   - email:        shown in the final section
   ============================================================================================ */
const CONFIG = {
  bookingUrl: "https://cal.com/imtiaznayeem/15min",
  demoVideoUrl: "",
  email: "hello@imtiazz.me",
};

/* /contractors page. Shared frame + tokens: app/(components)/imtiazz/ui.jsx and v3.css · Page styles: ./contractors.css */

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Frame, Icon, PATHS, Reveal, SecHead, glow, reduced, WinBar } from "@/app/(components)/imtiazz/ui";
import "./contractors.css";

/* The same three.js scenes as the home page (core sphere, agent run, graph, wave), loaded only in the browser. */
const Scene3D = dynamic(() => import("@/app/(components)/imtiazz/three"), { ssr: false });

/* Extra Lucide icons for this page (same stroke style as the shared set). */
Object.assign(PATHS, {
  x: <><path d="M18 6 6 18" /><path d="m6 6 12 12" /></>,
  zap: <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />,
  inbox: <><path d="M22 12h-6l-2 3h-4l-2-3H2" /><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" /></>,
  calCheck: <><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M16 2v4" /><path d="M8 2v4" /><path d="M3 10h18" /><path d="m9 16 2 2 4-4" /></>,
  bell: <><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" /></>,
  repeat: <><path d="m17 2 4 4-4 4" /><path d="M3 11v-1a4 4 0 0 1 4-4h14" /><path d="m7 22-4-4 4-4" /><path d="M21 13v1a4 4 0 0 1-4 4H3" /></>,
  sheet: <><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M3 9h18" /><path d="M3 15h18" /><path d="M9 3v18" /></>,
  phoneMissed: <><path d="m16 2 6 6" /><path d="m22 2-6 6" /><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></>,
  message: <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />,
  shield: <><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /><path d="m9 12 2 2 4-4" /></>,
  clock: <><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></>,
  play: <path d="M8 5v14l11-7z" />,
  hardhat: <><path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2z" /><path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5" /><path d="M4 15v-3a6 6 0 0 1 6-6" /><path d="M14 6a6 6 0 0 1 6 6v3" /></>,
});

/* ---------- content ---------- */
const HERO_CHAT = [
  { from: "lead", text: "Hi, do you do bathroom remodels in Austin?", time: "10:02 AM" },
  { from: "auto", text: "Hey Sarah! Thanks for reaching out. I'm on a job right now. What kind of bathroom project is it? You can also grab a free estimate time here:", link: "Book estimate", time: "10:02 AM" },
];

const WITHOUT = [
  ["10:02 AM", "Lead messages you from your ad"],
  ["10:05 AM", "No answer, so they message 2 other contractors"],
  ["1:30 PM", "You finally reply from the truck"],
  ["1:42 PM", "“Thanks, already hired someone.”"],
];
const WITH = [
  ["10:02 AM", "Lead messages you from your ad"],
  ["10:02 AM", "Instant reply + booking link"],
  ["10:06 AM", "Estimate booked on your calendar"],
  ["10:06 AM", "You get a text alert with the details"],
];

const STEPS = [
  { icon: "inbox", title: "Lead comes in", tag: "FB · web · call", text: "Facebook form, website, Messenger or a missed call." },
  { icon: "zap", title: "Instant reply", tag: "< 60 sec", text: "Text + email in under 60 seconds." },
  { icon: "calCheck", title: "Booking link", tag: "your calendar", text: "They pick a free estimate time on your calendar." },
  { icon: "bell", title: "You get alerted", tag: "text alert", text: "A text with name, number and project." },
  { icon: "repeat", title: "Auto follow-ups", tag: "7 days", text: "For 7 days if they go quiet. Stops when they reply." },
  { icon: "sheet", title: "Every lead saved", tag: "monthly report", text: "One lead sheet + a monthly report." },
];

const DEMO_CHAT = [
  { from: "lead", text: "Hi, do you do bathroom remodels in Austin?", time: "10:02 AM" },
  { from: "auto", text: "Hey Sarah! Thanks for reaching out. I'm on a job right now. What kind of bathroom project is it? You can also grab a free estimate time here:", link: "Book estimate", time: "10:02 AM" },
  { from: "lead", text: "Full remodel. Tub out, walk-in shower, new tile.", time: "10:04 AM" },
  { from: "auto", text: "Love it, that's exactly what I do. Pick any open slot and I'll come out to measure and give you a price:", link: "Book estimate", time: "10:04 AM" },
  { from: "booked", text: "Estimate booked: Thu 3:00 PM", time: "10:06 AM" },
];

const INCLUDED = [
  { icon: "zap", title: "Instant text + email reply" },
  { icon: "phoneMissed", title: "Missed-call text-back" },
  { icon: "calCheck", title: "Estimate booking link" },
  { icon: "bell", title: "Owner text alerts" },
  { icon: "repeat", title: "7-day auto follow-up" },
  { icon: "sheet", title: "Lead sheet + monthly report" },
];

const PRICE_POINTS = [
  "Live in 5–7 days",
  "Works with your current ads & phone number",
  "No contract, cancel with 30 days’ notice",
  "Texting costs (~$15–25/mo) paid on your own account",
];

const FOR = ["Remodelers running Facebook or Instagram ads", "Owners who are on job sites all day", "Anyone losing leads to slow replies"];
const NOT_FOR = ["Contractors with no ads or online leads", "Big companies with a full-time call center"];

const FAQ = [
  { q: "Do I need new software or a new phone number?", a: "No. It plugs into the forms, Facebook page and phone number you already use." },
  { q: "Does it get me new leads?", a: "No. It makes sure you don't lose the leads you already pay for." },
  { q: "How long does setup take?", a: "5–7 days. Texting goes live once US carrier registration is approved. Email and Messenger replies work from day one." },
  { q: "What do I need to do?", a: "Fill out a short form and give me access to your Facebook page. I handle the rest." },
  { q: "Can I cancel?", a: "Yes, any time with 30 days’ notice. No contract." },
  { q: "Who do I talk to?", a: "Me, Imtiaz. You deal with me directly, not a support queue." },
];

/* ---------- helpers ---------- */
const ext = { target: "_blank", rel: "noopener noreferrer" };
const usd = (n) => "$" + Math.round(n).toLocaleString("en-US");

/* Turns a YouTube or Loom share link into an embeddable URL. Returns "" if it isn't one. */
function embedUrl(url = "") {
  const yt = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}?rel=0`;
  const loom = url.match(/loom\.com\/(?:share|embed)\/([\w-]+)/);
  if (loom) return `https://www.loom.com/embed/${loom[1]}`;
  return "";
}

/* Becomes true once the element scrolls into view (immediately with reduced motion or no IO). */
function useSeen(threshold = 0.35) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced() || !("IntersectionObserver" in window)) { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen];
}

/* ---------- phone mockup ---------- */
function Bubble({ m }) {
  if (m.from === "booked") {
    return (
      <div className="ct-booked">
        <Icon name="calCheck" />
        <span><b>{m.text}</b><small>Added to your calendar · {m.time}</small></span>
      </div>
    );
  }
  return (
    <div className={`ct-bub ${m.from}`}>
      {m.from === "auto" && <span className="ct-auto mono">Auto reply</span>}
      <p>{m.text}{m.link && <> <span className="ct-blink">{m.link} <Icon name="arrowUR" /></span></>}</p>
      <time className="mono">{m.time}</time>
    </div>
  );
}

function Phone({ msgs, shown = msgs.length, typing = false, badge, label, className = "" }) {
  return (
    <div className={`ct-phone ${className}`} role="img" aria-label={label}>
      <div className="ct-notch" aria-hidden="true" />
      <div className="ct-ph-head">
        <span className="ct-av" aria-hidden="true">S</span>
        <span><b>Sarah M.</b><small className="mono">Facebook lead · Austin, TX</small></span>
      </div>
      <div className="ct-thread" aria-hidden="true">
        {msgs.slice(0, shown).map((m, i) => <Bubble key={i} m={m} />)}
        {typing && <div className="ct-typing"><i /><i /><i /></div>}
      </div>
      {badge && <div className="ct-badge mono" aria-hidden="true"><i />{badge}</div>}
    </div>
  );
}

/* Hero phone: messages appear one by one, then the reply-time badge. */
function HeroPhone() {
  const [step, setStep] = useState(0); // 0 empty, 1 lead, 2 typing, 3 reply, 4 badge
  useEffect(() => {
    if (reduced()) { setStep(4); return; }
    const t = [setTimeout(() => setStep(1), 700), setTimeout(() => setStep(2), 1700), setTimeout(() => setStep(3), 3300), setTimeout(() => setStep(4), 4000)];
    return () => t.forEach(clearTimeout);
  }, []);
  const shown = step >= 3 ? 2 : step >= 1 ? 1 : 0;
  return (
    <Phone
      msgs={HERO_CHAT}
      shown={shown}
      typing={step === 2}
      badge={step >= 4 ? "Replied in 38 seconds" : null}
      label="Text thread: Sarah asks at 10:02 AM if you do bathroom remodels in Austin. An automatic reply goes out the same minute with a link to book a free estimate. Replied in 38 seconds."
      className="ct-phone-hero"
    />
  );
}

/* ---------- sections ---------- */
function Hero() {
  return (
    <section className="hero ct-hero">
      <div className="hero-l">
        <span className="avail ct-for"><i />For remodeling contractors</span>
        <h1>Stop losing jobs <span className="h1-2">you already paid for.</span></h1>
        <p className="lead">Every lead from your ads gets a reply in under 60 seconds and a link to book your estimate, even while you&apos;re on a roof.</p>
        <div className="hero-ctas">
          <a className="pill-w" href="#demo"><Icon name="play" />See the 60-second demo</a>
          <a className="pill-g" href={CONFIG.bookingUrl} {...ext}>Book a 15-min call <Icon name="arrowUR" /></a>
        </div>
        <ul className="hero-meta">
          <li>Kitchen &amp; bath</li><li>Flooring</li><li>General remodeling</li>
        </ul>
      </div>
      <div className="hero-r ct-hero-r"><Scene3D kind="core" /><HeroPhone /></div>
    </section>
  );
}

function Problem() {
  const [ref, seen] = useSeen(0.3);
  return (
    <section className="sec-tight" id="problem">
      <SecHead eyebrow="The problem" title={<>What happens to your leads <span className="h1-2">right now.</span></>} />
      <div ref={ref} className={`ct-vs ${seen ? "seen" : ""}`}>
        <div className="ct-tl bad">
          <div className="ct-tl-h"><span className="ct-tl-ic"><Icon name="x" /></span><b>Without it</b></div>
          <ol>
            {WITHOUT.map(([t, s], i) => (
              <li key={i} style={{ "--d": `${i * 0.35}s` }} className={i === WITHOUT.length - 1 ? "end" : ""}>
                <time className="mono">{t}</time><span>{s}</span>
              </li>
            ))}
          </ol>
          <p className="ct-tl-res mono">Job lost</p>
        </div>
        <div className="ct-tl good">
          <div className="ct-tl-h"><span className="ct-tl-ic"><Icon name="check" /></span><b>With it</b></div>
          <ol>
            {WITH.map(([t, s], i) => (
              <li key={i} style={{ "--d": `${i * 0.35}s` }} className={i === WITH.length - 1 ? "end" : ""}>
                <time className="mono">{t}</time><span>{s}</span>
              </li>
            ))}
          </ol>
          <p className="ct-tl-res mono">Estimate booked</p>
        </div>
      </div>
      <Reveal as="p" className="ct-line">Homeowners usually go with <b>whoever answers first.</b></Reveal>
    </section>
  );
}

/* How it works: the home page's 3D "agent run", one node per step. Click a node or a step, drag to look around,
   or send a lead through. The list on the right carries the same content for keyboard and screen-reader users. */
function How() {
  const [active, setActive] = useState(0);
  const [running, setRunning] = useState(false);
  const pause = useRef(0);
  const timers = useRef([]);
  useEffect(() => {
    if (reduced()) return;
    const id = setInterval(() => { if (Date.now() > pause.current) setActive((a) => (a + 1) % STEPS.length); }, 3400);
    return () => { clearInterval(id); timers.current.forEach(clearTimeout); };
  }, []);
  const choose = (i) => { pause.current = Date.now() + 15000; setActive(i); };
  const run = () => {
    timers.current.forEach(clearTimeout);
    setRunning(true); pause.current = Date.now() + 15000;
    timers.current = STEPS.map((_, i) => setTimeout(() => setActive(i), i * 800));
    timers.current.push(setTimeout(() => setRunning(false), STEPS.length * 800 + 300));
  };
  const st = STEPS[active];
  return (
    <section className="sec-tight" id="how">
      <SecHead eyebrow="How it works" title={<>How it <span className="h1-2">works.</span></>} note="Click a step, drag the 3D view, or send a test lead through." />
      <Reveal className="run ct-run">
        <div className="run-3d">
          <Scene3D kind="run" opts={{ active, running, count: STEPS.length }} onEvent={(e) => e.type === "pick" && choose(e.i)}
            label="3D view of a lead moving through six steps: lead comes in, instant reply, booking link, owner alert, follow-ups, lead saved" />
          <span className="run-hint mono">drag · click a node</span>
        </div>
        <div className="run-side">
          <ol className="run-steps">
            {STEPS.map((x, i) => (
              <li key={x.title}>
                <button type="button" className={i === active ? "on" : ""} aria-pressed={i === active} onClick={() => choose(i)}>
                  <span className="mono">0{i + 1}</span>{x.title}<small>{x.tag}</small>
                </button>
              </li>
            ))}
          </ol>
          <div className="run-card ct-run-card" aria-live="polite">
            <span className="card-ic"><Icon name={st.icon} /></span>
            <span className="eyebrow">Step 0{active + 1} · {st.tag}</span>
            <h3>{st.title}</h3>
            <p>{st.text}</p>
            <button type="button" className="pill-w run-go" onClick={run} disabled={running}>
              <Icon name="play" />{running ? "Lead on its way…" : "Send a test lead"}
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Field({ id, label, value, set, min, max, step, prefix, suffix }) {
  const clamp = (v) => Math.min(max, Math.max(min, v));
  /* The number box keeps its own text while typing (so "8000" can be typed past the minimum) and clamps on blur. */
  const [text, setText] = useState(String(value));
  useEffect(() => { setText(String(value)); }, [value]);
  const onType = (e) => {
    setText(e.target.value);
    const n = Number(e.target.value);
    if (e.target.value !== "" && n >= min && n <= max) set(n);
  };
  const onDone = () => { const n = clamp(Number(text) || min); set(n); setText(String(n)); };
  return (
    <div className="ct-field">
      <div className="ct-field-top">
        <label htmlFor={id}>{label}</label>
        <span className="ct-num">
          {prefix && <span aria-hidden="true">{prefix}</span>}
          <input type="number" inputMode="numeric" min={min} max={max} step={step} value={text} aria-label={`${label} (number)`}
            onChange={onType} onBlur={onDone} onKeyDown={(e) => { if (e.key === "Enter") onDone(); }} />
          {suffix && <span aria-hidden="true">{suffix}</span>}
        </span>
      </div>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(Number(e.target.value))}
        aria-valuetext={`${prefix || ""}${Number(value).toLocaleString("en-US")}${suffix || ""}`}
        style={{ "--p": `${((value - min) / (max - min)) * 100}%` }} />
    </div>
  );
}

function Roi() {
  const [spend, setSpend] = useState(500);
  const [leads, setLeads] = useState(25);
  const [job, setJob] = useState(8000);
  const [lost, setLost] = useState(40);
  const [close, setClose] = useState(20);

  const cpl = leads > 0 ? spend / leads : 0;
  const wasted = spend * (lost / 100);
  const lostLeads = leads * (lost / 100);
  const jobs = lostLeads * (close / 100);
  const years = Math.round(job / (150 * 12));
  const payback = years >= 1 ? `${years} year${years === 1 ? "" : "s"}` : `${Math.max(1, Math.floor(job / 150))} months`;

  return (
    <section className="sec-tight" id="roi">
      <SecHead eyebrow="Calculator" title={<>How much are slow replies <span className="h1-2">costing you?</span></>} />
      <Reveal className="ct-roi" onMouseMove={glow}>
        <div className="ct-roi-in">
          <Field id="r-spend" label="Monthly ad spend" value={spend} set={setSpend} min={100} max={5000} step={50} prefix="$" />
          <Field id="r-leads" label="Leads per month" value={leads} set={setLeads} min={1} max={150} step={1} />
          <Field id="r-job" label="Average job value" value={job} set={setJob} min={1000} max={50000} step={500} prefix="$" />
          <Field id="r-lost" label="Leads lost to slow replies" value={lost} set={setLost} min={0} max={90} step={5} suffix="%" />
          <Field id="r-close" label="How many leads you usually close" value={close} set={setClose} min={5} max={80} step={5} suffix="%" />
        </div>
        <div className="ct-roi-out" aria-live="polite">
          <div><span className="eyebrow">Cost per lead</span><b>{usd(cpl)}</b></div>
          <div><span className="eyebrow">Ad money wasted / month</span><b>{usd(wasted)}</b><small>{Math.round(lostLeads)} leads you paid for, then lost</small></div>
          <div className="hot"><span className="eyebrow">Jobs you could save / month</span><b>{jobs < 10 ? jobs.toFixed(1) : Math.round(jobs)}</b><small>Worth about {usd(jobs * job)} in work</small></div>
          <p className="ct-pay">Even <b>1 saved job</b> pays for this system for <b>{payback}</b>.</p>
        </div>
      </Reveal>
      <p className="ct-note">Example numbers. Adjust to match your business.</p>
    </section>
  );
}

function Demo() {
  const src = embedUrl(CONFIG.demoVideoUrl);
  return (
    <section className="sec-tight" id="demo">
      <SecHead eyebrow="Live demo" title={<>See it <span className="h1-2">in action.</span></>} />
      <Reveal className="ct-demo">
        <div className="mock ct-video">
          <WinBar host="60-second demo" />
          <div className="ct-vbox">
            {src ? (
              <iframe src={src} title="Contractor Lead Responder: 60-second demo" loading="lazy"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
            ) : (
              <div className="ct-vph">
                <span className="ct-play" aria-hidden="true"><Icon name="play" /></span>
                <b>Demo video coming soon</b>
                <small>Until then, the phone shows the full conversation.</small>
              </div>
            )}
          </div>
        </div>
        <div className="ct-demo-side">
          <Phone msgs={DEMO_CHAT}
            label="Full automated conversation: Sarah asks about a bathroom remodel, gets an instant reply, describes the project, gets a booking link, and books an estimate for Thursday at 3:00 PM." />
          <div className="ct-alert" role="note">
            <span className="ct-alert-ic"><Icon name="bell" /></span>
            <span><b>New estimate booked</b><small>Sarah M. · (512) 555-0142 · Bathroom remodel · Thu 3:00 PM</small></span>
          </div>
          <p className="ct-alert-cap mono">The text you get on site</p>
        </div>
      </Reveal>
    </section>
  );
}

function Included() {
  return (
    <section className="sec-tight sec-3d" id="included">
      <Scene3D kind="graph" />
      <SecHead eyebrow="What's included" title={<>Everything you <span className="h1-2">need.</span></>} />
      <Reveal className="ct-inc">
        {INCLUDED.map((s) => (
          <div key={s.title} className="card ct-inc-card" onMouseMove={glow}>
            <span className="card-ic"><Icon name={s.icon} /></span>
            <h3>{s.title}</h3>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

function Pricing() {
  return (
    <section className="sec-tight" id="pricing">
      <SecHead eyebrow="Pricing" title={<>One simple <span className="h1-2">price.</span></>} />
      <Reveal className="ct-price" onMouseMove={glow}>
        <div className="ct-price-top">
          <span className="eyebrow">Contractor Lead Responder</span>
          <div className="ct-amount"><b>$499</b><span>setup</span><em>+ $150<small>/month</small></em></div>
        </div>
        <ul className="ct-points">{PRICE_POINTS.map((p) => <li key={p}><Icon name="check" />{p}</li>)}</ul>
        <div className="ct-guarantee">
          <Icon name="shield" />
          <p>If your average reply time isn&apos;t under 2 minutes in the first month, <b>you don&apos;t pay that month.</b></p>
        </div>
        <a className="pill-w ct-price-cta" href={CONFIG.bookingUrl} {...ext}><Icon name="cal" />Book a 15-min call</a>
      </Reveal>
    </section>
  );
}

function Fit() {
  return (
    <section className="sec-tight" id="fit">
      <SecHead eyebrow="Is it a fit?" title={<>Who it&apos;s <span className="h1-2">for.</span></>} />
      <Reveal className="ct-fit">
        <div className="ct-fit-col yes">
          <h3><Icon name="check" />A good fit</h3>
          <ul>{FOR.map((t) => <li key={t}><Icon name="check" />{t}</li>)}</ul>
        </div>
        <div className="ct-fit-col no">
          <h3><Icon name="x" />Not a fit</h3>
          <ul>{NOT_FOR.map((t) => <li key={t}><Icon name="x" />{t}</li>)}</ul>
        </div>
      </Reveal>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="sec-tight" id="faq">
      <SecHead eyebrow="FAQ" title={<>Quick <span className="h1-2">answers.</span></>} />
      <Reveal className="ct-faq">
        {FAQ.map((f, i) => {
          const on = open === i;
          return (
            <div key={f.q} className="ct-fq" data-open={on}>
              <h3>
                <button type="button" id={`fq-b${i}`} aria-expanded={on} aria-controls={`fq-p${i}`} onClick={() => setOpen(on ? -1 : i)}>
                  <span>{f.q}</span><span className="tog"><Icon name="plus" /></span>
                </button>
              </h3>
              <div className="ct-fa" id={`fq-p${i}`} role="region" aria-labelledby={`fq-b${i}`} hidden={!on}><p>{f.a}</p></div>
            </div>
          );
        })}
      </Reveal>
    </section>
  );
}

function FinalCta() {
  return (
    <Reveal as="section" className="sub-cta ct-final" onMouseMove={glow}>
      <Scene3D kind="wave" />
      <div className="ct-final-txt">
        <span className="eyebrow">Next step</span>
        <h2>Your next lead is coming in right now. <span className="h1-2">Make sure it gets an answer.</span></h2>
        <div className="hero-ctas">
          <a className="pill-w" href={CONFIG.bookingUrl} {...ext}><Icon name="cal" />Book a 15-min call</a>
          <a className="pill-g" href="#demo"><Icon name="play" />Watch the demo</a>
        </div>
        <p className="ct-mail">Prefer email? <a href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a></p>
      </div>
      <div className="ct-ping" aria-hidden="true">
        <span className="ct-ping-ring" /><span className="ct-ping-ring r2" />
        <div className="ct-ping-card"><Icon name="message" /><span><b>New lead</b><small className="mono">just now · replied</small></span></div>
      </div>
    </Reveal>
  );
}

/* ---------- page ---------- */
export default function ContractorsPage() {
  return (
    <Frame active="contractors" cta={false}>
      <Hero />
      <Demo />
      <Problem />
      <How />
      <Roi />
      <Included />
      <Pricing />
      <Fit />
      {/*
        TESTIMONIALS: add real quotes from real clients here, then uncomment.
        <section className="sec-tight" id="testimonials">
          <SecHead eyebrow="Results" title={<>What contractors <span className="h1-2">say.</span></>} />
          <Reveal className="ct-inc">
            <figure className="card">
              <blockquote>"Quote from a real client."</blockquote>
              <figcaption>Name, Company · City, State</figcaption>
            </figure>
          </Reveal>
        </section>
      */}
      <Faq />
      <FinalCta />
    </Frame>
  );
}
