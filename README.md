<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/logo-white.svg" />
    <img src="apps/extension/public/brand/logo.svg" alt="WebAble logo" width="72" />
  </picture>
</p>

<h1 align="center">WebAble</h1>

<p align="center">
  <strong>Fits every website to the person using it, without asking what's wrong with you.</strong>
</p>

<p align="center">
  A Chrome extension and website, built as a senior project at the University of Florida (fall 2026) ·
  powered by <strong>Jev</strong>, TypeSafe AI's calibrated decision model, and GPT
</p>

<p align="center">
  <a href="#getting-started">Getting started</a> ·
  <a href="#how-it-works">How it works</a> ·
  <a href="#the-study">The study</a> ·
  <a href="#project-layout">Project layout</a>
</p>

<p align="center">
  <img src="apps/web/public/hero/cfpb-fitted.webp" alt="A real government page about credit scores, laid out by WebAble: the six things that affect a score as an icon grid, each with a one-line plain explanation, and an Original page button at the top" width="900" />
</p>

<p align="center"><sub>A real page from consumerfinance.gov, laid out by WebAble. Original page puts the site back exactly as it was.</sub></p>

---

## Contents

- [Why WebAble](#why-webable)
- [What it does](#what-it-does)
  - [1. Learns how you read](#1-learns-how-you-read)
  - [2. Rewrites hard paragraphs for you](#2-rewrites-hard-paragraphs-for-you)
  - [3. Lays out every reading page the way you like](#3-lays-out-every-reading-page-the-way-you-like)
  - [4. Shows its work](#4-shows-its-work)
- [How it works](#how-it-works)
- [Why Jev](#why-jev)
- [Every change is checked](#every-change-is-checked)
- [The study](#the-study)
- [Getting started](#getting-started)
- [Try it](#try-it)
- [The website and accounts](#the-website-and-accounts)
- [Project layout](#project-layout)
- [Tests](#tests)
- [Privacy](#privacy)
- [Limits](#limits)
- [Team](#team)

---

## Why WebAble

Accessibility standards are fixed. People aren't. They vary in range, in combination and in circumstance: one person needs larger text, another misses small buttons, another loses the thread in a long paragraph full of tax words. Most of the web doesn't meet basic accessibility standards, and even sites that do are built for an average reader who doesn't exist.

WebAble learns what gets in _your_ way and changes every page to fit you. It learns the need, never the cause: it never asks for or names a condition.

## What it does

### 1. Learns how you read

WebAble starts working as soon as it's installed. It reads the text size and zoom you've already chosen in Chrome, watches how pages go for you, and fits pages from that.

For a better fit, the setup (**Tune**) takes a few minutes. Open it from the website's `/tune` page or from **Your settings** in the toolbar popup. It measures what you'd never think to set yourself: a comfortable text size, whether faint words are hard to see, how precisely you click, and how much busy pages slow you down, on three real websites.

The last step, **Your context**, asks the AI assistant you use most one question: _how do I like things explained?_ ChatGPT and Claude open with the question already filled in. You paste the answer back, and WebAble breaks it into plain points, each with the AI's own words as evidence. Jev drops any point the answer doesn't support. You can switch off anything that's wrong.

<table>
  <tr>
    <td width="50%"><img src="docs/images/your-context.png" alt="The Your context step: Ask ChatGPT, Ask Claude and Copy the question buttons above the question WebAble sends" /></td>
    <td width="50%"><img src="docs/images/results.png" alt="Results: what WebAble took from the AI's answer, each point with a quote and an on/off switch, next to a chart of what gets in the person's way" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Ask the AI you already use</sub></td>
    <td align="center"><sub>What WebAble took from the answer, with evidence</sub></td>
  </tr>
</table>

### 2. Rewrites hard paragraphs for you

On every reading page, Jev reads each paragraph and gives a probability that it's harder than it needs to be _for this person_. It also picks one change: plainer words, steps or a list, shorter, or main point first. The rewrite replaces the paragraph in place, in the site's own font, with a thin green line beside it. Click the line to see the original.

Two people get different pages. In one of our test runs, a newcomer to US taxes got 6 of 8 IRS refund paragraphs rewritten; a finance analyst got none.

<p align="center">
  <img src="docs/images/rewritten-in-place.png" alt="The CFPB credit score page with three paragraphs rewritten in place, each marked with a thin green line; one became a bulleted list" width="900" />
</p>

### 3. Lays out every reading page the way you like

Modelled on the component interfaces of current AI assistants, WebAble opens a clean version of every reading page, the **WebAble page**, and builds it in section by section. Each section becomes the components that fit what it says, and what you like:

| Component            | When it's used                                                  |
| -------------------- | --------------------------------------------------------------- |
| **Key facts**        | The page states label-and-value facts (hours, phone, deadlines) |
| **Steps**            | The page gives actions in order                                 |
| **Number tiles**     | The page states a figure with its qualifier                     |
| **Comparison table** | The page compares two or more things on the same points         |
| **Callout**          | The page states a warning, restriction, deadline or tip         |
| **Definitions**      | The page uses terms that are new to you                         |
| **Quote**            | An exact quotation, with who said it                            |
| **Contact**          | Phone numbers, emails, addresses and hours                      |
| **Icon grid**        | Parallel points (reasons, features, options)                    |
| **Prose**            | Everything else. Plain paragraphs are always a valid choice     |

The page's own links still work, its bold words stay bold, and any section can be switched back to the page's own words. **Original page** puts the whole site back.

<table>
  <tr>
    <td width="50%"><img src="docs/images/components-1.png" alt="Components: a key insight card, numbered steps, a contact card and a warning" /></td>
    <td width="50%"><img src="docs/images/components-2.png" alt="Components: an icon grid, a tip, definitions and a comparison table" /></td>
  </tr>
  <tr>
    <td colspan="2" align="center"><sub>The component library (development preview with sample content)</sub></td>
  </tr>
</table>

### 4. Shows its work

The **Jev Lens** shows every decision on the page: each element's role and Jev's probability, the page's purpose, how long the read took and what it cost. For each paragraph it shows whether Jev picked it for a rewrite, and whether the rewrite passed its checks or the page kept its own words.

<p align="center">
  <img src="apps/web/public/home/lens-cbs.webp" alt="A CBS News story with the Jev Lens on: each part of the page outlined and labelled with Jev's probability, like Headline 0.85 and Ad 0.96, each paragraph tagged as rewritten or kept, and a side panel saying Jev read 11 paragraphs, picked 9, rewrote 4, and 5 kept the page's words after their checks" width="900" />
</p>

<p align="center"><sub>The Jev Lens on a CBS News story. Of the 9 paragraphs Jev picked, 4 rewrites passed their checks and 5 kept the page's words.</sub></p>

WebAble also fits text size, contrast, click areas and motion in place on every site. Every change is checked, and anything that breaks the page is undone. The WebAble button on each page has text size, **What WebAble did here** with Undo, **Pause on this site**, and the Jev Lens.

## How it works

```mermaid
flowchart LR
    subgraph Once["Once: setup"]
        A["Chrome settings, then reading,<br/>pointing and finding tasks"] --> F["Fit: text size, contrast, click areas"]
        B["Your AI's answer"] --> R["/v1/reader<br/>gpt-6-sol breaks it down<br/>Jev checks each point"]
        R --> P["How you like things explained"]
    end

    subgraph Page["On every page"]
        D["Read the page on the device"] --> U["/v1/understand<br/>Jev: 125 roles, purpose, main region"]
        U --> T["In-place fixes<br/>text size, column, contrast, targets"]
        U --> S["The WebAble page<br/>sections from the page's own content"]
        S --> C["/v1/compose<br/>gpt-5.4-mini proposes components"]
        D --> W["/v1/reword/score<br/>Jev: hard for you? which change?"]
        W --> X["/v1/reword/write<br/>gpt-5.4-mini rewrites"]
        C --> K{"Code checks + Jev checks"}
        X --> K
        K -->|pass| V["Shown, with a way back"]
        K -->|fail| O["The page's own words"]
    end

    F --> T
    P --> W
    P --> C
```

1. **Read on the device.** The extension reads the page's structure: headings, paragraphs, lists, tables, controls and where things sit.
2. **Jev understands the page.** Each element's evidence goes inside its own question, up to a few hundred in one call. Jev returns probabilities: one of 125 roles for each element, how important it is, what the page is for, and where the main content is. Code turns probabilities into actions only above set thresholds.
3. **Fit in place.** Text grows element by element, in proportion, so the site's headings stay bigger than its body text. Content sits in a centred column. Faint text gets darker and small buttons get bigger click areas. Each change is checked and undone if it breaks something.
4. **The WebAble page.** On reading pages, WebAble opens its own clean page built from the site's content. Each section is sent to `/v1/compose`; gpt-5.4-mini proposes components from a fixed catalogue, as data only, never code. Jev gives the probability that the layout is easier for this person than the page's own text.
5. **Paragraphs for you.** Jev scores every paragraph against how you like things explained. gpt-5.4-mini rewrites the ones it picked.
6. **Check everything.** Code and Jev check each rewrite and layout (see [below](#every-change-is-checked)). Anything that fails shows the page's own words.

<details>
<summary><strong>The model never writes code</strong></summary>

<br />

Models in WebAble return data that WebAble validates, never markup or scripts. Jev returns probabilities over options we wrote; GPT returns JSON in a strict schema that names components from a fixed catalogue. The extension draws everything from its own Preact components inside a closed shadow root. This also keeps us inside the Chrome Web Store's rule against remote code.

</details>

## Why Jev

WebAble's page engine was first built at Gator Hack V (UF AI Days, October 2026) for the challenge **"Fresh off the frontier"**: build on a technology made public in the last 12 months. Ours is **Jev**, TypeSafe AI's "System One" decision model, public since 15 September 2026, with image input added in v1.14 on 14 October 2026.

Jev makes fast, calibrated decisions over options you define. It's the right tool for decisions WebAble makes many times a second, on every page:

- reading a page: a few hundred decisions in under a second, for well under a cent;
- deciding per paragraph whether it's hard _for this person_, and which change helps;
- checking that a rewrite or a layout dropped nothing and added nothing;
- checking that each point taken from your AI's answer is actually supported by it;
- gating every change on its probability, so WebAble only acts where Jev is sure.

GPT writes the words; Jev decides and checks; code does the maths and has the last word.

## Every change is checked

| Check               | What it catches                                                      |
| ------------------- | -------------------------------------------------------------------- |
| Numbers kept        | A number, amount, date or phone number dropped or changed            |
| No new numbers      | A figure that isn't on the page                                      |
| Limiting words kept | A lost _not_, _only_, _unless_, _except_ or _at least_               |
| Links kept          | Each of the page's links appears exactly once                        |
| Quotes exact        | Any change inside quotation marks                                    |
| Coverage            | A section's content missing from its layout                          |
| Jev: dropped?       | A fact, condition or warning left out                                |
| Jev: added?         | A claim, reason or piece of advice the page doesn't make             |
| Jev: easier?        | A layout that isn't easier for this person than the page's own text  |
| Page checks         | Overlapping text, clipping, sideways scrolling, unreachable controls |

A failed check never reaches the screen. In our test runs the checks caught a changed phone number, an invented "2000s", a dropped "Have your tax return on hand", and a made-up "Do not check too early" warning.

## The study

In fall 2026 we compared WebAble with the same pages as the sites made them. It was a small, exploratory study, so read the numbers as a first look. UF's Human Research Protection Program gave it an exempt determination.

**Who and what:** 25 people aged 50 to 84 who have trouble getting around websites, finding information or understanding what they read. Each looked for answers in six stories from AP News, Health.com and PEOPLE, three on the original pages and three with WebAble: 150 tasks in all. It ran on a phone, through a study website, so nothing had to be installed.

| Measure                          | Original | WebAble | Difference (95% interval)            |
| -------------------------------- | -------- | ------- | ------------------------------------ |
| Correct answers                  | 67%      | 89%     | +22.7 points (5.5 to 39.9), p = .012 |
| "I could not find it"            | 16       | 2       |                                      |
| Wrong answers                    | 8        | 5       |                                      |
| Ease of use (0 to 100)           | 49.7     | 74.3    | +24.7 (12.6 to 36.7), p < .001       |
| How easy each task felt (1 to 7) | 3.99     | 5.59    | +1.6 (0.83 to 2.37), p < .001        |
| Average seconds on the page      | 38.0     | 32.9    | No reliable change (p = .479)        |

Person by person, 12 got more answers right with WebAble, 10 the same and 3 fewer. Most of the gain came from fewer people giving up.

What it can't tell you:

- It doesn't show that WebAble makes people faster.
- It can't say which part helped. WebAble was compared as a whole, so text size, layout and rewording can't be told apart.
- It compared WebAble only with the pages as the sites made them, not with reader views or phone settings.
- It was small: 25 people, six stories and one session each. The p-values aren't adjusted for making several comparisons.
- The study version ran inside a study website on a phone. The Chrome extension runs on a computer and on live sites, so the study tells you how the whole approach did, not how each part of the extension does.

The full write-up is on the website's research page (`/research`).

## Getting started

**You'll need:** Node 24, pnpm 10, Google Chrome, a TypeSafe API key for Jev, and an OpenAI API key. The website also needs a Supabase project, and the Edge Function tests need Deno 2.

```bash
git clone https://github.com/RJ-Tabelon/WEBABLE.git webable
cd webable
pnpm install
cp .env.example .env
```

Add the model keys to `.env`, next to the Supabase values from `.env.example`:

```bash
TYPESAFE_API_KEY=your-typesafe-key
OPENAI_API_KEY=your-openai-key
OPENAI_BUDGET_USD=15   # daily OpenAI spend limit for the local server (default 5)
```

Start the server (it holds the keys and talks to Jev and OpenAI on `127.0.0.1:41741`):

```bash
pnpm dev:server
```

Build the extension and open Chrome's extensions page:

```bash
pnpm extension:enable
```

Then load it in Chrome:

1. Open `chrome://extensions` and turn on **Developer mode**.
2. Click **Load unpacked** and pick `apps/extension/.output/chrome-mv3`.
3. Pin WebAble from Chrome's extensions menu. It starts fitting pages right away; open **Your settings** from the popup to take the setup.

The build has a fixed id (`bbnblnlbgcccbbbbihngngbecbobedie`) so the website can talk to it. Remove any other development build of WebAble first, because they share that id.

To run the website as well:

```bash
pnpm env:sync   # writes apps/web/.env.local and apps/extension/.env.local from .env
pnpm db:push    # applies supabase/migrations to your project
pnpm dev        # http://localhost:3000
```

## Try it

| Page                                                                                                                | What to look for                                             |
| ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| [What is a credit score?](https://www.consumerfinance.gov/ask-cfpb/what-is-a-credit-score-en-315/) (CFPB)           | The WebAble page: an icon grid, definitions and number tiles |
| [Refunds](https://www.irs.gov/refunds) (IRS)                                                                        | Paragraphs rewritten for a newcomer, none for an expert      |
| [Florida vs Kentucky history](https://floridagators.com/sports/football/opponent-history/university-of-kentucky/32) | Scoreboard and stats laid out from the page                  |
| [Best chocolate chip cookies](https://www.allrecipes.com/recipe/10813/best-chocolate-chip-cookies/)                 | Just the ingredients and the steps                           |
| `http://127.0.0.1:41741/demo/alderra/refill`                                                                        | A fictional pharmacy refill, one step at a time              |

Open the WebAble button on any page for text size, **What WebAble did here** with Undo, and the Jev Lens.

## The website and accounts

The website (`apps/web`) has the public pages, **Tune** (`/tune`), sign-in and the account pages. Signing in is optional: the extension works without an account. **Connect** (`/connect`) links the extension to an account so your fit follows you between computers. The list of sites you've paused stays on your computer.

Connecting needs the Edge Functions deployed (`decide`, `extension-link`, `ingest` and `compose`). Deploy them, with their secrets, as an account that can see the project in `SUPABASE_URL`:

```bash
SUPABASE_ACCESS_TOKEN=<token> pnpm deploy:functions
```

In the Supabase dashboard, set the Auth site URL to the web origin and add `/auth/callback` and `/auth/confirm` as redirect URLs.

## Project layout

```
.
├── apps/
│   ├── extension/            Chrome MV3 extension (WXT + Preact)
│   │   ├── entrypoints/      background, content script, setup pages, popup
│   │   └── src/
│   │       ├── engine/       reads the page, plans and checks every change, rewrites, layouts
│   │       ├── ui/           the WebAble page and its components, the Jev Lens, the in-page panel
│   │       └── account/      the link to the website and an account
│   ├── extension-v1/         the first version of the extension, kept for reference and its test suites
│   ├── server/               Hono server on 127.0.0.1:41741: Jev and OpenAI calls, demo pages
│   └── web/                  Next.js website: public pages, Tune, sign-in, account pages
├── packages/
│   ├── engine/               the page engine shared by the extension and server
│   ├── core/                 contracts and logic: fit profile, calibration, policy, learners, DB types
│   ├── ui/                   shared React components
│   └── tokens/               design tokens and self-hosted fonts
├── supabase/                 migrations (Row Level Security on every table), Edge Functions, database tests
└── scripts/                  env sync, deploys, package checks, the engine's checks and evaluation
```

**Stack:** TypeScript 5.9, pnpm workspaces, WXT 0.21 + Preact 10, Next.js 16 + React 19, Hono, Supabase, Vitest, Playwright, zod, Lucide icons. **Models:** Jev 1.14 (TypeSafe AI), gpt-6-sol and gpt-5.4-mini (OpenAI).

## Tests

```bash
pnpm check      # format, lint, typecheck, unit tests, Edge Function tests and package checks
pnpm test:e2e   # Playwright: the engine on fixture pages, the extension and the website
```

About 3,300 unit tests and 200 Edge Function tests run on every pull request. The engine has its own browser checks, which need no API keys:

```bash
pnpm engine:verify-news           # text sizing and news pages
pnpm engine:verify-presentation   # complete articles, live updates, navigation and media
```

The real-Chrome evaluation harness runs the built extension on live sites at Retina scale:

```bash
pnpm engine:eval --browser chrome --dpr 2 --size 1440x900 --only alderra-refill
```

[TESTING.md](TESTING.md) has the details.

## Privacy

- **What it learns about you stays on your computer** unless you connect an account. Your fit, the points taken from your AI's answer and your paused sites live in Chrome's local storage. The raw AI answer is not kept after it's broken down.
- **With an account,** your fit is saved to it so it follows you. Your paused sites and browsing are not.
- **To read a page,** Jev gets the page's structure: roles, sizes and positions, with interface labels only.
- **To rewrite or lay out a page,** the page's paragraph text and the points you left switched on are sent to the WebAble server and the models.
- **WebAble never rewrites** pages with password or payment fields, or mail, chat and banking sites.
- **Never shown, never inferred:** WebAble never names or guesses a condition. It talks about what gets in your way, not about you.

## Limits

- Page reading, rewrites and layouts need the local server running; there's no hosted version yet.
- Rewrites and layouts take 2–4 seconds per section. The page shows its own words first and settles in once, then stays still while you read.
- Some sites block the automated checks, and a few large stores still scroll sideways after fitting.
- Paragraph rewrites run on English pages only.
- The study was small and ran on a phone through a study website, not in the extension on live sites. See [The study](#the-study).

## Team

A senior project at the University of Florida, advised by Dr. Dung Tran:

- **Caden Shokat**: team lead, full-stack
- **RJ Tabelon**: back-end lead, database design
- **Katie Boetig**: scrum master, front-end lead
- **Fernando Fiallos**: front-end, QA
- **Belal Mansour**: full-stack, integration tests

WebAble's page engine and setup were first built at [Gator Hack V](https://ufgatorhack.com) by Caden Shokat with Sid Pandey.

<sub>WebAble uses Jev by TypeSafe AI and OpenAI models. Icons from <a href="https://lucide.dev">Lucide</a> (ISC). Screenshots show public pages from consumerfinance.gov, irs.gov and CBS News.</sub>
