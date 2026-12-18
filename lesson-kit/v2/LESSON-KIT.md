# The Naptime Academy lesson kit, v2

The one look for every Naptime Academy lesson and every future course. Meg approved it on My Books lesson 8, 2026-12-16. Written so any Claude session can follow it from the top.

Start here for anything new. The files one folder up (`na-kit.css`, the old guide and template) stay only because older lessons link to them.

| File | What it is |
|---|---|
| `lesson.css` | The one stylesheet. Every lesson links it. |
| `panel.css` | Adds the icon list. Link it after `lesson.css` when a lesson uses one. |
| `checks.css` | Adds `na-checks`, several icon lists side by side (three across, then two, then one), and 39 `k-` icons. Link it after `panel.css`. Example: "Everything Ship Safe checks" |
| `lesson-template.html` | A blank lesson with every piece, in order. |
| `LESSON-KIT.md` | This guide. |

Full example: the My Books course, in `~/Projects/my-books-course/lessons/` on Meg's Mac. Builder: `build/build2.py` (words in `content.py`, strips and hero pictures in `look2.py`).

## The page, top to bottom

1. **Hero (wheat).** Small label ("My Books · Lesson 8"), serif title with one red italic line, one or two sentences. On the right, one real picture that shows what the lesson does. Add `hero--long` when a title line runs past about 34 characters in all.
2. **Callout strip (white, `before`).** Small caps title, usually "What to have ready before you start". Two, three or four short items with an icon. Three items need `ready--3`. Never a big headline, never a box in the hero.
3. **Steps (cream).** The language switch sits alone at the top right of this first section. No section heading when it would only repeat the title. Add one when there's a line of text she needs first.
4. **Rows (white).** Quick fixes or questions, on the same two columns as the steps.
5. **What to do next (wheat).** Serif heading and one white box.

Colors run wheat, white, cream, white, wheat. More sections keep taking turns: cream, then white.

## Steps

- Red number circle beside the title. The words, the copy box and everything else line up under the title.
- Words on the left, picture on the right. Two columns down to 640px wide, then they stack.
- The left side says what to do, holds the copy box, and ends with a sentence that starts "**You're done when**".
- The copy box goes right after the line that says "Type this".
- The right side is only the picture. No captions, no notes, no checkmarks. If a caption says something she needs, it goes in the words on the left.
- No screen to show? Use `na-step--plain`: title on the left, words on the right.
- One red box on a picture where it helps.

## Type

| What | How |
|---|---|
| Page title | Instrument Serif, up to 92px, second line red italic |
| Section heading | Instrument Serif, up to 68px |
| Step, strip and row titles | Clash Display, CAPS, 15px, .1em |
| Words | Inter, 18px (17px on small screens), .02em |
| Strip and ending words | Inter, 16px |
| Copy boxes | Cousine, 15px |

One red idea per headline. No small label stacked over a section heading.

## Never

- No personal sign-off at the end.
- Nothing sticks while you scroll.
- No box inside a box, no shadows, no colored strips under pictures, no icons without a reason.
- No new colors, fonts or layouts. If a piece is missing, add it to a new version of this stylesheet and write it down here.

## Writing rules

1. **Every headline says what it helps you do.** Someone who reads only the headlines should know where to go. No bookkeeping or tech words she hasn't met yet ("Before you close" got "what does that even mean?").
2. **Sixth-grade reading level or lower.** Short sentences that still connect the way people talk.
3. **No jargon.** If you need a hard word, explain it in one plain sentence the first time.
4. **Say what's normal.** If it asks twice or looks odd, say so.
5. **Never talk down to her.** No "Don't worry." No praise for tapping a button.
6. **Meg's voice.** Warm and plain, like a friend next to you. Lead with hope. Never make her feel behind. No em dashes.
7. **Match the product exactly.** Every button name and phrase is the one on the screen. If you can't check something, mark it `CHECK AFTER BUILD` in an HTML comment and tell Meg.
8. **English and Spanish.** Copy-box words stay in English, with the meaning under the box. Screen labels stay in English, with the meaning in parentheses.
9. **Real screenshots only,** with made-up data. Never a real name, bank, email or account number. This repo is public.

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

## Pieces

| Piece | Class |
|---|---|
| Hero | `hero` (`hero--long`), `hero__grid`, `eyebrow`, `lead` |
| Hero picture | `proof` > `proof__one`. Or a page with a card over it: `proof__bank` + `proof__books` |
| Callout strip | `before`, `ready` (`ready--3`), and an icon class on each item |
| Language switch | `na-lang`, with `#na-en` and `#na-es` beside it |
| Step | `na-step`, `na-step__do`, `na-step__h`, `na-step__n`, `na-step__see`, `done` |
| Step with no picture | `na-step na-step--plain`, `na-words` |
| Copy box | `codebox` (`codebox--long` past 60 characters), `copybtn`, `codebox__gloss` |
| Picture | `na-shot`, `na-shot__frame`, `na-pic` (`na-pic--tall` with a max-width so it's about 560px tall), `na-mark` |
| Icon list, for the picture side when there's no screen to show or the words run long | `na-shot` > `na-shot__frame` > `na-panel` (needs `panel.css`). Small red `h4`, then `li` with an icon class or `red`, `yellow`, `green`; inside it `ico`, then `strong` and one short `p`. Example: the Ship Safe lesson |
| Rows | `fixes` (text and copy box), `fixes fixes--qa` (question and answer). `said` on a title that quotes the screen |
| Questions that fold | `na-faq` |
| Ending | `finale`, `nexts` (`nexts--1` for one item), `ico` |

Icons: `i-file i-folder i-inbox i-receipt i-cal i-laptop i-chat i-lock i-check i-mail i-card i-wifi i-next i-list i-bag i-hash i-help i-save`

## Build and publish

1. Use the thing yourself first and write down the exact words on the screen.
2. Copy `lesson-template.html` and fill it in. English first, then Spanish.
3. Pictures go in this repo as WebP, in a folder named for the course. Under 100 KB each.
4. **Show Meg in `~/Projects/website/canvas/` first.** One lesson until the look is right, then the rest.
5. Only add files. Never change or delete one a live lesson links to.
6. Commit, push, and link by full commit: `https://cdn.jsdelivr.net/gh/thestartupmom/naptime-academy-assets@<full commit>/lesson-kit/v2/lesson.css`. Never `@main`.
7. Nothing goes to Kajabi until Meg says so.

## Things that break

- Both `id="na-root"` and `class="na"` go on the wrapper.
- Kajabi strips `<style>` and `<script>`. The stylesheet comes in by `<link>`, and the Copy button carries its own code.
- The kit measures the lesson column, not the screen. Beside Kajabi's sidebar a laptop can land around 760px, so always check that width.
- Write letters like é and ’ as `&#233;` and `&#8217;`.

## Check it

In a real browser at 1280, 763 and 390px wide, in English and Spanish:

- [ ] Two columns at 763. One column on a phone. No sideways scroll.
- [ ] Every Copy button copies the exact words.
- [ ] The language switch works and you stay where you were.
- [ ] Every picture loads. No errors in the console.
- [ ] Nothing sticks. No sign-off. No em dashes.
- [ ] No real names, tokens, tax IDs or account numbers.
