# Day 1 — Glance Sheet
*Every bullet is a sentence you can say as-is. Glance, say, move on.*

---

### 1 · Title / 4D compass
- Tools change every few months; a decision framework survives the next model.
- Delegate = what to hand over. Describe = how to ask. Discern = how to check. Diligence = is it responsible.
- The 4D is a pipeline, not a menu — a perfect prompt for the wrong task is a well-executed mistake.
- By Thursday you'll have shipped a working prototype to your own GitHub.

### 2 · Before we start
- 9:00 to 3:00, a break roughly every 45 minutes, prayer and refreshment break midday.
- Sessions are filmed and may be published.
- Your grade is 100% one GitHub project, built a little each day — there is no exam.
- House rule all week: no real names, no company data, no personal information in these tools.

### 3 · Day 1 agenda
- Two hands-on activities, one GitHub lab, and an hour of Project Studio after lunch.
- In the Studio you build and I coach table to table.
- Times are a guide; good discussion is worth more than the schedule.

### 4 · Pre-test
- Ten minutes, and it measures the course, not you.
- Answer honestly — "I don't know" is real data, and inflating now makes Thursday's jump look smaller.
- You take the identical test Thursday so you can see your own movement.
- Nobody sees your individual score but you.

### 5 · Warm-up — Break the model
- Ask it about something you personally are expert in, then hunt for something wrong, vague, or invented.
- Expertise is the point: on unfamiliar topics a fluent answer feels right because you have nothing to check it against.
- Debrief in three questions: what did it get wrong, how confident did it sound, would a beginner have caught it.
- **Fluency is a style, not a certificate of truth.**
- "It's usually right" is exactly what makes the occasional wrong answer dangerous.
- Keep topics professional and neutral — we're on camera.

### 6 · The 4D framework
- Most people start at Describe, writing the prompt. Professionals start one step earlier at Delegate.
- Delegating to AI is delegating to a new team member — first decide what's theirs, what's yours, what's shared.
- Today is entirely Delegate; you'll live one D per day.

### 7 · The five-day journey
- Day 1 Delegate, Day 2 Describe & Discern, Day 3 build with context, Day 4 agents, Day 5 diligence and ship.
- One low-risk project runs through all five days and gains a layer each day.
- This is build-as-you-learn, not lecture-then-homework — you apply each idea within the hour.

### 8 · Part 1 transition
- To delegate well you need an honest picture of what this tool is — not the marketing version, the working version.

---

### 9 · A probability engine, not a fact oracle
- It breaks text into tokens and repeatedly predicts the most likely next chunk. That loop is the whole trick.
- It learned those probabilities from an enormous amount of text, then was tuned on human ratings of good answers.
- People rate confident, well-organized answers highly — so the training quietly rewards confident polish.
- Most tools have a randomness setting, so the same question twice gives you different answers.
- It's brilliant at drafting, rewriting, summarizing and translating because those reshape text you already gave it.
- **Its most reliable use is "here is my content, restructure it" — not "tell me facts."**
- One worked example in your prompt lifts quality sharply: you move it from guessing your intent to continuing a pattern.
- It has no lookup step — nothing is being searched unless you attach a document or turn on a search tool.
- It cannot know what you left unsaid, so it fills gaps with the most statistically ordinary assumption.
- Judgment on high-stakes calls needs accountability, and accountability needs a person.
- Analogy: the extremely well-read colleague who never says "I don't remember" and reconstructs the rest confidently.
- If asked "does it understand?" — it behaves as if it does across a wide range, and fails in ways an understanding person wouldn't.

### 10 · The confident-wrong problem
- Hallucination isn't a malfunction — generating plausible text is the only thing it ever does.
- When the plausible text matches reality we call it an answer; when it doesn't we call it a hallucination. Same process.
- That's why you can't fix it by telling the model to "only say true things."
- Fake citations look perfect because it learned the *shape* of a citation, and shape is what it stores best.
- Rare, specific strings are what it stores worst — exact numbers, dates, obscure names, recent changes.
- **Heuristic: the more specific and the more obscure the claim, the harder you check it.**
- It rarely hedges on its own, so the tone of an answer carries almost no information about its accuracy.
- You can force uncertainty to the surface: "mark what you're unsure about," "list what you assumed."
- Demo — ask it to count a letter in a long word: it sees tokens, not letters, so counting is genuinely hard for it.
- Demo — ask for three sources on a niche claim, then open them live; one is usually invented or misattributed.
- Demo — ask confidently about a regulation that doesn't exist and watch it elaborate anyway.
- The conclusion isn't "AI is unreliable." It's "AI is unreliable in a predictable place, so aim your checking there."

