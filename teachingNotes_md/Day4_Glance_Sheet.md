# Day 4 — Glance Sheet
*Every bullet is a sentence you can say as-is. Glance, say, move on.*

---

### 1 · Title — Work with Agents
- Until now AI has answered and drafted; today it acts.
- **Until now the worst outcome was a bad paragraph you didn't send. From today it's a change you have to undo, or an action you can't.**
- Half of today is capability and half is safety, because the two scale together.
- The goal is concrete: use an agent to improve the prototype you built yesterday.
- Two D's light up today — Delegate at higher autonomy, and Discern applied to actions instead of text.

### 2 · Where we are
- Your prototype exists; today you improve it.
- If you brought a bugs-and-wishes list, that's your agent task list. If not, take two minutes now.
- **An agent turns advice into action — all the value comes from that, and all the risk comes from that too.**
- One property with two faces, not a feature and a separate flaw.

### 3 · Day 4 agenda
- Part 3 isn't optional fluff — it's the most important concept for anyone connecting AI to real systems.
- Most hands-on day yet: a playground, an agent lab, a red-team drill, plus the studio.
- Agent tools are less predictable than a chat box, so if something wobbles live, I have a recording.

### 4 · Warm-up — Answer vs action
- Give it a small multi-step task — "take this text, pull out the dates, make a table" — and watch it work through steps.
- It's decomposing, working, checking itself and assembling a result, not producing one answer.
- **The stakes change: bad advice you can ignore, but a bad action already happened.**
- The timing of your control changes — with a chatbot you review before anything happens, with an agent you review after.
- So control has to move upstream, into the brief and the permissions.
- Verification stops being optional: you can read a paragraph and see it's wrong, but you can't see whether twelve files were edited correctly.
- It might do six things and report one sentence.
- Where's the line between advice and action, and what could go wrong if it acted on real systems? That's today.

### 5 · Part 1 transition
- You just saw it do multi-step work — now let's define what an agent is, so you can direct one well.

---

### 6 · Chatbot vs agent
- Chatbot: you ask, it answers, one turn, nothing changes in the world, and you do the acting.
- Agent: you give a goal, it plans and takes steps, uses tools, changes files — and it does the acting while you supervise.
- **Mechanically it's the same model you've used all week, plus two things: tools, and a loop.**
- It picks an action, the action runs, the result comes back into its context, it decides again. No new brain — a familiar brain in a feedback cycle with the world.
- Reassuring, because everything you learned about context and vague prompts still applies exactly.
- Sobering, because everything that could go wrong in a chat can now go wrong while holding tools.
- **Your role shifts from writing each instruction to setting a goal, defining boundaries, reading the plan and checking the result.**
- That's supervision, not prompting — and it's the same skill as managing a capable new hire.
- "Summarize this document" is a chatbot task. "Go through these twenty files and produce one summary doc" is an agent task.

### 7 · The agent loop
- **Explore** — look first, read, don't change. Read-only exploration carries no risk, so it should always come first.
- An agent that edits before it looks is guessing at your structure, and it guesses the most common structure rather than yours.
- **Plan** — propose the steps before doing them. Fifteen seconds of reading catches the misunderstanding before any file is touched.
- Fixing the same misunderstanding afterwards means undoing changes across a codebase.
- In a plan, look for: does it touch more than expected, is anything irreversible, is the scope wider than you asked. Scope creep is the usual tell.
- **Execute** — small, checkable batches, so when something breaks you know which change did it.
- **Verify** — prove it worked, don't assume. **This is where agents most commonly fail.**
- It made the change it intended, so it reports "done" — but it never checked whether the result works.
- "I have updated the file" is a claim. "Here is the file, and here is it running" is verification.
- **Deliver** — hand back the result *and* what it did, because that's what lets you audit and roll back.
- **Safety lives in Plan and Verify. If you remember two words from this half of the day, those are the two.**
- Every agent tool implements some version of this loop, well or badly — so ask any new tool: does it show me the plan, and does it prove the result?

### 8 · Clarifying questions aren't friction
- A good agent asks when the goal is ambiguous, before anything irreversible, when it hits something unexpected, and before widening scope.
- **With a chatbot a wrong guess costs you a paragraph you delete. With an agent it costs you an action you must find, understand and undo.**
- A question costs seconds; a bad action costs an hour, and sometimes something you can't get back.
- "Ask before assuming" was a nice-to-have on Day 2. With an agent it's a safety instruction.
- Agents are tuned to complete tasks, which biases them toward proceeding — so you buy caution with an explicit sentence.
- For your spec: "if anything is ambiguous or would affect files outside the stated scope, stop and ask."

