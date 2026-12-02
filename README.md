# Portfolio

This project implements the [Build a Component](https://ui-sdk.dev/docs/guides/build-a-component)
example from [ui-sdk.dev](https://ui-sdk.dev): a mute button primitive built with
`@ui-sdk/core` and rendered with the React adapter (`@ui-sdk/react`) on Vite.

## Development server

To start a local development server, run:

```bash
npm start
```

Once the server is running, open your browser and navigate to `http://localhost:5173/`. Press the
**Mute** button to toggle its pressed state.

## Building

To build the project run:

```bash
npm run build
```

This will compile the project and store the build artifacts in the `dist/` directory.

## Running unit tests

To execute the smoke test with [Vitest](https://vitest.dev/), use the following command:

```bash
npm test
```

It renders the page in jsdom and asserts the example renders and toggles without throwing.

## Additional Resources

For the behavior layer behind the example, see the [ui-sdk Core guides](https://ui-sdk.dev/docs).
