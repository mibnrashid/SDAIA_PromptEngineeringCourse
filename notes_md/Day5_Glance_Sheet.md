# Day 5 — Glance Sheet
*Every bullet is a sentence you can say as-is. Glance, say, move on.*

**Before 9:00:** post-test + evaluation links ready, and your presentation format decided (see slide 4).

---

### 1 · Title — Practice Diligence & Ship
- Three acts today: make it responsible, make it real and public, then show it.
- **Delegate, Describe and Discern make you effective. Diligence is what makes you trustworthy.**
- In government and enterprise work, trustworthy decides whether your project ever gets used — a brilliant project that mishandled data gets shut down, not deployed.
- Theory is quick today; most of the day belongs to shipping and presenting.

### 2 · Post-test & course evaluation
- Same questions as Monday, so you can see the week's distance. It measures the course, not you.
- Almost everyone's score moves a lot — Monday you didn't know what a context window was and today you've shipped a project.
- Answer honestly; if you guessed generously on Monday, your improvement looks smaller.
- The evaluation is SDAIA's, and the criticisms are more useful to them than five stars with no comments.

### 3 · The week in one slide
- Delegated wisely, described and checked, built a prototype, improved it with agents, and today you ship.
- **You didn't learn about AI — you used it to ship something. Most AI training produces notes; this produced a repository.**
- The person who couldn't create a GitHub account on Monday is about to publish a live URL.

### 4 · Day 5 agenda
- Fast teaching, then we ship, then we present.
- *[Announce your format: teams at 5 min · everyone capped at 2–3 min · or gallery walk then 6–8 demos.]*
- Whichever it is, say it now — people prepare differently for two minutes than for five.
- Every minute we overrun this morning comes out of someone's demo.

### 5 · Part 1 transition
- A working project isn't finished until it's responsible. This is the fourth D — the one that protects people and earns trust.

---

### 6 · Diligence across the lifecycle
- Four stages: the choice to use AI, the data you feed it, the output you accept, and how you share it.
- **You've already practiced all four this week without the label.**
- Monday's delegation ladder was Choice. "Nothing real, nothing sensitive" was Data. The four verification moves were Output. Today adds Sharing.
- **By the time a project is finished, the consequential decisions are already baked in — if you fed it the wrong data on Monday, a Friday review can't unfeed it.**
- Diligence at the end is damage assessment. Throughout, it's design.
- This material is mostly a set of questions asked early enough to still have cheap answers, not a list of prohibitions.

### 7 · SDAIA's AI ethics framework
- **This is the framework to be aware of, not legal advice — I'm not your compliance officer.**
- Seven principles: Fairness, Privacy & Security, Humanity, Social & Environmental Benefits, Reliability & Safety, Transparency & Explainability, Accountability & Responsibility.
- Group them to remember them: some are about the system, some about the people affected, two about the organization.
- **Accountability & Responsibility is the one this whole week has been teaching — a human is answerable.**
- That's Monday's red line, Thursday's supervision requirement and today's disclosure line, expressed once as a principle.
- It's applied across the lifecycle on a **risk-based** model — proportionate scrutiny, more care for higher impact.
- **That's Monday's impact × reversibility matrix at national-framework level; the instinct you built on Day 1 is what the framework encodes.**
- The PDPL governs personal data specifically, and it's law rather than guidance.
- The generative-AI guidelines add content authenticity and disclosure, which is why we'll talk about disclosure shortly.
- You don't need to recite seven principles — know they exist, and go to the official text and your organization's policy when a real decision arrives.

### 8 · Privacy starts with minimization
- Only put in what the task truly needs; strip names, IDs, and anything not essential.
- **Least data in, least that can leak out.**
- It's not about trusting a particular tool — data you never sent can't be exposed by a breach, a policy change, a misconfiguration, or your own mistake.
- **The house rule all week — nothing real, nothing sensitive — was data minimization. You've had five days of practice; now you have the name for it.**
- You almost never need the real instance, you need the shape of the problem.
- "Rewrite this complaint about a late delivery" works perfectly with the names, order numbers and dates replaced — tone and structure don't require knowing who the customer is.
- **Ask what the model actually needs to do the task, and send only that. It's usually far less than the document you were about to paste.**

