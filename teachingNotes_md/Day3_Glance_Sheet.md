# Day 3 — Glance Sheet
*Every bullet is a sentence you can say as-is. Glance, say, move on.*

---

### 1 · Title — Build with Context
- Today you stop talking about AI and use it to build the real thing.
- **The morning material is what stops the afternoon becoming frustrating.**
- Almost every "AI is useless at building things" story is actually a context management failure.
- Non-coders: you describe what you want in plain language, a preview appears beside the chat, you click it and say what's wrong.
- Nothing installs, nothing gets typed into a terminal, and you will have something working today.
- By 3pm your project stops being an idea and becomes a thing you can click.

### 2 · Where we are
- You can already delegate the right tasks, describe precisely, check what comes back, and you have a spec and an eval.
- **Your `02-spec.md` is today's opening prompt and your `03-evaluation.md` is today's checklist.**
- Nothing you wrote yesterday gets thrown away — it gets used, within the hour.
- Shape of the day: two short teaching parts, a live demo, then you build.

### 3 · Day 3 agenda
- Much less slide time today; two hands-on stretches plus the studio.
- The Build Sprint is guided — everyone starts together and I'm circulating the whole time.
- The optional deep-dive is the valve for anyone racing ahead.

### 4 · Warm-up — The cluttered chat
- Ask for a clean task inside an old rambling chat, then ask the identical thing in a fresh chat, and compare.
- No old chat handy? Paste a wall of unrelated text first, then ask.
- The fresh answer is usually sharper; the old one drags in irrelevant details or answers a slightly different question.
- **The model treats everything in view as relevant, because it can't know what you've mentally moved on from.**
- You know the first half of that conversation is dead. It doesn't — to the model it's still evidence about what you want.
- **A clean start beats a clever prompt surprisingly often.**
- Most people's instinct is to write a longer prompt in the same chat, which makes the actual problem worse.

### 5 · Part 1 transition
- What's in view changes the answer, and managing that is what separates a smooth build from a frustrating one.

---

### 6 · What is the context window?
- It's everything the model can see right now: your message, attached files, the conversation so far, and instructions the app added.
- That's its entire world for this reply — not most of what it knows, all of it.
- It's measured in tokens and it has a limit; every file and every previous message spends some of it.
- **When it fills, the oldest material gets dropped or compressed — quietly, with no warning.**
- You don't get an error, you get an answer that forgot something you said an hour ago.
- Attention across the window isn't even: the start and end are used most reliably, the middle of a long context least.
- **So a critical instruction buried in the middle of a huge pasted document is close to not saying it — put it at the top or bottom.**
- The desk metaphor: put the relevant papers on it and it works brilliantly; bury it and things get mixed up and fall off the back.
- The skill isn't a bigger desk, it's choosing what goes on it.
- **More text in view is not more understanding.**
- Every file you attach is a claim that it's relevant — attaching ten when one matters dilutes the one that matters.
- Why not paste everything? Attention dilutes, irrelevant material competes with relevant, and long contexts cost more and run slower.

### 7 · Working memory, not long-term memory
- A new chat starts blank; it doesn't remember the last one, and closing a chat loses that context.
- It's a brilliant amnesiac — sharp right now, no memory of yesterday.
- Memory features and Projects are the **app** re-inserting things for you; the model still starts every reply with only what's in the window.
- **This isn't a flaw to fight, it's a fact to design around.**
- Three options: bring the context back each time, use a place that holds it, or keep it in files you control.
- **This is exactly why your spec lives in a repo file and not in a chat — a chat is weather, a file is climate.**
- The amnesia is also a feature: every new chat is a genuinely clean slate, which is why "start fresh" works so well.

### 8 · Context hygiene
- **Fresh chat per task** — new unrelated task, new conversation. It feels like losing progress, but anything that mattered should be in a file.
- **Bring only what's needed** — one relevant file, not ten; if you must attach several, say which is primary.
- **Summarize and restart** — ask it to summarize what we built, what works, what's broken, what we decided. Open a fresh chat, paste, continue.
- You keep the knowledge and drop the clutter. **This is the first thing I'll tell you to do this afternoon, so try it before you call me over.**
- **Re-state the goal** in a long drifting thread — you're putting the key instruction back at the end, where attention is most reliable.
- Context is a resource you manage, not a container you fill.

