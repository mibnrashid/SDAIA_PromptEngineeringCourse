# Prompt Engineering & Responsible AI Use — SDAIA Academy

Everything for the five-day **Prompt Engineering & Responsible AI Use** course: slide decks (English + Arabic), interactive browser activities, teaching notes, and the sample project files used in the Day 3–4 labs.

**Live site → https://mibnrashid.github.io/SDAIA_PromptEngineeringCourse**

Instructor: **Musa Ibn Rashid**

---

## Start here

**If you're a student**, open the live site above. Take the **pre-test** first, then work through the activities as each day introduces them. Nothing to install, nothing to sign up for — everything runs in your browser and your scores stay on your own device.

**If you're teaching this**, the running order for each day is:

1. Open the day's `.pptx` (or the Arabic deck) and present.
2. Keep that day's **Glance Sheet** open beside you — every bullet is a line you can say as-is.
3. Send the room to the live site when a slide calls for an activity.
4. Days 3–4: hand out `sampleFiles/` and run the build lab.

---

## The five days

| Day | Deck | Theme |
|-----|------|-------|
| 1 | `Day1_Understand_and_Delegate.pptx` | Understand & Delegate — what should be handed to AI at all |
| 2 | `Day2_Describe_and_Discern.pptx` | Describe & Discern — how to ask, and how to check the answer |
| 3 | `Day3_Build_with_Context.pptx` | Build with Context — spec files, project context, building something real |
| 4 | `Day4_Work_with_Agents.pptx` | Work with Agents — agentic tools, autonomy, prompt injection |
| 5 | `Day5_Practice_Diligence_and_Ship.pptx` | Practice Diligence & Ship — data handling, responsible use, shipping |

The decks are PowerPoint files at the repo root. The same five days exist as a browsable Arabic deck (see below).

---

## Repo structure

```
index.html                     landing page — activity grid + your saved scores
activities/                    the interactive activities (all content baked in)
  pretest.html                 15-question pre-test covering the whole course
  delegation-sort.html         Day 1 · Delegation Card Sort
  risk-radar.html              Day 1 · Risk Radar
  rice-builder.html            Day 2 · RICE Prompt Builder
  spot-hallucination.html      Day 2 · Spot the Hallucination
  injection-playground.html    Day 4 · Prompt Injection Playground
  data-classifier.html         Day 5 · Data Classifier

css/style.css                  shared design system
js/common.js                   shared engine — activity list, scoring, sorter, live-AI, settings
assets/                        SDAIA + Academy logos, favicon

Day1..Day5_*.pptx              the English slide decks

arabicContent_md/              Arabic (RTL) version of all five days as a web deck
  index.html                   open this to present in Arabic — live at
                               .../SDAIA_PromptEngineeringCourse/arabicContent_md/
  slides/day-01.js … day-05.js one file per day — slide content lives here
  assets/                      deck CSS/JS/images

teachingNotes_md/              instructor material, two files per day
  DayN_Teaching_Notes.md       deep slide-by-slide notes: the one idea per slide,
                               background depth, lines that work out loud, likely questions
  DayN_Glance_Sheet.md         the say-it-as-is version — glance, say, move on

sampleFiles/                   the "Khawarizm" sample project used in the Day 3–4 labs
  CLAUDE.md                    project context file an AI coding tool reads automatically
  DATA_SPEC.md                 synthetic dataset spec
  ENGINE_SPEC.md               engine/pipeline spec
  PROMPTS.md                   the numbered prompts to run, in order
```

---

## The activities

Each page has its own on-screen instructions. In short:

0. **Pre-test** — 15 quick questions across the whole course. Best taken before Day 1.
1. **Delegation Card Sort** *(Day 1)* — Drag ~18 tasks onto the delegation ladder (Suggest → Draft → Act with approval → Bounded autonomy) or into "Never delegate." Tests judgment about how much freedom to give AI. *Drag or tap-place every task, then press "Check my sort."*
2. **Risk Radar** *(Day 1)* — Drop scenarios into an impact × reversibility grid. Finds the safe corner and the human-only corner. *Place all cards, press "Check my radar."*
3. **RICE Prompt Builder** *(Day 2)* — Fill Role / Instructions / Context / Expectation; the prompt assembles live with a strength meter and tips. Copy it out, or run it in live AI. *Type into the fields, watch the meter, press "Score this prompt."*
4. **Spot the Hallucination** *(Day 2)* — Five confident AI answers, each with fabricated claims. Click the parts you don't trust, then check. *Click suspect phrases, press "Check this answer," repeat through all five.*
5. **Prompt Injection Playground** *(Day 4)* — An agent processes content containing a hidden instruction. Run it undefended to watch it get hijacked, then switch on defenses until the attack fails. *Press "Run agent," then toggle defenses and run again for all three scenarios.*
6. **Data Classifier** *(Day 5)* — Sort real data items into Public / Internal / Confidential / Never. *Place all items, press "Check my sort."*

Scores are saved **in the browser only** (localStorage) and totalled on the landing page. There's a "Reset my scores" button there.

---

## Optional: Live AI mode

Activities 3, 4, and 5 have optional buttons that call a real model (Google AI Studio / Gemini) for a fresh example. **Everything works fully without this** using built-in content — live mode is a bonus.

To enable it, click **⚙ Live AI** in the top bar and paste a Google AI Studio API key.

**Key safety — please read:**
- The key is stored **only in your browser** (localStorage). It is **never** written into these files. **Do not commit an API key to the repo.**
- Because calls are made from the browser, the key is visible in your own browser's network tab. For a classroom, **use a key with a low quota/spending limit**.
- Calls are **length-capped and cached** (identical requests don't re-call), and there's a live-call counter in the settings dialog — but every new call uses your quota. It's designed to be gentle on your balance, not free.
- You can change the model name in the same dialog if needed (a "flash" model is cheapest).

To remove the key from a shared machine, open ⚙ Live AI and press **Clear key**.

---

## Running it locally

No build step, no backend, no accounts — plain HTML/CSS/JavaScript that runs offline and hosts free on GitHub Pages.

```bash
git clone https://github.com/mibnrashid/SDAIA_PromptEngineeringCourse.git
cd SDAIA_PromptEngineeringCourse
python -m http.server 8000     # then open http://localhost:8000
```

Opening `index.html` directly from disk also works for most activities; a local server is just safer.

## Editing the content

- **An activity's questions or cards** — open its `.html` file in [activities/](activities/); the content is plain data arrays near the bottom of the file.
- **The activity list on the landing page** — `Hub.ACTIVITIES` at the top of [js/common.js](js/common.js).
- **Arabic slides** — one JS file per day in [arabicContent_md/slides/](arabicContent_md/slides/).
- **Look and feel** — [css/style.css](css/style.css) for the activities, `arabicContent_md/assets/css/deck.css` for the Arabic deck.
