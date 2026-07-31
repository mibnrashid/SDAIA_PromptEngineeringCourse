# Day 3 — Build with Context
## Deep teaching notes (slide by slide)

**How to use this:** each slide has (a) the *one idea* to land, (b) the deep material behind it, (c) lines and demos that work out loud, (d) the questions you'll get. You won't say all of it — pick the depth the room needs.

**Today's shape:** less talking, more building. Two short teaching parts (context, then where information lives) exist only to make the build go smoothly instead of turning into a mess. Then a live demo, a 40-minute Build Sprint, and the Studio. By 3pm their project runs.

---

## Slide 1 — Title: Build with Context

**One idea:** today you stop talking about AI and use it to build the real thing.

- Biggest energy of the week. This is the day people signed up for without knowing it — Days 1 and 2 are the ones they'll thank you for later, but today is the one they enjoy.
- Frame the structure honestly so the two teaching parts don't feel like a delay: **the morning material is what stops the afternoon becoming frustrating.** Nearly every "AI is useless at building things" story is actually a context management failure — a chat that got long and confused, or information that lived in someone's head instead of in a file.
- **Reassure the non-coders loudly and specifically.** Not "don't worry" — say the actual mechanism: you will describe what you want in plain language, a preview appears next to the chat, you click it, you say what's wrong, it changes. Nobody installs anything. Nobody types a command. You will have something working today.
- Say the milestone out loud: by the end of today their project stops being an idea and becomes a thing they can click. That's the hump of the whole week.
- You're on camera. Smile — today's footage is the footage that sells the course.

---

## Slide 2 — Where we are

**One idea:** everything so far was preparation; today it becomes a thing you can click.

- Fast bridge. Left card is what they can already do: delegate the right tasks, describe precisely with RICE and examples, discern and refine, and they have a spec and an eval.
- **Make the payoff of yesterday explicit, because it makes yesterday feel worthwhile in retrospect:** their `02-spec.md` is today's opening prompt, and their `03-evaluation.md` is today's checklist for whether the build works. Nothing they wrote yesterday gets thrown away — it gets *used*, within the hour.
- Preview the day's shape in one line: two short teaching parts, then a demo, then you build.
- Keep this slide moving. They're eager and the recap is not where you want their attention.

---

## Slide 3 — Day 3 agenda

**One idea:** today the build is the activity.

- Note the shift explicitly: much less slide time than Days 1 and 2, two hands-on stretches plus the Studio.
- Reassure a mixed-skill room: the Build Sprint is guided, everyone starts together, and you'll be circulating the whole time.
- **Private planning note.** Your risk today is not overrunning on slides — it's the sprint. Some people will have something on screen in four minutes and some will still be staring at a blank chat after fifteen. Plan for that: keep the room together for the first ten minutes of the sprint, then let them diverge, then spend your time with the strugglers while fast finishers help their neighbours.
- The optional deep-dive (slide 25) is the valve for the racers, and it's real work rather than filler.

---

## Slide 4 — Warm-up: The cluttered chat

**One idea:** what the model can see right now shapes every answer — and that "right now" is called context.

- Mechanics: take an old, long, rambling chat and ask for a clean task in it. Then open a **fresh** chat and ask for exactly the same thing. Compare.
- If someone has no long chat handy, have them paste a wall of unrelated text first, then ask their question. Same effect in thirty seconds.
- **What they'll see:** the fresh chat's answer is usually sharper, more on-target, and shorter. The old chat's answer drags in irrelevant details, echoes the earlier topic's vocabulary, or answers a slightly different question than the one asked.
- **The debrief question is "why?" and the answer is the hook for the whole morning:** the model treats everything in view as relevant, because it has no way to know what you've mentally moved on from. You know the first half of that conversation is dead. It doesn't. To the model, that old material is still on the desk and still evidence about what you want.
- **The line worth landing:** a clean start beats a clever prompt surprisingly often. When an answer is disappointing, most people's instinct is to write a longer prompt in the same chat, which makes the actual problem worse.
- Keep it fast and light. This is the visceral hook, not the lesson — the lesson is the next four slides.

---

## Slide 5 — Part 1 transition

- Thirty seconds. "You just felt it — what's in view changes the answer. Let's understand that properly, because managing context is what separates a smooth build from a frustrating one."

