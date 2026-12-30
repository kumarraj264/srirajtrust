"use client";

import { useEffect, useRef } from "react";

/**
 * Scroll-driven hero story for Sri Raj Trust Hospital & Nursing/Paramedical Institute:
 * On load the sky opens and headline lands line-by-line while the nursing students showcase
 * card rises into view; scrolling folds the hero into a compact header and reveals the
 * institute & hospital story tabs.
 */
export interface FlooLandingScrollProps {
  className?: string;
}

const W = 1440;
const H = 1036;
const STORY = 2600;

const CSS = `
.fld{--ink:#004d49;--btn:#005450;--olive:#8fa17f;--olive-d:#005450;--green:#005450;--red:#9b4a4a;--blue:#005450;--blue-bg:#eff4f2}
.fld *{box-sizing:border-box;margin:0;padding:0}
.fld::-webkit-scrollbar{display:none}
.fld{position:relative;width:100%;height:78vh;min-height:520px;max-height:860px;overflow-x:hidden;overflow-y:auto;scrollbar-width:none;overscroll-behavior:auto;background:#f8f7f4}
.fld-body{width:1440px;height:3636px;margin:0 auto;position:relative;font-family:var(--font-sans),system-ui,sans-serif;color:var(--ink);-webkit-font-smoothing:antialiased;letter-spacing:-.01em;background:#f8f7f4}
.fld .stage{position:sticky;top:var(--st,0px);width:1440px;height:1036px;overflow:hidden}
.fld .serif{font-family:var(--font-serif),Georgia,"Times New Roman",serif;font-weight:500;letter-spacing:-.03em}
.fld .sky{position:absolute;inset:0;background:linear-gradient(180deg,#dceef5 0%,#eef6f4 55%,#f8f7f4 100%);pointer-events:none}
.fld .hero{position:absolute;left:16px;top:16px;width:1408px;height:1000px;border-radius:32px;overflow:hidden;background:#dceef5;z-index:2;border:1px solid #dce6e1}
.fld .scene{position:absolute;left:0;top:0;width:1408px;height:1000px;transform-origin:50% 100%}
.fld .grass{position:absolute;left:0;right:0;bottom:0;height:360px;background:linear-gradient(180deg,rgba(239,244,242,0) 0%,rgba(220,235,229,0.75) 45%,#005450 100%);z-index:3;pointer-events:none}
.fld .badge{position:absolute;left:0;right:0;margin:0 auto;width:max-content;top:88px;height:34px;padding:0 16px;display:flex;align-items:center;gap:8px;background:#fff;border:1px solid #dce6e1;border-radius:999px;font-size:13px;font-weight:600;color:#005450;white-space:nowrap;z-index:4;box-shadow:0 2px 8px rgba(0,77,73,.06)}
.fld .h1{position:absolute;left:0;right:0;top:148px;text-align:center;font-size:70px;line-height:76px;color:#004d49;z-index:4}
.fld .h1 span,.fld .h2 span{display:block}
.fld .cta{position:absolute;left:0;right:0;margin:0 auto;top:402px;width:210px;height:54px;border-radius:999px;background:var(--btn);color:#fff;display:grid;place-items:center;font-size:15px;font-weight:600;z-index:4;cursor:pointer;text-decoration:none;box-shadow:0 8px 20px -8px rgba(0,84,80,.45)}
.fld .h2{position:absolute;left:0;right:0;top:130px;text-align:center;font-size:50px;line-height:54px;color:#004d49;z-index:4;opacity:0}
.fld .crm{position:absolute;left:244px;top:492px;width:920px;height:460px;border-radius:24px;background:#fff;border:1px solid #dce6e1;z-index:4;box-shadow:0 28px 60px -24px rgba(0,77,73,.28);overflow:hidden;display:flex;flex-direction:column}
.fld .crm-img{position:relative;flex:1;width:100%;overflow:hidden;background:#eff4f2}
.fld .crm-img img{width:100%;height:100%;object-fit:cover;object-position:center 22%;display:block}
.fld .crm-bar{height:64px;padding:0 24px;background:#fff;border-top:1px solid #e5e3dc;display:flex;align-items:center;justify-content:space-between;gap:16px}
.fld .crm-bar b{font-size:15px;font-weight:700;color:#004d49;display:block}
.fld .crm-bar small{font-size:12.5px;color:#475569;display:block}
.fld .crm-pill{padding:6px 14px;border-radius:999px;background:#eff4f2;color:#005450;font-size:12px;font-weight:700;white-space:nowrap}
.fld .hint{position:absolute;left:0;right:0;margin:0 auto;top:946px;width:24px;height:36px;border:2px solid rgba(255,255,255,.92);border-radius:12px;z-index:5;opacity:0}
.fld .hint i{position:absolute;left:50%;top:7px;width:3px;height:7px;margin-left:-1.5px;border-radius:2px;background:#fff;animation:fldWheel 1.6s cubic-bezier(.5,0,.3,1) infinite}
@keyframes fldWheel{0%{transform:translateY(0);opacity:0}25%{opacity:1}70%{transform:translateY(9px);opacity:0}100%{opacity:0}}
.fld.still .hint i{animation:none;opacity:1}
.fld .panel{position:absolute;left:16px;top:415px;width:697px;height:601px;border-radius:24px;background:#fff;border:1px solid #e5e3dc;z-index:1;opacity:0}
.fld .tabs{position:absolute;left:0;right:0;top:0;height:92px;border-bottom:1.5px solid #ececec}
.fld .tab{position:absolute;top:32px;cursor:pointer}
.fld .tab b{display:block;font-size:13px;font-weight:600;color:#004d49;transition:color .25s}
.fld .tab small{display:block;margin-top:4px;font-size:11px;color:#64748b}
.fld .tab.off b{color:#94a3b8}
.fld .bar{position:absolute;bottom:-1.5px;height:2px;overflow:hidden}
.fld .bar i{position:absolute;inset:0 auto 0 0;width:0;background:var(--olive-d)}
.fld .copy{position:absolute;left:36px;top:240px;right:36px}
.fld .copy h3{font-size:44px;line-height:1.1;color:#004d49}
.fld .copy p{margin-top:20px;font-size:16px;line-height:24px;color:#334155;max-width:560px}
.fld .copy a{margin-top:28px;display:inline-flex;align-items:center;justify-content:center;height:52px;padding:0 28px;border-radius:999px;background:var(--btn);color:#fff;font-size:14.5px;font-weight:600;text-decoration:none}
.fld .pic{position:absolute;left:727px;top:415px;width:697px;height:601px;border-radius:24px;overflow:hidden;z-index:1;background:#eff4f2;border:1px solid #e5e3dc;opacity:0}
.fld .rock{position:absolute;inset:0;background-image:url(/images/skills-lab.png);background-size:cover;background-position:center;transform-origin:50% 50%}
.fld .rockfg{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,77,73,.18) 0%,rgba(0,77,73,.65) 100%);pointer-events:none}
.fld .glass{position:absolute;left:48px;right:48px;bottom:48px;border-radius:20px;background:rgba(255,255,255,.94);backdrop-filter:blur(12px);padding:24px;z-index:2;box-shadow:0 20px 50px -30px rgba(0,77,73,.45);border:1px solid #dce6e1}
.fld .glass-eyebrow{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#005450}
.fld .glass-title{margin-top:6px;font-size:24px;font-weight:700;color:#004d49}
.fld .glass-desc{margin-top:8px;font-size:14px;line-height:20px;color:#475569}
.fld .ints{position:absolute;left:48px;right:48px;top:56px;display:grid;grid-template-columns:1fr 1fr;gap:12px;z-index:2}
.fld .int{height:76px;border-radius:14px;background:rgba(255,255,255,.95);display:flex;align-items:center;gap:12px;padding:0 16px;box-shadow:0 4px 14px rgba(0,77,73,.08);border:1px solid #dce6e1}
.fld .int .ic{width:40px;height:40px;border-radius:10px;background:var(--blue-bg);color:var(--blue);display:grid;place-items:center;font-size:16px;font-weight:700;flex-shrink:0}
.fld .int b{display:block;font-size:14px;font-weight:700;color:#004d49}
.fld .int small{display:block;font-size:12px;color:#64748b;margin-top:2px}
`;

