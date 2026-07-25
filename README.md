# SDAIA Academy — Workshop Hub

Six interactive, browser-based activities for the **Prompt Engineering & Responsible AI Use** course. No build step, no backend, no accounts — plain HTML/CSS/JavaScript that runs offline and hosts free on GitHub Pages.

Instructor: **Musa Ibn Rashid**

---

## Quick start (test it locally)

Just **double-click `index.html`** — everything runs straight from the file, no server needed. Click into any activity and try it.

## Put it online (GitHub Pages)

1. Create a new repository and upload **all these files, keeping the folder structure** (`index.html` must sit at the repo root).
2. In the repo: **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Pick your **main** branch and the **/ (root)** folder. **Save**.
5. Wait ~1 minute. Your live link appears at the top of the Pages settings — something like `https://<you>.github.io/<repo>/`.

Share that link with participants. Any device with a browser works.

> After it's live, paste your six activity URLs into the course decks where they say `[ link added later ]`.

---

## The six activities

Each page has its own on-screen instructions. In short:

1. **Delegation Card Sort** *(Day 1)* — Drag ~18 tasks onto the delegation ladder (Suggest → Draft → Act with approval → Bounded autonomy) or into "Never delegate." Tests judgment about how much freedom to give AI. *Start: open the page, drag or tap-place every task, press "Check my sort."*
2. **Risk Radar** *(Day 1)* — Drop scenarios into an impact × reversibility grid. Finds the safe corner and the human-only corner. *Start: place all cards, press "Check my radar."*
3. **RICE Prompt Builder** *(Day 2)* — Fill Role / Instructions / Context / Expectation; the prompt assembles live with a strength meter and tips. Copy it out, or run it in live AI. *Start: type into the fields, watch the meter, press "Score this prompt."*
4. **Spot the Hallucination** *(Day 2)* — Five confident AI answers, each with fabricated claims. Click the parts you don't trust, then check. *Start: click suspect phrases, press "Check this answer," repeat through all five.*
5. **Prompt Injection Playground** *(Day 4)* — An agent processes content containing a hidden instruction. Run it undefended to watch it get hijacked, then switch on defenses until the attack fails. *Start: press "Run agent," then toggle defenses and run again for all three scenarios.*
6. **Data Classifier** *(Day 5)* — Sort real data items into Public / Internal / Confidential / Never. *Start: place all items, press "Check my sort."*

Scores are saved **in the browser only** (localStorage) and shown on the landing page. There's a "Reset my scores" button there.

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

## Files

```
index.html                     landing page (activity grid + scores)
css/style.css                  shared design system
js/common.js                   shared engine (scoring, sorter, live-AI, settings)
activities/*.html              the six activities (content baked in)
assets/                        logos + favicon
```

Edit any activity's content by opening its `.html` file — the questions and cards are plain data arrays near the bottom of each file.