### 9 · Classify before you share
- **Public** — already published. A press release, a public regulation, your own blog post.
- **Internal** — non-sensitive work info. A draft agenda, a team process doc, a template.
- **Confidential** — personal or restricted. Customer records, employee info, an unreleased plan, a contract. Anonymize or don't.
- **Never** — IDs, health data, credentials, secrets, national or security data.
- **The two-second pause before pasting is the whole deliverable, not the taxonomy.**
- **Nobody decides to leak data — they just don't stop to ask.** Real leaks are pastes with no classification step at all.
- Credentials are worth naming twice: a config file, a connection string, a screenshot with a token — and unlike most mistakes, a leaked credential is directly exploitable.
- **When you can't classify confidently, treat it as the more sensitive option** — over-caution costs an inconvenience, under-caution isn't recoverable.

### 10 · Activity — Data Classifier (10 min)
- Sort each item into the four buckets, argue the tricky ones, then see the suggested answers.
- The question is always "why?" — and for contested items, "what would change your mind?"
- Grey-zone items worth arguing: a colleague's work email; a CV someone sent you; meeting notes with names and opinions; an "anonymized" dataset of 40 rows.
- A CV was given to you for one purpose, and pasting it into an AI tool isn't that purpose — consent is specific.
- We'll only debrief the ones you disagreed on; where the room agreed there's nothing to learn.
- In real work, the grey zone is where you check the policy or ask, not decide alone under time pressure.
- **The skill isn't knowing every answer — it's recognizing when you're in the grey zone at all.**

### 11 · Anonymize it first
- Names become "Person A" or a role; remove IDs, exact dates and precise locations; replace specifics with categories.
- Then ask: could someone still be re-identified from what's left?
- **No single remaining field identifies anyone, but combinations do.**
- Role plus organization plus rough date plus city can pinpoint one person with every name removed.
- "The only female radiologist who transferred to a hospital here last March" is fully identified without a single name.
- Small populations make it far worse — in a team of eight, "the newest engineer" is a name.
- **The test that works: could a colleague who knows this environment work out who this is?** Not a stranger — colleagues are who'll actually see it.
- When unsure, leave it out. The information you were unsure about is rarely what the task needed.
- This is a practical habit for everyday work, not a formal methodology — regulated data has standards and specialists.

### 12 · Part 2 transition
- Privacy protects the inputs. Now the outputs: is it fair, does it respect others' work, and are you honest that AI helped?

### 13 · Fairness — a quick counter-test
- Bias enters through the training data, through your phrasing, or through who the output helps and overlooks.
- The data one you can't fix from outside — you can only test for it.
- **Your phrasing is the one you control: "why is X the better candidate?" produces a case for X regardless of the facts.**
- That's Day 2's sycophancy lesson applied to fairness.
- A neutral-sounding output can still be built around one default user — one name format, one working pattern, one group's concerns.
- **The counter-test: swap the group, name or gender and re-run. Did the answer change when it shouldn't have?**
- It works because it's a controlled comparison — one thing changed that shouldn't matter, so any difference is attributable to it.
- Thirty seconds, no tooling, no expertise. Use it anywhere the output affects people differently.
- One limitation: there's randomness in generation, so look for meaningful differences in substance, not wording.
- This is SDAIA's Fairness principle with practical teeth rather than a poster.

### 14 · Content rights & provenance
- AI output can echo others' work, so check before reusing, and verify facts and quotes against a real source.
- It learned from an enormous amount of existing text — it usually produces new combinations, but it can reproduce distinctive phrasing or whole passages.
- **"The AI wrote it" is not a guarantee of originality.**
- For anything you publish, the distinctive parts should be yours, and anything that looks like a quote gets traced to a real source first.
- Track what's AI-made versus human-made, and where each claim came from.
- **In six months someone will ask where a number came from, and "the AI told me" doesn't survive a review.**
- Tracking origin as you work costs nothing; reconstructing it later is often impossible.
- Your `/logs` and prompt files from this week are a provenance record — that's what four days of documentation bought you.

