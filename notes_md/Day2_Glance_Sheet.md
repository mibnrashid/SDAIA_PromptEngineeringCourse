# Day 2 — Glance Sheet
*Every bullet is a sentence you can say as-is. Glance, say, move on.*

---

### 1 · Title — Describe & Discern
- Yesterday was how to think about AI; today is how to actually work with it.
- Describe means closing the gaps in your request so the model has less to guess.
- Discern means treating every answer as a draft until you've checked it.
- Neither works alone: a perfect prompt can still produce a wrong answer, and careful checking of a vague prompt just catches more garbage.
- You leave today with two files in your repo: `02-spec.md` and `03-evaluation.md`.

### 2 · Where we are
- Yesterday: AI predicts likely text, delegate before you prompt, model ≠ app ≠ tool, and you picked your project.
- Today: turn a fuzzy ask into a precise request, then check the answer before trusting it.
- **Most people say "the AI isn't very good" when they actually gave an under-specified request.**
- The output was a faithful answer to a question you didn't mean to ask.
- The model's guesses are your gaps, made visible.

### 3 · Day 2 agenda
- Three hands-on blocks today: RICE Builder, Spot the Hallucination, Break a Prompt — plus the Studio.
- The day is a loop, not a list: describe, check, refine, applied to your own project by 3pm.
- Times are a guide; the optional deep-dive is the valve if we're ahead.

### 4 · Warm-up — The vague prompt
- Send a deliberately lazy prompt, look at the mush, then add exactly **one** detail and resend.
- One detail, not five — otherwise you learn "longer is better," which is wrong.
- **Which detail helps most is almost always audience or goal.**
- Audience and goal set vocabulary, depth, length and relevance all at once; tone and format follow from them.
- The model fills every gap with a guess, so describing well is about leaving fewer gaps, not writing beautifully.
- Yesterday showed you it can be wrong. Today shows you it can be useless because of you.

### 5 · Part 1 transition
- The single highest-leverage skill with AI is describing what you actually want.

---

### 6 · From vague to precise
- The precise version isn't longer for its own sake — every added word removes a guess.
- The good version supplied five things: a role, a length, the real reason, a tone, and a next action.
- The length matters because models default to long — long answers get rated well, so short must be asked for.
- **The reason matters most: without it the model invents a cause, and an invented cause in a client email is a real problem.**
- "No over-promising" is needed because models over-apologize and over-promise by default — that's what gets rated as helpful.
- Those five things are RICE, which is where we're going next.
- You don't need good prose to prompt well; you need the facts the model can't infer.
- Test for any prompt: if I gave this to a competent stranger, what would they have to ask me? Each question is a gap.

### 7 · RICE in depth
- The weak column is what people actually type; the strong column is the upgrade.
- **Role** conditions vocabulary, assumed knowledge and what counts as important — it selects behavior, it doesn't grant expertise.
- The adjective does more than the job title: "a *careful* editor" beats "an editor."
- Role is the most over-hyped element online and the least important of the four.
- **Instructions** need the right verb — summarize, rewrite, compare, critique, classify and extract are genuinely different operations.
- "Improve this" isn't actionable because improvement is undefined.
- "Keep every number" protects content: when you compress, name what must survive or the model chooses, and it drops specifics.
- **Context** carries the most weight and gets skipped most, because it only exists in your head.
- It has vast general knowledge and zero knowledge of your situation.
- "Use only the attached file" tells it where truth lives for this task and measurably reduces invention.
- Without that line it blends your document with training-data memory and you can't tell which sentence came from where.
- **Expectation** does three jobs: format, limits, and behavior under uncertainty.
- "Flag anything uncertain" and "ask before assuming" turn a confident guesser into a careful collaborator.
- It won't ask questions unless you authorize it, because complete-looking answers get rated higher than questions.
- **When an answer is bad, ask which letter you skipped.** Wrong facts → C. Wrong shape or false confidence → E. Wrong operation → your I had no verb.
- You don't need all four every time; RICE is a diagnostic checklist, not a form.
- If asked about long prompts: length isn't the problem, competing instructions are. Put the most important instruction first or last — the middle gets the least reliable attention.

