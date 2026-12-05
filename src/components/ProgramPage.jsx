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

const TYPE_TONE = {
  Performance: 'text-ted-red',
  Break: 'text-white/60',
};

function typeTone(type) {
  return TYPE_TONE[type] ?? 'text-white/50';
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
        eyebrow="Programme"
        title={
          <>
            The day, from <span className="text-ted-red">doors to curtain.</span>
          </>
        }
        description="Doors at 14:30. Opening remarks at 15:00. The last talk ends at 17:00."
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
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-b border-white/10 pb-5">
          <h2 id="run-of-show" className="text-2xl font-extrabold tracking-tight md:text-3xl">
            Run of show
          </h2>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45">
            Times in CAT
          </p>
        </div>

        <div
          aria-hidden="true"
          className="hidden grid-cols-[130px_minmax(0,1fr)_auto] gap-8 border-b border-white/10 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45 sm:grid"
        >
          <span>Time</span>
          <span>Programme</span>
          <span>Type</span>
        </div>

        <ol>
          {SCHEDULE.map((slot) => (
            <li
              key={`${slot.start}-${slot.title}`}
              className="grid gap-1.5 border-b border-white/10 py-5 sm:grid-cols-[130px_minmax(0,1fr)_auto] sm:items-baseline sm:gap-8 md:py-6"
            >
              <div className="flex items-baseline justify-between gap-4 sm:block">
                <span className="font-mono text-xs tabular-nums text-white/55 md:text-sm">
                  {slot.start}–{slot.end}
                </span>
                <span
                  className={`text-[10px] font-semibold uppercase tracking-[0.18em] sm:hidden ${typeTone(slot.type)}`}
                >
                  {slot.type}
                </span>
              </div>
              <p className="text-base font-semibold text-white md:text-lg">{slot.title}</p>
              <span
                className={`hidden text-[10px] font-semibold uppercase tracking-[0.18em] sm:block ${typeTone(slot.type)}`}
              >
                {slot.type}
              </span>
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
