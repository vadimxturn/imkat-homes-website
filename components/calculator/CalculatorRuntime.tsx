'use client';
// Runs every cost calculator on the page (markup: lib/calculator/markup.ts): the - and + buttons, the slider
// (mouse, touch and arrow keys), the size buttons and the county list. One set of listeners on the document, so a
// calculator that appears later works too. Replaces the jQuery code of the WordPress plugin.
import { useEffect } from 'react';
import { estimate, MAX_SIZE, MIN_SIZE, sliderPercent, snapSize, STEP, usd } from '@/lib/calculator/pricing';
import './calculator.css';

const ROOT = '[data-adu-calc]';

function setText(root: Element, selector: string, text: string): void {
  const el = root.querySelector(selector);
  if (el) el.textContent = text;
}

/** Shows a calculator at a size: number, slider, pressed button and prices */
function show(root: HTMLElement, size: number): void {
  root.dataset.size = String(size);
  const at = `${sliderPercent(size)}%`;
  root.querySelector<HTMLElement>('.adu_slider_fill')?.style.setProperty('width', at);
  root.querySelector<HTMLElement>('.adu_slider_thumb')?.style.setProperty('left', at);
  root.querySelector('.adu_custom_slider')?.setAttribute('aria-valuenow', String(size));
  setText(root, '.adu_size_val_text', String(size));
  root.querySelectorAll<HTMLElement>('.adu_pill').forEach((pill) => {
    const on = Number(pill.dataset.size) === size;
    pill.classList.toggle('active', on);
    pill.setAttribute('aria-pressed', String(on));
  });
  const county = root.querySelector<HTMLSelectElement>('.adu_county_check');
  const markup = Number(county?.selectedOptions[0]?.dataset.markup ?? 0);
  const price = estimate(size, markup);
  setText(root, '.adu_total_price_text', usd(price.total));
  setText(root, '.adu_range_low_text', usd(price.low));
  setText(root, '.adu_range_high_text', usd(price.high));
  setText(root, '.adu_monthly_price_text', usd(price.monthly));
}

const sizeOf = (root: HTMLElement): number => Number(root.dataset.size) || 600;

function sizeAt(slider: Element, clientX: number): number {
  const box = slider.getBoundingClientRect();
  const part = box.width > 0 ? Math.min(1, Math.max(0, (clientX - box.left) / box.width)) : 0;
  return snapSize(MIN_SIZE + part * (MAX_SIZE - MIN_SIZE));
}

export default function CalculatorRuntime() {
  useEffect(() => {
    let dragging: { root: HTMLElement; slider: Element } | null = null;
    const rootOf = (t: EventTarget | null) => (t instanceof Element ? t.closest<HTMLElement>(ROOT) : null);

    const onClick = (e: MouseEvent) => {
      const root = rootOf(e.target);
      if (!root) return;
      const step = (e.target as Element).closest<HTMLElement>('[data-step]');
      const pill = (e.target as Element).closest<HTMLElement>('.adu_pill');
      if (step) show(root, snapSize(sizeOf(root) + Number(step.dataset.step) * STEP));
      else if (pill) show(root, Number(pill.dataset.size));
    };
    const onChange = (e: Event) => {
      const root = rootOf(e.target);
      if (root && (e.target as Element).matches('.adu_county_check')) show(root, sizeOf(root));
    };
    const onDown = (e: PointerEvent) => {
      const root = rootOf(e.target);
      const slider = (e.target as Element).closest?.('.adu_custom_slider');
      if (!root || !slider) return;
      e.preventDefault();
      dragging = { root, slider };
      show(root, sizeAt(slider, e.clientX));
    };
    const onMove = (e: PointerEvent) => {
      if (dragging) show(dragging.root, sizeAt(dragging.slider, e.clientX));
    };
    const onUp = () => {
      dragging = null;
    };
    const onKey = (e: KeyboardEvent) => {
      const root = rootOf(e.target);
      if (!root || !(e.target as Element).matches('.adu_custom_slider')) return;
      const by = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[e.key];
      const to = e.key === 'Home' ? MIN_SIZE : e.key === 'End' ? MAX_SIZE : by ? snapSize(sizeOf(root) + by * STEP) : undefined;
      if (to === undefined) return;
      e.preventDefault();
      show(root, to);
    };

    document.addEventListener('click', onClick);
    document.addEventListener('change', onChange);
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('pointermove', onMove);
    document.addEventListener('pointerup', onUp);
    document.addEventListener('pointercancel', onUp);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('change', onChange);
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerup', onUp);
      document.removeEventListener('pointercancel', onUp);
      document.removeEventListener('keydown', onKey);
    };
  }, []);
  return null;
}
