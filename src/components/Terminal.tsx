import { useEffect, useRef, useState } from 'react';

export function useReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    el.querySelectorAll('.reveal').forEach((node) => observer.observe(node));
    if (el.classList.contains('reveal')) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}

type TerminalLine = {
  text: string;
  prompt?: boolean;
  output?: boolean;
  accent?: boolean;
};

const TERMINAL_LINES: TerminalLine[] = [
  { text: 'whoami', prompt: true },
  { text: 'prince kumar — senior software engineer', output: true },
  { text: 'cat stack.txt', prompt: true },
  { text: 'typescript · node.js · react · aws', output: true },
  { text: './build --career', prompt: true },
  { text: 'shipping reliable platforms since day one ✓', output: true, accent: true },
];

export function Terminal() {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (visibleCount >= TERMINAL_LINES.length) return;
    const delay = TERMINAL_LINES[visibleCount].output ? 350 : 550;
    const timer = setTimeout(() => setVisibleCount((c) => c + 1), delay);
    return () => clearTimeout(timer);
  }, [visibleCount]);

  const done = visibleCount >= TERMINAL_LINES.length;

  return (
    <div className="glass rounded-2xl overflow-hidden shadow-2xl shadow-black/50 w-full max-w-xl">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06] bg-white/[0.02]">
        <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
        <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
        <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-zinc-500">prince — zsh</span>
      </div>
      <div className="p-5 font-mono text-[13px] leading-7 sm:text-sm">
        {TERMINAL_LINES.slice(0, visibleCount).map((line, i) =>
          line.prompt ? (
            <div key={i} className="text-zinc-200">
              <span className="text-emerald-400">~/prince</span>{' '}
              <span className="text-zinc-500">$</span>{' '}
              <span className="text-zinc-100">{line.text}</span>
            </div>
          ) : (
            <div key={i} className={line.accent ? 'text-emerald-300' : 'text-zinc-500'}>
              {line.text}
            </div>
          )
        )}
        <div className="text-zinc-200">
          <span className="text-emerald-400">~/prince</span>{' '}
          <span className="text-zinc-500">$</span>{' '}
          {!done && <span className="caret" />}
        </div>
      </div>
    </div>
  );
}