const MARKUP = `
<div class="stage">
  <section class="hero" id="hero">
    <div class="scene" id="scene">
      <div class="sky"></div>
      <div class="crm" id="crm">
        <div class="crm-img">
          <img src="/images/nursing-students-hero.webp" alt="Sri Raj Nursing &amp; Paramedical Students" />
        </div>
        <div class="crm-bar">
          <div>
            <b>Sri Raj Nursing &amp; Paramedical Institute • Est. 2013</b>
            <small>Least Investment, Best Performance • Separate Boys &amp; Girls Hostels • BSCC Loan Support</small>
          </div>
          <span class="crm-pill">15 Accredited Courses</span>
        </div>
      </div>
      <div class="grass"></div>
    </div>

    <div class="badge" id="badge">Hospital Est. 1985 • Nursing &amp; Paramedical Est. 2013</div>
    <h1 class="h1 serif" id="h1"><span>Compassionate care</span><span>&amp; clinical nursing</span><span>education in Patna.</span></h1>
    <a class="cta" id="cta" href="/nursing-paramedical">Explore 15 Courses</a>
    <div class="hint" id="hint"><i></i></div>
    <h2 class="h2 serif" id="h2"><span>One integrated campus</span><span>for care &amp; training.</span></h2>
  </section>

  <section class="panel" id="panel">
    <div class="tabs" id="tabs">
      <div class="tab" id="tab0" style="left:33px"><b>Nursing &amp; Paramedical</b><small>15 Courses • Est. 2013</small></div>
      <div class="tab off" id="tab1" style="left:230px"><b>24/7 Hospital</b><small>14+ Clinical Units</small></div>
      <div class="tab off" style="left:410px"><b>Hostels</b><small>Boys &amp; Girls</small></div>
      <div class="tab off" style="left:545px"><b>BSCC Loan</b><small>Student Support</small></div>
      <div class="bar" id="bar0" style="left:0;width:210px"><i></i></div>
      <div class="bar" id="bar1" style="left:210px;width:487px"><i></i></div>
    </div>
    <div class="copy" id="copyA">
      <h3 class="serif">Nursing &amp; Paramedical</h3>
      <p>Least Investment, Best Performance — GNM, ANM, B.Sc. Nursing, BOTT (4 Years), BMLT, BPT, and Diploma programs with daily practicals in our own hospital.</p>
      <a href="/nursing-paramedical">Apply for Admission</a>
    </div>
    <div class="copy" id="copyB">
      <h3 class="serif">24/7 Hospital Care</h3>
      <p>Round-the-clock Trauma &amp; Emergency, General &amp; Laparoscopic Surgery, Orthopedics, Maternity, and In-House Pathology &amp; Pharmacy in Mithapur, Patna.</p>
      <a href="/book-appointment">Book OPD Appointment</a>
    </div>
  </section>

  <section class="pic" id="pic">
    <div class="rock" id="rock"></div>
    <div class="rockfg" id="rockfg"></div>
    <div class="glass" id="glass">
      <p class="glass-eyebrow">OWN HOSPITAL FOR PRACTICALS</p>
      <h4 class="glass-title">“Least Investment, Best Performance”</h4>
      <p class="glass-desc">Students train inside Sri Raj Trust Hospital’s live OPD, OT, ICU, and diagnostic labs, with separate hostels for boys &amp; girls and Bihar Student Credit Card (BSCC) support.</p>
    </div>
    <div id="intg">
      <div class="ints">
        <div class="int"><span class="ic">24/7</span><div><b>Trauma &amp; ICU</b><small>Emergency Care</small></div></div>
        <div class="int"><span class="ic">14+</span><div><b>Specialties</b><small>20 Doctors</small></div></div>
        <div class="int"><span class="ic">BSCC</span><div><b>Credit Card</b><small>Education Loan</small></div></div>
        <div class="int"><span class="ic">H</span><div><b>Separate Hostels</b><small>Boys &amp; Girls</small></div></div>
        <div class="int"><span class="ic">OT</span><div><b>Own Hospital</b><small>Daily Practicals</small></div></div>
        <div class="int"><span class="ic">15</span><div><b>Courses</b><small>GNM, ANM, BOTT</small></div></div>
      </div>
    </div>
  </section>
</div>`;

