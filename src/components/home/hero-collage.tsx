'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

type Mode = 'all' | 'modern' | 'vintage';

interface Photo {
  src: string;
  label: string;
}

const photo = (name: string, label: string): Photo => ({ src: `/images/hero/${name}.jpg`, label });

const tech = photo('modern-tech', 'Headphones & Smartwatch');
const laptop = photo('modern-laptop', 'Ultrabook & Keyboard');
const essentials = photo('modern-essentials', 'Smartphone, Earbuds & Sneaker');
const vr = photo('modern-vr-headset', 'VR Headset');
const speaker = photo('modern-audio-speaker', 'Wireless Speaker');
const drone = photo('modern-drone', 'Camera Drone');
const console_ = photo('modern-handheld-console', 'Handheld Console');
const glasses = photo('modern-smart-glasses', 'Smart Glasses');
const actionCam = photo('modern-action-cam', 'Action Camera');
const furniture = photo('vintage-furniture', 'Walnut Lounge Chair');
const audio = photo('vintage-audio', 'Turntable & Headphones');
const camera = photo('vintage-camera', 'Film SLR Camera');
const books = photo('vintage-books', 'Stoneware & Books');
const watch = photo('vintage-watch', 'Vintage Watch & Leather');
const fashion = photo('vintage-fashion', 'Trench Coat & Boots');

/** Photos for each of the three slots. "All" mixes both collections. */
const sets: Record<Mode, [Photo[], Photo[], Photo[]]> = {
  modern: [
    [vr, speaker, tech],
    [drone, console_, laptop],
    [glasses, actionCam, essentials],
  ],
  vintage: [
    [furniture, audio],
    [camera, books],
    [watch, fashion],
  ],
  // Modern gadgets lead, then each slot alternates vintage, modern, vintage and loops.
  all: [
    [vr, furniture, speaker, audio],
    [drone, camera, console_, books],
    [glasses, watch, actionCam, fashion],
  ],
};

/** Each slot changes on its own beat so the collage never moves all at once. */
const INTERVALS = [4500, 5500, 6500];

const modes: { value: Mode; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'modern', label: 'Modern' },
  { value: 'vintage', label: 'Vintage' },
];

interface SlotProps {
  photos: Photo[];
  index: number;
  className: string;
  sizes: string;
  priority?: boolean;
  instant: boolean;
}

function Slot({ photos, index, className, sizes, priority, instant }: SlotProps) {
  const current = photos[index] ?? photos[0];

  return (
    <div className={cn('relative overflow-hidden border border-line bg-subtle', className)}>
      {photos.map((item, position) => (
        <motion.div
          key={item.src}
          className="absolute inset-0"
          initial={false}
          animate={{ opacity: position === index ? 1 : 0 }}
          transition={{ duration: instant ? 0 : 0.9, ease: 'easeInOut' }}
          aria-hidden={position !== index}
        >
          <Image
            src={item.src}
            alt={item.label}
            fill
            sizes={sizes}
            priority={priority && position === 0}
            className="object-cover"
          />
        </motion.div>
      ))}

      <div className="pointer-events-none absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={current?.label}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: instant ? 0 : 0.3 }}
            className="block truncate rounded-full border border-line bg-surface/90 px-3 py-1.5 text-[11px] font-medium text-ink backdrop-blur sm:text-xs"
          >
            {current?.label}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}

/** Arch plus stacked bento collage with a Modern, Vintage and All switcher. */
export function HeroCollage() {
  const reduceMotion = useReducedMotion();
  const [mode, setMode] = useState<Mode>('all');
  const [indexes, setIndexes] = useState([0, 0, 0]);
  const [paused, setPaused] = useState(false);

  const [slot1, slot2, slot3] = sets[mode];

  useEffect(() => {
    if (reduceMotion || paused) return;

    const timers = sets[mode].map((photos, slot) =>
      photos.length > 1
        ? window.setInterval(() => {
            setIndexes((current) =>
              current.map((value, position) =>
                position === slot ? (value + 1) % photos.length : value,
              ),
            );
          }, INTERVALS[slot])
        : undefined,
    );

    return () => timers.forEach((timer) => timer && window.clearInterval(timer));
  }, [mode, paused, reduceMotion]);

  function changeMode(next: Mode) {
    setMode(next);
    setIndexes([0, 0, 0]);
  }

  const instant = Boolean(reduceMotion);

  return (
    <div>
      <div className="mb-4 flex justify-center lg:justify-end">
        <div
          role="group"
          aria-label="Photo collection"
          className="inline-flex gap-0.5 rounded-full border border-line bg-surface p-1"
        >
          {modes.map((item) => (
            <button
              key={item.value}
              type="button"
              aria-pressed={mode === item.value}
              onClick={() => changeMode(item.value)}
              className={cn(
                'h-8 rounded-full px-4 text-xs font-medium transition-colors',
                mode === item.value
                  ? 'bg-primary text-primary-fg'
                  : 'text-muted hover:bg-subtle hover:text-ink',
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div
        className="grid h-[26rem] grid-cols-[1.1fr_1fr] grid-rows-2 gap-3 sm:h-[32rem] lg:h-[35rem]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <Slot
          photos={slot1}
          index={indexes[0] ?? 0}
          className="row-span-2 rounded-t-full rounded-b-2xl"
          sizes="(min-width: 1024px) 24vw, 50vw"
          priority
          instant={instant}
        />
        <Slot
          photos={slot2}
          index={indexes[1] ?? 0}
          className="rounded-2xl"
          sizes="(min-width: 1024px) 22vw, 45vw"
          priority
          instant={instant}
        />
        <Slot
          photos={slot3}
          index={indexes[2] ?? 0}
          className="rounded-2xl"
          sizes="(min-width: 1024px) 22vw, 45vw"
          priority
          instant={instant}
        />
      </div>
    </div>
  );
}
