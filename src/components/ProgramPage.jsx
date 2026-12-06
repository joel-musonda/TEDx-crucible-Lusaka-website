import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import PageHero from './PageHero';

const SCHEDULE = [
  { start: '14:30', end: '15:00', title: 'Arrival and registrations', type: 'Registration' },
  { start: '15:00', end: '15:10', title: 'Opening remarks', type: 'Welcome' },
  { start: '15:10', end: '15:20', title: 'Speaker 1', type: 'Talk' },
  { start: '15:20', end: '15:30', title: 'Speaker 2', type: 'Talk' },
  { start: '15:30', end: '15:40', title: 'Speaker 3', type: 'Talk' },
  { start: '15:40', end: '15:50', title: 'Speaker 4', type: 'Talk' },
  { start: '15:50', end: '16:00', title: 'Crucible Choir', type: 'Performance' },
  { start: '16:00', end: '16:10', title: 'Speaker 5', type: 'Talk' },
  { start: '16:10', end: '16:20', title: 'Break', type: 'Break' },
  { start: '16:20', end: '16:30', title: 'Speaker 6', type: 'Talk' },
  { start: '16:30', end: '16:40', title: 'Speaker 7', type: 'Talk' },
  { start: '16:40', end: '16:50', title: 'Speaker 8', type: 'Talk' },
  { start: '16:50', end: '17:00', title: 'Speaker 9', type: 'Talk' },
];

const PRACTICAL = [
  {
    term: 'Doors',
    detail: 'Registration opens at 14:30, half an hour before the opening remarks.',
  },
  {
    term: 'Format',
    detail:
      'Each talk runs ten minutes. The Crucible Choir performs at 15:50, with a break at 16:10.',
  },
  {
    term: 'Venue',
    detail: 'Crucible Lusaka, Lusaka, Zambia.',
  },
];

const DAY_FACTS = [
  { label: 'Date', value: 'Sat 12 Dec' },
  { label: 'Doors open', value: '14:30' },
  { label: 'Talks', value: `${SCHEDULE.filter((slot) => slot.type === 'Talk').length} talks` },
  { label: 'Curtain', value: '17:00' },
];

const TYPE_STYLES = {
  Talk: 'border-ted-red/40 bg-ted-red/10 text-ted-red',
  Performance: 'border-ted-red bg-ted-red text-white',
  Break: 'border-white/15 bg-white/5 text-white/50',
};

function TypeBadge({ type }) {
  const tone = TYPE_STYLES[type] ?? 'border-white/20 bg-white/5 text-white/60';

  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] ${tone}`}
    >
      {type}
    </span>
  );
}

function ArrowIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2.5}
      stroke="currentColor"
      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
    </svg>
  );
}

export default function ProgramPage({ onViewSpeakers, onViewContact }) {
  const reduceMotion = useReducedMotion();
  const reveal = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-80px' },
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-ted-red selection:text-white">
      <PageHero
        eyebrow="Programme of the day"
        title={
          <>
            The full day, <span className="text-ted-red">hour by hour.</span>
          </>
        }
        description="Doors at 14:30. Opening remarks at 15:00. The last talk ends at 17:00. Everything on the day, in order, so you can plan your afternoon."
        actions={
          <>
            <button
              type="button"
              onClick={onViewSpeakers}
              className="group inline-flex items-center justify-center gap-2 rounded-none bg-ted-red px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-ted-red-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ted-red"
            >
              Meet the speakers
              <ArrowIcon />
            </button>
            <button
              type="button"
              onClick={onViewContact}
              className="inline-flex items-center justify-center gap-2 rounded-none border border-white/25 px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ted-red"
            >
              Plan your visit
            </button>
          </>
        }
        meta={
          <>
            <span>12 December 2026</span>
            <span>14:30 – 17:00</span>
            <span>Crucible Lusaka</span>
          </>
        }
      />

      <motion.section
        {...reveal}
        aria-labelledby="run-of-show"
        className="mx-auto max-w-7xl px-6 pb-20 pt-16 md:px-12 md:pt-24 lg:px-16"
      >
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3 border-b border-white/10 pb-6">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-ted-red">
              Run of show
            </p>
            <h2
              id="run-of-show"
              className="mt-3 text-3xl font-black tracking-tight md:text-4xl"
            >
              Programme of the day
            </h2>
          </div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45">
            Saturday 12 December 2026 · Times in CAT
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-4">
          {DAY_FACTS.map((fact) => (
            <div key={fact.label} className="bg-black px-5 py-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">
                {fact.label}
              </p>
              <p className="mt-1 text-lg font-bold tabular-nums text-white">{fact.value}</p>
            </div>
          ))}
        </div>

        <ol className="mt-4 space-y-2">
          {SCHEDULE.map((slot) => (
            <li
              key={`${slot.start}-${slot.title}`}
              className="group relative overflow-hidden rounded-xl border border-white/10 bg-zinc-950/60 transition-colors hover:border-white/25 hover:bg-zinc-900/60"
            >
              <div className="flex items-center gap-4 px-4 py-4 sm:gap-6 sm:px-6">
                <div className="w-[92px] shrink-0 sm:w-[120px]">
                  <p className="font-mono text-sm tabular-nums text-white">{slot.start}</p>
                  <p className="font-mono text-[11px] tabular-nums text-white/40">{slot.end}</p>
                </div>
                <span aria-hidden="true" className="h-9 w-px bg-white/10" />
                <p className="min-w-0 flex-1 text-sm font-semibold text-white sm:text-base">
                  {slot.title}
                </p>
                <TypeBadge type={slot.type} />
              </div>
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-ted-red transition-transform duration-300 group-hover:scale-y-100"
              />
            </li>
          ))}
        </ol>
      </motion.section>

      <motion.section
        {...reveal}
        aria-labelledby="before-you-come"
        className="mx-auto grid max-w-7xl gap-10 border-t border-white/10 px-6 py-16 md:px-12 md:py-24 lg:grid-cols-12 lg:items-start lg:gap-16 lg:px-16"
      >
        <div className="lg:col-span-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-ted-red">Practical</p>
          <h2
            id="before-you-come"
            className="mt-4 text-3xl font-black tracking-tight text-balance md:text-4xl"
          >
            Before you come.
          </h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-white/60 md:text-base">
            One afternoon, one stage. Arrive early enough to settle in before the opening
            remarks.
          </p>
        </div>

        <div className="lg:col-span-7">
          <dl className="border-t border-white/10">
            {PRACTICAL.map((item) => (
              <div
                key={item.term}
                className="grid gap-1 border-b border-white/10 py-5 sm:grid-cols-[140px_1fr] sm:gap-8"
              >
                <dt className="text-sm font-semibold text-white">{item.term}</dt>
                <dd className="text-sm leading-relaxed text-white/55">{item.detail}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-white/60">Questions about the day?</p>
            <button
              type="button"
              onClick={onViewContact}
              className="group inline-flex items-center gap-2 self-start py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-white transition-colors hover:text-ted-red sm:self-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ted-red"
            >
              Contact the team
              <ArrowIcon />
            </button>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