---

## Slide 6 — What is the context window?

**One idea:** it's the AI's desk — only what's on the desk right now is being used.

This is the single most useful concept of the day and quietly explains prompting, files, memory, projects, and everything they'll do this afternoon.

**Define it plainly:** the context window is everything the model can see at this moment — your latest message, files you've attached, the conversation so far, and any instructions the app added invisibly. That's the model's entire world for this reply. Nothing else exists to it.

**Two facts to remember, and the reasoning behind each:**

1. **It's limited in size.** Measured in tokens — the word-fragments from Day 1. Modern windows are large (a book's worth of text in many tools), but large is not unlimited, and every file, every message, and every previous exchange consumes some of it. When it fills, something has to go: most apps quietly drop or compress the oldest material. **The word "quietly" is the problem** — you don't get a warning, you get an answer that's forgotten something you said an hour ago.
2. **It's all it knows in this moment.** Not "most of what it knows" — all. There is no other memory being consulted. If it isn't in the window, it doesn't exist for this reply.

**The nuance worth adding, because it explains a lot of frustration:** attention across the window isn't uniform. Material at the very beginning and the very end of a long context gets used most reliably; material buried in the middle of a very long context is the most likely to be effectively ignored, even though it's technically "in view." This is a well-documented pattern, and it has a direct practical consequence: **putting a critical instruction in the middle of a huge pasted document is close to not saying it.** Put your key instruction at the top or the bottom.

**The desk metaphor, used properly:** the desk is where the work happens. Put the relevant papers on it, and it works brilliantly. Bury it under every document you've touched this month and the work slows down, things get mixed up, and papers fall off the back. The skill isn't having a bigger desk — it's choosing what goes on it.

**Consequences you can state now and let them feel this afternoon:**
- Give it the right things and it shines; overload it and quality drops. **More text in view is not more understanding.**
- Every file you attach is a claim that this file is relevant. Attaching ten files when one matters actively dilutes the one that matters.

**Likely question:** *"Why not just paste everything, since the window is huge?"* — Three reasons: attention dilutes, irrelevant material competes with relevant material, and long contexts cost more and respond slower. Precision beats volume.

---

## Slide 7 — Working memory, not long-term memory

**One idea:** it's a brilliant amnesiac — sharp now, no memory of yesterday. Design around it.

- This resolves the most common frustration people have: *"why doesn't it remember what I told it yesterday?"*
- **By default:** a new chat starts blank. It doesn't remember the previous conversation. Close the chat and that context is gone. Each conversation is a fresh desk, cleared overnight.
- Be precise, since apps muddy this: some products add a memory feature that carries facts across chats, and a Project keeps files loaded. Those are **app features layered on top** — exactly the model/app distinction from Day 1. The underlying model still starts every reply with nothing but what's in the window. Anything that looks like memory is something the app is re-inserting for you.
- **The reframe that matters: this isn't a flaw to fight, it's a fact to design around.** People waste real energy being annoyed by it. The productive response is to decide, deliberately, where your important context lives.
- Three options, which is exactly Part 2's agenda: bring the context back each time, use a place that holds it for you, or keep it in files you control.
- **Say the connection to their own project:** this is precisely why their spec lives in a repo file rather than in a chat. A chat is weather; a file is climate. Everything important this week is in a file for exactly this reason.
- Silver lining worth mentioning: the amnesia is also a feature. Every new chat is a genuinely clean slate with no accumulated confusion — which is why "start a fresh chat" is such an effective fix.

---

## Slide 8 — Context hygiene

**One idea:** four cheap habits that dramatically improve results — and they'll need all four this afternoon.

1. **Fresh chat per task.** New, unrelated task → new conversation. It costs nothing and prevents the pollution they saw in the warm-up. The reason people don't do it is that opening a new chat feels like losing progress. Name that feeling and correct it: you lose nothing that mattered, because anything that mattered should be in a file.
2. **Bring only what's needed.** Attach the one relevant file, not ten. Every extra document is competing for attention with the one that matters. If you must include several, say explicitly which is the primary source.
3. **Summarize and restart.** **This is the pro move of the whole slide and they will need it today.** When a build chat gets long and confused, don't fight it — ask it to summarize the current state: what we've built, what works, what's broken, what we decided. Then open a fresh chat, paste the summary, and continue. You keep the knowledge and drop the clutter. Tell them explicitly: *"when you hit a wall this afternoon, this is the first thing I'll tell you to do — try it before you call me over."*
4. **Re-state the goal.** In a long thread that's drifting, repeat the goal and constraints. It's not redundant; you're putting the important instruction back at the *end* of the context, where attention is most reliable.