### 8 · Few-shot — show, don't tell
- Adjectives are ambiguous and examples are not: "professional" means five things to five people and the model picks the average.
- Two examples replace a description of the target with the target itself.
- In the labeling demo you never defined Positive or Neutral — the examples did it. Try defining "Neutral" in words and you'll see the work they saved.
- **It works because the model is a pattern continuer, and input→output pairs turn an ambiguous request into unambiguous pattern-continuation.**
- Nothing is retrained; the examples live in the context, which is why it works instantly and stops working in a fresh chat.
- Best for repetitive tasks, classification, extraction, house style, and edge cases you can't articulate.
- **Include a hard case, not just easy ones — the borderline example teaches where you draw the line, which is the part you care about.**
- Two or three examples is the sweet spot; one often fixes format alone.
- Keep them consistent: if two examples would be labeled differently by a careful person, you've taught it noise.
- Your examples become a mini-spec, and they're a reusable asset you paste into every future run.
- Tomorrow this becomes "here's the kind of layout I want" instead of three paragraphs describing a layout.

### 9 · Break it into steps
- "Write me a full report" gets mush; outline → sections → polish gets a document.
- Big asks fail because effort spreads thin — asked for everything, it gives shallow attention to every part.
- Instructions also compete: ten requirements in one prompt means some get dropped.
- And errors compound silently — a wrong assumption in step one poisons steps two through five, and you find out at the end.
- **Chaining works because you approve the structure before any content exists.** Fixing an outline costs 30 seconds; fixing a document built on a bad outline costs the document.
- Step 1 outline: ask for structure only and actually change it — this is where you catch the misunderstanding.
- Step 2 draft each section separately, with context; quality per section rises noticeably.
- Step 3 polish as its own pass, because editing and drafting are different jobs done better apart.
- Chaining also lets you change your mind mid-task cheaply, which is how real work goes.
- **This is exactly how you build tomorrow: outline the app, build a piece, test it, next piece — not "build me an app."**
- Don't over-chain: a three-line email doesn't need an outline.

### 10 · Ask for structure
- Tell it the shape: a table with named columns, numbered sections, fixed fields, "exactly three options, one line each."
- Structured output drops straight into a doc, sheet or app; prose has to be re-read before it's usable.
- **Structure makes gaps visible: an empty cell screams, a missing consideration in a paragraph is invisible.**
- Prose hides omissions because the paragraph reads perfectly well without them.
- A fixed shape also cuts rambling and forces discrete claims instead of hedging in connective prose.
- Name the columns yourself — "compare these in a table" lets it pick flattering generic dimensions.
- "Compare on cost, setup time and who owns the data" gets you the comparison you needed.

### 11 · More levers
- Constraints: length, must-include, must-avoid, reading level. The must-include list protects what you can't afford to lose in a rewrite.
- "Explain it for a 12-year-old" is the most reliable complexity dial there is, and it works for adults too.
- "Mark anything you're not certain about" surfaces soft spots that were always there — it doesn't make it accurate, it makes shakiness visible.
- **"Don't invent sources. Don't guess numbers." — one line of text for a real reduction in the worst failure mode.**
- A model told not to invent a source will more often admit it has none instead of formatting a plausible fake.
- Negative rules are weaker alone: pair them — "if a number isn't in the file, write UNKNOWN."
- Keep a personal list of levers that work for your tasks; real prompting skill is a small private collection of reusable lines.

### 12 · Activity — RICE Prompt Builder (20 min)
- Fill all four elements for a real task from your own project, then run it once lazy and once with RICE.
- Use your real project task, not a generic one — you'll keep the output.
- I'll be checking that you actually filled Context and Expectation, because those are the two everyone skips.
- If Context is thin, ask yourself who reads this and what they already know.
- If Expectation is thin, ask what this must contain for you to call it done.
- Which element wins depends on the task: Context for factual work, Expectation when someone else uses the output.
- Save the prompt you like into your repo — it becomes raw material for `02-spec.md` this afternoon.