### 9 · The cost of clutter
- It clings to old details: a constraint you abandoned is still in view and still being honored.
- It drifts between tasks — you asked for a summary earlier, so now your code arrives wrapped in unnecessary explanation.
- It runs out of room and quietly forgets things — that's Day 2's silent truncation wearing a different hat.
- Answers get vaguer the longer you go, from attention dilution and mixed signals about what you want.
- **The trap: when answers degrade, people try harder in the same chat, which adds clutter and speeds up the decline.**
- **The tell to act on: the moment you repeat something you already said, or it reintroduces something you already removed, the context is polluted.**
- If answers are getting worse mid-chat, the problem is usually the clutter — not the model.

### 10 · Part 2 transition
- If context is a desk, you also need filing cabinets — so you're not re-pasting everything into every chat.

### 11 · Four homes for information
- **Chat** — this conversation only. Fast, temporary, forgotten. Right for one-offs: rewrite this, explain this error.
- **Memory** — facts the app keeps about you across chats. Right for your role and preferences, wrong for project detail that changes constantly.
- **Project** — a bounded space with its own files and instructions. Right for anything spanning multiple sessions.
- **Connectors** — access to outside sources or actions. Right when the information lives elsewhere and shouldn't be copied.
- Feature names differ per tool and change every few months; the four categories are durable.
- **Rule of thumb: temporary → chat, about you → memory, about the project → project, outside world → connectors.**
- For you this week: the spec and knowledge go in the project and the repo, not retyped into every chat.

### 12 · The three you'll actually use
- **Chat** — one task, right now. Nothing wrong with it; the mistake is using it for everything.
- **Project** — your files and instructions stay loaded, so every message already has your spec in context.
- **That's the unlock for a multi-day build: no wall of re-pasted background, and no answers contradicting decisions you made yesterday.**
- **Reusable instructions** — a saved "how to do this," written once and applied again. That's your `04-skill.md`.
- The test of a good instruction file: give it to a fresh chat and see if it can rebuild the thing without you.
- If it can't, the file is missing a step you were supplying from your head without noticing.
- **Set up a Project for your build right now, before the break — two minutes, and it pays back all afternoon.**

### 13 · Knowledge ≠ process
- Knowledge is the facts and materials — files, data, references. What the task is *about*. You give it as attached sources.
- Process is the steps and standards — how it should be done. You give it as instructions.
- Knowledge with no process: five documents and "write the report" — it has everything and no idea what good looks like.
- Process with no knowledge: beautiful structure containing invented content.
- For your build, knowledge is the features, the data and who it's for.
- Process is "single HTML file, mobile-friendly, comment the code, no external libraries."
- **"Single HTML file" is one sentence today that saves you an hour on Friday when you host it.**
- In RICE terms: Context is mostly knowledge, Expectation is mostly process.

### 14 · Access is not permission
- Connectors let it reach search, documents, apps — they turn "talk about it" into "do it," and they're the doorway to agents tomorrow.
- What stays yours: the decision to grant access, the judgment about what's appropriate, and responsibility for what it touches.
- **Just because it can reach something doesn't mean it should act on it.**
- A model with access to your files can't tell which are sensitive, which are drafts and which are none of its business — it has capability, not judgment about your organization.
- This is the Day 1 delegation ladder in technical clothes: same question, what's the blast radius and can I undo it.
- **The safe default is the least access that gets the job done — read-only before read-write, one folder before the whole drive.**
- A tool that can read your documents can be influenced by what's in them, which is why tomorrow takes permissions seriously.

### 15 · When running your own model matters
- Data residency: some data must stay in-country or on your own servers under PDPL, and then no public tool is an option however good it is.
- Sensitivity: personal records, classified material, unreleased commercial information.
- Cost and control at large scale — and version stability, since a hosted model can change underneath a workflow you validated.
- Offline or fully private environments with no external access.
- **The trade-off: more control means more responsibility — you now own the hardware, updates, security, monitoring and the safety layer.**
- Self-hosted models are also typically a step behind the frontier.
- Not needed this week: your project is low-risk with invented data.
- **The instinct to keep: the question isn't "which model is best," it's "where is this data allowed to be, and what does that leave me?"**