- The meta-point tying them together: **context is a resource you manage, not a container you fill.** People who work well with these tools are constantly curating what's in view, and it looks effortless from outside because the curation is invisible.
- Say you'll be reminding them of habit 3 all afternoon. Then actually do it — it's the fix for about a third of the problems you'll be called over for.

---

## Slide 9 — The cost of clutter

**One idea:** if answers are getting worse mid-chat, the problem is usually the clutter, not the model.

- Connect the warm-up to consequences. As a chat fills with unrelated content, four things happen:
  - **It clings to old, irrelevant details.** An earlier constraint you've abandoned is still in view, and still being honored.
  - **It mixes earlier and current tasks — drift.** You asked for a summary two hours ago; now you're asking for code, and the code arrives with unnecessary explanations because summarizing is still in the air.
  - **It runs out of room and quietly forgets things.** This is Day 2's silent truncation wearing a different hat — the failure that doesn't announce itself. Call back to it by name; the vocabulary from yesterday should keep earning its keep.
  - **Answers get vaguer the longer you go.** Partly attention dilution, partly the model averaging over an increasingly mixed set of signals about what you want.
- **The skill is noticing the dip and acting on it.** Most people's response to degrading answers is to try harder in the same chat — longer prompts, more explanation, more frustration — which adds clutter and accelerates the decline. That's the trap. Name it clearly, because they will each fall into it this afternoon.
- **Give them the tell:** the moment you find yourself repeating something you already said, or the model reintroduces a thing you already removed, the context is polluted. Stop and clean up. That specific trigger is more useful than "notice quality dropping," which is too vague to act on.
- Optional live demo if time allows: keep asking loosely related follow-ups in one chat until it visibly degrades, then re-ask the same question fresh. It's the warm-up again but under your control, and it's more convincing when it's the same question.
- Land it: **protect the context; it's your most valuable resource this afternoon.**

---

## Slide 10 — Part 2 transition

- Thirty seconds. "If context is a desk, you also need filing cabinets. Let's look at where your project's information can live, so you're not re-pasting everything into every chat."

---

## Slide 11 — Four homes for information

**One idea:** temporary → chat; about you → memory; about the project → project; outside world → connectors.

- The purpose of this slide is to stop people cramming everything into one chat. Walk each home with a one-line example and move.
  - **Chat** — this conversation only. Fast, temporary, forgotten after. Right for one-off work: rewrite this paragraph, explain this error.
  - **Memory** — facts the app remembers about you across chats. Right for durable personal context: your role, your preferences, how you like output formatted. Wrong for project detail, which changes constantly and shouldn't follow you into unrelated work.
  - **Project / workspace** — a bounded space with its own files and instructions. Right for anything you'll work on across multiple sessions. This is the one that matters this week.
  - **Connectors / tools** — access to outside sources or actions: search, a document, an app. Right when the information lives somewhere else and shouldn't be copied.
- **Don't get lost in product specifics.** Feature names differ by tool and change every few months; the four categories are durable. Say that openly — it's the same argument you made on Day 1 for teaching a framework rather than a tool.
- **The rule of thumb is the keeper.** Say it, then repeat it once. It's the whole slide.
- Apply it to their project immediately, because abstraction without application won't survive lunch: their spec and knowledge belong in the project and the repo, not retyped into each chat. Their preferred output style belongs in memory. A one-off "fix this error" belongs in a throwaway chat.

---

## Slide 12 — The three you'll actually use

**One idea:** a Project is the big unlock for building over multiple days.