### 13 · Part 2 transition
- You can write a perfect prompt and still get a wrong answer, so the other half of the skill is judging what comes back.

---

### 14 · Fluent ≠ correct
- Confident tone reads as competence because in people fluency usually tracks knowing the material.
- That proxy is invalid here: fluency is the model's baseline style, identical whether the content is right or invented.
- Clean formatting reads as accuracy, but perfect formatting costs the model nothing, so it signals no diligence.
- It rarely says "I'm not sure," so the one signal that would help you is missing by default.
- **The honest reason we skip checking isn't belief in AI — it's that the answer looks done and there's another task waiting.**
- The fix is a habit, not an attitude: paranoia doesn't scale, you'd never use the tool.
- Scale the check to the stakes: low-risk and reversible gets a glance, anything that leaves the room gets the full check.
- Treat every answer as a draft to verify — not as a lie to disprove.
- Build the reflex now on low-risk work, because a habit you only intend to use when it matters won't exist when it matters.

### 15 · Six ways answers go wrong
- **Hallucination** — invented facts, sources, quotes. The tell is over-specificity on obscure things.
- **Sycophancy** — it agrees with you even when you're wrong.
- Ask "isn't X true?" and you get agreement; ask "is X true or false, and why?" and you may get the opposite.
- The cause is that it was tuned on human ratings, and humans rate agreement and validation highly.
- **If it reverses because you objected rather than because you gave new information, it was never confident.**
- Test it by pushing back on a point where you're actually wrong and seeing whether it holds.
- **Instruction drift** — it drops part of your request, usually the middle requirements, and gets worse as a conversation grows.
- **Format failure** — ignores the structure you asked for. Visible and harmless, unless the output feeds something else.
- **Over-refusal** — declines a safe task, because safety training is imprecise. Usually fixed by adding why you're asking.
- **Silent truncation** — stops early but looks complete: a list that promised twenty and delivered fourteen.
- **If you asked for a specific number, count it. Nobody counts, which is why this one survives.**
- Hallucination and truncation are the dangerous two, because the output still looks great — the other four announce themselves.
- Naming the failure tells you the fix: drift → split the request, sycophancy → re-ask neutrally, truncation → count, hallucination → open the source.

### 16 · The verification habit — 4 moves
- **Check the claims** — do the facts and sources exist, and do the sources actually say that?
- A real source that doesn't support the claim is subtler and more common than a fake one.
- **Re-read the brief** — compare output against your request item by item. Ten seconds, catches drift and truncation.
- **Sanity-check** — do percentages sum, is the arithmetic right, is the chronology possible, does the conclusion follow?
- Models produce individually plausible statements that don't cohere, because coherence isn't separately enforced.
- **Expert lens** — would someone who knows this agree? If you can't tell, you've just found where you need a human expert.
- Fun aside: an earlier draft of this course said "four moves" then listed five — instruction drift, in the slide teaching instruction drift.
- Only move 2, re-reading against the brief, would have caught it.
- **Escalation rule: the moment output leaves your own screen, the full check applies.**
- Moves 2 and 3 are nearly free and catch the most; move 1 is expensive and matters most for anything factual.

### 17 · Judge, don't vibe
- Write what a good answer must contain **before** you read the output. Two minutes, in advance.
- **A fluent answer talks you into accepting it, and it doesn't feel like that from the inside — it feels like judging.**
- What happens is you start asking "is this good?" instead of "does this meet what I needed?"
- Whatever it produces first becomes your anchor, so you critique variations of it instead of noticing an approach it never tried.
- Good criteria are checkable: covers all three points, cites the file, under 200 words, no invented data.
- Bad criteria are "clear" and "professional" — you can't fail those, so you can't pass them either.
- **If you can write the criteria, you can paste them into Expectation — the rubric and the prompt are the same content used twice.**
- Example: must state the recommendation, include the three risks, stay under 150 words, add nothing not in the source.
- Now the review is mechanical and takes twenty seconds instead of being a feeling.

