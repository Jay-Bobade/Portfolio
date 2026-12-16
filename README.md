# Jay Bobade | Developer & Data Analytics Portfolio

Next.js (App Router), TypeScript, and Tailwind CSS portfolio built for [Jay Bobade](https://github.com/Jay-Bobade).

## Features
- **Obsidian Bento Design System + Theme Switcher:** Semantic Light/Dark CSS tokens (`#09090B` Obsidian + `#10B981` Emerald + `#22D3EE` Cyan default, toggleable to crisp `#FAFAFA` Light mode), paired with `Space Grotesk`, `DM Sans`, and `JetBrains Mono`.
- **Command Menu (`Ctrl+K` / `Cmd+K`):** Quick search across sections, actions (`Toggle Light / Dark Theme`, `Sync GitHub Repositories Now`, `Copy Email`, `Open Interactive Terminal`), and external links.
- **Interactive Terminal (`` ` ``):** Keyboard-accessible terminal modal with `whoami`, `projects`, `skills`, `experience`, `certs`, live `github` repository lookup, `theme` switching, and `contact`.
- **Engineering Case Studies:** Structured `Problem` / `Approach` / `Outcome` cards covering `Ecommerce-sales-dashboard` (live on Streamlit Cloud), `Smart-Mail-Generator` (live on Vercel), `Project-Discuss-Application`, and verified academic/AI builds.
- **Live GitHub Sync (`/api/github` & `force-dynamic` SSR):** Automatically fetches public repositories from `https://api.github.com/users/Jay-Bobade/repos` so new repositories and pushes appear without editing code.
- **Verified Experience & Credentials:** Bud Ecosystem AI Agent Orchestration internship, LearnFlu internship, filterable skill groups, and 6 verified certifications.

## Local Development

```powershell
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Credits
Interactive shell patterns (`Cmd+K` command menu, backtick terminal, ambient hero canvas, and structured `Problem` / `Approach` / `Outcome` project cards) were adapted from [achyuthkp27/Portfolio](https://github.com/achyuthkp27/Portfolio) (MIT License).