- **Chat** — one task, right now. Great for quick, throwaway work. Nothing wrong with it; the mistake is using it for everything.
- **Project** — a workspace that always has your files and instructions loaded. **This is the unlock, and here's why it matters concretely:** every message you send inside it already has your spec in context. You stop starting each session with a wall of re-pasted background, and you stop getting answers that contradict decisions you made yesterday. For a build that spans Wednesday, Thursday, and Friday, this is the difference between compounding progress and starting over daily.
- **Reusable instructions** — a saved "how to do this," a runbook for a task you repeat. The idea: instead of re-explaining your method every time, you write it once and apply it. That's their `04-skill.md`.
  - The test of a good instruction file is stated on slide 25 and worth previewing: give it to a fresh chat and see whether it can rebuild the thing without you. If it can't, the file is missing a step you were supplying from your head without noticing.
  - This is also the exact same skill as writing a good process document for a colleague — and it fails for the same reason, which is unexamined expertise.
- **Practical instruction: tell them to set up a Project for their build right now, before the break.** Two minutes, and it pays back all afternoon. If you leave it as "you could do this," most won't.
- Note the pattern across all three: you're moving information from your head into a place, once, so you never have to move it again. That's the same instinct as committing to a repo.

---

## Slide 13 — Knowledge ≠ process

**One idea:** sources tell it *what*; instructions tell it *how*.

- A clarifying distinction that resolves a lot of "the output feels off" confusion.
- **Knowledge** — the facts and materials. Files, data, references, the spec's feature list. What the task is *about*. You supply it as attached sources.
- **Process** — the steps and standards. How the task should be done. You supply it as instructions or a runbook.
- **The two common failure modes, and people recognize themselves in one of them:**
  - Dumping knowledge with no process: you attach five documents and say "write the report." It has everything it needs and no idea what good looks like, so it produces something generically competent and not what you wanted.
  - Specifying process with no knowledge: elaborate instructions about tone, structure and standards, but the underlying facts aren't there, so it fills them in — and now you have a beautifully structured document containing invented content.
- **Apply it to today's build, because this is where they'll use it in an hour:**
  - *Knowledge* — what the app does, the features, the data, the example content, who it's for.
  - *Process* — "build it as a single HTML file, mobile-friendly, comment the code, no external libraries, keep it under 200 lines."
  - Both matter, and the process half is the one they'll forget. Notably, "single HTML file" is a process instruction that determines whether their prototype is easy or painful to commit and host later. One sentence on Wednesday morning saves an hour on Friday.
- Tie back to Day 2 if you want the through-line: Context in RICE is mostly knowledge; Expectation is mostly process. Same distinction, different vocabulary.

---

## Slide 14 — Access is not permission

**One idea:** capability is not authority — granting access is your decision, not the model's.

- Keep this short. It's a seed for tomorrow's permissions and least-privilege discussion, not a full treatment.
- **What connectors add:** reach outside the chat — search, a document, an app, a calendar, a database. They turn "talk about it" into "do it." That's a genuine step change, and it's the doorway to agents tomorrow.
- **What stays yours:** the decision to grant access, the judgment about what's appropriate, and the responsibility for what it touches.
- **The principle, said plainly:** just because it *can* reach something doesn't mean it *should* act on it. A model given access to your files has no way to know which of them are sensitive, which are drafts, and which are none of its business — it has capability, not judgment about your organization.
- Connect back to the delegation ladder from Day 1, because this is the same ladder wearing technical clothes: granting a connector is climbing from rung 2 toward rungs 3 and 4. Same question applies — what's the blast radius, and can I undo it?
- One forward-looking line worth planting for tomorrow: **the safe default is the least access that gets the job done.** Read-only before read-write. One folder before the whole drive.
- If someone asks about risks, one sentence is enough today: a tool that can read your documents can be influenced by what's *in* those documents, which is why tomorrow's session takes permissions seriously. Then move on.

---

## Slide 15 — When running your own model matters

**One idea:** sometimes the data can't leave, and then you bring the model to the data.

- Keep it light, four minutes, and don't rabbit-hole into model names — they perish in months and the principle doesn't.
- **The reasons to self-host, with the reasoning:**
  - **Data residency and PDPL.** Some data must stay in-country or on your own servers. In that case it doesn't matter how good a public tool is — sending the data to it isn't an option. Highly relevant in a SDAIA room, where a lot of the audience works in or with government.
  - **Sensitivity.** Data that can't go to a public tool regardless of location: personal records, classified material, unreleased commercial information.
  - **Cost or control at large scale.** Per-request pricing is excellent at small volume and can invert at very high volume. Self-hosting also gives you version stability — a hosted model can change underneath you, which matters if you've validated a workflow against a specific version.
  - **Offline or fully private environments.** Some networks simply have no external access.