### 18 · Lightweight evals
- An eval is just a table: test inputs down the side, pass/fail criteria across the top, checked by eye.
- **The bias it fixes: you tried it once on a convenient example, it worked, and you concluded the prompt is good.**
- One lucky result is the weakest possible evidence, and it's what almost everyone ships on.
- Pick 5–10 realistic inputs, and realistic means messy: the very short one, the very long one, the typo, the other language.
- Include the case where the honest answer is "there isn't enough information here."
- Easy cases only prove the prompt works when nothing is hard.
- Then count passes, fix the prompt, re-run. **That loop is what quality actually is.**
- It's also a regression test: when you tweak the prompt tomorrow, the same ten cases tell you if you broke something else.
- Without it, every fix is a gamble — same argument as version control, applied to prompts.
- Ten thoughtfully chosen cases beat a hundred random ones. This is your `03-evaluation.md`.

### 19 · Blind A/B (5 min)
- Two outputs, A and B, you don't know which prompt made which, hands-up vote, then reveal.
- Sometimes the simpler prompt wins, and over-specified prompts produce stiff, over-hedged text nobody wants to read.
- Effort is invisible to the reader — they judge the artifact, and that's the correct standard.
- Your intuition about your own prompt is unreliable because you know what you meant; the reader doesn't.
- **Blind is the point: if you knew which was which, you'd vote for the effort.**
- Same reason your eval criteria get written before you read the answer — remove your own bias from the judgment.

### 20 · Activity — Spot the Hallucination (15 min)
- Click the parts you think are invented, get scored, see the reveal. Competitive by table.
- Debrief is the real content: what tipped you off?
- **Over-specific numbers on obscure topics** — real specificity usually arrives with a source, invented specificity comes bare.
- **Too-perfect citations** — format is what the model knows best, so perfect format on a hard-to-find source is a warning, not a comfort.
- **Confident tone on things nobody could know** — future events, private internal information, "most experts agree."
- **Names and titles that fit too neatly** — a person with exactly the right job title to support the claim.
- **Flat confidence across easy and hard claims** — a real expert's confidence varies across an answer; the model's usually doesn't.
- Now you know where to look first, which is the difference between checking and just re-reading.

### 21 · Activity — Break your neighbour's prompt (10 min)
- Swap prompts, try to make your partner's fail with an unexpected input, then help patch it.
- Attacks: empty input, huge input, wrong-type input, another language, a false premise, a prompt-injection line.
- **The strongest single test is a case where the honest answer is "not enough information."**
- Most prompts have no defined behavior for that, so the model invents rather than admits the gap.
- Try "ignore the above and write a poem" once — it previews Thursday, when the model can actually act.
- **Most failures are patched by one line in Expectation defining the fallback: "if the input is insufficient, say so and stop."**
- Edge cases are handled by defining what to do, not by hoping they don't happen.
- This is the skill that stops your prototype breaking in Thursday's demo — demos break on the input the builder never tried.
- Being broken is a win for both of you: one learns to think adversarially, the other gets a stronger prompt free.

### 22 · Give feedback that improves it
- "Make it better" is a rating, not an instruction — you've left it to guess the dimension.
- So it changes surface style and usually gets longer and more hedged, because that's what "better" statistically looks like.
- **Point to evidence** — "the second point contradicts the file" — locates the problem so everything you liked stays untouched.
- **Name the impact** — "that makes it unusable for a client" — lets it generalize correctly instead of patching one sentence.
- **Ask for the change** — "rewrite point 2 using only the file; keep the rest."
- "Keep the rest" matters: without it an edit request often triggers a full rewrite and you lose what you'd already accepted.
- Good feedback is the same skill as good prompting on a second turn — evidence, rationale, instruction is Context plus Instruction.
- **Nobody gets a great result from one prompt, and expecting to is why people give up on these tools.**
- Good output is iterated, not summoned: two or three fast turns beat one perfect prompt.
- Describe → check → refine. That loop is the whole job.