---

### 16 · Part 3 transition
- A chat message disappears. What you actually want is a thing — a working page you can open, keep and hand to someone.

### 17 · A chat reply is not the deliverable
- A reply lives in the chat, is easy to lose, hard to reuse, and hard to hand to anyone.
- **And the dangerous part: it feels like progress. A productive-feeling hour and nothing you can point at.**
- That's why most people can't answer "what did AI actually get you this month?"
- An artifact is a real file — you can run it, save it, version it, share it, put it on GitHub.
- A hundred brilliant chat answers are worth less than one working file, because the file can be opened tomorrow by someone who wasn't there.
- **Ask before you start: what am I walking away with?**
- If the answer is "a better understanding," a chat is the right tool. If it's "a thing," decide what the thing is before you begin.

### 18 · Meet Claude Artifacts
- A panel beside the chat where Claude builds a real running thing that previews live, and you change it by asking.
- No install, no setup, runs in the browser.
- **The barrier to building software was always syntax and setup, not ideas — both are removed here.**
- The feedback loop is instant: describe, see, refine. You're not imagining what the code does, you're clicking it.
- The code is yours — you copy it into your repo when you like it.
- Gemini and other builders do similar things; use what you're comfortable with, I'll support Claude as the default.
- It builds small self-contained things very well — a page, a calculator, a tracker, a form, a small game.
- It's not how you build a large production system with a database and accounts, and that's exactly the right size for a one-week MVP.
- **Ask for a single self-contained HTML file — easier to copy, easier to commit, and it hosts free on GitHub Pages Friday.**

### 19 · The build loop — *demo this live*
- **Describe** with RICE: what it is, who it's for, key features, and "build it as a single self-contained web page."
- **See it** — click around in the preview. Don't read the code and judge it; use it and find out.
- **Refine — one change at a time.** Ask for five changes and two break something, and you have no idea which.
- One change, look, next. It feels slower and it's dramatically faster.
- **Save** — copy the code into a file in your repo. The artifact only counts once it's committed.
- When something breaks, describe the bug precisely and ask for a fix.
- "When I click Add with an empty box it adds a blank row — it should ignore empty input." That sentence is the whole skill.
- That's Day 2's feedback structure exactly: evidence, impact, requested change.
- Also worth showing: "make it nicer" gives you a random change, "increase the row spacing and enlarge the total" gives you what you wanted.

### 20 · From spec to prototype
- Paste `02-spec.md` as your opening prompt and ask for the simplest version that runs.
- **The document you wrote yesterday is today's prompt** — that's the payoff for a session that felt like paperwork.
- Add the MVP instruction explicitly, or it builds every feature at once and half-works everywhere.
- Build the skeleton first: a working skeleton can be tested, demoed and committed, while a half-built full version is nothing at all.
- **Keep a version that works at all times — then every experiment is safe, because worst case you go back.**
- That's the Day 1 risk matrix in practice: committing regularly is how you engineer reversibility.
- Add one feature, test, commit — so when something breaks you know exactly what broke it.
- Check the running thing against `03-evaluation.md`; that's the eval loop with a real artifact instead of a prompt.
- **This is how hackathon teams ship: a working thing at every moment is the only reliable way to have a working thing at the deadline.**

### 21 · Build Sprint (40 min)
- Everyone stays together for the first ten minutes so nobody misses the moment their first preview appears.
- Success is "it runs and does one real thing," not "it's good."
- Stuck on the first build, raise a hand — I'd rather reach you at minute two than minute fifteen.
- Blank page? The first prompt doesn't matter much because you'll iterate. Paste the spec, ask for the simplest version, go.
- Asked for everything at once and got a tangle? Start again with one feature — restarting after eight minutes is cheap.
- Broken output? Describe the bug, ask for a fix. Do it once with me and you'll do it yourself after.
- Twenty muddled messages and answers getting worse? Summarize and restart.
- **A person with a working ugly thing is in a completely different state from a person with nothing.**
- Finished early — help your neighbour.
- Don't polish colors before it works. Polish is Thursday.