### 11 · Model ≠ App ≠ Tool
- The model is the engine: trained weights, a knowledge cutoff, a context window, no memory of yesterday.
- The app is everything wrapped around it: the hidden system prompt, files, projects, memory, filters, which version you're served.
- Tools are granted powers: web search, running code, reading a file, editing a document, taking an action.
- The model doesn't own those tools — the app hands them over and mediates every call.
- "ChatGPT is smarter than Claude" is almost always a comparison of apps and settings, not engines.
- You get a different answer than your colleague because your context differed, not because it prefers them.
- When someone says AI can't do X, ask whether the model can't or was simply never given the tool.
- Most of the last two years of visible progress is tools and apps, not raw model capability.
- Analogy: engine, car, roof rack — complaining about the engine when the rack is missing is a category error.
- Day 3 is about context, Day 4 is about tools.

### 12 · Capability map
- Draft and transform is the highest-value, lowest-risk row, because the source material is already yours.
- Its failure there is subtle: tone drift and meaning drift — it smooths a sharp email into mush.
- Guardrail is one human reading it before it leaves the building. Cheap guardrail means delegate freely.
- Research: trust the synthesis, verify the citation.
- Analyze and decide: it's genuinely good at producing options you didn't think of, and cannot own the decision.
- Acting with a tool has the widest blast radius, and its failure is scope — right action, wrong object, or more than you meant.
- That row needs three guardrails: an approved plan, an approval gate, and an undo path.
- **Notice the guardrail gets heavier as you go down the table — that escalation is the delegation ladder.**

### 13 · Part 2 transition
- Now the actual skill of Day 1: deciding what to hand over. Get this right and the prompt almost writes itself.

---

### 14 · The delegation mindset
- Three things to know before the tool opens: the problem, the tool, and how to split the work.
- Know the problem means the goal behind the task, who's affected, the real steps, and what "good" looks like.
- Most bad output isn't the model failing — it's nobody having defined success before asking.
- If you can't describe a good answer, you can't recognize one and you can't prompt for one.
- Know the tool means what it can access, produce and change — and reliability is task-specific, not general.
- Split the work by two tests: who is actually better at it, and who has to answer for it.
- Those come apart, and that's the interesting case — AI may draft a better performance review, but the manager is accountable.
- Meeting brief example: you own the politics and the objective, it organizes and drafts, together you pick the three points.
- The human contribution is context and judgment; the AI's is production. That's the shape of a good split.
- **The aim is the best human-AI partnership, not maximum automation.**
- Automating a task you didn't understand doesn't save time — it buys a liability you can't inspect.

### 15 · Break the task down
- Undecided tasks get delegated whole, and that's where the disasters come from.
- "Write my report" isn't one task; it's six, with very different risk profiles.
- Idea → spec → build → test → ship is deliberately your own project pipeline this week.
- You decide purpose, audience, priorities, and what ships. Anything needing accountability or unstated context is yours.
- Together you choose features, judge "good enough," and set tone and look — where it generates options and you apply taste.
- The system does first drafts, boilerplate, reformatting and alternatives — where the truth is already in the room.
- **Even in a "let AI build it" task, the human still owns the purpose and the decision to ship.**
- Decomposition also makes the output better: a model given one clear step beats the same model given a vague five-step ask.

### 16 · The delegation ladder
- Rung 1, Suggest: it offers ideas only, nothing it produces reaches anyone. Zero blast radius, right for learning.
- Rung 2, Draft: it produces real output, you review before anything leaves. Unsent email, unpublished doc, uncommitted code.
- **Rung 2 is the safe default and the best value-to-risk ratio — full production speed with a human gate.**
- Rung 3, Act with approval: it prepares and waits, and the preview must faithfully match what will actually happen.
- Rung 3's real danger is approval fatigue — after the fortieth correct suggestion you stop reading and it silently becomes rung 4.
- Rung 4, Bounded action: it acts alone inside fixed rules, and needs hard boundaries, stop conditions, and someone reading the logs.
- Without monitoring it isn't rung 4, it's unsupervised.
- The rung is your choice, not a property of the tool — same tool and task can sit at different rungs depending on stakes.
- Red line: rights, health, money, employment or a legal duty are never delegated as the final decision.
- It can still gather, summarize and prepare the analysis on those — what it can't do is *be* the decision.
- In regulated work, accountability for a decision can't be transferred to a tool by design.
- If challenged that rung 2 is slow: reviewing is far faster than authoring, so you keep most of the speed.
- Climb higher only for high-volume, low-stakes work you've watched succeed. Volume justifies the climb; importance forbids it.
- This ladder returns Thursday as the agent trust ladder.

