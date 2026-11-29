# Phase 4 Report — FlagPilot (2026-11-28 to 2026-11-29)

**Status: done.** Submitted on 2026-11-29 at 22:14 IST, after the 20:00 IST deadline (our target was 14:00 IST). The form still accepted it and shows "SUBMITTED".

Phase 3 ended with the final results committed and live (`839f661`), the exposure-flush fix (`29dba33`) and its docs (`d04578a`, `9a060b5`). See `docs/PHASE_3_REPORT.md`.

## Checklist (from `docs/END_TO_END_PLAN.md`, Phase 4)

| Item | State |
|---|---|
| Deploy frontend | Done. Live at https://flagpilot-ai.netlify.app (Netlify builds `master`). |
| Finalize README and architecture | Done in Phase 3 (Setup, Flagsmith section, amendments, "As built" notes). |
| Dark-first visual pass | Done. Live since 16:31 UTC (`2357294`). |
| Remove secrets and dev-only data | Done. Final sweep (below): no secrets in the tree, the 55-commit history or the live bundle. |
| Clean-browser test, public repo and deploy check | Done. Repo public, GitHub `master` matches local, all links and routes return 200, security headers present. |
| Genuine screenshots (Flagsmith dashboard) | Skipped. The field is optional; none were submitted. |
| 2–3 minute demo video | Done. 2:35, published by the owner: https://www.youtube.com/watch?v=-kmmXSVsz98 (below). |
| Submission form | Done. Filled from `docs/SUBMISSION.md` in the owner's signed-in browser and submitted after the owner's yes. |

## Redesign brief review (2026-11-28)

The owner shared a redesign brief ("FlagPilot AI Website Upgrade" master prompt). Checked against `CLAUDE.md` and the running experiment, it conflicted on:
- **The experiment:** it named a different flag (`flagpilot_primary_cta_copy`), different copy and the CTA click as the primary metric. Adopting it would have meant a new flag, metric and experiment (each needing approval), new traffic, and dropping the pre-registered hypothesis after seeing results.
- **The name:** it kept "FlagPilot AI"; the owner had asked for "FlagPilot".
- **A design spec** (`docs/02_UI_UX_DESIGN_SPEC.md`) that does not exist, and a new animation dependency.

**Owner's decisions:** keep the experiment, keep "FlagPilot", do a dark-first visual pass only, no spec.

## Dark-first visual pass

**Scope:** theme tokens only. Dark by default with a blue-leaning ink canvas and a restrained indigo accent used only on primary actions and focus rings; reduced-motion rule; tabular figures in the results table; page title "FlagPilot". No new dependencies, no layout or copy change, and no change to the CTA's text, flag, events or identity.

**Process:** workflow — before screenshots (local server, empty Flagsmith key), a failing contrast test first (`theme.test.ts`: dark class, title, WCAG 4.5:1 text pairs and 3:1 focus ring), implementation, full gate, after screenshots, then a design review and an accessibility review (Sonnet), with a fix round if needed.

