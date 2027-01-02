# Changelog — mobile app

From 1.11.1 each app release, whether it brings fixes or features, raises the last number: 1.11.1, 1.11.2, … up to 1.11.99. The release after 1.11.99 is 1.12.0, and the same pattern repeats. The patch number stops at 99 because the Android `versionCode` is MAJOR×10000 + MINOR×100 + PATCH, and a patch of 100 would give the same code as the next minor version, which Google Play rejects. The app's version is `appVersion` in `package.json`; it sets the Android `versionName` and `versionCode` (`1.7.0` → `10700`) and, through `node tools/version-sync.js`, the iOS project. The Android workflow tags each new one as `app-vX.Y.Z` on `main`, publishes a GitHub Release with the APK and bundle, and uploads it to Google Play. Up to 1.6.1 the app and website shared one version; that history is in [CHANGELOG.md](CHANGELOG.md).

## [1.11.73] — 2027-01-02 · Lesson videos

### Changed
- 2 new lesson videos (3002 in the app now, counting per-language picks).

## [1.11.72] — 2026-12-31 · Lesson videos

### Changed
- 4 new lesson videos (3001 in the app now, counting per-language picks).

## [1.11.71] — 2026-12-29 · Lesson videos

### Changed
- 1 new lesson video (2997 in the app now, counting per-language picks).

## [1.11.70] — 2026-12-27 · Lesson videos

### Changed
- 2 new lesson videos (2997 in the app now, counting per-language picks).

## [1.11.69] — 2026-12-26 · Lesson videos

### Changed
- 3 new lesson videos (2995 in the app now, counting per-language picks).

## [1.11.68] — 2026-12-24 · Lesson videos

### Changed
- 2 new lesson videos (2992 in the app now, counting per-language picks).

## [1.11.67] — 2026-12-22 · Lesson videos

### Changed
- 6 new lesson videos (2990 in the app now, counting per-language picks).

## [1.11.66] — 2026-12-20 · Lesson videos

### Changed
- 1 new lesson video (2984 in the app now, counting per-language picks).

## [1.11.65] — 2026-12-19 · Lesson videos

### Changed
- 3 new lesson videos (2983 in the app now, counting per-language picks).

## [1.11.64] — 2026-12-17 · Lesson videos

### Changed
- 3 new lesson videos (2980 in the app now, counting per-language picks).

## [1.11.63] — 2026-12-15 · Lesson videos

### Changed
- 3 new lesson videos (2977 in the app now, counting per-language picks).

## [1.11.62] — 2026-12-13 · Lesson videos

### Changed
- 2 new lesson videos (2974 in the app now, counting per-language picks).

## [1.11.61] — 2026-12-12 · Lesson videos

### Changed
- 2 new lesson videos (2972 in the app now, counting per-language picks).

## [1.11.60] — 2026-12-09 · Lesson videos

### Changed
- 2 new lesson videos (2972 in the app now, counting per-language picks).

## [1.11.59] — 2026-12-08 · Lesson videos

### Changed
- 3 new lesson videos (2970 in the app now, counting per-language picks).

## [1.11.58] — 2026-12-06 · Lesson videos

### Changed
- 3 new lesson videos (2967 in the app now, counting per-language picks).

## [1.11.57] — 2026-12-05 · Lesson videos

### Changed
- 5 new lesson videos (2964 in the app now, counting per-language picks).

## [1.11.56] — 2026-12-02 · Tap outside to close the lessons menu

### Fixed
- **Tapping outside the lessons menu now closes it.** The page behind is dimmed while the menu is open, so the tap no longer selects text or opens the dictionary strip. Tapping the lesson you are already on also closes the menu.
## [1.11.55] — 2026-12-02 · Lesson videos

### Changed
- 2 new lesson videos (2959 in the app now, counting per-language picks).

## [1.11.54] — 2026-12-01 · Lesson videos

### Changed
- 3 new lesson videos (2957 in the app now, counting per-language picks).

## [1.11.53] — 2026-11-30 · A quick tour, a Help section and tidier lesson headers