### 17 · Risk = impact × reversibility
- Two questions decide how boldly you can use AI: how big is the impact, and can you undo it.
- Reversibility is the one people skip — anything that reached another person's eyes is effectively irreversible.
- Low impact and reversible is the green corner: private drafts, organizing ideas, personal planning. Experiment hard here.
- Low impact and hard to reverse — a public post, a wide send. AI prepares, a human approves before it leaves.
- High impact and reversible — analysis behind a real decision. Check the sources, add an expert, add an independent review.
- High impact and hard to reverse — eligibility, treatment, legal commitment. It can assist; it does not decide.
- **Reversibility is something you can engineer: drafts, staging, delayed send, version control, a review step.**
- Git is literally a reversibility tool — every commit is an undo point, which is what makes bold AI experiments safe.
- Your course project sits in the green corner by design: demo prototype, invented data, no real users.

### 18 · Activity — Risk Radar (10 min)
- Drag each task into the grid, agree as a table, and be ready to say why — the "why" is the whole assessment.
- Provoking questions: who's harmed if this is wrong, can you take it back an hour later, does it change if it's a customer.
- Debrief question: what fraction of your daily work is genuinely high-impact *and* irreversible?
- The answer is almost always a thin slice — which means AI can help freely with most things if the risky corner stays human.
- Your project must sit in the green corner, which is why we use invented data all week.
- Cut to 5 minutes if the day is running long.

### 19 · RICE
- Role sets register and assumed expertise — it prunes a huge space of possible answers.
- Instructions start with a clear verb; "look at this" isn't an instruction, "summarize" and "critique" are.
- Context is goal, audience, inputs and constraints — the part people skip and the part carrying the most weight.
- "Use only the attached file" is a constraint that measurably reduces invention.
- Expectation is format, criteria, limits, and how to behave when uncertain.
- "Mark the gaps" turns silent guessing into visible uncertainty.
- "Ask before assuming" turns it from a confident guesser into a collaborator — and its second answer is usually much better.
- **You can only write good Context and Expectation if you already did the delegation thinking — the prompt is downstream of the decision.**
- We go deep on all of this tomorrow; today RICE is just enough to start your project.

### 20 · Optional deep-dive *(only if ahead)*
- Option A: same prompt in two tools, compare tone, length, structure and accuracy — proves model ≠ app ≠ tool.
- Usually neither is smarter, they're tuned differently, and the gap shrinks when the prompt gets better.
- Option B: each person names one real task, which rung they'd trust it on, and one they'd never delegate.
- Listen for the "never" answers — people almost never say "not smart enough," they say "it's mine to own."
- Option B expands from 10 to 30 minutes without preparation.

### 21 · Lab transition
- GitHub sounds like a developers-only thing; today it's clicking buttons in a browser and nobody types a command.

### 22 · Lab — Create your repository (35 min)
- Four steps: sign in, create a public repo with a README ticked, plan folders, edit the README and commit.
- A commit is a saved checkpoint with a note about what changed and why. That's all you need this week.
- Why GitHub: it's 100% of your grade, it's a public portfolio piece, and version control is a real professional skill.
- It's also your undo — every commit is a point you can return to, which makes experimenting with AI code safe.
- Repo must be Public, since SDAIA reviews it.
- Common snags: unverified email, forgetting to tick "Add a README", spaces or Arabic in the repo name, two-factor prompts.
- Use lowercase-with-hyphens for the name.
- A command-line path exists for anyone who wants it, but nothing this week requires it.
- This is the block worth running long — it unblocks the whole week's assessment.

### 23 · Nothing real. Nothing sensitive.
- No real names, no company data, no personal information, no internal documents in a public AI tool — all week.
- Once you paste it, you don't control it; depending on the tool it may be retained, reviewed, or used to improve the service.
- Even where it isn't, you've moved data outside your organization's boundary — and that wasn't your decision alone to make.
- Much of it isn't yours to share anyway: a colleague's name, a customer's details, a supplier's contract.
- You cannot un-paste. That's the red corner exactly: high impact, irreversible.
- **You almost never need the real data — replace names with placeholders and describe the structure of the problem.**
- The AI helps you with the shape of a problem, and the shape is almost never sensitive.
- Day 5 formalizes this against PDPL and SDAIA's guidelines.
- Hold me and each other to this during the Studio.

### 24 · Project transition
- For the rest of the week you're not learning about AI — you're using it to build and ship something real.