- **The trade-off, stated honestly, because self-hosting is often oversold as a pure win:** more control means more responsibility. You now own the hardware, the updates, the security, the monitoring, and the safety layer that a hosted provider was supplying for free. Self-hosted models are also typically a step behind the frontier. It's the right call when the constraints demand it, and an expensive detour when they don't.
- **For this week: not needed.** Their project is low-risk with invented data. Say that clearly so nobody thinks they're missing a requirement.
- The transferable instinct to leave them with: **the question isn't "which model is best?" — it's "where is this data allowed to be, and what does that leave me?"** Constraints first, tools second. That's the same logic as Day 1's delegation thinking.

---

## Slide 16 — Part 3 transition

- Thirty seconds, energy up. "A chat message disappears. What you actually want is a *thing* — a working page you can open, keep, and hand to someone. Let's build one."

---

## Slide 17 — A chat reply is not the deliverable

**One idea:** from today on, always ask — what's the artifact I'm walking away with?

- A mindset flip, and it's more important than it sounds.
- **The reply:** lives in the chat, easy to lose, hard to reuse, hard to hand to anyone. And the dangerous part — **it feels like progress.** You had a productive-feeling hour, you got good answers, and at the end you own nothing you can point at. Most people's AI usage looks exactly like this, and it's why they can't answer "what did AI actually get you this month?"
- **The artifact:** a real file. A page, an app, a document. You can run it, save it, version it, share it, put it on GitHub. It exists independently of the conversation that made it.
- Say the honest version out loud: a hundred brilliant chat answers are worth less than one working file, because the file can be opened tomorrow by someone who wasn't in the conversation.
- **Give them the habit as a question they ask before starting:** *what am I walking away with?* If the answer is "a better understanding," fine — that's a legitimate goal and a chat is the right tool. If the answer is "a thing," then decide what the thing is *before* you start, or you'll drift into an hour of pleasant conversation.
- For their project the artifact is unambiguous: a working prototype in the repo, plus its files. That's what gets graded, demoed, and shared.
- This reframes AI from "a thing I chat with" into "a tool that makes things," which is the reframe that separates people who get value from these tools from people who get entertainment.

---

## Slide 18 — Meet Claude Artifacts

**One idea:** this is the fastest path from idea to something clickable, and it needs no setup.

- **What it is, in plain terms:** a panel beside the chat where Claude builds a real, running thing. Web pages and small apps preview live. You change them by asking. Nothing installs, nothing is configured, it runs in the browser.
- **Why it's right for this room:**
  - **It's the great equalizer for non-coders.** The barrier to building software has historically been syntax and setup, not ideas. Both of those are removed here. Someone who has never written a line of code will have a working page today.
  - **The feedback loop is instant.** Describe → see → refine. You're not imagining what the code does; you're clicking it. Fast feedback is what makes iteration work, and iteration is what makes quality.
  - **The code is yours.** You copy it into the repo when you like it. It's a real file, not a locked-in product.
- Show the panel briefly if you can — even fifteen seconds of "this is what it looks like" removes a lot of anxiety.
- **Be honest about alternatives**, and say it plainly: Gemini and various dedicated app-builders do similar things. They should use whatever they're comfortable with; you'll support Claude as the default because they have Pro access and because you can help fastest with one tool. This honesty costs you nothing and buys credibility with anyone who arrived with a preference.
- Set expectations correctly to prevent disappointment: this builds **small, self-contained things** very well — a page, a calculator, a tracker, a form, a small game. It is not how you build a large production system with a database and user accounts. That's exactly the right size for a one-week MVP, which is why the course is scoped this way.
- One practical note that will save them pain: ask for **a single self-contained HTML file.** It's easier to copy, easier to commit, and it's what hosts for free on GitHub Pages on Friday. Say this now and repeat it in the demo.

---

## Slide 19 — The build loop (DEMO THIS LIVE)

**One idea:** same describe → check → refine loop from yesterday, except now it builds.

**Do this live. A small build in front of them is worth more than any explanation.** Pick something tiny — a tip calculator, a colored to-do page, a countdown timer. Five minutes maximum.