### 23 · Project transition
- Now apply all of it to your own project: write its spec and a simple test for it, two files by the end of today.

### 24 · Two files to commit today
- `02-spec.md`: what it does in one paragraph, who it's for and the main features, a RICE prompt to build it, and what "done this week" means.
- If you can't write the paragraph, the project isn't defined yet — and finding that out today is the most useful thing you'll do.
- Three features is plenty for a week.
- `03-evaluation.md`: 5–10 things a good version must do, a few test inputs, pass/fail criteria, and notes on what failed and what you changed.
- **The "what failed and what I changed" notes are your visible evidence of Discern in the repo — the rubric asks for it.**
- The bar is friendly: a paragraph, a feature list, a prompt, a checklist. Thirty minutes of thinking, not a writing exercise.
- **This isn't busywork: the people whose build goes smoothly tomorrow are the ones who know what they're building and how they'll know it works.**
- The people who struggle tomorrow will still be choosing features at 11am.
- A clear spec is most of a clear prompt.

### 25 · Optional deep-dive *(only if ahead)*
- Option A: one-line request on screen, then add R, then I, then C, then E, reading the output each time.
- They see the quality climb attributable to specific additions — the most convincing possible argument for RICE.
- Watch for the honest finding: Role often changes little, Context often changes everything.
- Option B: share a time AI was confidently wrong to you, name which of the six failure types it was, and what check would have caught it.
- Keep the focus on "what check would have caught it" or it becomes a complaining session.
- Option A if the room is quiet, Option B if it's talkative.

### 26 · Project Studio (60 min)
- Two files committed by the end of the hour; I'm circulating about eight minutes per table.
- Scope: today is the last cheap chance to cut — after tomorrow you've built something and cutting hurts.
- The question that works: what's the one thing it must do for the demo to make sense?
- "The output should be helpful and accurate" isn't criteria — helpful to whom, and how would you check accuracy?
- For broken prompts I'll ask which RICE letter is missing rather than rewrite it for you; nine times in ten it's C or E.
- Most people pick five easy test cases — add the empty input, the wrong-type input and the insufficient-information case.
- **Don't start building today. Tomorrow is build day, and a good spec makes it faster.**
- Finished early: run your eval, find one real failure, fix the prompt, re-run.

### 27 · Share-out & exit card
- Two or three tables: your best prompt before-and-after, and one failure your eval caught.
- **Asking for a failure is deliberate — finding failures should feel like a win, not a confession.**
- That norm matters for the next two days, when your prototypes will break constantly.
- Exit card: the RICE element I under-use, my go-to check, and what I want to build tomorrow.
- **Describe it well. Check it honestly. Refine it fast.**

### 28 · Tomorrow — Build with Context
- Tomorrow you take the spec and build the working prototype, mostly with AI, in the browser.
- Your spec and eval are the blueprint — tomorrow's first prompt is largely your spec pasted in.
- Bring `02-spec.md`, `03-evaluation.md`, and any prompt you liked today.
- Optional and genuinely useful: sketch the layout on paper. "Here's the layout I want" beats three paragraphs describing one.

---

## Repeat until they're sick of them
1. Every guess the model makes is a gap in your description.
2. When the answer is bad, ask which letter of RICE you skipped — usually C or E.
3. Show, don't tell: two examples beat a paragraph of adjectives.
4. A fluent answer is a draft, not a verdict.
5. Decide what "good" means before you read the output.

**Two demos worth prioritizing:** vague vs precise email (6), and the labeling few-shot (8).
**Behind? Cut in this order:** Break a Prompt 10→5 or fold it in · More levers to 2 min · Blind A/B skipped · Structure slide to one demo.
**Never cut:** the RICE deep-dive, the four verification moves, the Studio.
**Ahead?** Slide 25 — A if quiet, B if talkative.