### 25 · Your project — an AI-built MVP
- Build something small you'd genuinely like to exist: a page, a tool, a calculator, a tracker, a quiz, a portfolio site.
- MVP means the smallest version that actually works and shows the idea — not a mockup, not a plan.
- One feature done properly beats five features half-done.
- Good project test: useful or fun to you, small enough to finish, low-risk with no real data, demo-able Thursday.
- Motivation matters because it carries you through the frustrating middle on Wednesday.
- You have roughly four hours of Studio time this week, not four weeks.
- Teams are fine, but everyone in a team needs their own commits.
- **Non-coders often do better here, because they describe what they want in plain language — which is the actual skill.**
- Today you only pick and plan. You start building Wednesday.

### 26 · How your project grows
- Today `01-delegation.md`, Tuesday `02-spec.md`, Wednesday the prototype, Thursday morning the agent spec and logs, Thursday afternoon the README.
- One committed file per day, about six meaningful commits by Thursday.
- That satisfies the Git best-practice requirement naturally — nobody has to fake a history.
- A repo with one giant commit on Thursday evening tells a reviewer exactly what happened.
- Do one piece a day and you cannot fall behind.

### 27 · The rubric
- Working prototype: it opens and does what the README claims — a claimed feature that doesn't work costs more than an omitted one.
- Professional README: what it is, who it's for, how to run it, and what isn't finished. Written for a stranger.
- Documentation: your specs, decisions and diligence notes — the reasoning, not just the artifact.
- Git practice: regular commits with messages a human can read.
- 4D evidence: visible delegation thinking, a spec, a checking pass and a diligence pass — which is why each day commits separately.
- Program reference: links to the SDAIA program and the Academy GitHub. Free marks, and the ones people forget.
- The rubric mirrors the 4D framework, so if you follow the daily flow you pass by construction.

### 28 · Activity — Delegation Card Sort (15 min)
- Drag each task onto a rung 1 to 4 or onto "never delegate," then defend two placements.
- Best provoking question: why is shortlisting 40 CVs different from summarizing a public report?
- Because the CV task carries bias, fairness and someone's opportunity — and the person filtered out never learns why.
- Same verb, "condense this text," completely different rung.
- Condolence message: technically easy, but the value is that a human wrote it — some tasks lose their point when delegated.
- Approve a leave request: approval is an act of authority, so rung 3 at most.
- Angry customer: draft yes, send no — the relationship is the asset and tone is exactly where AI drifts.
- Diagnose symptoms: red line. It may inform the clinician; it does not decide.
- **The test that resolves most cards: if this goes wrong, who explains it, and to whom?**
- The disagreements are the lesson — don't rush to give the right answer.
- Cut to 10 minutes if running long.

### 29 · Project Studio (60 min)
- Today's output is a decision, not code: pick the project, fill the canvas, commit it as `01-delegation.md`.
- Canvas: name and who it's for, what "done" looks like, the steps, the three-way split, and what must not be delegated.
- Name a real user even if it's yourself — "everyone" is a red flag.
- "Done" must be checkable: "enter three subjects and it shows a study schedule" is done; "a study app" isn't.
- Most common fix is too big — ask what one screen shows the idea works. Cutting scope today is the highest-value coaching all week.
- Second fix is too vague — make them write a sentence I could test on Thursday.
- Third fix is too risky — swap in invented data and the project usually survives intact.
- Nobody sits at a blank page for more than ten minutes; offer two backup ideas and let them pick.
- Fast finishers sketch a first RICE prompt to refine tomorrow.
- Call out the first commits out loud — momentum is contagious.

### 30 · Share-out & exit card
- Two or three tables pitch in one line: what you're building and your human/AI split.
- One thing you'll let AI do, one thing you'll keep human — write it as a commitment, not a summary.
- **Task before tool. Responsibility before speed.**

### 31 · Tomorrow
- Tomorrow we turn today's rough RICE sketch into precise requests and build the habit of checking output before trusting it.
- Remember this morning when it was confidently wrong — tomorrow is how you catch that systematically.
- Optional tonight: play with your project idea and bring one thing it did well and one thing you'd change.
- Invented data only.

---

## Repeat until they're sick of them
1. Fluency is a style, not a certificate.
2. It predicts likely text — that explains both the magic and the failures.
3. Default to rung 2: it drafts, you decide.
4. Risk = impact × reversibility. Learn in the green corner.
5. Task before tool. Responsibility before speed.

**Behind? Cut in this order:** Card Sort 15→10 · Risk Radar 10→5 · Capability map to one row · Journey slide to 60 seconds.
**Never cut:** the warm-up, the GitHub lab, the Studio.
**Ahead?** Slide 20, Option B.
