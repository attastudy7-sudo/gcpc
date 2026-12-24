# Ghana CP Community website

A static learning-path site for the Ghana CP Community. Plain HTML, CSS and vanilla JavaScript. No backend, no build step, no external dependencies.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page shell |
| `style.css` | All styling (light and dark themes) |
| `app.js` | Logic: rendering, course pages, hash routing, progress, export/import/reset, theme |
| `data.js` | **All content**: tiers, steps, links, WhatsApp groups, help text |
| `fonts/` | Self-hosted Inter (variable, latin subset) and its licence (SIL OFL 1.1). No font CDN is used. |

## Run locally

Just open `index.html` in a browser. Or serve it with a one-line server from this folder:

```
python -m http.server 8000
```

then visit http://localhost:8000.

## Edit content (data.js)

Everything you see on the site comes from `data.js`. You never need to touch `app.js` to change content.

**Progress is automatic.** Opening a lesson marks it Learning. When the learner comes back from a new tab the drawer asks whether they finished, and pressing Next marks a Learning lesson Done (a lesson with no link is marked Done by Next, unless it was skipped). The Learning, Done and Skip buttons are only for changing it by hand.

**Structure:** tier, then steps (numbered modules), then tasks (lessons). The site follows the roadmap.sh pattern: one flowchart at `#roadmap` (the old `#syllabus` link still works) with a spine of modules and each module's lessons hanging off it. Clicking a module (`#m/<step id>`) or a lesson (`#l/<task id>`) opens a side drawer over the chart. Each lesson can be marked Learning, Done or Skip. Skipped lessons are left out of the totals.

```js
{
  id: "i-bitmasks",              // step id: unique and stable
  title: "Bitmasks",
  tasks: [
    { id: "i-bitmasks-learn", label: "Learn: CP-Algorithms", url: "https://cp-algorithms.com/" },
    { id: "i-bitmasks-note",  label: "Write your own summary" }   // no url = plain checkbox
  ]
}
```

**Lesson page:** each task opens its own page with the site's description, a "What to do" line and a "Go to ..." button. The button opens the link in a new tab and ticks the lesson. A lesson can still be ticked or unticked by hand, because opening a link does not prove the work is done. A label that starts with "Learn:", "Read:", "Watch:", "Look up:", "Practice:", "Contest:" or "Check:" shows that word as a small type tag.

**Roadmap views:** the roadmap has a **Map** (flowchart) and a **List** (collapsible modules), both built from `tiers`. The choice is remembered in the browser.

**In-app reader:** lessons open inside the site (address `#r/<task id>`) with **Mark done** and **Next** underneath, **Previous** and **Next** running across modules, and a sidebar with the course **Outline** and the lesson **Notes**. The sidebar can be hidden (remembered on larger screens) and slides over the page on small ones. YouTube links play in an embedded player. Sites that refuse to be framed are listed in `noEmbed` in `data.js` and open in a new tab, as do PDFs on browsers that cannot show them inside a page. To send a single lesson to a new tab, set `embed: false` on the task. When you link a new site, open one of its lessons here and check that it displays; if it stays blank, add its host to `noEmbed`. Links inside a framed page are controlled by that site: one that leads to a site refusing to be framed (GitHub, for example) shows an error inside the reader, so the reader offers **Back to the lesson**; long-press or Ctrl+click opens a link in a new tab. Logging in to a framed site (for example to submit on CSES) generally does not work, so use **New tab** for that. YouTube videos do not embed when `index.html` is opened straight from a file, so test them with the local server.

- `todo`: the "What to do" line (set it on every linked task).
- `summary` and `skills`: beginner-language text for the lesson drawer ("What this task is" and "What it practises"). `TASK_NOTES` in `data.js` holds the summaries for tasks that do not set one inline. A task with no `url` gets no "Go to" button, only the Learning / Done / Skip buttons.
- `about` and `source`: optional per-task overrides. Otherwise they come from the `about` map at the top of `window.CPC_DATA`, keyed by the exact url. Add an entry there when you link a new site. The one-line site descriptions there are written by us, so edit the wording freely.

**Ids must stay stable.** Progress is saved by task `id`, not by label. Never reuse an id for a different task, and avoid renaming ids. Labels and links can change freely. If you delete a task, its saved tick is ignored.