### 15 · Disclosure — say when AI helped
- Disclose on work you hand in, publish or send officially; when the reader would want to know; and when your org requires it.
- Use this line: **"Parts of this were drafted with AI assistance and reviewed by the author."**
- **The second half is the part that matters — "reviewed by the author" is what assigns accountability.** "Drafted with AI" alone can read as an abdication.
- People worry disclosure makes their work look lazy. **The alternative to disclosing isn't secrecy, it's getting caught.**
- Undisclosed use that's discovered later costs far more, because the issue stops being "you used a tool" and becomes "you concealed something."
- The threshold: would the reader's understanding of who authored this change if they knew? Substantial drafting clears that bar; a grammar fix doesn't.
- **Add a one-line AI-assistance note to your README in the lab — I'll be looking for it.**

---

### 16 · Ship it transition
- A working prototype in a repo is good. A live link anyone can open is better.

### 17 · Host on GitHub Pages
- Four steps: `index.html` in the root, Settings → Pages, deploy from `main` root, wait a minute for the URL.
- Free, permanent, updates when you push, no servers to manage, and a real link for your CV.
- **A link to a working thing is a categorically better portfolio item than a description — and most people applying for jobs only have the description.**
- Gotcha: **filename case matters** — `Index.html` will not serve.
- Gotcha: it must be in the root, and the right branch must be selected.
- Gotcha: the repo must be public for Pages on a free account.
- **Gotcha: it takes a minute or two to build, so don't declare it broken after fifteen seconds.**
- Gotcha: hard-refresh before reporting that it didn't update.
- Gotcha: absolute local paths work on your machine and fail online — relative paths only.
- Gotcha: a React or Vite build won't just work; it needs a build step, and the fastest fix today is a single-file version.
- **This is why I said on Wednesday to ask for one self-contained HTML file — anyone who did will be live in two minutes.**
- That's what a good process instruction buys you three days later.

### 18 · Write a professional README
- What it does and who it's for, how to open it including the live link, how you built it and key decisions, and the AI disclosure note.
- SDAIA requirements: reference this program, link the SDAIA Academy GitHub, a clean commit history, and technical documentation.
- **Those are free marks and the most commonly forgotten ones — do them in the first five minutes of the lab, before the interesting work eats the time.**
- **A reviewer forms their impression in about twenty seconds of reading, before they open the demo.**
- A brilliant prototype behind a two-line README reads as unfinished; a modest one behind a clear README reads as professional.
- Write it for a stranger who wasn't in this room, doesn't know the course, and won't ask you a question.
- **Say what isn't finished — a limitations section reads as self-awareness, and a claimed feature that doesn't work makes a reviewer distrust the whole page.**
- The README is an explicit rubric component and the one most fully within your control in the next hour.

### 19 · Ship Lab (40 min)
- **Do it in this order: get it live first, then the two SDAIA links and the disclosure note, then the README properly, then the diligence pass, then commit.**
- The natural order is the wrong one — spend forty minutes on wording and you'll finish with no live link.
- Wave me over if Pages won't load; it's almost always a misnamed `index.html` or the wrong branch.
- Diligence pass is two minutes: anything real or personal in the repo, the code, or a committed test file? Does the README overclaim? Is the disclosure line there?
- **Check your committed files for accidental real data — someone tested with their own phone number this week.**
- Finished early: help a neighbour get live, then improve your README.
- **Goal: a live link and a README you'd be proud to share.**

### 20 · Present your project transition
- Five days of work, five minutes to share it.
- **Rough-but-real is celebrated here.** Nobody's prototype is polished and a demo that partly breaks is a normal demo.
- Nobody in this room is judging your CSS — they're interested in what you made and how you made it.

### 21 · How to present
- **What & why** in thirty seconds — what it does and who it helps. **Not the origin story.**
- The most common mistake is two minutes on how you chose the idea and no time left for the demo.
- **Demo it live** — click through the main thing it does. If you only have time for one part, this is it.
- **How you built it** — tools, your best prompt, one clever bit.
- **Challenge & next** — one thing that was hard, one thing you'd add.
- Open your live link *before* you start talking; watching someone find a tab is the worst use of your first thirty seconds.
- Show, don't tell — a 20-second live demo beats two minutes of description.