**The four steps, and what to model in each:**

1. **Describe** — use RICE out loud so they see yesterday's material in action. What it is, who it's for, the key features, and the process instruction: "build it as a single self-contained web page." Narrate your choices — "notice I'm telling it the audience, and notice I'm asking for one file."
2. **See it** — the preview appears. **Actually click around in front of them.** Try the thing that's obviously going to be broken. This models the behavior you want: you don't read the code and judge it, you use it and find out.
3. **Refine** — **one change at a time.** Say why, because this is the discipline that matters most today: if you ask for five changes and two of them break something, you have no idea which. One change, look, next. It feels slower and it is dramatically faster.
4. **Save** — copy the code into a file in the repo. The artifact only counts once it's committed.

**Model the reaction to a bug, deliberately.** Something will break during your demo — welcome it. Don't panic, don't apologize, don't hide it. Describe the bug precisely and ask for a fix: "when I click Add with an empty box, it adds a blank row — it should ignore empty input." That sentence is the whole skill, and it's a direct application of Day 2's feedback structure: evidence, impact, requested change. Say that out loud.
- If nothing breaks, break it on purpose — enter something silly and show what happens. They need to see a bug handled calmly before they hit their own.

**One more thing worth demonstrating if you have the time:** show a vague request ("make it nicer") producing a random change, then a specific one ("increase the spacing between rows and use a larger font for the total"). Ten seconds, and it re-teaches yesterday's core lesson in today's context.

**Keep the demo small.** The temptation is to build something impressive; resist it. The goal is that everyone believes *they* could do it, and an impressive demo achieves the opposite.

---

## Slide 20 — From spec to prototype

**One idea:** get the smallest working thing first — perfect is Thursday's problem.

- **Start from what they already wrote.** Paste `02-spec.md` as the opening prompt, and ask for the simplest version that runs.
  - Say the satisfying part out loud: the document they wrote yesterday *is* the prompt. That's the payoff for a session that may have felt like paperwork.
  - Small refinement worth mentioning: paste the spec, but add the MVP instruction explicitly, or it'll try to build every feature at once and produce something that half-works everywhere instead of fully working somewhere.
- **The MVP instinct, and why it isn't just about time:**
  - **Build the skeleton first, features after.** A working skeleton is something you can test, demo, and commit. A half-built full-feature version is nothing at all — you cannot show it, you cannot test it, and you cannot tell whether it's close.
  - **Keep a version that works at all times.** This is the single most valuable habit today. If they always have a working version committed, then every experiment is safe — worst case they discard the change and go back. That is exactly yesterday's risk matrix in practice: **committing regularly is how you engineer reversibility.**
  - **Add one feature, test, commit.** Small increments mean when something breaks, you know exactly what broke it. The alternative — six changes then a discovery that nothing works — is where the afternoon disappears.
- **Use `03-evaluation.md` as the checklist.** Yesterday they wrote what a good version must do. Today they check the running thing against it. That's the eval loop with a real artifact instead of a prompt, and it's the moment yesterday's abstract exercise becomes obviously useful.
- Name the pattern honestly: **this is how hackathon teams ship.** Smallest working thing, then layer. Not because they're sloppy, but because a working thing at every moment is the only reliable way to have a working thing at the deadline.
- Then release them.

---

## Slide 21 — Build Sprint (40 min)

**One idea:** aim for "it runs," not "it's perfect."

- The heart of Day 3. Everyone builds v0 while you circulate hard.
- **Run it in two phases.** Keep the whole room roughly in sync for the first ten minutes so *everyone* gets something on screen — that first preview is the confidence moment and nobody should miss it. After that, let them diverge and go to whoever needs you.
- **The stuck are your priority.** Someone frozen at minute fifteen with a blank screen is at real risk of disengaging for the rest of the week. Get them to *anything* running, even a trivial version, and they'll recover. A person with a working ugly thing is in a completely different psychological state from a person with nothing.
- **The four problems you'll actually meet, and the fix for each:**
  1. **Blank page paralysis** — they're overthinking the first prompt. Fix: tell them the first prompt doesn't matter much because they'll iterate. Paste the spec, ask for the simplest version, go.
  2. **Too ambitious for v0** — they asked for everything at once and got a tangle. Fix: start again with one feature. Restarting after eight minutes is cheap and they need to learn that.
  3. **Broken output and rising panic** — they're staring at an error. Fix: teach the sentence — *describe the bug, ask for a fix.* Do it with them once and they'll do it themselves after.
  4. **The polluted chat** — twenty muddled messages and answers getting worse. Fix: summarize and restart, from slide 8. **This will be your most-used piece of advice today.**