**Intermediate tracks:** consecutive steps with the same `track` ("Contest" or "Interview") are grouped under a heading.

**CSES problems:** the Introductory list is the `CSES_INTRO` array at the top of `data.js` (taken from the CSES problem set page). Each row holds the id, title, a beginner description and the skills it practises (written by us, not copied). `CSES_SECTIONS` holds the problem count and first titles of the other sections, used for the section tasks' summaries. Add other sections the same way.

**The roadmap (`tiers` in `data.js`):** each tier is an ordered list of numbered modules (`steps`). A module has a `goal`, then lessons, the lesson in each language, and practice. `languages` lists the supported languages (C++, Java, Python). A task with `lang: "cpp"`, `"java"` or `"python"` only shows when that language is chosen on the roadmap or module page. A task with no `lang` shows for everyone. The chosen language is saved in this browser (`ghanacpc.lang`) and is included in the progress export. Choosing a language also ticks the "Choose your language" task. Helpers `U()` (USACO Guide), `C()` (CP-Algorithms), `X()` (any link) and `L()` (language-specific) keep the list short. Only add links you have opened and checked are free. Task ids from the earlier version (the separate Path page, and the old Week 1 to 4 and step lists) were removed, so ticks saved for them are ignored.

**Resources page:** edit the `resources` array in `data.js`. Each category has `id`, `title`, `desc` and `items` (`label`, `url`, optional `note`). Categories with no items are hidden. To add a category (for example "Cheat sheets"), add a new object with a unique `id`.

## Progress, export and import

Progress is stored in the visitor's browser (`localStorage`, key `ghanacpc.progress.v1`). If storage is blocked, the site still works for the session and shows a warning. "Export progress" downloads a small JSON file (`ghana-cpc-progress.json`); "Import progress" loads it on another device. "Reset progress" asks for confirmation first.

## Publish on Vercel

1. Push these files to a GitHub repository.
2. On Vercel, choose **Add New, Project** and import the repository.
3. Set **Framework Preset** to **Other**, leave the build command empty, and click **Deploy**.

Later pushes to `main` deploy automatically. Progress is stored per web address, so learners who move from an old address need to **Export** there and **Import** on the new one.

## Publish on GitHub Pages