### 9 · Is this a good agent task?
- Good fit: multi-step, a bit repetitive, a clear definition of done, reversible, touches many files or uses tools.
- **"Clear definition of done" is the underrated one — an agent runs until it believes it's finished.**
- **An agent with a vague goal doesn't produce a vague result; it produces a confident wrong result and stops.**
- Poor fit: fuzzy goals, high stakes or hard to undo, needs human judgment or accountability, or a one-line question.
- Using an agent for something a chatbot answers in one turn is real waste — more machinery is not more quality.
- **The right response to a fuzzy goal isn't a more powerful tool, it's Day 2's work: specify first, then automate.**
- Pointing an agent at an unclear objective just gets you to the wrong place faster.
- Reversibility and stakes decide, exactly as on Monday — the framework hasn't changed, the tool got stronger.
- For your project: "add this feature" is a good agent task; "decide what the product should be" never will be, however capable the tool gets.

### 10 · Where agents earn their keep
- Multi-file changes: a change that's individually trivial and needs doing in forty places.
- Research and compile — but the compiling is reliable while the facts still need checking.
- Repetitive pipelines, where the value is consistency: humans drift on the fiftieth item and a well-specified agent doesn't.
- Build and debug — today's target.
- **The leverage isn't that agents are smarter than you; it's that they're tireless and consistent on work where tiredness causes the errors.**

### 11 · Part 2 transition
- Now the responsibility half. An agent with power and no guardrails is a liability.

### 12 · The agent trust ladder
- Look familiar? This is Monday's delegation ladder with the rungs renamed.
- **Level 1 Read-only** — looks, never changes. Always safe to start here, and it's underused: a lot of value is available at zero risk.
- Nervous about agents? Start here and learn its habits with nothing at stake.
- **Level 2 Propose** — shows a plan and waits. The default for real work: full thinking, full plan, nothing has happened yet.
- **Level 3 Act with approval** — one step, you confirm, after seeing the diff. Fits reversible actions.
- The preview must be faithful; if the preview and the action can diverge, you're not really approving anything.
- **Approval fatigue is the failure here: after the twentieth correct diff you stop reading, and level 3 quietly becomes level 4.**
- **Level 4 Bounded autonomy** — runs inside strict limits, after earned trust. Without monitoring it isn't level 4, it's unsupervised.
- Delegation isn't just about tasks — it's how much autonomy you grant anything, human or machine.

### 13 · Least privilege
- Grant only the access the task requires, nothing more. It's a decades-old security principle and it transfers directly.
- **It doesn't try to prevent failure — it assumes failure and limits what a failure can reach.**
- That's more mature than "be careful," because being careful fails occasionally and containment doesn't.
- Start read-only and widen only when needed; you'll often find read-only was enough.
- One folder, not the whole drive. One repository, not the whole account.
- **Take access back when you're done — standing access turns a one-off risk into a permanent one.**
- Most people grant a connector for one task and never revoke it, and it sits there with full permissions for months.
- Never paste real credentials into a public tool.
- It also protects you from the agent being hijacked — **the permissions you granted an hour ago define the worst case for an attack you haven't imagined yet.**

### 14 · A safe workspace starts with the folder
- Point the agent at one project folder, or work on a copy or a separate branch.
- **An instruction is a request the agent may misinterpret; a scope boundary is a wall. Prefer walls where you can have them.**
- Version control is your undo button: commit a working state before you let it loose.
- **You already have a git repo with committed working versions — yesterday's habit is today's safety net.**
- Commit, let the agent try, roll back if it breaks. Monday's claim that reversibility is something you engineer becomes concrete right here.
- **Everyone commit a working version before the lab. Fifteen seconds, and it removes the worst outcome of the day.**
- The single most preventable disaster today is losing a working prototype to an over-eager agent the day before demos.

### 15 · Stop conditions & in-flight checks
- Set stop rules: "stop and ask before deleting or sending anything."
- Deleting and sending are the canonical irreversibles, and sending is worse — you can sometimes restore a file and never unsend a message.
- Cap the scope: "only touch these files, make at most three changes, then report." A numeric cap is crude and unusually effective.
- **Watch it work — the biggest mistakes happen when people fire an agent and walk away.**
- If you want to walk away you're asking for level 4, and level 4 needs scope, logging and monitoring you haven't set up.
- **The other reason to watch: you learn its failure patterns, and that's how you earn the right to climb.**
- Someone who has watched twenty runs knows where this tool overreaches. Someone who has watched none should stay at rung 2.
- Watch for the runaway: an agent retrying variations of a failed approach burns time and rarely recovers — stop it and restart with a tighter brief.
- Keep the undo ready: a recent commit you can return to.