**Result:**
- **Files:** `apps/web/index.html` (dark class, `color-scheme` meta, title "FlagPilot"), `apps/web/src/index.css` (new `.dark` tokens and the reduced-motion rule), `ResultsPage.tsx` (`tabular-nums` on table cells), new `apps/web/src/theme.test.ts`.
- **Test first:** the new test failed on the html and title assertions before the change. The old neutral dark tokens already passed contrast. No lightness nudges were needed.
- **Gate:** vitest 273 tests in 21 files, lint exit 0 (same 5 warnings), build passes, e2e 3 passed.
- **Screenshots:** 10 before and 10 after (5 screens at 1280 and 375 px), kept in the session scratchpad, not the repo.
- **Reviews (Sonnet):** design approved, accessibility approved, 0 critical or important. The accessibility reviewer re-derived the contrast math independently: ring on background 6.95:1, destructive text 6.61:1, focus outline at 50% 3.98:1. Parked minors: the unchecked checkbox border is faint (3.24:1, passes 3:1); the test does not cover destructive text (passes today); the results table's last column scrolls inside its region at desktop width (as before).
- **Widened results page** (owner's OK): `max-w-2xl` → `max-w-4xl` on `/results`, so all seven columns fit at desktop width; gate re-run: vitest 273/273, lint exit 0, build, e2e 3/3.
- **Commit and deploy:** `2357294`, live at 2026-11-28 16:31 UTC; the live bundle matched the local build. Live check at 1280 px: `<html class="dark">`, title "FlagPilot", the table shows all seven columns without scrolling, verdict "Leading: benefit_copy", 0 console errors. Disclosed in a README amendment.

**Effect on the experiment:** the restyle reaches both versions equally and lands after the final results; it is disclosed in the README amendment "visual restyle".

## Final sweep (2026-11-29)

Read-only workflow (security, docs and public-state reviewers), plus two checks run by the main session because the security reviewer has no shell.
- **Secrets:** none in the working tree, the full history (55 commits) or the live bundle. The only `ser.`-shaped matches are code identifiers and a dummy test value. The only env files ever committed are the empty `.env.example` files. The live bundle holds only the public client key.
- **Live site:** CSP `frame-ancestors 'none'`, `X-Frame-Options DENY`, `nosniff`, strict `Referrer-Policy`, HSTS. All routes and external links return 200.
- **Fixed after the sweep:**
  - `/results` showed the verdict without saying the traffic was simulated, which the Phase 3 report requires. It now says "Most traffic in this experiment is simulated (disclosed in the README). It is not evidence about real users." Test first (failed, then passed); gate: vitest 273/273, lint exit 0, tsc exit 0, build passes, e2e 3/3 (`644b758`).
  - Stale lines in this report and in `docs/DEMO_SCRIPT.md`; the README documentation list; `.gitignore` gained `.superpowers/` and `.playwright-mcp/`; the GitHub repo got a description and homepage link.
- **Left as is (owner's call):** the owner's first name in the roles tables of `docs/END_TO_END_PLAN.md` and `docs/PHASE_1_SETUP.md`.

## Demo video

- **Script:** `docs/DEMO_SCRIPT.md`, 8 shots matching `docs/TESTING_DEMO_SUBMISSION.md`, checked against the app's real labels and flow.
- **Format (owner's choice):** a 22-second teaser plus a 2:28 walkthrough, about 2:50 in total (form limit: under 3:00).
- **Teaser:** built by Claude following the `brag-slim` instructions from `latent-spaces/brag` (MIT). The single `SKILL.md` was read in full first and treated as third-party instructions; nothing was installed. It uses tools already on the machine (ffmpeg 9.0.1, Playwright's Chromium). Output goes to the scratchpad, not the repo. Any result shown in it is labelled as simulated traffic, or results are left out.
- **Teaser (done):** 22.0 s, 1920×1080, 30 fps, 660 frames, synthesized music (120 BPM, peak −3.1 dB, no voice). Six scenes: the question typed into the real copilot box; "Plan an experiment. Flagsmith runs it." for product teams; the plan approved; Flagsmith assigning each copy to a visitor (placeholder IDs `fp_xxxx`); Flagsmith's final numbers beside a "Simulated traffic — not evidence about real users" badge; the URL. Built from the project's own compiled CSS and font, without loading the live site or running the app; nothing installed. A Sonnet critic found 2 important issues (URL on screen too briefly, no audience named), fixed and re-checked. Files stay in the session scratchpad.
- **Final video (done):** made and published by the owner, public on YouTube (link above). The local file runs 2:35 (154.9 s), 1920×1080, 30 fps, under the 3:00 limit. Every app frame shows "Local build · Flagsmith off · no events sent", so the recording added nothing to Flagsmith's counts and needs no README disclosure line. Frames sampled every 8 s show no keys or secrets, and the results shown carry the "Simulated traffic" label.

## Remaining owner actions

1. ~~Record the walkthrough~~ Done (owner's video, above).
2. ~~Flagsmith screenshots~~ Skipped (optional field).
3. ~~Submit the form~~ Done, 2026-11-29 22:14 IST.
4. ~~Delete the untracked root `MODEL_ROUTING.md` and `SKILL.md`~~ Done.
5. Optional: delete the `phase-3` branch on GitHub.

## Risks

1. **Time:** we missed the 14:00 IST target and the 20:00 IST deadline. The form accepted the entry at 22:14 IST; whether the judges count a late entry is up to them.
2. **Late changes:** the dark pass changes every page's look after the final results. It is disclosed, applies to both versions equally, and is gated by tests, e2e and two reviews.
3. **Recording on the live site:** did not apply. The video was recorded on a local build with Flagsmith off.

## Agents and models

| Role | Agent | Model |
|---|---|---|
| Dark pass implementer and fix round | `feature-implementer` | claude-sonnet-5-5 (set in workflow) |
| Dark pass design and accessibility reviews | workflow subagent | claude-sonnet-5-5 (set in workflow) |
| Teaser builder, critic, fix and re-check | workflow subagent | claude-sonnet-5-5 (set in workflow) |
| Coordination, brief review, script, report | main session | claude-opus-5-5 |
| Video check, form fill and submit | main session | claude-opus-5-5 |