function run(root: HTMLElement, scroller: HTMLElement) {
  const $ = (id: string) => root.querySelector(`#${id}`) as HTMLElement | null;
  const all = (q: string) => Array.from(root.querySelectorAll<HTMLElement>(q));

  const hero = $("hero");
  const scene = $("scene");
  const badge = $("badge");
  const h1El = $("h1");
  const h1s = h1El ? Array.from(h1El.children) as HTMLElement[] : [];
  const cta = $("cta");
  const hint = $("hint");
  const crm = $("crm");
  const h2 = $("h2");
  const h2s = h2 ? Array.from(h2.children) as HTMLElement[] : [];
  const panel = $("panel");
  const tabs = $("tabs");
  const tab0 = $("tab0");
  const tab1 = $("tab1");
  const bar0 = $("bar0")?.firstElementChild as HTMLElement | null;
  const bar1 = $("bar1")?.firstElementChild as HTMLElement | null;
  const copyA = $("copyA");
  const copyB = $("copyB");
  const pic = $("pic");
  const rock = $("rock");
  const rockfg = $("rockfg");
  const glass = $("glass");
  const ints = all(".int");

  if (
    !hero ||
    !scene ||
    !badge ||
    h1s.length < 3 ||
    !cta ||
    !hint ||
    !crm ||
    !h2 ||
    h2s.length < 2 ||
    !panel ||
    !tabs ||
    !tab0 ||
    !tab1 ||
    !bar0 ||
    !bar1 ||
    !copyA ||
    !copyB ||
    !pic ||
    !rock ||
    !rockfg ||
    !glass
  ) {
    return () => {};
  }

  const cl = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
  const p = (t: number, a: number, b: number) => cl((t - a) / (b - a));
  const eo = (x: number) => 1 - Math.pow(1 - x, 3);
  const eio = (x: number) =>
    x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

  const blur = (
    el: HTMLElement,
    k: number,
    amt?: number,
    dy?: number,
    o?: number
  ) => {
    el.style.opacity = (o == null ? k : k * o).toFixed(3);
    el.style.filter = `blur(${((1 - k) * (amt || 14)).toFixed(2)}px)`;
    el.style.transform = `translateY(${((1 - k) * 10 + (dy || 0)).toFixed(2)}px)`;
  };

  const INTRO = 2.6;
  const SPLIT = 0.7;

  function render(t: number, s: number) {
    const grow = eo(p(t, 0.05, 0.85));
    const collapse = eio(p(s, 0.2, 0.32));
    hero!.style.height = `${(1000 * grow - 636 * collapse).toFixed(1)}px`;

    const out = 1 - eio(p(s, 0.015, 0.1));
    const lift = -110 * eio(p(s, 0, 0.12));
    blur(badge!, eo(p(t, 0.4, 0.8)), 14, lift * 1.2, out);
    blur(h1s[0], eo(p(t, 0.55, 1.05)), 14, lift, out);
    blur(h1s[1], eo(p(t, 0.75, 1.25)), 14, lift * 0.9, out);
    blur(h1s[2], eo(p(t, 0.95, 1.45)), 14, lift * 0.8, out);
    blur(cta!, eo(p(t, 1.15, 1.55)), 14, lift * 0.7, out);

    const up = eo(p(t, 0.85, 1.55));
    const climb = eio(p(s, 0.02, 0.13));
    const sink = eio(p(s, 0.17, 0.24));
    crm!.style.transform = `translateY(${(
      140 * (1 - up) -
      140 * climb +
      330 * sink
    ).toFixed(1)}px) scale(${(1 + climb * 0.03).toFixed(4)})`;
    crm!.style.opacity = (up * (1 - p(s, 0.2, 0.25))).toFixed(3);
    scene!.style.transform = `scale(${(1 + 0.04 * climb * (1 - collapse)).toFixed(4)})`;
    hint!.style.opacity = (p(t, 1.5, 2.0) * (1 - p(s, 0, 0.015))).toFixed(3);

    h2!.style.opacity = s > 0.27 ? "1" : "0";
    blur(h2s[0], eo(p(s, 0.28, 0.33)));
    blur(h2s[1], eo(p(s, 0.3, 0.35)));
    const pk = eo(p(s, 0.32, 0.4));
    pic!.style.opacity = pk.toFixed(3);
    pic!.style.filter = `blur(${((1 - pk) * 10).toFixed(2)}px)`;
    panel!.style.opacity = eo(p(s, 0.34, 0.4)).toFixed(3);
    tabs!.style.opacity = eo(p(s, 0.36, 0.42)).toFixed(3);

    const sw = eio(p(s, SPLIT - 0.035, SPLIT + 0.035));
    const ak = eo(p(s, 0.38, 0.44));
    copyA!.style.opacity = (ak * (1 - sw)).toFixed(3);
    copyA!.style.transform = `translateY(${((1 - ak) * 10 - sw * 14).toFixed(1)}px)`;
    copyA!.style.filter = `blur(${((1 - ak) * 6 + sw * 8).toFixed(2)}px)`;
    copyA!.style.pointerEvents = sw > 0.5 ? "none" : "auto";

    copyB!.style.opacity = sw.toFixed(3);
    copyB!.style.transform = `translateY(${((1 - sw) * 14).toFixed(1)}px)`;
    copyB!.style.filter = `blur(${((1 - sw) * 8).toFixed(2)}px)`;
    copyB!.style.pointerEvents = sw <= 0.5 ? "none" : "auto";

    tab0!.classList.toggle("off", sw > 0.5);
    tab1!.classList.toggle("off", sw <= 0.5);

    const gk = eo(p(s, 0.4, 0.47));
    const go = 1 - sw;
    glass!.style.opacity = (gk * go).toFixed(3);
    glass!.style.transform = `translateY(${((1 - gk) * 16).toFixed(1)}px)`;

    ints.forEach((el, i) => {
      const k = eo(p(s, SPLIT + 0.02 + i * 0.02, SPLIT + 0.09 + i * 0.02));
      el.style.opacity = k.toFixed(3);
      el.style.transform = `translateY(${((1 - k) * 14).toFixed(1)}px) scale(${(
        0.96 +
        k * 0.04
      ).toFixed(4)})`;
    });

    bar0!.style.width = `${(p(s, 0.4, SPLIT) * 100).toFixed(2)}%`;
    bar1!.style.width = `${(p(s, SPLIT, 1) * 100).toFixed(2)}%`;
    const rz = `scale(${(1 + 0.04 * p(s, 0.4, 1)).toFixed(4)})`;
    rock!.style.transform = rz;
    rockfg!.style.transform = rz;
  }

  if (navigator.webdriver) {
    root.classList.add("still");
    render(9, 0);
    return () => {};
  }

  const t0 = performance.now();
  let sT = 0;
  let sC = 0;
  let raf = 0;

  const max = () => Math.max(1, scroller.scrollHeight - scroller.clientHeight);
  const tick = (now: number) => {
    const t = (now - t0) / 1000;
    sT = cl(scroller.scrollTop / max());
    sC += (sT - sC) * 0.12;
    if (Math.abs(sT - sC) < 0.0003) sC = sT;
    render(t, sC);
    raf = t < INTRO || sC !== sT ? requestAnimationFrame(tick) : 0;
  };

  const wake = () => {
    if (!raf) raf = requestAnimationFrame(tick);
  };

  scroller.addEventListener("scroll", wake, { passive: true });
  window.addEventListener("resize", wake);

  const go = (s: number) =>
    scroller.scrollTo({ top: s * max(), behavior: "smooth" });
  tab0.onclick = () => go(0.6);
  tab1.onclick = () => go(1);
  raf = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(raf);
    scroller.removeEventListener("scroll", wake);
    window.removeEventListener("resize", wake);
    tab0.onclick = null;
    tab1.onclick = null;
  };
}

export function FlooLandingScroll({ className = "" }: FlooLandingScrollProps) {
  const box = useRef<HTMLDivElement>(null);
  const page = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    const pg = page.current;
    if (!el || !pg) return;

    const fit = () => {
      const z = Math.min(el.clientWidth / W, el.clientHeight / H) || 1;
      const vh = el.clientHeight / z;
      pg.style.zoom = String(z);
      pg.style.height = `${STORY + Math.max(vh, H)}px`;
      pg.style.setProperty("--st", `${Math.max(0, (vh - H) / 2)}px`);
    };

    const ro = new ResizeObserver(fit);
    ro.observe(el);
    fit();
    const stop = run(el, el);
    return () => {
      stop();
      ro.disconnect();
    };
  }, []);

  return (
    <div ref={box} className={`fld ${className}`}>
      <style>{CSS}</style>
      <div
        ref={page}
        className="fld-body"
        dangerouslySetInnerHTML={{ __html: MARKUP }}
      />
    </div>
  );
}

export default FlooLandingScroll;
