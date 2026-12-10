# calculator-takehome

Hello! Thanks for checking out this takehome.

I used pnpm to set up the project; if you don't have pnpm on your machine, or have any trouble with running things locally, I also have it up at https://takehome-project-dec-s8f4.vercel.app/.


Some broad architectural choices:
  - Pinia for the stores
  - Pinia Colada for the async fetch layer and caching convenience factor
  - For the most part, I preferred approaches that interact with stores vs heavy prop usage. You'll notice that some of the child components don't use props at all and just interact with the stores. My reasoning here is that this reflects how most large codebases I have worked on are happiest, and, for the purposes of this takehome, I'm pretending that most of these components might be used elsewhere in the future.


Some considerations I made / some things that occured to me:
  - I figure that with BTC/ETH prices changing whenever a transaction is made, having a query that refetches is pretty important, because it would be bad if someone was using this tool, left the tab open for a few hours or days, came back, saw a price that wasn't reflective of a sudden change in market conditions, and then made a decision based on that outdated info. I went with five seconds, which is probably overly aggressive. In the real world I would, scout's honor, set up this polling in a way that does *not* have every single client fire off three GETs every 5 seconds against a 3rd party API. Instead I'd expect to have a centralized store or cache of this, where the entire app or company is doing the polling on the serverside and then feeding that data to the individual client instances.


Some things I skipped for time/scope/I-don't-have-your-data reasons:
  - Figuring out *all* of the nuances involved with currency presentation is a bit out of scope, but I tried to account for the basics in the amount input; i.e. periods are not the only legal delimiters, but so are commas and spaces (1 500,45 === 1,500.45). I know that vue-currency-input exists, but a takehome is a bit of a stage play, and I figured it would be meaningful to demonstrate that I can implement it on my own. In the real world, if there were a tried-and-trued library that accomplished some particular need in full, I would reach for that instead of reinventing the wheel.
  - Locale stuff. I stuck with en-US (but lightly tested with handchanging those locales to e.g. de-DE) and believe it should still work that way. I know how to check browser locale, but thought about how someone on a business trip abroad might be confounded to see their money-related values suddenly look different to what they were used to, and figured in reality this lives as a user preference setting or something like that.
  - The percent number inputs (the ones lashed to the slider) are of `type="number". In an ideal world they would not be number inputs. Considering that I did similar work (wrangling a text input to be fancier) in the "how much money are you investing" input, I skipped these two other ones for time reasons.


  Known issues:
   - [ ] Number input can go out of range if you manually type in a number larger than min/max
   - [ ] Smallest screens need to go to columns for the results
   - [ ] Number inputs need to have a minimum of 3 chars width

## Project Setup

```sh
pnpm install
```

### Compile and Hot-Reload for Development

```sh
pnpm dev
```
### Type-Check, Compile and Minify for Production

```sh
pnpm build
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
pnpm test:unit
```

### Run End-to-End Tests with [Playwright](https://playwright.dev)

```sh
# Install browsers for the first run
npx playwright install

# When testing on CI, must build the project first
pnpm build

# Runs the end-to-end tests
pnpm test:e2e
# Runs the tests only on Chromium
pnpm test:e2e --project=chromium
# Runs the tests of a specific file
pnpm test:e2e tests/example.spec.ts
# Runs the tests in debug mode
pnpm test:e2e --debug
```

### Lint with [ESLint](https://eslint.org/)

```sh
pnpm lint
```