- **Recruit fast finishers as helpers immediately.** It scales you, it's good for them, and it builds the room dynamic you want for Thursday.
- **Celebrate the first working previews out loud, by name.** The energy is genuinely contagious and it converts the anxious into the willing faster than any reassurance from you.
- Watch for the perfectionists — people polishing colors before the thing works. Redirect: does it do the one real thing yet? Polish is Thursday.

---

## Slide 22 — What lands in your repo

**One idea:** a working file in your repo beats a brilliant chat you'll never find again.

- Close the loop from artifact to committed deliverable, since an artifact that stays in the chat panel is not a deliverable.
- **What to save:**
  - The prototype code in the repo, ideally as `index.html`. The filename matters for Friday — it's what GitHub Pages serves by default.
  - An `/outputs` folder for anything the project generates, if it generates anything.
  - A note in the README: what it is and how to open it. Two sentences. Written for someone who wasn't here.
- Commit messages that a human can read — part of the rubric, and free marks.
- **Plant the Day 5 hook, and make it exciting because it genuinely is:** a single `index.html` in a public repo can be hosted free on GitHub Pages. That means a real, public, shareable link to their project by Thursday. Not a screenshot, not a zip file — a URL they can send to anyone.
- Say why that matters beyond the course: it turns the repo requirement from an assessment chore into something they'd want anyway. A link to a working thing is a much better portfolio item than a description of one.
- One line of practical advice: commit whenever it works, not when it's finished. Working state → commit. It takes fifteen seconds and it's their undo button.

---

## Slide 23 — Project transition

- Thirty seconds. "Studio time — keep building, I'll come to every table. By the end of today your project is no longer an idea; it runs."

---

## Slide 24 — What to commit today

**One idea:** the target is "it opens and works" — everything after that is improvement.

- **Build:** a prototype that runs and does one real thing, saved into the repo, with an `/outputs` folder if relevant.
- **Document:** start `04-skill.md`, and update the README.
- **`04-skill.md` deserves a proper explanation, because it's the easiest thing to skip and the least obvious.** It's the reusable instructions they used to build this — the recipe. Not documentation of the finished product, but the *method*: how you set it up, the key prompt or prompts that worked, the process constraints you gave ("single HTML file, mobile-friendly"), the order you built things in, what you'd tell someone doing it again.
  - Why it's worth their time and not busywork: it's what lets them rebuild or extend the project without re-deriving everything, it's the documentation component of the rubric, and — the real reason — **writing it down is how you find out which parts of your method you can't actually articulate.** Those are the parts that were living in your head, and they're exactly the parts that'll be missing when you hand this to anyone else.
  - Keep the bar low: half a page of notes written as you go beats a polished document written from memory tomorrow.
- **Keep the bar at "it works," not "it's finished."** Say it plainly — the end-of-day target is that their project opens and does something. Anyone who hits that has had a successful day.
- Remind them: commit whenever a version works. Several small commits today, not one big one at 3pm.

---

## Slide 25 — Optional deep-dive (only if ahead)

**Both are real work, not filler. Use them for groups that race ahead.**

- **Option A — write and test a reusable skill file.** Write the build steps as clear instructions, then run the real test: **give them to a fresh chat and see whether it rebuilds the thing without your help.**
  - This test is the valuable part and it's worth explaining before they start. It almost always fails the first time, and the failure is the lesson: the missing steps are the ones you supplied from your own head without noticing. That gap is the difference between knowing how to do something and being able to hand it over — the exact problem every organization has with documentation.
  - The corrected version is their `04-skill.md`, so this is deliverable work, not an exercise.
