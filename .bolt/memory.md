# Project memory

## Product intent & audience

- Single-page personal portfolio/resume for Prince Kumar (backend/full-stack engineer, ex-Cimpress), redesigned from a weekday.works profile page.
- Audience: recruiters, hiring managers, and peers; goal is a modern, production-quality profile that keeps a terminal-inspired personality.

## Brand personality & voice

- Terminal/hacker aesthetic but polished and professional, not gimmicky.
- Voice: confident, concise, metric-driven ("hard problem, solved" storytelling); occasional terminal motifs (`whoami`, `[process completed]`) for character.

## Visual design & UX direction

- Dark theme with gradient accents (name highlight), frosted-glass cards, subtle glows.
- Hero: name + gradient accent, live "open to opportunities" pulse badge, animated terminal window with typed commands and blinking caret.
- Career: glowing vertical timeline with role cards (period, tech tags, "current" badge) plus education.
- Results: metric cards with hover lift; stack as icon tiles; principles section; glowing contact CTA card.
- Scroll-triggered fade-in animations; fully responsive phone → desktop.
- No profile photo (original unavailable); hero designed to work without one.

## Decisions, constraints & rationale

- Static profile page — no database or backend persistence needed.
- Kept terminal theme from original site for continuity, elevated via refined typography and motion rather than replacing it.
- Terminal typing animation implemented in-app (React hooks) rather than external libs.

## Open questions & assumptions

- Profile photo: user may supply one to add to the hero — pending.
- Content is a one-time rewrite; whether the user wants this deployed as a live personal site is unknown.
- Whether Prince's metrics/career data needs future editing capability (currently hardcoded).