### Added
- **Quick tour:** new learners see a short, skippable five-step tour after setting up their path. Replay it any time from Me.
- **Help and FAQ** in Me, with answers on paths, offline use, saving progress, XP and streaks, read aloud and updates.

### Fixed
- **The expand button on each lesson section now sits at the top right of the section title** on every section, with a larger tap target, and no longer looks highlighted after a tap.

## [1.11.52] — 2026-11-30 · The app logo and a smoother light/dark switch

### Changed
- **The Home tab now shows the Interview Mastery logo** instead of a compass.
- **Switching between dark and light mode now fades the whole screen smoothly** instead of parts changing at different speeds.

## [1.11.51] — 2026-11-29 · Lesson videos and an exit prompt

### Added
- **Exit prompt:** pressing the Android Back button on the home screen now asks "Exit Interview Mastery?" with Stay and Exit, so a slip no longer closes the app. Back from any other screen works as before.

### Changed
- 6 new lesson videos (2954 in the app now, counting per-language picks).

## [1.11.50] — 2026-11-29 · Lesson videos

### Changed
- 3 new lesson videos (2948 in the app now, counting per-language picks).

## [1.11.49] — 2026-11-28 · Lesson videos

### Changed
- 2 new lesson videos (2945 in the app now, counting per-language picks).

## [1.11.48] — 2026-11-27 · Lesson videos

### Changed
- 7 new lesson videos (2943 in the app now, counting per-language picks).

## [1.11.47] — 2026-11-25 · Lesson videos

### Changed
- 1 new lesson video (2936 in the app now, counting per-language picks).

### Fixed
- Runnable snippets in Front-end 17 now print their output; a snippet that declared its own `parent` variable broke the runner.
- Back-end 22 and 23 snippets that use `Buffer` or `process.nextTick` now run in the in-app runner.
- JavaScript 15 snippets that only work in Node no longer show a Run button.
- The Python 7 StepRange demo no longer crashes.
- The Passport page no longer scrolls sideways on phones, and its "Daylight map" switch stays in step with the header theme button.
- The C++ 8 "accumulate & the <numeric> Toolbox" lesson video is back.

## [1.11.46] — 2026-11-24 · Lesson videos

### Changed
- 7 new lesson videos (2936 in the app now, counting per-language picks).

## [1.11.45] — 2026-11-22 · Lesson videos

### Changed
- 5 new lesson videos (2929 in the app now, counting per-language picks).

## [1.11.44] — 2026-11-21 · Lesson videos

### Changed
- 3 new lesson videos (2924 in the app now, counting per-language picks).

## [1.11.43] — 2026-11-20 · Lesson videos

### Changed
- 1 new lesson video (2921 in the app now, counting per-language picks).

## [1.11.42] — 2026-11-19 · Lesson videos

### Changed
- 1 new lesson video (2920 in the app now, counting per-language picks).

## [1.11.41] — 2026-11-18 · Lesson videos

### Changed
- 1 new lesson video (2919 in the app now, counting per-language picks).

## [1.11.40] — 2026-11-17 · Lesson videos

### Changed
- 14 new lesson videos (2918 in the app now, counting per-language picks).

## [1.11.39] — 2026-11-16 · Interview programs, follow-up answers and the Interview handbook

### Added
- **Programs and written follow-up answers for every interview question in all 16 tracks:** 4,548 questions now open to 10,145 answers for their likely follow-up questions, and 2,918 of them have a runnable program that opens in your chosen language first.
- **Interview handbook:** every interview question in one searchable place that follows your route and language, with a level filter and a rapid-fire mode.
- **Tech Lead Interview track (.NET full stack):** 12 places and 613 questions.

### Changed
- 122 more lesson videos (2,905 in the app now, counting per-language picks). Where a video covers only part of a lesson, the note under it says what the lesson adds.

## [1.11.38] — 2026-11-15 · Lesson videos

### Changed
- 3 new lesson videos (2783 in the app now, counting per-language picks).

## [1.11.37] — 2026-11-14 · Lesson videos

### Changed
- 3 new lesson videos (2780 in the app now, counting per-language picks).

## [1.11.36] — 2026-11-13 · Lesson videos

### Changed
- 9 new lesson videos (2777 in the app now, counting per-language picks).