- **Option B — build the same spec in a second tool.** Same spec, different builder, compare what each produced.
  - What they'll notice: different structure, different default styling, different assumptions about what you meant, different amounts of code. Same request, different landing.
  - The payoff is that it makes Day 1's model ≠ app concrete through experience rather than assertion, and it makes them harder to fool by "tool X is better than tool Y" claims. The honest finding is usually that the differences shrink as the spec gets more precise — which is a nice reinforcement of Day 2.
- Skip both entirely if the room is fully occupied building. Nobody needs enrichment during a productive sprint.

---

## Slide 26 — Project Studio, Day 3 (60 min)

**One idea:** everyone to a running v0 before anyone polishes.

- Same rhythm, but today you circulate faster and more often. **Early bugs are where people give up**, so a stuck person needs you in two minutes, not eight.
- **Your coaching priorities, in strict order:**
  1. **Get everyone to a running v0.** Nobody should still be at zero when the studio ends. This outranks everything else, including quality.
  2. **Teach "describe the bug, ask for a fix"** — don't fix it for them. Say the sentence with them once, let them type it, and they own the skill. This is also a preview of tomorrow's whole theme.
  3. **Shrink scope ruthlessly for anyone drowning.** The question that works: what's the one thing this must do? Cut everything else. A finished small thing beats an unfinished ambitious one, on the rubric and in life.
  4. **Push clean commits.** Working version equals commit. Some people will build all afternoon and commit nothing, then lose work or panic on Thursday.
- Watch for the "summarize and restart" moment — you'll spot it as a person scrolling up through a long chat looking increasingly annoyed. That's your cue.
- Fast finishers: one more feature, or write `04-skill.md` well enough to rebuild from scratch.
- **This is the most fun studio of the week.** Keep it upbeat, celebrate every prototype that opens, and let the room be a bit noisy. Wednesday afternoon energy carries into Thursday.

---

## Slide 27 — Share-out & exit card (15 min)

**One idea:** seeing peers' working builds normalizes "rough but working."

- **Demo time (10 min):** two or three people show their prototype *running*.
  - Live demos are much more motivating than descriptions, and the most useful thing that happens is that the room sees rough, unpolished, genuinely working things. That kills the private fear that everyone else's is better.
  - Pick deliberately: one confident demo and one from someone who struggled and got there. The second is the more valuable of the two.
  - **Ask about a bug they fixed and how** — that primes tomorrow, where the whole day is about pointing agents at broken things.
- **Exit card:** what my prototype does, the context habit that helped most, and what I want an agent to help me with tomorrow.
  - That third question is doing real work: it produces tomorrow's task list. Tell them to bring the answer.
- **Acknowledge the milestone properly.** Their project runs. Two days ago it was an idea and yesterday it was a document. That deserves a moment — say it, let the room feel it.
- Close on the tagline: **right information, right place — then build the real thing.**

---

## Slide 28 — Tomorrow: Work with Agents

- Two minutes. Send them off proud and curious.
- Tomorrow levels up: AI that doesn't just answer but *acts* — pointed at the very prototype they just built, to fix bugs and add features, the way hackathon teams work.
- **The homework matters and takes five minutes: a "bugs and wishes" list.** What's broken, what's missing, what they'd add next. That list becomes tomorrow's agent tasks, so people who bring one start building at 9:30 and people who don't spend the morning deciding what to do.
- Frame it appealingly: tomorrow, that list of annoyances becomes a to-do list you hand over.
- Confirm the time, end on time. Note for yourself: the hump is behind you. Everything from here is improvement and shipping, and the room's confidence is about to be much higher than it was this morning.

---

## Your Day 3 cheat sheet

**Five lines to repeat until they're sick of them:**
1. The context window is the AI's desk — only what's on it right now is being used.
2. More text in view is not more understanding.
3. When a chat gets muddy: summarize, start fresh, paste the summary, continue.
4. What's the artifact I'm walking away with?
5. Working version equals commit — that's your undo button.

**The one demo that matters:** build something tiny live (slide 19), break it on purpose, and fix it by describing the bug.

**If you're running behind, cut in this order:** self-hosting slide to 90 seconds · four homes to the rule of thumb only · cost-of-clutter demo skipped · knowledge/process to one example. **Never cut:** the live build demo, the Build Sprint, the Studio.

**If you're running ahead:** slide 25 — Option A is the better use of time, since it produces a real deliverable.

**Your most-used piece of advice today, guaranteed:** summarize and restart.