1. Create a GitHub repository and push these files to the `main` branch (`index.html` must be at the repository root).
2. On GitHub, open the repository, then **Settings**.
3. In the left sidebar choose **Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Set **Branch** to `main` and the folder to `/ (root)`, then click **Save**.
6. Wait a minute or two. The site appears at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/` (shown at the top of the Pages settings).

To update the site later, commit and push changes to `main`.

## Things you must fill in

### WhatsApp group links (in `data.js`, `groups` array)

All six groups now have real invite links, filled in from the group pages. The names match the names WhatsApp shows. The links are plain invite links, with the tracking parameters removed.

- [ ] TODO: Confirm "Ghana CP Community" is the group you want listed first. It was the one invite that did not match a tier or the help desk, so it took the old "Announcements" slot.
- [ ] TODO: If an invite is ever reset in WhatsApp, update its link in `data.js`.

### TODOs (content not supplied, so not invented)

- [ ] TODO (Roadmap): every link was opened and checked, but the beginner descriptions are written by us. Please review them.
- [ ] TODO (Roadmap): the Java and Python lists have no recursion lesson (Python has none; Java uses Javanotes), and Python and Java have no lesson on trees or graphs beyond the language-neutral ones. Add free lessons you trust to modules f4 and i6 in `tiers`.
- [ ] TODO (Roadmap): the Helsinki Java MOOC says some parts are for logged-in users and that it is no longer updated. Confirm it is still free for your learners, or replace it.
- [ ] TODO (Roadmap): the USACO Guide and CP-Algorithms lessons are shown to every language. Check which languages their code examples use, and add that to the task descriptions if it matters.
- [ ] TODO (Roadmap): no free C++ book or Java/C++ video course was confirmed. The Stroustrup books are not stated as free, and the MIT Java and C++ courses have no videos. Add ones you trust. Udemy courses are not included on purpose: nearly all are paid, and free ones are temporary coupons that cannot be checked.
- [ ] TODO (Roadmap): the Berkeley algorithms book by Dasgupta, Papadimitriou and Vazirani could not be opened (access refused), so it is not listed.
- [ ] TODO (Roadmap): NeetCode and the Python MOOC from Helsinki are not in the roadmap. NeetCode's page did not load when checked, and the Helsinki Python course is a 2024 edition whose free access was unclear.

- [ ] TODO (Roadmap, curriculum revision): new modules assume the learner knows basic programming but no data structures or algorithms: Foundations "4. How data structures work", Intermediate "4. How sorting works", Advanced "2. DP speed-ups and matrix exponentiation" and "9. Game theory". Every new link was opened and returned 200. Please review the order and the beginner descriptions.
- [ ] TODO (Roadmap): the only free probability reading is the Competitive Programmer's Handbook chapter 24 (C++ only). No verified free lesson for expected value, or for interactive problems and constructive algorithms, was found, so they are not in the roadmap. Add ones you trust.
- [ ] TODO (Roadmap): the "How data structures work" readings use Princeton algs4 (code in Java) and the CS50x week 5 lecture (code in C). The ideas apply to every language, but C++ and Python learners may want a lesson in their own language.
- [ ] TODO (Roadmap): the NeetCode topics added to the interview track (sliding window, linked list, heap, backtracking, tries, greedy, intervals, bit manipulation) all point at the roadmap front page, as the existing ones do.
- [ ] TODO (Roadmap): 20 optional "Read: Competitive Programmer's Handbook, chapter N" tasks (ids `*-cphN`) were added to the matching modules for C++ learners. They all link to the single book PDF (`book.pdf`) because the book has no per-chapter links, and chapter titles come from its source on GitHub. The book's code is C++ only, so Java and Python learners do not see them. Add Java and Python equivalents if you find free ones.
- [ ] TODO (Roadmap): 21 article lessons (USACO Guide and CP-Algorithms) were replaced by YouTube videos from WilliamFiset, Errichto, Abdul Bari and Back To Back SWE (ids unchanged, so saved progress still works). Each video was confirmed to exist and to come from that channel, but not watched end to end, so the one-line descriptions come from the titles. Please watch them and correct anything that does not fit. The videos are in English, and their code may be in a different language from the one a learner chose.
- [ ] TODO (Help): the "How to use the roadmap" screenshots in `images/guide-*.png` show the roadmap as it looks today. If the lesson panel or roadmap layout changes, retake them. The text is in `help.guide` in `data.js`.
- [ ] TODO: Check the wording of the site descriptions in the `about` map (top of `data.js`) and the paraphrased CSES problem summaries in `CSES_INTRO`. They are written by us from the problem pages, not copied.
- [ ] TODO: CSES now lists **24** Introductory problems, not 19. Module 1 uses the first 5 and module 4 the remaining 12 plus module 2 problems 6 to 12. Check this matches your intent.
- [ ] TODO: Practice tasks for other CSES sections (Sorting and Searching, Dynamic Programming, Graph Algorithms, Range Queries, Tree Algorithms, String Algorithms, Advanced Techniques, Geometry) link to the problem set front page. Add per-problem links the way `CSES_INTRO` does.
- [ ] TODO: Codeforces tasks ("10 problems rated 800", "Div. 2 A to C", rating ranges) link to the problemset front page. Add specific problems or filtered links.
- [ ] TODO: Learn tasks for USACO Guide, CP-Algorithms and NeetCode link to each site's front page. Add direct links to specific modules and articles.
- [ ] TODO: "Team routine" mentions Codeforces Gym and past regionals; no links were supplied.
- [ ] TODO: "Choose a language" and "Mock interviews" have no links.
- [ ] TODO: The Resources page has an empty "Videos" category (hidden until it has items). Add video links in `data.js`.
- [ ] TODO: Confirm the move-up guidance (about 30 beginner problems, about Codeforces 1600) suits your community.
- [ ] TODO: Check the ICPC site each season before telling people which regionals Ghanaian teams enter.

- [ ] TODO (Roadmap): several module lessons were chosen from the USACO Guide and CP-Algorithms lists by topic. Check the order suits your learners, and that the Foundations modules take roughly a week each.
