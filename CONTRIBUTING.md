# Contributing

test-repo accepts only small, pure JavaScript utility functions: ES modules
with no dependencies, each with a matching `<module>.test.mjs` that CI runs.

Out of scope, and closed when they come from outside contributors: other
languages or runtimes, package managers and dependencies, network access,
scrapers, build tooling, and changes to CI or repository settings.

Pull request titles follow Conventional Commits: `feat: ...`, `fix: ...`, `docs: ...` or `chore: ...`. A PR with any other title waits for its author to retitle it.

Every pull request description has a `## Testing` section naming the test files that were run. A PR without one waits for its author to add it.