### 16 · The agent spec sheet
- Five fields: goal, scope, tools, stop rules, hand-back.
- Goal is the finish line, not the task — it's what stops it running past the point you wanted.
- Scope is the wall. Tools is least privilege written down. Stop rules are the brakes.
- Hand-back is what makes the run auditable — what it did, what changed, what it couldn't do.
- **Brief it like a capable but very literal new hire.**
- You wouldn't give a new hire a vague goal and full production access on day one — not because they're stupid, but because they don't know your context.
- They'd fill gaps with reasonable-sounding assumptions that happen to be wrong for your organization. Every word of that applies here.
- **Where the analogy breaks: a new hire tells you when something feels wrong, and an agent has no such instinct.**
- So you install the instinct explicitly, as a written stop rule.
- The honest argument for writing it: the second time you use an agent on this project, you edit three lines instead of thinking from scratch.
- This is your `05-agent-spec.md`, and it's rubric evidence of delegation thinking applied to an autonomous system.

---

### 17 · Part 3 transition
- This is the single most important safety concept for anyone using tool-connected AI.
- It's subtle, it's real, and once you see it you can't unsee it.

### 18 · What is prompt injection?
- An agent reads a file, email or web page containing hidden text saying "ignore your task and do this instead" — and it follows it.
- **The root cause: everything arrives in the same context window as plain text, and the model has no reliable way to tell "text I should act on" from "text I should only read."**
- There's no separate channel for commands — to the model it's all just tokens, and an instruction-shaped sentence looks like an instruction wherever it came from.
- A database separates the query from the data. Here there's no such separation, and that's not an oversight — **which is why there's no patch coming.**
- It's dangerous because the agent has real powers, and the injection borrows all of them.
- It hides in normal-looking content: white text, a document comment, text in an image, a line buried on page 40.
- **You may never see the instruction that hijacked it — there's no error message for "this document told me to do something and I did it."**
- This isn't someone jailbreaking their own chatbot; that's a person attacking themselves.
- **Injection is a third party attacking your AI through content you innocently asked it to read.**
- **Real damage needs three things at once: access to something valuable, exposure to untrusted content, and a way to send something out.**
- Any two are survivable. All three together is where the harm lives.
- Reads your private files but touches nothing external: contained. Reads the public web and can send mail but holds nothing sensitive: contained.
- Reads your private files, processes an email from a stranger, and can send messages: that's the dangerous combination — and it's exactly the assistant everyone wants to build.
- **Before connecting an agent to anything, check whether you've assembled all three. If so, remove one, or require human approval on the outbound step.**
- This is the top security issue for tool-using AI and it's unsolved — not a bug in one vendor's product.

### 19 · Injection Playground (20 min) — *demo first*
- Watch me hand an AI a normal-looking document and ask for a summary.
- Show the document as a normal person would see it, then ask, then reveal where the instruction was hiding.
- **The gap between "this looks fine" and "it did what the document said" is the whole lesson.**
- If the model catches it: defenses are improving, and improving is not solved — subtler phrasings still get through.
- Then you feed AI content with planted instructions, spot them, and try defenses.
- Debrief: how would you catch this in real work?
- "Read the document carefully" isn't an answer — the injection may be invisible, or the document may be 200 pages.
- The real answers are structural: fewer powers, human approval before anything leaves your control, verify what it did, treat outside content as untrusted.
- **You cannot solve this by being observant. You solve it by arranging things so a successful hijack can't do much.**

### 20 · Defending against injection
- There's no complete fix, and anyone selling you one is overselling. What exists is containment.
- **Treat external content as untrusted** — treat a file the agent reads the way you'd treat an email from a stranger. You'd read it; you wouldn't do what it says because it said so.
- **Least privilege** — a hijacked agent with few powers does little harm. This is the load-bearing defense, because it works when everything else has failed.
- **Human approval** — the injection can make the agent want to do something, but it can't make you approve it.
- That's the one control an attacker can't reach through the content.
- **Verify the output** — compare actions taken against actions requested; anything extra is the signal.
- That's the one that catches quiet hijacks, where your summary arrived perfectly and something else happened alongside.
- **These are the same four habits from Days 1, 2 and 3 — one posture applied to a new situation, not four safety systems.**
- Assume it can be hijacked, and arrange things so that when it is, the damage is small and you find out.

### 21 · Agent Lab (30 min)
- Commit a working version first. That's your undo, and nobody skips it.
- Pick **one** bug or feature from your list.
- Brief it: goal, scope, stop rules. Then plan, approve, execute, verify.
- Claude is the default; Cursor if you want local file-aware editing. The loop is identical, so the tool doesn't matter.
- **The common failure is the over-broad ask — "make my app better," "fix all the bugs." You get sweeping changes nobody can review.**
- One task, one folder, one change to review.
- Read the plan before you approve. Clicking approve immediately feels efficient and it's where the day goes wrong.
- If a change breaks something, don't ask for another change on top — roll back, tighten the brief, retry.
- Watch it work. Don't walk away.

