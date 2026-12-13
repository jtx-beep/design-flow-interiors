"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { testimonials } from "@/lib/content";

const n = testimonials.length;

/* Decorative bubbles drifting up through the section: [left %, size px, duration s, delay s, filled] */
const floaters: [number, number, number, number, boolean][] = [
  [6, 18, 19, -4, false], [14, 46, 26, -14, true], [29, 12, 17, -9, false], [47, 30, 23, -2, false],
  [58, 14, 18, -12, true], [71, 54, 29, -20, false], [83, 20, 21, -6, true], [93, 34, 25, -16, false],
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const [typing, setTyping] = useState(true);
  const [inView, setInView] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false); // paused while hovered or focused
  const reduce = useRef(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce.current) setPlaying(false);
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    if (sectionRef.current) io.observe(sectionRef.current);
    return () => io.disconnect();
  }, []);

  const go = useCallback((d: number) => {
    setTyping(true);
    setI((v) => (v + d + n) % n);
  }, []);

  // "typing…" shows briefly before each bubble pops in
  useEffect(() => {
    if (!typing || !inView) return;
    const t = setTimeout(() => setTyping(false), reduce.current ? 0 : 900);
    return () => clearTimeout(t);
  }, [typing, inView, i]);

  // moves on by itself every 8 seconds while visible, unless paused
  useEffect(() => {
    if (!playing || held || !inView) return;
    const t = setInterval(() => go(1), 8000);
    return () => clearInterval(t);
  }, [playing, held, inView, go]);

  const t = testimonials[i];
  const round = "inline-flex size-12 cursor-pointer items-center justify-center rounded-full border border-ivory/25 transition-colors hover:bg-ivory hover:text-espresso";

  return (
    <section ref={sectionRef} aria-labelledby="words-title" className="relative overflow-hidden bg-espresso text-ivory"
      onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHeld(false); }}>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {floaters.map(([left, size, dur, del, filled], k) => (
          <span key={k} className={`rise-bubble absolute -bottom-16 rounded-full ${filled ? "bg-ivory/[0.06]" : "border border-ivory/15"}`}
            style={{ left: `${left}%`, width: size, height: size, animationDuration: `${dur}s`, animationDelay: `${del}s` }} />
        ))}
      </div>

      <div className="container-page relative grid gap-12 py-24 sm:py-32 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <div>
          <h2 id="words-title" data-reveal="up" className="display text-[2.6rem] sm:text-6xl">
            In our clients&rsquo;<br /><em>own words</em>
          </h2>
          <p className="mt-5 max-w-xs text-ivory/65">Sample testimonials, written for this demonstration.</p>
          <div className="mt-10 flex items-center gap-3">
            <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className={round}><ArrowLeft size={20} aria-hidden="true" /></button>
            <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className={round}><ArrowRight size={20} aria-hidden="true" /></button>
            <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause testimonials" : "Play testimonials"} className={`${round} ml-2 border-transparent text-ivory/70`}>
              {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
            </button>
          </div>
          <div className="mt-6 flex gap-2">
            {testimonials.map((_, k) => (
              <button key={k} type="button" onClick={() => k !== i && go(k - i)} aria-label={`Show testimonial ${k + 1}`} aria-current={k === i ? "true" : undefined}
                className="flex size-6 cursor-pointer items-center justify-center">
                <span className={`block h-1.5 rounded-full transition-all duration-500 ${k === i ? "w-6 bg-brass" : "w-1.5 bg-ivory/30"}`} />
              </button>
            ))}
          </div>
        </div>

        <div aria-live={playing ? "off" : "polite"} className="flex min-h-[24rem] flex-col justify-center sm:min-h-[26rem]">
          {typing ? (
            <div className="bubble-pop relative inline-flex w-fit items-center gap-2 rounded-[28px] rounded-bl-md bg-ivory px-7 py-6" aria-hidden="true">
              {[0, 1, 2].map((d) => <span key={d} className="typing-dot block size-2.5 rounded-full bg-walnut" style={{ animationDelay: `${d * 160}ms` }} />)}
              <Tail />
            </div>
          ) : (
            <figure key={i} className="bubble-pop">
              <div className="bubble-float">
                <blockquote className="relative rounded-[36px] rounded-bl-md bg-ivory px-7 py-9 text-espresso shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)] sm:px-12 sm:py-12">
                  <svg viewBox="0 0 40 30" className="h-7 w-9 text-brass" aria-hidden="true">
                    <path fill="currentColor" d="M0 30V18C0 7 6 1 16 0l1 4C11 6 8 10 8 15h8v15H0Zm23 0V18c0-11 6-17 16-18l1 4c-6 2-9 6-9 11h8v15H23Z" />
                  </svg>
                  <p className="display mt-5 text-[1.75rem] leading-[1.22] sm:text-[2.5rem]">{t.quote}</p>
                  <Tail />
                </blockquote>
              </div>
              <figcaption className="mt-9 flex items-center gap-4">
                <span aria-hidden="true" className="display flex size-12 items-center justify-center rounded-full bg-brass text-xl text-espresso">{t.detail.charAt(0)}</span>
                <span>
                  <span className="block font-semibold">{t.name}</span>
                  <span className="block text-sm text-ivory/65">{t.detail}</span>
                </span>
                <span className="ml-auto text-sm text-ivory/55">{i + 1} of {n}</span>
              </figcaption>
            </figure>
          )}
        </div>
      </div>
    </section>
  );
}

/** The speech-bubble tail, bottom left. */
function Tail() {
  return (
    <svg viewBox="0 0 26 18" className="absolute -bottom-[15px] left-0 h-[18px] w-[26px] text-ivory" aria-hidden="true">
      <path fill="currentColor" d="M0 18C5 14 8 8 8 0h18C22 9 12 16 0 18Z" />
    </svg>
  );
}
