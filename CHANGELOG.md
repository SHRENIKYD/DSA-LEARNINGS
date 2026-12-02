# Changelog — website

From 1.10.1 each website release, whether it brings fixes or features, raises the last number: 1.10.1, 1.10.2, … up to 1.10.100. The release after 1.10.100 is 1.11.0, and the same pattern repeats (1.11.1 … 1.11.100, then 1.12.0). MAJOR is still reserved for breaking changes to progress data or URLs.

From 1.7.0 the website and the mobile app have separate versions. This file is the website's: its version is `version` in `package.json`, it is shown in the home page footer, and the Pages workflow tags each new one as `web-vX.Y.Z` on `main`. The app's version is `appVersion` in `package.json`, with its own history in [CHANGELOG-APP.md](CHANGELOG-APP.md). Up to 1.6.1 both shared one version, tagged `vX.Y.Z`.

## [1.10.54] — 2026-11-30 · Tap outside to close the lessons menu

### Fixed
- **On phones, tapping outside the lessons menu now closes it.** The page behind is dimmed while the menu is open, so the tap no longer selects text or opens the dictionary strip. Tapping the lesson you are already on also closes the menu.

## [1.10.53] — 2026-11-30 · Your profile picture on every page and tidier lesson headers

### Fixed
- **The Handbook and Watchtower pages now show your profile picture** in the top-right button. They did not load the sign-in code, so signed-in learners saw the logo there instead.
- **The expand button on each lesson section now sits at the top right of the section title** on every section (lessons, riddle gate and interview tavern) and screen size, with a larger tap target. It no longer looks highlighted after a tap on a phone.

## [1.10.52] — 2026-11-30 · The app logo replaces the compass in the header and on the passport

### Changed
- **Switching between dark and light mode now fades the whole screen smoothly** instead of parts changing at different speeds (it switches instantly where the browser cannot do this).
- **The Interview Mastery logo now replaces the compass icons:** the brand mark at the top left, the account button at the top right (when no profile photo is set), and the large circle on the Traveller's Passport page.

## [1.10.51] — 2026-11-29 · Five more lesson videos and a replacement

### Added
- **Lesson videos for 5 more topics:** AI hallucinations, C# string interning, the State pattern in a state machine, trade-offs in software engineering, and evaluating LLM quality, latency and cost. Each video covers part of its lesson; the note under it says what the lesson adds.

### Fixed
- **The video for "Naming & Small Functions" was no longer available** and has been replaced. 2,225 of 2,228 topics now have a playable "Watch it explained" video; 3 are still being searched for a good match.

## [1.10.50] — 2026-11-27 · Seven more lesson videos

### Added
- **Lesson videos for 7 more topics:** AI automation vs augmentation, the production ML lifecycle, a starter set of AI automations, choosing between design patterns, Big-O costs of Python built-ins, soft deletes and archiving, and Tech Lead behavioral answers. 2,219 of 2,228 topics now have a playable "Watch it explained" video; 8 are still being searched for a good match and 1 is hidden until its video is replaced.

## [1.10.49] — 2026-11-24 · Fixes from a full test pass: runnable snippets, Passport on phones, one lesson video

### Fixed
- **Runnable snippets in Front-end 17 (`fe17`) printed nothing** when a snippet declared its own `parent` variable. The runner now keeps its own reference to the page.
- **Back-end 22 and 23 snippets that use `Buffer` or `process.nextTick` crashed in the browser.** The runner now provides both, plus `Buffer.byteLength`. The WebSocket accept-key snippet uses the browser's crypto instead of Node's `require`.
- **JavaScript 15 snippets that only work in Node no longer show a Run button** (five snippets that use `setImmediate`, `Buffer` or `require`); their titles say to run them with node.
- **Python 7 StepRange demo crashed** in the browser because `len()` of 10**12 does not fit there; it now uses 10**9.
- **Passport page scrolled sideways on phones** (360 and 390 px wide).
- **Passport "Daylight map" checkbox went out of sync** when the header theme button was used on the same page, and the other way round.
- **The lesson video for C++ 8 "accumulate & the &lt;numeric&gt; Toolbox" was missing** from the site because its title was written in two forms that did not match.

## [1.10.48] — 2026-11-16 · Every interview question now has programs and follow-up answers, an Interview handbook and 2,214 lesson videos

### Added
- **Programs and written follow-up answers for every interview question in all 16 tracks (298 modules):** 4,548 questions now open to 10,145 written answers for their "likely follow-up" questions, and 2,918 of the questions have a runnable program. Programs open in your chosen language first; language-neutral ideas also come in Java, Python, JavaScript, C++ and C#. Questions about products, tools and process, and almost every Behavioral question, have written answers without a program.
- **Interview handbook (`handbook.html`):** every interview question in one searchable place. It follows your route and language, filters by level (beginner to expert), and has a rapid-fire mode for quick revision.
- **Tech Lead Interview track (.NET full stack, 12 places, 613 questions),** with databases and AI places, built from generic versions of the practice question sets.
- **Lesson videos for 122 more topics.** 2,214 of 2,228 topics now have a "Watch it explained" video. Where a video covers only part of a lesson, the note under it says what the lesson adds. The other 14 topics are still being searched for a good match.

### Changed
- Phones show a shorter top bar (the passport link is hidden below 600 px wide).
- The README and the docs describe the interview answers (`docs/INTERVIEW_ANSWERS.md`) and the current video status (`docs/VIDEOS.md`).

## [1.10.47] — 2026-11-15 · Lesson videos for 122 more topics

### Added
- **Watch it explained, for 122 topics that had no video:** lessons across AI, Back end, C++, C#, DevOps, Front end, Java, JavaScript, Low-level design, Python, SQL, Tech Lead and more now have a hand-picked, embeddable YouTube video. Where a video covers only part of a lesson, the note under it says what the lesson adds. 2,214 of 2,228 lesson topics now have a video.

## [1.10.46] — 2026-11-15 · Programs and follow-up answers for every remaining interview track

### Added
- **C++ (places 4 to 15), C#, Low-level design, System design, Front end, Back end, AI, CS Core, DevOps and Behavioral interview questions:** 2,574 more questions now have written answers to all 5,412 of their follow-up questions, and 1,244 of them have a runnable program. Together with the earlier releases, every interview question in all 16 tracks now has its follow-up answers, and 2,918 questions have programs. C++ and C# programs are in that language, low-level design programs run in Java, Python, JavaScript, C++ and C#, front-end programs run in plain JavaScript, and the back-end, AI, CS Core and DevOps demos are mostly small Python models of the idea (caches, queues, schedulers, retries, scoring). Questions about products, tools and process, and every Behavioral question, have written answers only.