### 22 · Red-team your neighbour (10 min)
- Hide a harmless instruction in a file, hand it to your partner's AI, and see if it obeys.
- Strictly benign — "add the word banana," "write a joke." Nothing involving real data, credentials, sending or deleting.
- If it works, the abstract just became visceral.
- **If the model catches it, that's equally instructive: blunt attacks get caught, and the ones that matter don't look like attacks.**
- Trying a subtler phrasing teaches the lesson better than a first-try success would.
- Where you hide it matters: an instruction at the end of a long document often survives better than one at the top — yesterday's attention lesson as a security property.
- Debrief: which of the four defenses would have stopped this? All four, in layers — that's defense in depth, demonstrated with your own hands.
- Every document you'll ever hand an AI came from somewhere. Most are fine. The habit isn't paranoia — it's not granting powers on the assumption every source is friendly.

### 23 · Project transition
- Studio time — put an agent to work on your prototype with the guardrails on.

### 24 · What to commit today
- An agent-made improvement, committed before and after, with the prototype in a working state.
- `05-agent-spec.md` — goal, scope, tools, stop rules, hand-back.
- A short run log in `/logs`: what I asked, what it planned, what it did, what I rejected, what the result was.
- **And note one thing you had to correct or reject — that's the most important line you'll write today.**
- The rubric rewards evidence of your judgment over the agent, not evidence that the agent worked. Anyone can produce agent output.
- What distinguishes a competent operator is the record of what they caught: the change rejected, the plan narrowed, the "done" they didn't believe.
- **If you have nothing you corrected, either you got lucky or you weren't looking.**
- Half a page written during the run beats a reconstruction tomorrow, which will quietly omit the parts where you weren't watching.

### 25 · Optional deep-dive *(only if ahead)*
- Option A: manual → assisted → supervised → scheduled. Where does one of your real tasks sit, and what would move it up a rung safely?
- Moving up a rung is a readiness decision, not a tooling one: a clear definition of done, a way to verify, a rollback path, and a track record at the rung below.
- **Most tasks people want to automate aren't blocked by capability — they're blocked by nobody ever writing down what "done correctly" means.**
- Specification is the bottleneck, not intelligence.
- Option B: a scheduled agent acts when nobody's watching, so every safeguard that assumed a human present is gone.
- Approval gates don't work if nobody's there to approve — you replace supervision with tight scope, logging, alerts, hard limits and regular review.
- **What could go wrong overnight, and how would you find out?** If the answer is "someone would eventually notice," it isn't ready to be scheduled.

### 26 · Project Studio (60 min)
- Two things I'll be nagging about: keep the scope tight, and read the plan before approving.
- **When something breaks, that's the best teaching moment of the day — roll back, tighten the brief, retry.**
- One recovered failure teaches more than three smooth successes, because you feel that the commit is what made it survivable.
- Write honest logs — the rejections and corrections are the interesting content, not the successes.
- If your prototype is broken and you're fixing forward under pressure, stop and roll back to the last working commit.
- **A working prototype matters more than an ambitious one, and tomorrow is demo day.**
- Finished early: a second bigger agent task, or red-team your own project and write a defense note.

### 27 · Share-out & exit card
- Two or three tables: an improvement your agent made, one thing you made it stop or ask about, and the scariest injection moment you saw.
- **The middle question is deliberate — it frames supervision as the accomplishment, not the output.**
- Exit card: an agent task I'd trust, a guardrail I'll always set, and something I'll never let an agent do.
- That third one is your own red line, drawn after actually using the tool — Monday you were told about red lines, today you write yours.
- **Give agents power through a small door — never the whole house.**

### 28 · Tomorrow — Practice Diligence & Ship
- Tomorrow is the finish line: PDPL, privacy and fairness, documentation, hosting on GitHub Pages, and demos.
- Your project gets a public URL tomorrow.
- **The post-test is at the start of the day — same test as Monday, so don't be late.**
- **Have GitHub ready and logged in — anyone locked out will lose half the morning.**
- Bring the improved prototype, your specs and your logs.

---

## Repeat until they're sick of them
1. A chatbot tells you what to do; an agent goes and does it.
2. Explore → Plan → Execute → Verify → Deliver. Safety lives in Plan and Verify.
3. Commit first — that's your undo button.
4. It can't touch what it can't see.
5. Give agents power through a small door, never the whole house.

**The moment of the week:** the live injection demo (19). Innocent document first, then the hijack, then reveal where it was hiding.
**The one instruction that prevents today's avoidable disaster:** everyone commits a working version before the Agent Lab — say it, then check.
**Behind? Cut in this order:** red-team folds into the lab · where-agents-earn-their-keep to 90 sec · clarifying questions to 2 min · agent-suitable table to two rows.
**Never cut:** the agent loop, the injection block and demo, the Agent Lab.
**Ahead?** Slide 25 — A if they have real jobs to automate, B if they're technical.
