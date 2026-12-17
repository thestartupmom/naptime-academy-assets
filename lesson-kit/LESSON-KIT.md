# The Naptime Academy lesson kit

How to build a lesson that looks and works like every other Naptime Academy lesson. Written so any Claude session can follow it from the top.

The look comes from two of Meg's lessons: "Carousel Kit" (clear steps, real screens) and "Caption: Captions in Your Voice" (words stay put on the left, pictures scroll on the right).

## What's here

| File | What it is |
|---|---|
| `na-kit.css` | The one stylesheet. Every lesson links it. |
| `lesson-template.html` | A blank lesson with every piece, and notes on what goes where. |
| `LESSON-KIT.md` | This guide. |

A full example: the My Books course, in `~/Projects/my-books-course/lessons/` on Meg's Mac. Its builder is in `build/`.

## Build a lesson

1. **Use the thing yourself first.** Run every step. Write down the exact words on the screen.
2. **Take real screenshots** with made-up data. Never use a real name, bank, email, or account number.
3. **Write the words.** Follow the UX rules below. English first, then Spanish.
4. **Copy `lesson-template.html`** and fill it in. Delete what you don't need.
5. **Save pictures as WebP** in this repo, in a folder named for the course. Aim for under 100 KB each. This repo is public, so check every picture before you push.
6. **Commit and push. Then pin.** Links look like `https://cdn.jsdelivr.net/gh/thestartupmom/naptime-academy-assets@<full commit>/lesson-kit/na-kit.css`. Never use `@main`. It goes stale.
7. **Check it** with the list at the bottom.
8. **Hand it off.** The lesson file is what gets pasted into the Kajabi lesson's code. Meg says when it goes live.

## UX rules

Every lesson follows all of these.

1. **One idea at a time.** Keep sentences short, but let them connect the way people talk. "Drop it on this page, and My Books goes through it line by line" is good. Four choppy little sentences in a row is not.
2. **Sixth-grade reading level or lower. Measure it.** Use the Flesch-Kincaid grade on the English words.
3. **No jargon.** If you must use a hard word, explain it in one plain sentence the first time.
4. **Every step has four parts:** what you do, what you type (a copy box), what you'll see (a real screenshot), and "You're done when…". Leave out the copy box when there's nothing to type. Leave out the picture only when there's no screen to show.
5. **Say what's normal.** If it asks twice, takes a minute, or looks odd, say so, so nobody feels stuck.
6. **Real screenshots only.** Crop to what matters. Add one red box where it helps. Write a one-line caption. No stock photos, drawings, mockups, or filler.
7. **No AI-slop tells.** No "Let's dive in." No "game-changer." No hype. No lists of ten options. No empty intros. Read every line against the list in "Scan for AI writing" below, and fix what matches.
8. **Meg's voice.** Warm and plain, like a friend sitting next to you. Lead with hope. Never make her feel behind. No em dashes. Before you write, read the live Caption lesson and `voice-dna.md` in the content engine.
9. **End with the finale.** No personal sign-off after it.
10. **English and Spanish,** with the switch at the top. Copy-box words stay in English. The Spanish meaning goes right under the box. Screen labels stay in English, with the meaning in parentheses.
11. **Match the product exactly.** Every button name and phrase is the one on the screen. If you can't check something, mark it `CHECK AFTER BUILD` in an HTML comment and tell Meg.
12. **Don't fold steps shut.** People scroll past them. Only the FAQ folds.
13. **Every headline says what it helps you do.** Someone who reads only the headlines should know where to go. "Split payouts into sales and fees" works. "The good part" doesn't.
14. **Never talk down to her.** No "See? You can do this." No "Don't worry." No praise for tapping a button. She runs a business. Tell her what to do and what she'll see.

## Scan for AI writing

Read every line against this before you hand it over.

- **Flat punctuation.** Short sentence, short sentence, short sentence. This is the easiest one to miss in a lesson. Join two with "and," "so," or "because." Put an aside in parentheses.
- **Everything in threes.** Use two, or four, or the number there really is.
- **"It's not X, it's Y"** and its cousins ("Y rather than X", "no X, no Y, just Z"). Say Y.
- **Puffed-up words** like pivotal, crucial, seamless, powerful, ensure, highlight. Use the plain one.
- **"Serves as" and "features."** Say "is" and "has."
- **An "-ing" tail** that explains why something matters. Cut it.
- **"Experts say."** Name who, or leave it out.
- **Leftover chatbot lines** and empty brackets.
- **Don't make things up** to sound personal. Only say Meg did something if she did.

## The pieces

| Piece | Class | Use it for |
|---|---|---|
| Before you begin bar | `na-before` | One thing to have ready |
| Hero | `hero`, `hero__grid`, `glance`, `facts` | Headline, one or two sentences, two or three facts |
| Handwriting | `hand` | One short aside per lesson, at most |
| Step | `na-step`, `na-step__do`, `na-step__see` | Words on the left, pictures on the right |
| Step with no picture | `na-step na-step--plain` | When there's no screen to show |
| Copy box | `codebox`, `copybtn`, `codebox__gloss` | Exact words to paste, and the Spanish meaning |
| Screenshot | `na-shot`, `na-mark` | A real picture, a red box, a caption |
| Note | `note` | What's normal, or a quick fix |
| Done check | `na-done` | The end of every step |
| Two-column list | `na-rows` | Question and answer, side by side |
| Cheat sheet | `na-rows na-rows--say` | Short phrases with Copy buttons |
| FAQ | `na-faq` | Common questions |
| Finale | `finale`, `close__note`, `close__sig` | The close and the sign-off |

Colors: **white is the base.** Every section is white. Cream `#f8f6ee` is only for two small cards (the facts card and the closing card), and wheat `#eee3ba` is only the thin bar at the top. Never use a full cream or wheat section. Accents: red `#bd1b1b`, ink `#1e1e1e`. One red `<em>` in each headline. Serif for headlines, Clash Display capitals for step titles, Cousine for labels and copy boxes.

## Things that break

- **Both `id="na-root"` and `class="na"` go on the wrapper.** Every style starts with `#na-root`, so nothing leaks into the Kajabi theme. Without the id, nothing is styled.
- **Kajabi strips `<style>` and `<script>`** from lessons. The stylesheet comes in by `<link>`. The Copy button carries its own code.
- **The left side only sticks when the right side is taller.** Put the note and the done check on the right. Keep the left short.
- **Don't wrap a lesson in anything with `overflow:hidden`.** Sticky stops working.
- **Never change or delete a file a live lesson uses.** Old lessons are pinned to old commits. Add or edit, push, and use the new commit in new lessons.
- **The kit measures the lesson column, not the screen.** Beside Kajabi's sidebar it stacks when the column is under 760px wide.

## Check it

Open the lesson in a real browser at 1280px and at 390px wide.

- [ ] On desktop, the left side stays put while the right side scrolls.
- [ ] On a phone, it's one column, with no sideways scroll.
- [ ] Every Copy button puts the exact words on the clipboard.
- [ ] English and Spanish both switch on and off.
- [ ] No errors in the console. Every picture loads.
- [ ] The reading grade is 6 or lower.
- [ ] No em dashes. No real names, tokens, tax IDs, or account numbers.
