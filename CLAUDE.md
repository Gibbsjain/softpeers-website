# Deploy rule: save Netlify credits

- Every successful production deploy costs 15 Netlify credits. Pushing to `main` does NOT go live by itself.
- To go live, the newest commit pushed to `main` must have `[live]` in its message. Everything pushed before it goes live with it.
- Collect small changes on `main` without `[live]` and release them together, ideally once a day at most, unless something is broken.
- To look at a change first, push a branch: branch and preview deploys are free.
- After a push with `[live]`, check the live site. After a push without it, tell the owner that the change is saved but not live yet.
- This whole folder is published. `_redirects` hides this file from visitors.