## [1.11.35] — 2026-11-12 · Lesson videos

### Changed
- 63 new lesson videos (2768 in the app now, counting per-language picks).

## [1.11.34] — 2026-11-11 · Lesson videos

### Changed
- 8 new lesson videos (2676 in the app now, counting per-language picks).

## [1.11.33] — 2026-11-10 · Lesson videos

### Changed
- 63 new lesson videos (2669 in the app now, counting per-language picks).

## [1.11.32] — 2026-11-09 · Lesson videos

### Changed
- 70 new lesson videos (2606 in the app now, counting per-language picks).

## [1.11.31] — 2026-11-08 · Lesson videos

### Changed
- 150 new lesson videos (2536 in the app now, counting per-language picks).

## [1.11.30] — 2026-11-07 · Lesson videos

### Changed
- 182 new lesson videos (2386 in the app now, counting per-language picks).

## [1.11.29] — 2026-11-06 · Lesson videos

### Changed
- 225 new lesson videos (2204 in the app now, counting per-language picks).

## [1.11.28] — 2026-11-05 · Lesson videos

### Changed
- 22 new lesson videos (1979 in the app now, counting per-language picks).

## [1.11.27] — 2026-11-04 · Lesson videos

### Changed
- 77 new lesson videos (1958 in the app now, counting per-language picks).

## [1.11.26] — 2026-11-03 · Lesson videos

### Changed
- 191 new lesson videos (1881 in the app now, counting per-language picks).

## [1.11.25] — 2026-11-01 · Lesson videos

### Changed
- 7 new lesson videos (1690 in the app now, counting per-language picks).

## [1.11.24] — 2026-11-01 · Lesson videos

### Changed
- 121 new lesson videos (1683 in the app now, counting per-language picks).

## [1.11.23] — 2026-11-02 · Reminders

### Added
- **Reminders:** the app can now remind you, using the app logo:
  - **Streak and reviews** (on): your streak is about to end tonight; sections are due for review.
  - **Daily plan and progress** (on): today's plan at a time you pick, new daily quests, when the next level is close, and a weekly summary on Sunday.
  - **Extra nudges** (off until you turn them on): a mock round after you finish a module, and a reminder after 3 and 7 days away.
- **Settings:** turn each group on or off and pick the daily plan time under **Me › Reminders**. Nothing is sent between 10 PM and 7 AM.
- Reminders are set up on your phone; nothing about them is sent to a server. Android asks once for permission to show notifications.
- Also in this version: the AI and Algorithms games, the copy icon on code blocks, and the review queue syncing to your account straight away.

## [1.11.22] — 2026-11-01 · Lesson videos

### Changed
- 143 new lesson videos (1562 in the app now, counting per-language picks).

## [1.11.21] — 2026-10-31 · Lesson videos

### Changed
- 54 new lesson videos (1419 in the app now, counting per-language picks).

## [1.11.20] — 2026-10-31 · Lesson videos

### Changed
- 171 new lesson videos (1365 in the app now, counting per-language picks).

## [1.11.19] — 2026-10-30 · Lesson videos

### Changed
- 206 new lesson videos (1194 in the app now, counting per-language picks).

## [1.11.18] — 2026-10-29 · Lesson videos

### Changed
- 1 new lesson video (988 in the app now, counting per-language picks).

## [1.11.17] — 2026-10-29 · Lesson videos

### Changed
- 3 new lesson videos (987 in the app now, counting per-language picks).

## [1.11.16] — 2026-10-29 · Lesson videos

### Changed
- 64 new lesson videos (985 in the app now, counting per-language picks).

## [1.11.15] — 2026-10-29 · AI tools, AI for everyone and deeper AI

