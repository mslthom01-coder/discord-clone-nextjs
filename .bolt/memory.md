# Project memory

## Product intent & audience

- App name: `discord-clone` (from package.json name in build logs) — likely a Discord-style chat/communication platform clone
- Uses Clerk for authentication (`@clerk/nextjs`)

## Brand personality & voice

- Not yet inferred from current context

## Visual design & UX direction

- Not yet inferred from current context

## Decisions, constraints & rationale

- Next.js version was bumped from 13.5.4 to a newer version to resolve peer dependency conflict with `@clerk/nextjs@4.31.8`
- Custom deployment configuration: publish path `out`, build command `npx next build`
- Deployment environment uses Node v24.22.3 (npm v11.19.1)
- Next.js 13.5.7+ is the minimum compatible with the current Clerk version range (`^4.25.3`)

## Open questions & assumptions

- Current Next.js version has a known security advisory — future upgrade to a newer Next.js/Clerk combination recommended as a follow-up
- Exact bumped Next.js version not confirmed in this turn — should be verified in package.json
- No `.bolt/prompt` file exists yet; no explicit user instructions captured