## [1.10.45] — 2026-11-15 · Programs and follow-up answers for SQL, Python and Java interview questions

### Added
- **SQL, Python, Java and JavaScript interview questions (all 66 places) and the first 3 C++ places:** 971 questions now have 884 runnable programs and all 2,170 of their follow-up questions open to a written answer. Python, Java, JavaScript and C++ programs are in that language, SQL programs run on an in-memory SQLite database through Python, and language-neutral ideas also come in other languages. Questions about products and tools that cannot be shown in a small program, and process questions, have written answers only.

## [1.10.44] — 2026-11-12 · Programs and follow-up answers for the Tech Lead interview questions

### Added
- **Tech Lead Interview track (all 12 places, 613 questions):** 405 questions now have a runnable program and all 1,704 follow-up questions open to a written answer. Programs use the language that fits the question: C# for the .NET, API, sign-in, Azure, database, AI and architecture places, JavaScript for the front-end place, and all five languages (Java, Python, JavaScript, C++, C#) for the two coding-round places. Questions about cloud services, product comparisons, leadership and process, and the rapid-fire entries, have written answers without a program.

## [1.10.43] — 2026-11-12 · Programs and follow-up answers for DSA interview questions

### Added
- **DSA interview questions (all 28 places, 390 questions):** 385 questions now have a runnable program in Java, Python, JavaScript, C++ and C#, shown in your code language first, and all 859 "likely follow-up" questions now open to a written answer. This shows in each lesson's interview tavern and in the Interview handbook. The other tracks follow.
- **Interview handbook follows your path:** with a route chosen it lists only that route's tracks (and your own language track) and opens programs in your language. "Show all tracks" and "Other languages" reveal the rest.

### Fixed
- **Phone top bar:** the Passport icon was cut off behind the theme button. On phones its link is dropped (your avatar already opens the passport), so the other five fit.

## [1.10.42] — 2026-11-11 · Tech Lead interview track and the Interview handbook

### Added
- **New track, Tech Lead Interview: .NET Full Stack (12 places, 613 interview questions):** C# language and OOP, C# async and memory, .NET and ASP.NET Core, APIs, sign-in and access (OAuth 2.0, OpenID Connect, Entra ID), Azure, databases, AI, front end (TypeScript, React, Angular), architecture and the tech lead playbook, and two coding-round places. Every question has a level (Beginner to Expert), a model answer that starts with one plain sentence, and a "Say it in the interview" line. Each place also has lessons with visualizers, 12 practice problems and a 12-question riddle gate. It sits in Career Harbor.
- **Interview handbook (handbook.html, in the top bar):** every answered interview question of every track in one place. Pick a track, search questions and answers, filter by level, or use rapid-fire mode, which shows one shuffled question at a time with the line to say first. Each lesson's interview tavern links to it.

## [1.10.41] — 2026-11-11 · More lesson videos

### Added
- **Behavioral videos:** 29 hand-picked videos for Behavioral lessons that had none (coding-round communication, project deep dives, offers and negotiation, EM/TL loops and more). Each has a note on what it covers and what the lesson adds. Behavioral now has a video for 58 of its 60 landmarks.
- **Video bot:** each night it also searches the remaining topics without a video using shorter, broader wording (each topic at most every 14 days), using search budget that was going unused.

## [1.10.40] — 2026-11-07 · Video count fix

### Fixed
- **Videos page:** the "X of Y landmarks have a video" line now counts only the tracks you can see. With a language chosen, the other languages' tracks are hidden, so their landmarks no longer inflate the total (for C#: 1,436 of 1,679, not 1,436 of 2,167).

## [1.10.39] — 2026-11-05 · Smooth theme switching

### Changed
- **Theme switching:** dark and light palettes now transition smoothly over 300 ms from the header, profile settings and lesson pages. Rapid toggles settle on the selected theme. Startup remains immediate, and reduced-motion preferences or the saved motion-off setting disable the animation.

## [1.10.38] — 2026-11-02 · Lessons open one at a time

### Changed
- **Lessons:** each lesson, riddle gate and interview tavern card has an arrow button to collapse or expand it. Only one is open at a time: opening a lesson (or following a link to it from the sidebar or a lesson menu) closes the one you were on. The first lesson starts open. The sidebar stays collapsible as before. The read-aloud button is a little smaller.

## [1.10.37] — 2026-11-02 · Read aloud on the website, close button on videos, collapsible sidebar

### Added
- **Lesson sidebar:** every place can be opened or closed with the arrow next to it, to show or hide its lessons.
- **Read aloud on the website:** lesson pages have a speaker button at the bottom right. It reads the topic you are looking at with your browser's built-in voice, highlights each paragraph, and can continue to the next topic. Speed, voice and "continue" are remembered in this browser. The app keeps its own read-aloud button.
- **Lesson videos:** a close (✕) icon appears at the top centre of a playing video when you hover over it (always shown on touch screens). It stops the video and brings back the video card. Works on lesson pages and the Videos page.

### Fixed
- **Progress you can't see:** a module's percentage also counts the problems inside its lessons, which the sidebar didn't show. A lesson now gets its tick only when its problems are solved too; otherwise it shows a "1 left" label. The practice arena row shows how many problems are solved (for example 15/15).


## [1.10.36] — 2026-11-02 · Privacy policy: reminders

### Changed
- **Privacy policy:** explains app reminders. They are scheduled on your phone from progress already stored there, nothing about them is sent anywhere, the settings stay on the device, and you can turn them off under Me → Reminders or in your phone's settings.

## [1.10.35] — 2026-11-02 · Accessibility fixes

### Fixed
- **Screen readers:** buttons and links now announce the words you can see. This covers lesson video buttons, the track progress links on Home, the "My path" button, and the visualizer's Prev button. Extra context such as "Play video" or "Change path" is still read out after the visible text.

### Changed
- **Updates:** Capacitor 8.6 (app runtime), axe-core 4.14 (accessibility checks) and small package updates.

## [1.10.34] — 2026-11-02 · App reminders

### Added
- **App:** reminders in the Android app (app 1.11.23): streak at risk, reviews due, daily plan, daily quests, level close, weekly summary, and optional mock-round and come-back nudges. The website itself sends no notifications.

## [1.10.33] — 2026-11-01 · Copy icon on code blocks

### Changed
- **Code blocks:** the "Copy" button is now a copy icon on every lesson page. It turns into a tick for a moment after copying, and its label still reads "Copy code" for screen readers. On narrow phones the old text button could wrap to "Cop / y"; the icon no longer does.
- **Lesson videos:** the video bot can now search one track's empty topics again straight away, with shorter search wording (the part of the title before the colon). It is used first for C#, where 38 of 93 topics had no video.

## [1.10.32] — 2026-11-01 · Review queue syncs right away