### Added
- **AI Tools** section in GenAI & AI: Choosing Your AI Assistant; Claude Code in Practice; OpenAI Codex in Practice; Google AI (Gemini, Gemini CLI and Antigravity CLI, AI Studio, Jules, NotebookLM); and Coding Assistants Compared & Building Your Workflow.
- **AI for Everyone** section, with no code: AI at Work Without Code; Giving AI the Right Context; No-Code AI Assistants & Automation; AI Risks, Ethics & Regulation in Plain English; and AI Product Management & Non-Tech AI Interviews.
- Deeper AI: Context Engineering for LLM Apps & Agents; Multimodal AI (vision, speech, voice agents and image generation); Building Agents in Practice (frameworks, A2A and computer use); and Deep Learning in Practice with PyTorch.
- The tested practice problems in the new AI lessons have solutions in Python, Java, JavaScript, C++ and C#.
- Two new study routes: **Using AI tools** (in any of the five code languages) and **AI for non-tech roles** (no coding).
- Every new place has hints for its riddles and interview questions.

### Changed
- The 32 lessons added on 28 October now appear in their study routes, listed under the route's extensions.
- The "AI for non-tech roles" route never asks for a code language.

## [1.11.14] — 2026-10-28 · 35 new lessons and a working update check

### Added
- 35 new lessons, with hints for every riddle and interview question:
  - Frontend Engineering: Angular Testing, Angular Internals & Performance, Angular Architecture & Machine Coding, and Next.js.
  - Java: Build Tools & Testing, JPA & Hibernate Deep Dive, and Spring Framework Internals.
  - C#: ASP.NET Core Web APIs, Entity Framework Core, and Testing & Tooling in .NET.
  - GenAI & AI: Classical Machine Learning in Practice, MLOps & Model Deployment, and ML System Design Case Studies.
  - CS Core: Computer Architecture Essentials, Distributed Systems Fundamentals, and Compilers & Language Runtimes.
  - SQL + DBMS: PostgreSQL vs MySQL, and NoSQL Data Modeling.
  - Python: Packaging, Environments & Tooling; NumPy & pandas; and Django & Django REST Framework.
  - Backend Engineering: Kafka & RabbitMQ, and GraphQL, gRPC & WebSockets.
  - Behavioral & Career: Company-Specific Prep, Project Deep-Dive, and Engineering Manager & Tech Lead Interviews.
  - Cloud & DevOps: Multi-Cloud & Google Cloud, GitOps with Argo CD & Flux, and Service Mesh & Kubernetes Security.
  - JavaScript & TypeScript: Node.js Internals, and Testing JavaScript.
  - C++: CMake & Toolchains, and Testing, Sanitizers & Tooling.
  - Low-Level Design: More Case Studies (LRU/LFU cache, rate limiter, Snake & Ladder, meeting room scheduler).
  - High-Level System Design: Case Studies IV (web crawler, job scheduler, leaderboard, stock exchange, collaborative editor).

### Fixed
- "Check for updates" said "You're up to date" even when a newer version was on Google Play. It now finds new releases again. Versions before this one can't detect it, so update this once from Google Play.

## [1.11.13] — 2026-10-28 · 30 new games, hints and Angular

### Added
- 30 new concept games, two for every track, each with hints, plus a Behavioral filter in the Play tab (73 games in all).
- A hint for every riddle and interview question in the lessons.
- Four Angular lessons in the Frontend track.

## [1.11.12] — 2026-10-28 · Lesson videos

### Changed
- 86 new lesson videos (921 in the app now, counting per-language picks).

## [1.11.11] — 2026-10-28 · Lesson videos

### Changed
- 190 new lesson videos (835 in the app now, counting per-language picks).

## [1.11.10] — 2026-10-28 · Lesson videos

### Changed
- 169 new lesson videos (645 in the app now, counting per-language picks).

## [1.11.9] — 2026-10-28 · Lesson videos

### Changed
- 15 new lesson videos (476 in the app now, counting per-language picks).

## [1.11.8] — 2026-10-28 · Latest videos and visitor statistics

### Added
- Private visitor statistics for the site owner: active visitors, devices, OS, browsers and top pages. Anonymous, no third-party analytics; see the privacy page.
- Every lesson video the daily bot has found so far is included in the app.
- Language Valley: Continue expedition follows your chosen code language.

### Changed
- The daily video bot now also releases the app when it finds new videos.
- Video bot: clearer quota errors, more matches, C# every other day.
- Website: the logo is the browser-tab icon.
- CI: workflows pinned to Ubuntu 24.04; GitHub Actions updated.

