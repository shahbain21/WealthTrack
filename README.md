# WealthTrack

Track, manage, and visualize your investments in one place.

Built with React, Redux Toolkit, React Router and nivo charts, using
[Vite](https://vite.dev/) for development and builds and
[Vitest](https://vitest.dev/) for tests.

## Requirements

Node.js 22.12 or newer.

## Scripts

| Command           | What it does                                              |
| ----------------- | --------------------------------------------------------- |
| `npm install`     | Install dependencies                                      |
| `npm start`       | Run the dev server at http://localhost:3000               |
| `npm test`        | Run the tests in watch mode (`npm test -- --run` runs once) |
| `npm run build`   | Build for production into `build/`                        |
| `npm run preview` | Serve the production build locally                        |

## Keeping dependencies healthy

- **Dependabot** (`.github/dependabot.yml`) opens a pull request only when a
  dependency has a known vulnerability. Routine version updates are off.
- **CI** (`.github/workflows/ci.yml`) runs the tests, the build and
  `npm audit` on every push and PR, and blocks PRs that add a dependency with
  a known vulnerability.

If CI passes on a Dependabot security PR, it is generally safe to merge.
