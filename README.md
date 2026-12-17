# Hot and Cold

A fun word guessing game

## Development

Use Node.js 22.12 or later and npm. Install dependencies and the headless browser
used by the client tests:

```sh
npm ci
npm exec -- playwright install chromium --only-shell
```

Sign in with the Devvit CLI and start a playtest in a subreddit where you are a
moderator and have permission to install the app:

```sh
npm exec -- devvit login
npm run dev -- YOUR_TEST_SUBREDDIT
```

Pass your test subreddit explicitly; the shared configuration defaults to
`HotAndColdDev`. Keep personal launchers in ignored `*.local.sh` files. Use a
separate test community for development. Playtesting does not publish a release.

See [Experimental Playtest](docs/experimental-playtest.md) for the moderator
console, disposable test posts, audio behavior, and Redis cleanup tradeoffs.

## Validation

```sh
npm run type-check
npm test
npm run lint
npm run build
```

Client tests run in headless Chromium; server tests use the Devvit test fixtures.
These commands do not publish the app or clean up a live installation's data.
The `deploy` and `launch` scripts publish a release, so use them only when you
intend to publish.

## Credits

Huge thanks to the [Open English Wordnet](https://github.com/globalwordnet/english-wordnet) team!
