# Demo video script — FlagPilot (target 2:50, hard limit under 3:00)

The video is two parts joined together: a 22-second teaser (made by Claude with the `brag-slim` approach, from the project's own CSS and font, without loading the live site) and this 2:28 screen-recorded walkthrough. Record after the final deploy. Upload to YouTube (unlisted) or Loom, then paste the link into `docs/SUBMISSION.md` → "Demo video".

## Before you record (5 minutes)

1. Open a **fresh incognito window**. A new visitor ID means Flagsmith assigns a variant live. You may get either copy; both are fine.
2. Open DevTools → Network, filter `flagsmith`, tick "Preserve log". Dock it at the bottom, about a third of the screen.
3. In a second normal window, log in to Flagsmith and open experiment 394 "Onboarding CTA copy". Keep its results and configuration views one click away.
4. Screen 1920×1080, browser zoom 100–110%, notifications off, other tabs closed.
5. Recording the demo on the live site adds your visit (and one conversion) to Flagsmith's live counts. That is after the committed final results; tell me the time you recorded and I'll add one disclosure line to the README.

## Shot list and voiceover

About 345 words of voiceover for the walkthrough (the teaser has music, no voice). Read at a calm pace; cut the lines marked *(optional)* if you run long.

### 1. Bridge from the teaser — 0:00–0:08

**Show:** the landing page, `https://flagpilot-ai.netlify.app`.

> FlagPilot turns a product question into a Flagsmith experiment you can explain. Here is the real thing, end to end.

### 2. Flagsmith decides the variant — 0:08–0:28

**Show:** the button on the landing page, then the Network panel: the `identities` request (200) and the `events` POST (202). Click the POST and show `$flag_exposure`, experiment 394.

> To prove it works end to end, FlagPilot tests itself. This button is a Flagsmith multivariate flag with two copies: "Create your first experiment" and "Launch an experiment in minutes". Flagsmith assigns this anonymous visitor a version, and the app records an exposure only where the button actually renders. No personal data is used as identity.

### 3. Ask a question, get a plan — 0:28–0:46

**Show:** click the button (it opens the copilot). Click the example question under the text box (or type one), optionally fill "What counts as success?", click **Next**.

> Clicking it starts the demo. I ask a product question, and FlagPilot drafts an experiment plan from a deterministic template: no LLM until the real experiment worked.

### 4. Review and approve — 0:46–1:06

**Show:** the review screen: hypothesis, variants, primary metric, diagnostic event. Tick **I reviewed this plan**, click **Approve plan**. Show "Plan approved", then the new `events` POST with `flagpilot_demo_completed` (202).

> I review the hypothesis, the two variants, the primary metric and a diagnostic event. Nothing happens until a human approves. Approving the plan is the conversion: the app sends `flagpilot_demo_completed` only now, only for an exposed visitor, and only once.

### 5. How the experiment was set up — 1:06–1:18

**Show:** click **View experiment status** → `/experiment`: the Flagsmith configuration preview.

> Every privileged step ran through the Flagsmith CLI with its own human approval: create the experiment with the rollout off, start it, then go live at fifty-fifty.

### 6. The experiment in Flagsmith — 1:18–1:50

**Show:** switch to the Flagsmith window. Experiment 394: configuration (flag, metric "Demo completed", 50/50), then the results view and the exposures chart.

> Here it is in Flagsmith: the flag, the metric, a fifty-fifty split, on Flagsmith's managed warehouse. Real traffic was just our own visit, so, as Track 01 allows, we added disclosed simulated traffic: headless browsers drive the real deployed app. Flagsmith assigns each visitor's variant and the app sends the real events. Only the behaviour is planted: control converts thirty percent of the time, benefit copy forty-five.

### 7. The result, honestly — 1:50–2:20

**Show:** back to the app, `/results`: the table and "Verdict: Leading: benefit_copy", "Most traffic in this experiment is simulated", "Results not final yet", "SRM check not available from Flagsmith".

> FlagPilot shows Flagsmith's own numbers, never its own. Benefit copy: 38.8 percent against 24.8. Lift plus 56.8 percent, interval plus 12 to plus 102, chance to win 99.3. By our pre-registered rule, benefit copy is leading. *(optional)* Along the way we found a bug in our own script that dropped events; we fixed it, verified the counts matched exactly, and disclosed it in the README.
>
> So the pipeline detected a planted lift. It is not a claim about what real users prefer.

### 8. Close — 2:20–2:28

**Show:** the GitHub README, scrolled to "How FlagPilot uses Flagsmith".

> Feature flags, experimentation, the CLI and the API, all on Flagsmith Cloud. The code, setup steps and every amendment are in the repo. Thanks for watching.

## After recording

1. Check the walkthrough is about 2:30 or less and the audio is clear.
2. Send me the recording file (MP4 or MKV) and the time you recorded. I'll join the teaser in front with ffmpeg and check the total is under 3:00.
3. Upload the joined video unlisted; open the link in a private window to confirm it plays.
4. Send me the link; I'll fill `docs/SUBMISSION.md` and add the README disclosure line.