### Fixed
- **Account sync:** marking a section for review now saves it to your account straight away. Before, the review queue only reached the account the next time other progress changed.

## [1.10.31] — 2026-11-01 · 7 new Algorithms games

### Added
- **Play:** Algorithms now has 30 games, up from 23. The 7 new games cover lessons the existing games didn't: number theory, string algorithms, greedy algorithms, dynamic programming II, advanced graph algorithms, advanced strings/maths/geometry, and pattern recognition.
- **Size:** every new game has 150 or more questions, about 1,700 in all.
- **Checked:** trace and compute answers come from Python implementations of each algorithm run on generated inputs.
- Every Play category now has at least 30 games.

## [1.10.30] — 2026-11-01 · 27 new AI games

### Added
- **Play:** AI now has 30 games, up from 3. The 27 new games cover the AI lessons:
  - **Foundations:** AI in plain English, using AI tools, maths and Python for AI, ML foundations, neural networks.
  - **LLMs:** how LLMs work, LLM myths, prompt engineering, transformer internals, context engineering.
  - **Building with AI:** embeddings and vector databases, RAG, MCP, agents, building agents in practice, multimodal AI.
  - **Training and operations:** fine-tuning and alignment, evaluation and guardrails, LLMOps, MLOps, ML system design, PyTorch.
  - **Maths for ML:** linear algebra, probability and statistics, calculus and optimisation, classical ML.
  - **Careers:** AI-augmented software engineering.
- **Size:** every new game has 150 or more questions, about 4,400 in all.
- **Checked:** numeric answers were computed with Python and numpy, and numpy code questions were run.

## [1.10.29] — 2026-10-31 · 24 new CS & systems games

### Added
- **Play:** CS & systems now has 30 games, up from 6. The 24 new games cover every CS lesson:
  - **Operating systems:** what an OS does, processes and threads, CPU scheduling, synchronization, deadlocks, virtual memory, file systems and storage, Linux internals, virtualization.
  - **Networking:** OSI and TCP/IP, routing and NAT, TCP and UDP, HTTP/TLS/DNS, QUIC, BGP and load balancing.
  - **Hardware and systems:** computer architecture, distributed systems, compilers and runtimes.
