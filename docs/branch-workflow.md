# Git workflow

`main` is the only long-lived branch. Each task gets its own branch and pull request into `main`; there is no integration branch and no stacked PRs.

## Work on a task

1. Work in a worktree the host manages, based on current `origin/main`. A T3 Code thread on the main checkout moves itself with `t3_worktree_handoff` before editing; the project's worktree script runs `pnpm install --frozen-lockfile`. Without host worktree tools, use `git worktree add` and run `pnpm install --frozen-lockfile`.
2. Commit work in progress instead of using `git stash`: stashes are shared by every worktree.
3. Make the change and run `pnpm check` (format check, lint, types, tests, build).
4. End every code task with a commit and a pull request to `main`, without being asked. Opening a PR is safe; only a merge deploys the public GitHub Pages site.
5. Wait for the PR's **Check and build** job to pass before asking for a merge.
6. Merge only when the user asks, with a merge commit.

Fetch before choosing a base. Use `git pull --ff-only` to advance a local `main`; inspect divergent histories and merge deliberately. Never force-push `main`.

## What runs where

| Event                   | Effect                                                                                                                            |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Pull request            | [Pages workflow](../.github/workflows/astro.yml) runs `pnpm check` and the Pages build, uploads the artifact, and does not deploy |
| Push or merge to `main` | Same check and build, then deploys                                                                                                |
| Manual dispatch         | Same check and build, then deploys                                                                                                |

## Repository controls

`main` has no branch protection or ruleset yet, so GitHub does not block a merge when **Check and build** fails. Merged branches are deleted automatically.

## Cleanup

GitHub deletes a merged PR's branch. Remove the task's worktree through the host (or `git worktree remove`) once it has no uncommitted or unmerged work.