### 22 · What lands in your repo
- The prototype code in the repo, ideally as `index.html` — that filename is what GitHub Pages serves by default.
- An `/outputs` folder for anything it generates.
- Two sentences in the README: what it is and how to open it, written for someone who wasn't here.
- Commit messages a human can read — that's on the rubric, and it's free marks.
- **A single `index.html` in a public repo hosts free on GitHub Pages, so you'll have a real shareable link by Thursday.**
- Not a screenshot, not a zip — a URL you can send to anyone. We do the hosting on Day 5.
- A link to a working thing is a far better portfolio item than a description of one.
- **Commit whenever it works, not when it's finished. Working state, commit. Fifteen seconds, and it's your undo button.**

### 23 · Project transition
- Studio time — keep building, I'll come to every table. By the end of today your project runs.

### 24 · What to commit today
- A prototype that runs and does one real thing, saved into the repo.
- Start `04-skill.md` and update the README.
- `04-skill.md` is the recipe, not the product docs: how you set it up, the prompts that worked, the process constraints, the order you built in.
- It's what lets you rebuild or extend without re-deriving everything, and it's the documentation part of the rubric.
- **The real reason to write it: you find out which parts of your method you can't articulate — those were living in your head, and they're what goes missing when you hand it to anyone else.**
- Half a page written as you go beats a polished document written from memory tomorrow.
- The bar today is "it works," not "it's finished." If your project opens and does something, you've had a successful day.

### 25 · Optional deep-dive *(only if ahead)*
- Option A: write your build steps as instructions, then **give them to a fresh chat and see if it rebuilds the thing without you.**
- It almost always fails first time, and the missing steps are the ones you were supplying from your own head.
- That gap is the difference between knowing how to do something and being able to hand it over — every organization has this problem.
- The corrected version is your `04-skill.md`, so it's deliverable work, not an exercise.
- Option B: build the same spec in a second tool and compare structure, styling, assumptions and amount of code.
- Same request, different landing — that's Day 1's model ≠ app made concrete through experience.
- The honest finding: the differences shrink as the spec gets more precise.

### 26 · Project Studio (60 min)
- I'm circulating faster today — early bugs are where people give up, so wave me over in two minutes, not eight.
- Priority one is that everyone has a running v0 before anyone polishes.
- I'll say "describe the bug, ask for a fix" with you once, then you type it — that's tomorrow's whole theme in one sentence.
- Drowning? What's the one thing this must do? Cut everything else — a finished small thing beats an unfinished ambitious one.
- Working version equals commit. Don't build all afternoon and commit nothing.
- Finished early: one more feature, or write `04-skill.md` well enough to rebuild from scratch.

### 27 · Share-out & exit card
- Two or three people demo their prototype running — rough and working is exactly what everyone needs to see.
- Seeing unpolished working things kills the private fear that everyone else's is better.
- Tell us one bug you fixed and how — that primes tomorrow.
- Exit card: what my prototype does, the context habit that helped most, what I want an agent to do tomorrow.
- **That third answer is tomorrow's task list, so bring it.**
- Two days ago this was an idea and yesterday it was a document. Today it runs. That's the hump.
- Right information, right place — then build the real thing.

### 28 · Tomorrow — Work with Agents
- Tomorrow: AI that doesn't just answer but acts, pointed at the prototype you just built, to fix bugs and add features.
- **Homework is five minutes: a bugs-and-wishes list — what's broken, what's missing, what you'd add next.**
- That list becomes tomorrow's agent tasks, so bring it and you start building at 9:30 instead of deciding what to do.
- Tomorrow your list of annoyances becomes a to-do list you hand over.

---

## Repeat until they're sick of them
1. The context window is the AI's desk — only what's on it right now is being used.
2. More text in view is not more understanding.
3. When a chat gets muddy: summarize, start fresh, paste the summary, continue.
4. What's the artifact I'm walking away with?
5. Working version equals commit — that's your undo button.

**The one demo that matters:** build something tiny live (19), break it on purpose, fix it by describing the bug.
**Behind? Cut in this order:** self-hosting to 90 sec · four homes to the rule of thumb only · clutter demo skipped · knowledge/process to one example.
**Never cut:** the live build demo, the Build Sprint, the Studio.
**Ahead?** Slide 25, Option A — it produces a real deliverable.
**Your most-used advice today, guaranteed:** summarize and restart.