## [1.11.7] — 2026-10-26 · C# course, game hints and nine new games

### Added
- C# course in Language Valley: 13 modules of modern C# 12 on .NET 8, with tested practice problems; C# learners on the Interview / SDE route get C# modules in "Your language".
- Lesson videos: the bot now retries topics it missed, replaces removed videos and searches C# too.
- Hints in every game: a Hint button reveals two or three nudges one at a time, starting fresh with every new puzzle.
- Nine new games (43 in all): Course planner (topological sort), Friend circles (union-find), BST builder, Round-robin (CPU scheduling), C++ output, Value or reference? (C#), Pattern match (design patterns), Git rescue and CAP call. New Play filters for C++, C#, Design and Git & DevOps.

### Fixed
- The path-switch undo message is a single compact line instead of a three-line block.

## [1.11.6] — 2026-10-25 · C#, language mode and play sync

### Added
- C# as a fifth code language: every DSA and LLD module has C# solutions, brute-force code and examples, checked by the solution runner.
- Language mode: lessons show only your code language; the others are not shown until you pick "Show every language". Videos follow your language where a per-language pick exists, and the Watchtower shows only your language's tracks.
- Play state syncs through your account: XP, game wins, quests, the review queue and activity days follow you between the app and the website.
- A persistent lesson header, and a crop preview with zoom and position for your profile photo.
- A responsive Explorer sign-in screen shared with the website.

### Fixed
- Samsung tablet layout, lesson pages scrolling sideways, and the path mode switcher not filling its width.

## [1.11.5] — 2026-10-24 · Personalized navigation and the study planner

### Added
- Pick a path on first launch (skippable); existing learners keep today's view with a "Pick a path" banner.
- My path mode: Home shows your next step, streak, today's budget, path progress and track cards; islands on your path get a ring and count; track maps and search put your path first.
- Today and Plan screens: a daily plan sized to your hours, plus hours per week, interview date, rest day, placement, weeks forecast and mock rounds.
- Adaptive path from real quiz results, and the Me page switcher to change your path with undo.
- Profile photo on the Me page, shared with the website; sync status shown as an icon; styled dropdowns instead of the system picker; alignment fixes across screens.

## [1.11.4] — 2026-10-23 · Faster lessons and data export

### Added
- "Download my data" on the Me page shows your data with a Copy button.
- Skeleton placeholders while a lesson loads.

### Changed
- Lessons load only when opened, and the release build is shrunk and optimised. App data is no longer included in Android cloud backups, so a sign-in token cannot be restored onto another device; sign in again to sync progress.
- Better colour contrast and keyboard access.

## [1.11.3] — 2026-10-23 · Production readiness, phase A

### Fixed
- Signing out right after a failed sync no longer loses unsaved progress.

### Changed
- Anonymous crash reports help us fix bugs (see the privacy policy). Releases can be rolled out to a share of users first, and debug builds are no longer attached to public releases.

 — 2026-10-21 · Cleanup and test gaps

### Changed
- Lessons include the website's 1.10.2 content: specific hints instead of generic filler in 16 modules, and the corrected Cloud & DevOps, Backend 9 and JavaScript 1 lessons. See [CHANGELOG.md](CHANGELOG.md).

## [1.11.1] — 2026-10-21 · Content review

Full release notes: [docs/RELEASE_REVIEW.md](docs/RELEASE_REVIEW.md).

### Fixed
- Lessons include the website's content review: 584 corrections in 184 modules (wrong facts, outdated claims, inconsistencies and unclear explanations), plus 34 claims checked against official sources and corrected.
- Readiness checks and checkpoints now shuffle their options, so the first option is no longer always the right one.
- Lesson videos: 79 that covered a different topic were replaced, videos start at the matching chapter where one exists, and each shows a note on what it covers.

## [1.11.0] — 2026-10-20 · Phase 3 of 3

Full release notes: [docs/RELEASE_PHASE3.md](docs/RELEASE_PHASE3.md).

### Added
- A full route screen: open it from the home "Your route" card to pick your route, language and hours, see the schedule, what to study next and reviews due, follow every stage, and tick each project's checklist. It works offline.
- Project checklists count towards your route progress, and a stage is complete only when its modules are mastered and its project is done.
- Lessons include the website's Phase 3 content: brute-force sketches and visualizer code in your chosen language, and the corrected solutions and statements in the Java, Python, JavaScript, C++ and SQL tracks.

## [1.10.0] — 2026-10-20 · Phase 2 of 3

Full release notes: [docs/RELEASE_PHASE2.md](docs/RELEASE_PHASE2.md).

### Added
- Lessons inside the app include the website's Phase 2 content:
  - all 28 DSA modules with four-language solutions and tabs;
  - Low-Level Design 1–12 in Java, Python, TypeScript and C++;
  - Cloud & DevOps 13–18, completing the 18-module track;
  - the JavaScript heap lesson.

### Fixed
- The new-version popup now opens the app's page in the Google Play Store (button "Update on Google Play") instead of the GitHub release page. Without the Play Store app, it opens the Play listing in the browser. GitHub is still used only to find out that a new version exists.

## [1.9.0] — 2026-10-19 · Phase 1 of 3

Full release notes: [docs/RELEASE_PHASE1.md](docs/RELEASE_PHASE1.md).

### Added
- A "Your route" card on the home screen shows your route, language and hours per week, the percentage done, modules mastered, weeks left and what to study next with the reason. It opens the route plan.
- The Cloud Citadel island (Cloud & DevOps track) on the map, and its passport stamp.
- Lessons inside the app include the website's Phase 1 content: four-language tabs in DSA 1–17, prerequisites and readiness checks, and the new Python backend, maths for ML and Cloud & DevOps modules.

### Changed
- The app's own screens use the website's story-journey look: the night and daylight palettes, Bricolage Grotesque headings, Atkinson Hyperlegible body text, and IBM Plex Mono for numbers.
- The resume card is a paper "next stop" card. In the module path, the current place is clay, cleared places are green and the boss is violet, on a sea-coloured trail. Levels are named Beginner Shore, Intermediate Forest, Advanced Peaks and Expert Summit.
- The islands map has a sea background, land-coloured islands with region-coloured icons, a gold route, and the archipelago label moved to the bottom corner.
- The tab bar has line icons with a highlighted pill on the open tab. The Map tab is now called World.
- Bit, the lesson-page bottom bar, the read-aloud player and the confetti use the journey colours, and follow the light theme automatically.
- The launch background and status-bar colour match the new palette.

## [1.8.0] — 2026-10-19

### Added
- Animated learning archipelago connected to the existing 13 tracks, with real regional progress, track paths, module links, curriculum search and an in-app stamp passport.
- First-run introduction with Bit, a real daily-quest/streak screen, progress dashboard and home-screen shortcuts. Existing accounts, lessons, videos, read aloud, quizzes and practice arenas remain connected.
- Eight new untimed games: Queue Courier, Beacon Wave, Window Chef, Recursion Trail, Cascade Duel, HTTP Rescue, Transaction Vault and Prompt Detective. The library now contains 34 games in 9 categories, with explanations and links back to the matching lesson.
- Floating islands, moving routes, screen transitions, button feedback, beacon illumination and game-win animations. Reduced-motion preferences and the existing Motion setting disable these effects.

### Fixed
- A game’s win callback can only credit the current puzzle once. The existing daily replay XP cap is retained.

## [1.7.1] — 2026-10-19

### Added
- Android checks stable app releases at launch and resume, with a new-version popup, official release link, 24-hour snooze, and a manual check in Me. Offline checks do not block the app, and popups wait until active games and lessons are left.
- Lightbulb Logic branding across Android and iOS launcher icons, splash screens, the Play Store graphic and the in-app avatar/favicon.

### Notes
- Automatic checks begin after installing this version; earlier builds do not contain the updater. iOS release checks remain disabled until an iOS-specific published release source is available.

## [1.7.0] — 2026-10-19

### Changed
- Lesson pages use the website's new story-journey look (palette, fonts, legend, hidden treasure, riddle gate, interview tavern). The app's own screens keep their current style. The website's Passport link and avatar are hidden in the app, which has its own Me screen.
- The app has its own version, separate from the website's.