### 22 · Be a great audience
- For each project: one thing that impressed you, one question, one idea to make it better.
- Specific and kind — point to what you actually saw. Curious, not critical.
- **"I liked it" is worth nothing. "The way you handled an empty input was clean" is worth something, and it costs the same effort.**
- The question slot is the most valuable: it signals attention, it's easy for a nervous presenter to answer, and it often surfaces the part they didn't have time for.
- Everyone gives, everyone receives — that's how a room of builders gets better together.

### 23 · Project Presentations
- Open your live link on screen, follow the four steps, and I'll keep time with a visible timer.
- Applause between every presenter — every one.
- **If a demo breaks, that's not a failure — talk through it, or show the repo, or show it on your own screen.**
- It has happened to everyone who ever presented software.
- *[Gallery walk: everyone opens their link at their seat, we circulate ~20 min leaving peer notes, then 6–8 demo to the room.]*

### 24 · Beyond this week transition
- You've built real skills this week — let's make sure they stick.

### 25 · Your 30-day plan
- Pick three: one task at work you'll delegate to AI, one feature you'll add, one skill you'll practice.
- Write it into your repo as `PLAN.md`.
- **Everyone leaves a good course intending to change how they work, and most don't, because the intention was never specific enough to act on.**
- "Use AI more" isn't actionable. "Draft my weekly report with a RICE prompt every Sunday" is.
- Keep the project public and keep adding to it, and support Saudi builders by starring and following good repos.
- **A repo that gets one more commit a month looks alive; one that stopped on the last day of a course looks like coursework.**
- You won't remember most of the specifics in three months — what survives is the framework and the habits, which is why the three commitments are small.

### 26 · The 4D compass, for good
- **Delegate** — decide what to hand over, and what stays human.
- **Describe** — say clearly what you want.
- **Discern** — never trust the first answer blindly.
- **Diligence** — keep it responsible, private and honest.
- The model names will change, the products will change, the interfaces you used this week may not exist in this form in eighteen months.
- **Every one of those four questions will still be the right question.**
- The evidence is your own week: Monday's delegation ladder governed Thursday's agent permissions.
- Monday's risk matrix is why you commit before letting an agent run, and Day 2's "check before you trust" is the defense against prompt injection.
- **You didn't learn four separate things — you learned one way of working and applied it to four situations. That's why it'll transfer to tools that don't exist yet.**

### 27 · What you did this week
- Understood how AI really works and where to trust it. Built something real from an idea to a live prototype.
- Made AI act safely rather than just answer. Shipped it publicly, documented and ethically.
- **Monday morning some of you didn't have a GitHub account. Today you have a public URL to a working thing you built, with a documented decision trail.**
- That's not a course completion, it's a portfolio.
- Many of you arrived doubting you could build software and are leaving with a live project.

### 28 · Thank you. Now go build.
- Keep building, keep the 4D compass close, and stay responsible.
- *[Mention certificates / next steps from SDAIA — people will ask at the door otherwise.]*
- **Step away from the laptop for the last minute. Eye contact, not slides.**
- You came in curious and you're leaving as builders — with a link to prove it.

---

## Repeat until they're sick of them
1. The safest data is the data you never shared in the first place.
2. Before you paste: which box is this in?
3. Anonymizing isn't deleting the name — it's making sure nobody can be pieced back together.
4. "Drafted with AI assistance and reviewed by the author" — the second half is the part that matters.
5. The tools will change. The 4D way of working won't.

**Decide before 9:00:** the presentation format. Thirty solo presenters at five minutes doesn't fit.
**Your success metric at 12:00:** every single person has a working live link.
**The two Pages problems you'll fix fifteen times:** a misnamed `index.html`, and the wrong branch.
**Behind? Cut in this order:** Data Classifier 10→5 · provenance to 2 min · lifecycle slide to 90 sec · week recap to 60 sec.
**Never cut:** the Ship Lab, the presentations, the 4D close.
**Say the caveat twice:** the ethics framework is awareness, not legal advice.