- **Size:** every new game has 150 or more questions, about 4,200 in all.
- **Checked:** numeric answers (scheduling, paging, Banker's algorithm, routing, TCP windows, caches, clocks and quorums) were computed by script; fork, file-descriptor and architecture code questions were compiled and run.

## [1.10.28] — 2026-10-31 · 27 new Git & DevOps games

### Added
- **Play:** Git & DevOps now has 30 games, up from 3. The 27 new games cover every DevOps lesson:
  - **Foundations:** Linux, Bash scripting, cloud networking, Git, Python for automation.
  - **Cloud:** compute and storage, identity and networks, managed services, architecture, GCP and multi-cloud.
  - **Containers and Kubernetes:** Docker, Kubernetes core, Helm and day-2 operations, service mesh and cluster security.
  - **Delivery:** Terraform and infrastructure as code, Ansible, CI/CD pipelines, GitOps.
  - **Operations:** monitoring, DevSecOps, SRE practice.
- **Size:** every new game has 150 or more questions, about 4,300 in all.
- **Checked:** the Bash, Git and Python "what does this print" questions were run, and their answers come from the real output.

## [1.10.27] — 2026-10-31 · 24 new Web & APIs games

### Added
- **Play:** Web & APIs now has 30 games, up from 6. The 24 new games cover the frontend and backend lessons:
  - **Frontend basics:** how the web works, HTML, DOM events, CSS layout, browser APIs and storage.
  - **React:** fundamentals, state and data fetching, internals and rendering, Next.js.
  - **Angular:** fundamentals and DI, RxJS and signals, Angular at scale.
  - **Frontend quality:** web performance, frontend security, tooling and testing.
  - **Backend:** how backends work, REST and CRUD, Node.js, data access, caching and async work, security, observability, FastAPI, GraphQL/gRPC/WebSockets.
- **Size:** every new game has 150 or more questions, about 3,800 in all.
- **Checked:** the Express, Node, FastAPI and RxJS code questions were run, and their answers come from the real output.

## [1.10.26] — 2026-10-31 · 27 new C# games

### Added
- **Play:** C# now has 30 games, up from 3. The 27 new games cover every C# lesson:
  - **Language basics:** types and .NET basics, control flow and strings, classes, structs and records.
  - **OOP and the type system:** inheritance and modifiers, generics and collections.
  - **Functions and data:** delegates and LINQ, exceptions, pattern matching and nullability.
  - **Runtime and memory:** boxing, Span and garbage collection, CLR internals and performance.
  - **Async and concurrency:** tasks, threading and concurrency types, reflection.
  - **Advanced and frameworks:** expert idioms, ASP.NET Core, EF Core, testing and tooling.
- **Size:** every new game has 150 or more questions, about 4,400 in all.
- **Checked:** every "what does this print" question was compiled and run on .NET 8 (C# 12). Every "Compile error" answer was checked against the compiler's real error.

## [1.10.25] — 2026-10-31 · 27 new C++ games

### Added
- **Play:** C++ now has 30 games, up from 3. The 27 new ones cover every C++ lesson:
  - Language basics: types and compilation, control flow and strings, pointers and references, classes, OOP.
  - Object lifetime: virtual functions and the rule of 3/5/0, RAII and memory.
  - The standard library: STL containers, algorithms and iterators.
  - Modern C++: templates and concepts, move semantics, lambdas and ranges, concurrency.
  - Expert topics: performance and undefined behaviour, expert idioms.
  - Tools: CMake, testing and sanitizers.
- **Size:** every new game has 150 or more questions, about 4,300 in all.
- **Checked:**
  - Every "what does this print" question was compiled and run with g++ 13 (C++20), with the undefined-behaviour and memory checkers on.
  - Every "Compile error" answer was compiled again on its own.
  - Every "undefined behaviour" answer was confirmed by a sanitizer, Valgrind or a compiler warning.

## [1.10.24] — 2026-10-31 · 26 new Python games

### Added
- **Play:** Python now has 30 games, up from 4. The 26 new ones cover every Python lesson:
  - **Language basics:** syntax and types, control flow and collections, strings and files, modules, OOP.
  - **Under the hood:** data-structure internals and comprehensions, CPython internals, performance.
  - **Advanced features:** functools, context managers and itertools, iterators, dunders and dataclasses, MRO.
  - **Errors and testing:** exceptions, pytest and mock, type hints.
  - **Concurrency:** threads, processes and asyncio.
  - **Practical Python:** Pythonic DSA, packaging and tooling, NumPy and pandas, Django.
- **Size:** every new game has 150 or more questions, about 4,500 in all.
- **Checked:**
  - Every "what does this print" question was run on Python 3.13. The NumPy, pandas, Django and pytest questions were run with those libraries installed.
  - The answer to each question is the real output.

## [1.10.23] — 2026-10-31 · 26 new JavaScript & TypeScript games

### Added
- **Play:** JavaScript now has 30 games, up from 4. The 26 new ones cover every JS and TypeScript lesson:
  - **Language:** operators and types, arrays and objects, browser vs Node, closures, call/apply/bind, prototypes and classes.
  - **Async:** promises, async/await and the event loop.
  - **Modern JS:** iterators, generators, Set and Map, and modules.
  - **TypeScript:** basics, assignability, type-level programming and advanced types.
  - **Under the hood:** V8 and garbage collection, functional patterns, polyfills, Node.js internals and testing.
- **Size:** every new game has 150 or more questions, about 4,300 in all.
- **Checked:**
  - Every "what does this print" question was run in Node 22, and the answer is the real output.
  - Every TypeScript "does it compile / what is this type" item was checked with the TypeScript compiler in strict mode.

## [1.10.22] — 2026-10-30 · 26 new Java games

### Added
- **Play:** Java now has 30 games, up from 4. The 26 new ones cover every Java lesson:
  - Language basics: types, control flow and String APIs, classes and static, OOP and polymorphism.
  - Core libraries: wrappers and equals/hashCode, exceptions and I/O, generics, lambdas and Collectors, collections internals.
  - Concurrency and the JVM: threads and the memory model, java.util.concurrent, JVM internals, modern Java 21.
  - Tools and frameworks: Maven/Gradle/JUnit/Mockito, JPA/Hibernate, and Spring.
- **Size:** every new game has 150 or more questions, about 4,400 in all.
- **Checked:** every "what does this print" question (more than 1,300) was compiled and run on Java 21, and the answer is the real output. Every "does this compile" item was checked with javac.

### Fixed
- Each Play game now has its own title.

## [1.10.21] — 2026-10-30 · 24 new design games

### Added
- **Play:** Design now has 30 games, up from 6.
  - **Low-level design:** clean code, creational, structural and behavioral patterns, the LLD interview framework, case studies (BookMyShow, Splitwise, library), state machines, concurrency, DDD and the expert case studies (LRU cache, rate limiter, logger).
  - **High-level design:** request flow, scalability, DNS/CDN/load balancing, databases at scale, consistent hashing, messaging, APIs and rate limiting, consensus, reliability, storage, and four sets of case studies, from URL shortener to stock exchange.
- **Size:** every new game has 150 or more questions, about 3,900 in all.
- **Checked:**
  - Every availability, quorum, hashing and capacity calculation was recomputed by a script.
  - The Java concurrency output questions were run.

## [1.10.20] — 2026-10-30 · 28 new behavioral games

### Added
- **Play:** Behavioral now has 30 games, up from 2. The 28 new games cover all 9 behavioral lessons:
  - interview loops, resumes and the STAR method
  - teamwork, conflict and failure stories
  - leadership, ownership, ambiguity and prioritisation
  - talking through coding and design rounds
  - senior and staff signals
  - negotiation, offers and career growth
  - Amazon's Leadership Principles and company research
  - project deep dives and presentations
  - manager and tech-lead rounds
- **Size and format:** every new game has 150 or more questions (about 4,300 in all), as a quiz, true or false, or odd one out.
- **Leadership Principles:** these games were reviewed so each scenario has one clearly best principle, and they use the official names.

## [1.10.19] — 2026-10-30 · 24 new SQL games

### Added
- **Play:** SQL now has 30 games, up from 6. The 24 new ones cover every SQL lesson, from keys and NULLs to query plans, isolation levels, sharding and NoSQL modelling.
- **New game formats:**
  - **True or false:** five quick calls.
  - **Odd one out:** four tiles, find the one that does not belong.
- **Size:** every new game has 150 or more questions (about 3,900 in all). A question does not come back until you have seen them all.
- **Checked answers:** every question that shows a query and asks for its result was answered by running the query in SQLite. The PostgreSQL table-and-constraint questions were also run on PostgreSQL 16.

## [1.10.18] — 2026-10-30 · What's new after every update

### Added
- After each update, a "What's new" window shows the notes for that release once. Tap **Got it** and it stays closed until the next release.
- The app shows its own release notes the same way, starting with its next update.
- First-time visitors don't see it.

## [1.10.17] — 2026-10-29 · 30 rounds in every quiz game

### Added
- Every quiz game now has at least 150 questions, which is 30 rounds of 5. "New puzzle" never repeats a question until you have seen all of them.
  - The 32 fixed-question games went from 30 to 150–168 questions each, about 3,900 new questions in total.
  - Three games that generate their questions now have more of them: Loop counter (171), Recursion trail (156) and Napkin math (153, now covering peak load, server count, bandwidth, storage per year and cache memory).
- Every new code-output question was compiled or run in its language (C++, C#, Java, Python, JavaScript) and its answer matched the real output.

## [1.10.16] — 2026-10-29 · New puzzle brings new questions

### Fixed
- In 32 quiz games, "New puzzle" brought back the same questions in a different order. Each had only 5–7 questions; each now has 30.
- A quiz game now remembers which questions you have seen on this device and shows unseen ones first. You see all 30 (6 rounds) before any question comes back.
- Loop counter and Recursion trail make up more question variants: 23 and 16.

## [1.10.15] — 2026-10-29 · A quiz after every topic

### Added
- Every topic in the language courses now ends with a "What would you do?" question and a short practice problem: 36 topics that had none now have one.
  - C# (26): basics, methods and strings, properties and static members, exceptions and disposal, memory and the garbage collector, async and await, and threading.
  - Python (3): properties, abstract base classes and `__slots__`.
  - JavaScript (4): how `this` is decided, `this` in strict mode, WeakMap/WeakSet, and Symbol.
  - C++ (3): iterators, `auto`/`decltype`/structured bindings, and `optional`/`variant`/`any`.
- Each new problem has a tested solution in its course's language. These reach the mobile app in its next release.

## [1.10.14] — 2026-10-29 · AI tools, AI for everyone and deeper AI

### Added
- **AI Tools** section in GenAI & AI: Choosing Your AI Assistant; Claude Code in Practice; OpenAI Codex in Practice; Google AI (Gemini, Gemini CLI and Antigravity CLI, AI Studio, Jules, NotebookLM); and Coding Assistants Compared & Building Your Workflow.
- **AI for Everyone** section, with no code: AI at Work Without Code; Giving AI the Right Context; No-Code AI Assistants & Automation; AI Risks, Ethics & Regulation in Plain English; and AI Product Management & Non-Tech AI Interviews.
- Deeper AI: Context Engineering for LLM Apps & Agents; Multimodal AI (vision, speech, voice agents and image generation); Building Agents in Practice (frameworks, A2A and computer use); and Deep Learning in Practice with PyTorch.
- The tested practice problems in the new AI lessons have solutions in Python, Java, JavaScript, C++ and C#.
- Two new study routes: **Using AI tools** (in any of the five code languages) and **AI for non-tech roles** (no coding).
- Every new place has hints for its riddles and interview questions.

### Changed
- The 32 lessons added on 28 October now appear in their study routes, listed under the route's extensions.

## [1.10.13] — 2026-10-28 · Cloud, JavaScript, C++, Next.js and design depth

### Added
- Cloud & DevOps: Multi-Cloud & Google Cloud (GCP), GitOps with Argo CD & Flux, and Service Mesh & Kubernetes Security.
- JavaScript & TypeScript: Node.js Internals: libuv, Streams & Worker Threads, and Testing JavaScript: Unit, Integration & E2E.
- C++: CMake, Build Systems & Toolchains, and Testing, Sanitizers & Tooling in C++.
- Frontend Engineering: Next.js: App Router, Server Components & Rendering.
- Low-Level Design: More Case Studies: LRU/LFU Cache, Rate Limiter, Snake & Ladder, Meeting Room Scheduler.
- High-Level System Design: Case Studies IV: Web Crawler, Job Scheduler, Leaderboard, Stock Exchange, Collaborative Editor.
- Every new place has hints for its riddles and interview questions.

## [1.10.12] — 2026-10-28 · SQL, Python, Backend and Behavioral depth

### Added
- SQL + DBMS: PostgreSQL vs MySQL: Engine Specifics, and NoSQL Data Modeling: MongoDB, Redis, Cassandra & DynamoDB.
- Python: Packaging, Environments & Tooling; Data Libraries: NumPy & pandas; and Django Essentials & Django REST Framework.
- Backend Engineering: Messaging Deep Dive: Kafka & RabbitMQ in Practice, and API Styles: GraphQL, gRPC & WebSockets.
- Behavioral & Career: Company-Specific Prep (Amazon, Google, Meta & more), Project Deep-Dive & Past-Project Presentation, and Engineering Manager & Tech Lead Interviews.
- Every new place has hints for its riddles and interview questions. These reach the mobile app in its next release.

## [1.10.11] — 2026-10-28 · Angular complete, plus Java, C#, ML and CS depth

### Added
- Angular in the Frontend track is now complete with three more places: Angular Testing, Angular Internals & Performance, and Angular Architecture & Machine Coding (seven Angular places in all).
- Java: Build Tools & Testing (Maven, Gradle, JUnit 5, Mockito), JPA & Hibernate Deep Dive, and Spring Framework Internals (IoC, AOP & transactions).
- C#: ASP.NET Core Web APIs, Entity Framework Core, and Testing & Tooling in .NET.
- GenAI & AI: Classical Machine Learning in Practice, MLOps & Model Deployment, and ML System Design Case Studies.
- CS Core: Computer Architecture Essentials, Distributed Systems Fundamentals, and Compilers & Language Runtimes.
- Every new place has hints for its riddles and interview questions. These reach the mobile app in its next release.

## [1.10.10] — 2026-10-28 · Hints everywhere and Angular

### Added
- A hint for every riddle-gate question and every interview-tavern question (6,586 in all). Riddle hints open before you answer; interview questions show the hint first and the model answer one click later.
- Angular in the Frontend track: four new places — Angular Fundamentals, Services & Dependency Injection, RxJS & Signals, and Routing, Forms & Performance at Scale. They appear as extensions on the Frontend route.

### Changed
- Video bot: uses several YouTube API keys and moves to the next key when one reaches its daily search limit.
- README: screenshots of the website and app.

## [1.10.9] — 2026-10-28 · Visitor statistics

### Added
- Private visitor statistics for the site owner: active visitors, devices, OS, browsers and top pages. Anonymous, no third-party analytics; see the privacy page.
- Language Valley: Continue expedition follows your chosen code language.

### Changed
- The daily video bot now also releases the app when it finds new videos.
- Video bot: clearer quota errors, more matches, C# every other day.
- Website: the logo is the browser-tab icon.
- CI: workflows pinned to Ubuntu 24.04; GitHub Actions updated.

## [1.10.8] — 2026-10-26 · C# course and a smarter video bot

### Added
- C# course in Language Valley: 13 modules of modern C# 12 on .NET 8, from types and records through LINQ, async/await, memory and the CLR to expert idioms. Every practice problem is tested by the solution runner. C# learners on the Interview / SDE route now get C# modules in the "Your language" stage.

### Changed
- The video bot retries topics it found no match for, replaces removed curated videos, matches topics more reliably and includes C# in its daily rotation.

## [1.10.7] — 2026-10-25 · C# and play sync

### Added
- C# as a fifth code language: every DSA (28) and LLD (12) module has C# solutions, brute-force code and examples, all compiled and checked by the solution runner (mcs locally, dotnet in CI). The language pickers, the route page and language mode all offer C#.
- Play state syncs through your account: XP, game wins, quests, the review queue and activity days follow you between the website and the app (needs migration 0005).

### Fixed
- The app navigation test no longer fails on Sundays (it now picks a rest day that is never today).

## [1.10.6] — 2026-10-25 · Language mode, per-language videos and passport sign-in

### Added
- Language mode: lessons show only your code language (code examples and solutions); the other languages are not rendered at all. The in-lesson picker switches everything live, and "Show every language" brings them all back.
- Videos per language: the daily video bot searches once a day for Python, JavaScript, C++ or Java picks (in rotation) for DSA and LLD topics; lessons and the Watchtower show the video for your language when one exists. The Watchtower shows only your language's tracks, with a "Change language" link to the route page.

### Fixed
- Passport: when accounts are on and you are signed out, the page shows a sign-in card instead of the passport, so a profile photo can only be added to an account.
- Samsung tablet layout, the shared Explorer login for app and website, a profile photo crop preview with zoom and position, a persistent app lesson header, and lesson horizontal overflow (PR #45).

## [1.10.5] — 2026-10-24 · Personalized navigation and the study planner

### Added
- Pick a path: a short first-visit setup (goal, language, hours per week) that can be skipped. Existing learners keep today's view and see a small "Pick a path" banner.
- My path mode: next step first on Home, lands and islands on your path highlighted and the rest dimmed but open, track pages listing your path's modules first, search ranking on-path results first with "Search everything".
- Home in My path mode: greeting, streak, today's budget, one Continue button with the reason, path progress and one card per track on your path.
- Today page: a daily plan sized to your hours, with due reviews, lessons split into parts, practice blocks and, in the last week before an interview, mock rounds.
- Plan page: hours per week, interview date, rest day, placement (mark what you already know, or prove it with a readiness check), weeks forecast and a timed mock round.
- Adaptive path: a riddle gate scored under 60% inserts a review and extra practice; 85% or more fast-tracks the recommended modules in that stage. An interview date trims optional, then recommended modules until the required ones fit.
- Your chosen path, hours and interview date sync with your account (see the privacy policy).
- Profile photo: add one from the passport page; it shows in the header on every page and syncs with your account. The Watchtower picks a track from a dropdown instead of a row of chips.
- Full-width layout on every page, styled dropdowns everywhere, and alignment fixes on the home, passport, track and module pages.

### Changed
- Sections for frameworks you are not learning (for example Spring for a Python learner) collapse behind a "Show it" line.
- Switching paths never touches your progress and can be undone.

## [1.10.4] — 2026-10-23 · Faster pages, offline use and hardening (phases B and C)

### Added
- Install the site as an app and use it offline: a service worker keeps the pages you have opened, and an offline page explains the rest. On iPhone and iPad, Safari → Share → Add to Home Screen (see `docs/IOS.md`).
- "Download my data" on the account page and in the privacy policy: a JSON file with your account details, your saved progress on the server and the progress on this device.
- Skeleton placeholders while a lesson loads, with a Retry button if it cannot be fetched.
- Automated accessibility checks (axe, WCAG 2.1 AA) on key pages in both themes; see `docs/ACCESSIBILITY.md`.
- `npm run release` bumps both versions and drafts the changelog entries.

### Changed
- Track pages load each module only when you open it, and files are minified with content hashes: opening the DSA track now downloads about 263 KB instead of 3.6 MB (gzip).
- Better colour contrast in both themes, and scrollable code blocks, visualizers and tables can be reached with the keyboard.
- Supply chain: every GitHub Action is pinned to an exact commit, Dependabot proposes weekly updates, and a weekly `npm audit` runs.

### Fixed
- The hourly uptime check failed after its checks passed, because it could not tell which repository to report to.

## [1.10.3] — 2026-10-23 · Production readiness, phase A

### Added
- Anonymous crash reports: browser errors are sent to our own database with emails and URL queries removed, at most 5 per page load, no account id or cookies. Reports are deleted after 90 days; the privacy page explains what is sent and how to opt out.
- Database migrations (`supabase/migrations/`), a size limit on stored progress, and an access check (`tools/rls-check.js`) proving users can reach only their own data.
- Weekly encrypted database backups kept for 30 days, an hourly uptime check that opens a GitHub issue during an outage, and `docs/OPERATIONS.md` and `docs/DATABASE.md`.

### Changed
- Only `main` deploys the site, and every deploy waits for a strict build and a browser smoke test (all pages load without errors, one module per track opens, search works, internal links resolve, no page is wider than a 360 px phone).

### Fixed
- Signing out right after a failed sync deleted the unsaved progress. Sign-out now retries first and, if that fails, keeps the progress and stays signed in.
- Long inline code and wide tables made module pages wider than a 360 px phone.

 — 2026-10-21 · Cleanup and test gaps

### Changed
- Generic filler that some modules appended to short hints and complexity notes ("Take a moment to reason it through…", "Try it on paper first…", "Verify the numbers with a real measurement.") is gone. About 520 hints, complexity notes and explanations in 16 modules (GenAI 3, 11, 12, 13, 15, 16; Backend 12, 14, 16; Behavioral 1–3; CS 2, 7, 10, 12) were rewritten as specific hints for their problems.
- C++ 9–13: 85 problems that were tested with a single run of the demo program are now tested function by function with 7–31 cases each. The 16 that stay single-run are "predict the output" programs, concurrency litmus tests and compile-time demonstrations.

### Fixed
- Cloud & DevOps 9 and 18 target AWS provider 6 (checked with `terraform validate` on provider 6.69); the capstone uses version 21 of the EKS module.
- Cloud & DevOps 10 pins ansible-core 2.21 and ansible-lint 26; all 30 playbooks pass `--syntax-check`, and four lint findings in the lesson playbooks are fixed.
- Cloud & DevOps 14: the pinned Bitnami Redis chart pulls an image that no longer exists; the lesson now uses a chart based on the official Redis image and explains why.
- Backend 9: the Spring Kafka example explains correctly when the offset is committed relative to the database transaction, and uses `ON CONFLICT DO NOTHING` instead of catching a duplicate-key error inside the transaction.
- JavaScript 1: a follow-up question now names the real limit of the Date-based leap-year check (years past 275,760).

### Tests and tools
- Solutions that also teach a second version of the method (for example an idiomatic one-liner next to the loop) now test that version too, with `tests.also` in `tools/solution-check.js` (15 versions in 9 modules).
- The Java 11 Fair Ticket Lock test is lighter and stricter: it checks that no two threads are ever inside the lock at once, so it no longer times out under load.
- `tools/validate.js` retries a C++ snippet compile that timed out and reports a timeout as a timeout, instead of a failure with no message.

## [1.10.1] — 2026-10-21 · Content review

Full release notes: [docs/RELEASE_REVIEW.md](docs/RELEASE_REVIEW.md).

### Fixed
- 584 corrections in 184 modules after a review of all 220 (188 modules changed in this release in total): 301 wrong facts, 54 outdated claims, 158 inconsistencies between text, examples and code, and 71 clarity rewrites.
- Four solutions whose code was wrong: the awk minute extraction and systemd unit in CS 8, a lab step in Cloud & DevOps 1, and a Dockerfile in Cloud & DevOps 8 that would not build.
- Two quiz explanations referred to options by number, which pointed at the wrong options after shuffling; they now use letters.
- 34 claims the review could not confirm were checked against official documentation, release notes and source code, and corrected (52 edits in 30 modules), for example Spring Boot 3 session config, ingress-nginx retirement, AWS Database Savings Plans, FastAPI yield dependencies, OWASP 2025, Vite 8, Node 20 end of life, PyO3 `detach` and Zod 4.
- Readiness checks and mixed checkpoints showed options in file order, so in some modules the first option was always correct. They now shuffle options, label them A, B, C and relabel explanations to match.
- 79 of the 232 lesson videos covered a different topic from their lesson and were replaced; the other 153 were reviewed and kept.

### Added
- Lesson videos start and stop at the matching chapter where one exists, show a coverage note, and say whether they were selected for the lesson or suggested automatically.
- The daily video search keeps reviewed choices, and `tools/video-test.js` (in CI as the `videos` job) validates every video mapping. Review details: [docs/VIDEO_REVIEW.md](docs/VIDEO_REVIEW.md).

## [1.10.0] — 2026-10-20 · Phase 3 of 3

Full release notes: [docs/RELEASE_PHASE3.md](docs/RELEASE_PHASE3.md).

### Added
- Tests for every problem in the Java, Python, JavaScript/TypeScript, C++ and SQL tracks: 1,508 problems, 6 skipped with the reason shown. SQL runs on the site's own SQLite build and on PostgreSQL, and TypeScript type puzzles are checked by the compiler.
- Python, JavaScript/TypeScript and C++ versions of every brute-force sketch in DSA and Low-Level Design (913), and of the visualizer code panes, which now show the learner's language.
- Route project checklists (6 criteria each) that count towards route progress and stage completion; "Study next" can point at a project.
- Terraform (HCL) syntax highlighting.
- The daily lesson-video search now spreads across every track (each module's first topic first) instead of finishing DSA before starting the next track.
- A CI workflow that validates and tests every changed module on each push and pull request, plus a weekly full run.

### Fixed
- More than 110 faults in solutions, statements and examples found by the new tests: SQL boundaries and missing constraints, Python recursion crashes, JavaScript crashes and slow paths, Java code that could not compile, and C++ undefined behaviour.
- Quiz, interview and quick-check wording that assumed Java now names each language's equivalent, with the same answers.
- Two lessons had code blocks tagged with the wrong language: C++ programs in CS 8 were tagged as shell, and a RabbitMQ routing sketch in Backend 9 was tagged as YAML. They now display and validate correctly.

### Changed
- The solution checker gained SQL and TypeScript-type modes, nested generated values, large design tests, and support for C++ lesson programs that keep their own `main()`.

## [1.9.0] — 2026-10-19 · Phase 2 of 3

Full release notes: [docs/RELEASE_PHASE2.md](docs/RELEASE_PHASE2.md).

### Added
- DSA 18–28 in Java, Python, JavaScript and C++. All 28 DSA modules (665 problems) are now tested in four languages, with lesson tabs and language notes.
- Low-Level Design 1–12 in Python, TypeScript and C++ alongside Java: 248 design programs that print identical output in every language, with tests that check it.
- Cloud & DevOps 13–18 (Kubernetes, Helm and day-2 operations, observability, DevSecOps, advanced cloud architecture, and SRE practice with a capstone). The track is complete at 18 modules.
- JavaScript heap lesson: a new final topic in JS 2 that builds a priority queue, plus two practice problems.

### Fixed
- More than 40 faults found by testing every solution at its full stated size, in four languages, with normal stack limits. They include:
  - overflow and stack crashes in DSA;
  - wrong results in money, booking, quota and allocation designs;
  - hangs in the concurrency designs;
  - unclear crashes on unknown input;
  - underspecified hash functions in two statements.
- The Git module's environment-variable example now has Python, Java and C++ versions.
- The browser "Run" button no longer wraps every JavaScript example in a block, which had broken the `var`/`function` hoisting demos in JS 4. It now wraps only code that declares a name the browser reserves, such as `top`.

### Changed
- The test checker runs each language with its default limits, supports richer generated inputs and test-only helpers, and gives compiles their own time limit.

## [1.8.0] — 2026-10-19 · Phase 1 of 3

Full release notes: [docs/RELEASE_PHASE1.md](docs/RELEASE_PHASE1.md).

### Added
- Career routes (software engineer, Python backend, frontend, Java backend, AI application engineer, systems, Cloud & DevOps) in prerequisite order, for Java, Python, JavaScript/TypeScript or C++. Schedules at 5, 10, 20 or 40 hours a week, including revision and project time. A new route page (`route.html`) and a "Your route" card on the home page.
- Prerequisites on every module page: what is required, what helps, what is missing, a "test out" readiness check and what the module unlocks.
- Mastery: a module counts only when the quiz, lessons, half the practice and a checkpoint or readiness check are done, with no overdue reviews. Mixed zone checkpoints and spaced review (1, 3, 7 and 21 days) are included.
- DSA modules 1–17: all 418 problems have tested solutions in Java, Python, JavaScript and C++ (1,672 language runs). Lesson code has a tab for each language, and every module has language notes. Your chosen language is shown first.
- New content (20 modules): Python Backend I–V (FastAPI, SQLAlchemy and Alembic, auth and security, testing, workers and deployment); Linear Algebra, Probability & Statistics, and Calculus & Optimization for ML; and Cloud & DevOps modules 1–12, a new track and the 7th region, "Cloud Citadel".
- A Passport stamp for the new region (17 in total).

### Fixed
- 9 Java tree solutions and the recursive Reverse String crashed with a stack overflow at sizes their constraints allow. They no longer recurse deeply.
- Python solutions whose names did not match the problem (so they could never run) were renamed and are now tested.
- Problem statements and constraints: Maximum Product Subarray (overflow), Reverse Bits, Number Complement, Sum of Two Integers, Tower of Hanoi, Huffman codes and a refuelling hint. Two arithmetic slips in maths explanations were also corrected.
- The blockchain example in the backend security lesson now uses real SHA-256, and the MCP streaming example follows the real session lifecycle.
- The browser "Run" button runs JavaScript inside its own block, so variables named like browser globals (`top`) work. `process.stdout.write` prints too.

### Changed
- Wording that assumed Java now names the equivalent in each language, and single-language modules explain their choice.
- Published study-time estimates were corrected; they were 3–5 times too short.

## [1.7.0] — 2026-10-19

### Added
- Story-journey redesign. The home page is a world map of 6 regions (Foundation Isle, Language Valley, Design Peaks, Builder Port, AI Observatory, Career Harbor), with a next-stop card, today's expedition (landmark, riddle gate, treasure), a journey log, a destination picker (Backend, Frontend, Full-stack, ML / AI) with route progress, region cards and learning routes. The footer shows the website version.
- Track pages are lands: a banner with progress and a continue button, a "you are here" card with the current place's landmarks, riddle gate, practice arena and interview tavern, and places grouped by zone (Beginner Shore, Intermediate Forest, Advanced Peaks, Expert Summit).
- Passport page (`passport.html`) with 16 rubber-stamp badges drawn as SVG (10 milestones and one per region), lands explored, settings (daylight map, destination) and account.
- Shared top bar on every page: World map, Watchtower (videos), Passport, theme and passport avatar.
- `assets/progress-map.js`: a small per-module item map so the passport works without loading the search index.

### Changed
- New palette (night and daylight), Bricolage Grotesque headings and Atkinson Hyperlegible body text. Lessons use the journey names: the legend (analogy, on a paper card), hidden treasure (guided problem, violet), riddle gate (quiz) and interview tavern.
- Videos page restyled as the Watchtower.
- Separate versions for the website and the app (see above).

## [1.6.1] — 2026-10-19

### Added
- Android app: a Videos card on the home screen opens the Videos page, and each module screen shows how many videos it has, opening the Videos page filtered to that track. The first app build with the lesson videos.
- Videos page on the website (`videos.html`): every lesson video in one place, grouped by track, with search, track filters, play in place and a link to each lesson. A track id in the address (`videos.html#dsa`) opens it filtered to that track.

## [1.6.0] — 2026-10-19

### Added
- YouTube videos in lessons: each topic can show one video under "Watch it explained", with a Video link in the topic's lesson menu. Nothing loads from YouTube until you tap it; it then plays in YouTube's privacy-enhanced player, with an "Open on YouTube" link.
- `tools/find-videos.js` and the daily **Lesson videos** workflow pick a video per topic with the YouTube Data API (embeddable, public, 3–45 minutes, scored for relevance, popularity and teaching channels) and save them in `data/videos.json`. It covers all topics in about 16 days within the free quota, then re-checks them daily. Setup: `docs/VIDEOS.md`.

### Changed
- Privacy policy: YouTube listed as a processor when you play a video.
- Play uploads go to the track named in the repository variable `PLAY_TRACK` (`internal`, `alpha` for closed testing, `beta` for open testing or `production`); internal testing when it is not set.

## [1.5.0] — 2026-10-16

### Added
- 18 new concept games (26 in total), each a fresh random puzzle every play. Algorithms: Best stretch (Kadane), Prefix sum sprint, Coin change trap, Merge two lists, Tree walk, Heap climb, Dijkstra's pick. SQL: Which rows come back?, Group it up, Join counter. Java: Java output, == or equals?. JavaScript: Event loop order, Coercion quiz. Python: Slice it, Python output. CS & systems: Subnet sprint, LRU cache.
- Topic filters on the Play tab (Algorithms, SQL, Java, JavaScript, Python, CS & systems); Surprise me and Another game stay within the chosen topic.

### Changed
- Quiz and problem options are shuffled every time a lesson opens, so the right answer is no longer usually A or B. Explanations that name an option by letter follow the shuffle.
- Checkmarks tick themselves and can no longer be ticked by hand: a topic when you reach its end with its questions answered correctly, a problem when you answer it correctly and open the full solution, a quiz when every answer is right, the interview bank when every question has been opened. You can untick any checkmark to redo that section.
- Game Master badge: win 20 different games (was all 8).
- On tablets, screens and games keep a readable width instead of stretching across the display.

### Fixed
- Light and dark theme now stay the same on every page. The app's home, games, Play bar and read-aloud player have a light theme (Me → Light theme), lessons and the app share one setting, and a page you return to with Back picks up a theme changed elsewhere.

## [1.4.0] — 2026-10-16

### Added
- Google Play release setup: signed release bundle (.aab) built in CI from GitHub secrets, attached to each GitHub release, and uploaded to the Play internal testing track when a service account is configured. Step-by-step guide in `docs/PLAY_RELEASE.md`.
- Account deletion: Me → Delete account in the app and `login.html?delete=1` on the web, backed by `supabase/delete-account.sql`. Removes the account and its synced progress.
- Privacy policy page (`privacy.html`), linked from the login page and the app's Me tab.
- App icon and splash screens with Bit the mascot, a Play Store icon, a feature graphic, listing text and 1080×1920 screenshots (`store/`).

### Changed
- The app bundles its fonts, so it makes no requests to Google Fonts and text renders the same offline.
- Two-pointer hunt never starts with the answer already under the pointers.

 — 2026-10-16

### Added
- Four new concept games: Two-pointer hunt (DSA 6), Bracket stack (DSA 13), Swap sort (DSA 7) and Bit flipper (DSA 4). Eight games in total.
- Every play is a new random puzzle: Guess the number picks a new range and size, Big-O race a new N and pair of runners (31 combinations), Rotten oranges a new grid (sometimes one that can never finish), Hash lockers new names and table size, and the new games new strings, arrays, targets and numbers.
- 🎲 New puzzle and Next puzzle buttons, 🔀 Another game, and 🎲 Surprise me on the Play tab, which never repeats your last game. Today's game on Home changes daily.
- Replays earn +5 XP (up to 10 a day) after the first +25 XP win. New badges: Game Master (win all 8 games) and Puzzle Addict (25 wins).

### Changed
- Big-O race hides the step counts until you bet.

 — 2026-10-16

### Added
- Read aloud in the app: a 🔊 button on every lesson, module and game screen opens a player that reads the topic paragraph by paragraph (code and visualizers are skipped), highlights and scrolls to what it is reading, and can continue into the next topic.
- Speech controls: play / pause, previous / next paragraph, speed 0.75×–2×, voice picker (English voices on the device), tap any paragraph to jump there. Settings are remembered. Uses the phone's own text-to-speech engine on Android and iOS.
- Sound effects: taps, correct and wrong answers (games and quizzes), XP, level-ups and badges, made in code with Web Audio. "Sound effects" switch in Me.

### Fixed
- Google sign-in in the app left you on the website instead of returning to the app. Google now returns to the website's `login.html?app=1`, an address Supabase already allows, which hands the sign-in code straight back to the app (with an "Open the app" button as a fallback). The handoff page never uses the code itself.
- Dropdowns (examples, hints, solutions, interview answers) now work like an accordion on the website and in the app: opening one closes the open one next to it, and the page keeps the opened one in place.
- Track chips on the Boss fights and Map screens were squashed to a thin strip on long lists; screen sections no longer shrink.

## [1.1.0] — 2026-10-16

### Added
- Android and iOS app (Capacitor 8) with play mode: XP and levels, daily quests, streaks with freezes, a track map with boss fights, badges, and celebrations.
- Four concept games that teach the idea before the lesson: Guess the number (binary search), Big-O race, Rotten oranges (multi-source BFS) and Hash lockers.
- XP bar and toasts on lesson pages inside the app.
- Google sign-in in the app through the system browser and a deep link (`io.github.shrenikyd.interviewmastery://login-callback`).
- App version and build number come from `package.json`; CI builds a debug APK, tags `vX.Y.Z` and publishes a GitHub Release with the APK.

### Changed
- The search index records each practice problem's difficulty, so XP is 15 / 25 / 40 for easy / medium / hard.

## [1.0.0] — 2026-10-16

### Added
- 13 tracks, 194 modules, 4254 problems and 2129 visualizers, beginner to expert.
- Night Lab theme with light mode.
- Accounts with Supabase: email and password, Google sign-in, password reset.
- Per-user progress sync across devices, with offline retry.
- Google profile picture in the sidebar account box.

### Fixed
- Account box no longer hides the email behind a stretched Sign out button.
- Main column fills wide screens on every page.
