# What's new in Crux

## 0.22.0 — 26 December 2026

**Tests that come with your change, and a side panel that follows your work.** Crux can now write a database test, prove that it can fail, and put it in the same pull request as the migration.

#### Tests written in the chat
- Ask for a test in your own words, such as "write a test that every order has a customer". Crux runs it in the sandbox before showing it: once as things are, and once with the rule broken on purpose. It says whether it has seen the test both pass and fail.
- **Save as a test…** puts it in your `tests` folder. It never replaces a file, and nothing is committed.
- **Write a test for this**, under a migration Crux wrote, asks for a test of that change.
- A test that fails without the change and passes with it goes in the same pull request, and the description says so. Any other test stays out, and Crux says why.

#### The side panel
- **Details** now starts with what you are working on. Beside a chat, that is the changes it wrote, how far each has come (checked, run in the sandbox, tested, in a pull request) and the next step as a button, then the tables it is about. Beside a table's page, it is the chats and tests that name the table.
- The repository, production, sandbox, your copy, tests and SQL Readiness are one line each. Click a line for its details and buttons.
- How full the chat is now shows by the message box, from 70%. Before that it is in the chat's **…** menu.
- When Crux itself has stopped, the panel says so once, with **Try again**.

#### A query beside the chat
- **Try it** on a script, and **Query** on a table, open a **Query** tab in the side panel, so the chat stays in view. Every run is still in the sandbox and undone.
- **Open in the playground** goes to the full page with the same query and results. In a narrow window, the full page opens straight away, as before.

#### Fixed
- A script could disappear from an answer when the model wrote a comment about it instead of repeating it. The script now stays.
- A test that a model wrote as plain text, outside a code block, was not seen or checked.

From 1 April 2027 Crux needs a serial key. One team key covers the team. Each person enters it under **Settings → About**, or IT sets `CRUX_LICENSE`.

## 0.21.0 — 25 December 2026

**See the answers without asking, and check a whole release before you deploy it.** Every database now has pages that already hold what Crux's reports find. A new check tries everything waiting for production together. This version also fixes about 140 problems found in a full review of Crux's code, two of them serious, so please update. If you have 0.5.0 or later, the **Update** button in Crux's title bar installs this version. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.21.0)

#### Pages that are there without a command
- **Overview** opens first. It lists only what needs attention, and says when nothing does and what Crux hasn't looked at yet.
- **Changes** has every schema change, newest first, with who made it, its pull request and its release. Filter by date, person, table or kind, or keep only the changes with no reason given.
- **Production** has drift, what was deployed, size and use, readiness, missing descriptions, and the tables longest unchanged.
- **Checks** has the next release, branches not merged yet, database tests, the sandbox, and two versions compared.
- Production and Checks show the last result, when it was made, and whether something has changed since. Their cards about a connected database are made once by themselves, then only when you press **Refresh**. **Check again by itself** repeats an out-of-date release or branch check, and is off until you choose it.
- The `/` commands work as before.

#### Release check (preview)
- `/release` takes every script production has not run yet and tries them together, in order, on a copy of production's structure filled with made-up rows. It finds what no single pull request shows, such as one script dropping a column that a view in another one reads.
- The answer is one page: **Stop**, **Look at these first**, or **Crux found no problems**. It says how long the scripts take, what they hold up, the quietest time to run them, and whether there is a way back.
- It is also `crux release` on the command line, with example jobs for GitHub Actions and Azure Pipelines, and `check_release` for Claude. The example jobs have not been run in a real pipeline yet.

#### The sandbox's SQL Server version
- Choose SQL Server 2025, 2022 or 2019 for a sandbox in Docker. Crux suggests production's version when it knows it, and says when the two differ. This has been tested with a simulated Docker only.

#### SQL Readiness
- Two new checks list values that an AI tool has to guess: codes nothing explains, and dates or amounts stored as text. They don't change the score. They read names, types and constraints, never rows.
- Some wrong findings are gone, so a score can go up a little.

#### Security fixes
- On a computer shared by several people, or a Remote Desktop server, another user could use a Crux that was running, including its saved connections. On Windows and Linux, Crux now refuses anyone but the person who started it. macOS is unchanged.
- Uninstalling with "remove my data" could delete other files when `CRUX_HOME` pointed at a folder that held them. Now only Crux's own files go.
- Opening a file from Crux could run it, and a fake `git.exe` inside a repository could run instead of the real one.

#### Fixed
- `/impact` failed when two schemas had a view or procedure with the same name, and `/drift` reported a foreign key twice after a column was renamed.
- The sandbox kept a script's changes when the script ended Crux's transaction and started its own.
- Connecting to SQL Server 2016 failed. The fix has not been tried on a real 2016 server.
- Dates of scripts were wrong on Windows set to Thai, Persian or Saudi calendars.
- The table designer writes scripts SQL Server accepts for identity columns, a rename together with its keys, and `IN (...)` filters.
- Tables with names in other alphabets are no longer taken for one another in a new database.
- Send works again in a new chat after an answer was stopped, and a late answer no longer lands in another database's design.

From 1 April 2027 Crux needs a serial key. One team key covers the team. Each person enters it under **Settings → About**, or IT sets `CRUX_LICENSE`.

## 0.20.0 — 19 December 2026

**Crux in Claude: diagrams, new databases and sample data.** Claude can now draw Crux's diagrams, design a whole new database through Crux, and fill a sandbox with made-up rows that agree across tables. It does this with your Claude plan, with no other AI involved. If you have 0.5.0 or later, the **Update** button in Crux's title bar installs this one. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.20.0)

#### Diagrams in Claude
- Claude can draw the app's diagrams: relationships, a table's timeline, activity, where a column came from, and change stories.
- In Claude Desktop and VS Code they open in a view drawn by the app's own code. Clicking in the view asks Claude the next question, such as "draw that table" or "what would changing this affect". Elsewhere Claude gets the diagram as Mermaid to show.

#### A new database from Claude
- Ask "using Crux, create me a database for a small dental clinic". Claude designs every table, and Crux builds the design in the sandbox and says what to fix until nothing is left.
- Crux then saves it as migration scripts, but only into a folder you name, and never into Crux's own data folder. `save_database` is the one Crux tool for Claude that writes files.

#### Sample data from Claude
- Ask Claude for sample, test or demo data ("about 2,000 patients, half the invoices paid"). Claude changes the rules Crux makes the rows by, never the rows themselves, so it uses little of your plan.
- Crux checks every change before applying any of them, fills the sandbox, and shows a few rows of each changed table so Claude can judge them. Any rule can be put back.

#### Rows that agree across tables
- Four new rules reach the table a column points at:
  - **after**: a payment comes 0 to 30 days after its invoice;
  - **only**: invoices only for completed appointments;
  - **total**: an invoice's total is the sum of its lines;
  - **split**: payments add up to the invoice, or to part of it for part-paid ones.
- After filling, Crux checks each one and says whether it held, in Claude's reply and on the Sample data page. The page can keep or put back each rule. The app's **In words** box understands them too.
- In a trial, a 30,000-row dental clinic filled in about 2 seconds with no contradictions.
- Sample rows made without these rules are the same as before, so a team's shared setup still makes the same rows.

#### Fixed
- A date that must be different in every row, such as an appointment's start time in a unique (dentist, start) index, is now spread over the last two years up to today. Before, every row was one second apart on 1 January 2015.
- A DATE column that comes after another DATE column now goes by days.

From 1 April 2027 Crux needs a serial key. One team key covers the team. Each person enters it under **Settings → About**, or IT sets `CRUX_LICENSE`.

## 0.19.1 — 18 December 2026

**Crux stays free until the end of March 2027.** It now needs a serial key from **1 April 2027**, not 1 January. If you have 0.5.0 or later, the **Update** button in Crux's title bar installs this one. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.19.1)

- **Please update before 1 January.** The date is built into each version, so 0.19.0 and earlier still ask for a key from 1 January 2027. This version and later ask from 1 April.
- **CI:** the GitHub Action and the Azure Pipelines template use the latest Crux unless you set `version:`, so they follow on their own. If you pinned a version, move it to 0.19.1.
- **Claude Code plugin:** on Windows it uses the Crux app, so update the app. On Linux and macOS, update the plugin to 0.19.1.
- **Warnings without a key** in CI checks and on the command line now start 30 days before, on 2 March 2027. The app still shows the date in a corner, as before.
- A key you already have keeps working as before.

Nothing else has changed since [0.19.0](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.19.0).

## 0.19.0 — 18 December 2026

**Crux for a team, and a page for every table.** One person shares a setup, and everyone gets the same databases and the same made-up rows. A database is also easier to find your way around: each table has a page, Ctrl+K finds anything, and the home page is grouped by what you came to do. If you have 0.5.0 or later, the **Update** button in Crux's title bar installs this one. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.19.0)

#### Crux for a team
- **Share a setup.** In a database's ⋯ menu, **Share with your team…** writes `crux-team.json` on a branch of its own. You see every line before anything is written, and nothing is pushed. It holds no logins, passwords or keys.
- **Join a team.** **+ → Join a team**, paste the repository's link, and Crux shows what's in the setup before it adds anything. It never connects to a server because of the file. A changed server or repository waits for your click, with the old and new side by side.
- **The same made-up rows for everyone.** The same scripts and setup now give the same rows on every computer, down to which id each customer has. The sandbox shows a short **data code**: the same code means the same rows.
- **My copy.** This is a database beside the sandbox where your changes stay. New migrations run on your rows as they are, and **Reset** puts it back. Open it in SSMS or copy its connection string for your app.
- **Your own login.** **Give your team access** writes the script a DBA runs. It lets a group or a person see the structure and no rows. A login that can't read the migration history table now works, and Crux says what it can't know.
- **When access ends.** When the server turns a login down, Crux stops using that login until you ask it to try again, so it can't lock an account. **Delete what Crux kept** removes what it kept for that database.

The guide is [Crux for a team](https://zeusxxiv.github.io/crux-downloads/docs/teams.html). PostgreSQL databases can be shared, but they have no sandbox or My copy yet. The access scripts haven't been tried on a real Entra or Windows group yet.

#### Change stories
- Ask "explain visually what changed in Organization from January to July", or type `/story Organization 2026-01..2026-07`. Crux shows every migration in that range that changed the table. After each step the table is drawn as it was, with each change marked.
- **Ranges:** the range can be dates, a pull request, two releases, a range of commits, a ticket named in commit messages, or a branch or pull request not merged yet. With a database connected, it can also be what reached production or what hasn't.
- **What it follows:** one column, up to 8 tables, or the whole database. It can also show only removals, renames or links.
- **Step through it** with Play or the arrow keys, or see it all at once. **Open in Visual history** marks the same steps on the timeline, and **Copy** gives Markdown for a pull request. AI tools can ask for it too (`show_changes`).

#### Finding your way around
- **A page for each table, view and procedure.** It shows size and growth, and each column with the script that added it. It also has keys, indexes, links, the table's change story and what uses it. Branches not merged yet that change the table are listed. With a database connected, it says whether that database matches the migrations. Table names in answers open these pages.
- **Ctrl+K (⌘K) searches everything.** That covers tables, views, procedures and columns, under their current or former names, or by the first letters of their words (`orgapi` finds `OrganizationApiKey`). Reports, pages, chats and settings are in it too. Only names are searched.
- **The home page is grouped by goal:** Understand a table, Check a change, and Get ready for a release. A closed **More** group holds the rest. Features still in preview carry their own Preview label.
- **The same buttons on every result.** Answers, diagrams, change stories, Playground rows and table pages end with Copy, Save as a file, Ask about this, Open the table and Open in Visual history, where each applies. Playground rows save as CSV.
- **Working on.** Sandbox builds, rehearsals, simulations, database tests and other long jobs keep going when you leave their page. A line at the bottom of the sidebar shows each one, with progress and **Stop**. A note tells you when one ends.
- **Playground:** a query that returns more than one result shows each one on its own tab.

#### Fixed
- **Open in SSMS** uses the switches SSMS 21 and later accept.

From 1 January 2027 Crux needs a serial key. One team key covers the team. Each person enters it under **Settings → About**, or IT sets `CRUX_LICENSE`.

## 0.18.0 — 16 December 2026

**Crux can now open the pull request too.** It writes the migration, checks it, and then puts it on a branch with a description of what it found. If you have 0.5.0 or later, the **Update** button in Crux's title bar installs this one. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.18.0)

- **Ready for a pull request.** When a script in the chat passes Crux's checks, an offer appears under the answer. After a plan it appears once, for all the scripts. You can also ask: "open a pull request for this". Every save dialog has **Open a pull request…** too: the chat, Plan mode, the schema designer, the playground and `/describe`. It works with GitHub and Azure DevOps.
- **You always press the button.** First you see the branch, the files, any other commits that would go along, and the title and description, which you can change. Nothing is committed or pushed before that, and the model can't do it. Crux never merges or force-pushes.
- **It fits how you work.** On main it starts a new branch. On your own branch it commits beside your code. If the branch already has an open pull request, the script is added to it and described there, below what the description says now. Other work in your folder stays as it was.
- **The description is written from what Crux checked**, without a model: what changes, the problems found, whether it ran in the sandbox, and what uses the tables. Row counts and other facts from a connected database are left out unless you tick them.
- **Crux is named as co-author** of the commits it makes. To leave it out, say so when you ask.
- **Fixed: signing in to GitHub from Crux gives read access only**, so "Start using migrations" and new databases could not open their pull request with it. Crux now pushes with the GitHub CLI's login or git's own sign-in, and shows GitHub's page for the last step when it can't open the pull request itself.

For now it takes new scripts only, and sets no reviewers, labels or drafts.

From 1 January 2027 Crux needs a serial key. You can enter yours now under **Settings → About**.

## 0.17.0 — 16 December 2026

**Crux can now design a whole new database from a description**, and it asks you when it isn't sure instead of guessing. If you have 0.5.0 or later, the **Update** button in Crux's title bar installs this one. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.17.0)

- **Start a new database (preview).** Press **+** beside Databases, choose **Start a new one** and say what it is for, paste a DBML or Mermaid diagram, or both. Crux designs the tables, builds them in a sandbox from real scripts and compares the result with the design. It then saves the scripts as plain SQL, Flyway, DbUp or Liquibase. Every table and column says whether it came from you or from Crux, and `DESIGN.md` keeps the reasons. SQL Server only.
- **Big designs can stop and carry on.** Crux designs a few tables at a time and saves each step. It waits when the model is busy, pauses when your allowance runs out, and continues from there, also after Crux is closed or with another model. It never changes model by itself.
- **Read the design before you use it.** A design that builds can still be wrong, and small local models make more mistakes.
- **Crux asks when it isn't sure.** When something only you can decide would change what it writes, you get up to three questions with answers to pick from, one at a time. **Use your best guess** leaves them to Crux, which then says what it assumed. It works in chat, Plan mode, reports, the schema designer, sample data and simulations, and in the terminal. Crux never asks in CI.
- **Schema designer:** you can now add check rules to a table, and change or remove the ones you added.
- **Local models:** when the copy Ollama has loaded goes bad and repeats itself, Crux loads it again and asks once more.

From 1 January 2027 Crux needs a serial key. You can enter yours now under **Settings → About**.

## 0.16.0 — 15 December 2026

**Crux now says when a change gives different results**, shows each step while it works, and is easier to start with. If you have 0.5.0 or later, the **Update** button in Crux's title bar installs this one. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.16.0)

- **Results check (preview).** A migration can run cleanly and still make a view or procedure give wrong answers. Crux now runs the views and read-only procedures a change reaches on the same rows, before the change and after it, and warns when one the change doesn't edit gives different results. It needs no tests written. It runs wherever your pull request checks already use a sandbox, for SQL Server, and is only ever a warning. Turn it off with `crux check --compare off`.
- **See what Crux is doing.** Chat and reports tick off each step, with its time and a live count on long ones. Building a sandbox, making sample data, rehearsals and simulations list every stage from the start. Claude sees the count too while its sandbox is first built.
- **The `crux` command on Windows.** Setup adds it to your terminal, unless you untick **Terminal**. If you update from the title bar, your terminal is left as it is: run Setup again, with **Terminal** ticked, to add it.
- **Reports work without a model again.** Asking for a report such as `/explain` from the app was refused until you had set up a model.
- **More migration folders are found**, such as DbUp's `Script0001_Name.sql`. When a pull request changes no migrations, the check now says which folder it reads.
- **Fixed:** the count of database tests stayed at the first one during `/tests`, and a question asked while a repository was still loading disappeared from the screen.

From 1 January 2027 Crux needs a serial key. You can enter yours now under **Settings → About**.

## 0.15.0 — 15 December 2026

**Crux now connects to a LocalDB that the Claude app started**, and can check your C# for calls a migration breaks. If you have 0.5.0 or later, the **Update** button in Crux's title bar installs this one. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.15.0)

- **LocalDB with the Claude app.** When Claude had started LocalDB, Crux's own window saw it as stopped, tried to start it again, and failed after more than a minute with "did not start because its last SQL Server process is still running". Crux now connects to the LocalDB that is already running. If LocalDB really does not answer, the message is shorter and says what to do.
- **Set up a sandbox** is wider and about half as tall, so it fits without scrolling on most screens.
- **Application code check (preview, off by default).** A migration can be fine for the database and still break the application, for example C# that still sends `@PushToken` to a procedure that no longer takes it. With the check on, Crux names the C# file and line of each call a change breaks. It reads your repository's C# on your computer, for SQL Server databases, and nothing is built or run. Turn it on under **Settings → Databases**, for each database, or with `crux check --app-code`.
- **Third-party notices** now list the C# parser and the Microsoft sign-in libraries that come with Crux.

From 1 January 2027 Crux needs a serial key. You can enter yours now under **Settings → About**.

## 0.14.0 — 15 December 2026

**From 1 January 2027 Crux needs a serial key.** Until then it works without one. If you have 0.5.0 or later, the **Update** button in Crux's title bar installs this one. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.14.0)

- **Entering your key.** Crux says in a corner from when a key is needed, and you can enter yours now under **Settings → About**. From 1 January 2027, Crux opens on a page that asks for it. The key is checked on your computer: Crux sends it nowhere and needs no internet connection for it.
- **No key yet?** Ask whoever set Crux up for your team, or write to the address on that page.
- **In CI.** Add the key as a secret named `CRUX_LICENSE` and pass it to Crux. Until 1 January 2027, checks without a key show a warning on the run; from that day they stop with exit code 3. Pull requests from forks get no secrets from GitHub, so their checks stop too.
- **On the command line.** `crux license` shows the key's state, `crux license set <key>` saves one, and `crux license remove` removes it.
- **When a key runs out.** Crux says so from 30 days before, and keeps working for 14 days after.

## 0.13.0 — 14 December 2026

Crux now works with Azure DevOps: it reads Azure Repos pull requests, their discussion and linked work items, checks pull requests before they are merged, and comments on them from Azure Pipelines. If you have 0.5.0 or later, the **Update** button in Crux's title bar installs this one. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.13.0)

- **Azure Repos (preview).** Crux recognises a repository in Azure Repos and reads it as it reads GitHub ones: the pull request behind each change, its description and discussion, review comments, and the **work items** linked to it, cited like GitHub's linked issues. Paste an Azure Repos link in **Add a database** to clone one; **Sign in to Azure DevOps** uses your Microsoft account through Git Credential Manager, and later sign-ins need no window.
- **Check Azure DevOps pull requests.** `crux check --pr 42` checks a pull request as Azure DevOps would merge it. With `--comment`, Crux posts the report on the pull request as one thread, updated on each run and closed when the check passes, and sets `crux/migrations`, `crux/readiness` and `crux/tests` statuses that a branch policy can require.
- **Azure Pipelines.** In a pipeline run, Crux finds the pull request and its target branch by itself, shows findings as the run's warnings and errors at their file and line, and adds the report as a tab of the run. A ready-made template that also runs the scripts in a throwaway SQL Server is in [ZEUSXXIV/crux-action](https://github.com/ZEUSXXIV/crux-action/tree/main/azure-pipelines).
- **Claude on Azure DevOps.** The Claude Code plugin's tools read Azure pull requests and work items, and `check_branch` checks one by its number.
- **Fixes:** opening a commit or pull request in the app's side panel showed an empty panel; it shows them again. The warning for an edited EF Core migration no longer mentions Flyway.

## 0.12.0 — 14 December 2026

Crux now reads EF Core migrations, and stops Claude before it drops a column that something outside the repository still uses. If you have 0.5.0 or later, the **Update** button in Crux's title bar installs this one. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.12.0)

- **EF Core migrations, read as the SQL they run.** Point Crux at a folder of EF Core migrations (`<timestamp>_<Name>.cs`) and it reads each `Up()` as the SQL EF Core would run, on SQL Server or PostgreSQL. `__EFMigrationsHistory` is read as the history table. Everything works on EF Core projects: the reports, drift, `/deployed`, sandboxes, the pull-request check and the Claude Code plugin.
  - Checked against EF Core itself: Crux writes the same SQL as EF Core 8's migrator on SQL Server and as Npgsql 8's on PostgreSQL. On Bitwarden's 172 PostgreSQL migrations, all 744 statements match.
  - Line numbers point at the C# that makes each change, so findings and the commit behind a column are the migration's own.
  - Embedded `.sql` and `.psql` scripts that a migration runs are found in the repository and read.
  - Anything Crux can't read is reported as not read, never guessed. See [EF Core](https://zeusxxiv.github.io/crux-downloads/docs/ef-core.html).
- **Stop before dropping what production uses and no code here sends.** When production's Query Store shows a query using a column, and no code in the repository names it, `plan_change` now starts with "Stop:", names the queries, and asks Claude to check with you who runs them. `try_migration` and the CI check name the query ids that would fail.
- **`get_usage` keeps dropped columns,** marked "(dropped by the migrations)".
- **Fixes:** drift no longer reports `CAST(1 AS bit)` and `CONVERT([bit],(1))` as different defaults, and no longer counts the history table among the tables compared. The missing-permission hint names the permission SQL Server refused.

## 0.11.2 — 13 December 2026

Before Claude changes a table, Crux now hands it the code it will have to change, as that code is today. If you have 0.5.0 or later, the **Update** button in Crux's title bar installs this one. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.11.2)

- **`plan_change` gives the code to change.** When a change drops, renames or rewrites something, the plan has a **Code to change** section. It lists each view, procedure, function and trigger that uses the object, with its current definition (the latest one in the migrations), the migration that last defined it, and every other file in the repository that defines it, such as a schema project's copy. Claude starts from the real current text rather than an older copy, and updates the other files too.
- **Named objects come with their text.** A procedure or view named in the plan comes with its own text, whatever the change. The table's own copies are listed under **Also defined in**.
- **The Claude Code plugin's skill** tells Claude to start from that text and change the other files it names.

## 0.11.1 — 13 December 2026

Claude no longer waits for the sandbox, and the Claude Code plugin runs on Linux and macOS too. If you have 0.5.0 or later, the **Update** button in Crux's title bar installs this one. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.11.1)

- **A sandbox with nothing to set up.** On Windows with LocalDB, Claude's sessions get a sandbox on LocalDB named after the repository, unless one is set up in the app. `CRUX_SANDBOX=off` turns it off.
- **Ready before Claude needs it.** Crux builds the sandbox in the background as a session starts and keeps LocalDB from stopping while it is open. LocalDB stops itself after a few idle minutes and could take minutes to start again; that wait was most of the time `try_migration` took. Later calls now take a second or two.
- **The plugin finds Crux on its own.** Its Crux program option is now optional:
  - On Windows it uses the installed app. With an app older than 0.11.0, the hooks do nothing and say to update it, rather than opening Crux's window.
  - On Linux and macOS (WSL, containers, the cloud) it uses `crux` on the PATH, or downloads Crux's command line once from these releases and checks it against its SHA-256. Set `CRUX_SANDBOX` to a SQL Server there for the sandbox.
- **Command lines for Linux and macOS**, on Intel and ARM, with each release.

## 0.11.0 — 13 December 2026

Crux joins Claude's coding loop, and CI learns production's facts without a way into production. If you have 0.5.0 or later, the **Update** button in Crux's title bar installs this one. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.11.0)

#### Crux for Claude
Claude writes the code; Crux tells it what it needs to know first, and tries each migration Claude writes before Claude says it's done. Crux still reads metadata only, never rows, and never changes the repository or a real database.
- **Three new tools for AI tools:**
  - `plan_change` covers everything to know before changing a table, column, view or procedure: what depends on it, how production uses it and when it's quiet, why it exists (with sources), and the risks.
  - `prepare_migration` gives the next migration's exact path and name, and the repository's own style.
  - `try_migration` reads every new or changed migration, uncommitted ones too, against the history. It then runs them in Crux's sandbox and rolls them back, and can time them on rows like production's.
- **A Claude Code plugin.** It teaches Claude the loop (plan, prepare, write, try, fix) and adds `/crux:plan-change` and `/crux:check`. Crux checks the database side on its own:
  - It briefs Claude when a session starts.
  - It reads each migration as Claude edits it.
  - It runs the session's scripts in the sandbox before Claude finishes, so problems go back to Claude, not to your CI.
- **Views in the conversation.** In Claude Desktop, VS Code's Copilot Chat and other apps that can show them, "Before a change" and "Trying the migrations" appear as views. They show sizes, quiet hours, risks, problems by line with **Ask Claude to fix**, what the sandbox changed, and **Run again**.
- **Setup adds Crux where you work.** The new **Add Crux to** row covers the desktop, SSMS 22, Claude Desktop and Claude Code, each shown only when it's on your computer.
  - Claude Desktop gets Crux in its settings. The rest of the file is kept, and the old file is saved beside it.
  - Claude Code gets the plugin, with Crux's path already filled in.
  - Uninstalling takes Crux out of both again.
- **Use Crux in AI tools** (in Settings) has the plugin's install commands, and an **Add to Claude Desktop** button that shows exactly what it will write first.
- **Production facts without production:** with a committed `crux-production.json`, the AI tools get sizes, usage and quiet hours without any connection.

#### CI with production's facts
- **`crux snapshot`** saves production's structure, sizes, how often each table, index and column is read, and its quiet hours to `crux-production.json`. It never saves rows or query text. Commit it beside your migrations, and CI knows production without being able to reach it.
- **Usage warnings.** Dropping or renaming something production still reads is now a warning, even when only the application reads it.
- **Rehearsals in CI** run each new script on made-up rows shaped like production's. Crux times them and watches what they block, scaled up to production's size.
- **`crux drift`** compares production with the migrations, for a nightly job that opens an issue when they differ.

Details: [Crux for Claude](claude-plugin/README.md).

## 0.9.0 — 12 December 2026

Ready for a pilot: Crux keeps working when no sandbox can be reached, problems can be reported in a few clicks, and what Crux sends where is set out on one page. If you have 0.5.0 or later, the **Update** button in Crux's title bar installs this one. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.9.0)

#### Without LocalDB or Docker
- **A sandbox server that doesn't answer no longer slows everything down.** Crux remembers it for half a minute, so checks, the side panel and previews say so at once instead of each waiting. **Try again** asks straight away.
- **Use your team's development server as the sandbox host.** Settings, Databases, Sandbox has a new section, "Using your team's development server", with the one permission your administrator needs to grant and a button to copy the request for them. On a shared server Crux suggests a sandbox name with your name in it, so teammates don't collide.
- **A missing permission now names your login,** and gives the exact line to ask for.
- **A LocalDB that is still shutting down is explained.** LocalDB can hold its files for minutes after it says it has stopped; Crux now says so instead of "try again".

#### Report a problem
- **Settings, About, Report a problem.** Say what happened, and Crux adds its version, your system, which parts are set up and its recent log. The names of your databases, repositories, servers and folders, your user name, keys, passwords, emails and addresses are taken out. You read and edit it, then copy it, save it, or email it from your own mail program. Crux sends nothing itself.
- **Crux keeps a log** in `%LOCALAPPDATA%\Crux\logs`: problems, crashes, failed background jobs, the sandbox and LocalDB, and model errors. In Settings, Privacy and data choose **Basic**, **Detailed** (also what Crux did and how long it took) or **Everything** (also every request and git command), keep it from 3 days to 3 months, open the folder, or delete it. It never holds your questions, answers or keys.

#### Privacy and paperwork
- **What leaves your computer, on one page.** Settings, Privacy and data lists everything Crux sends and to whom, and gathers the choices: next-question suggestions, reading pull requests on GitHub (now a switch per database), AI tools using your running databases, and update checks.
- **Read in Crux, under Settings, About:** the licence agreement (now 1.1), a privacy policy, a security and privacy note for your security team, and pilot terms. The open-source notices also list what Crux downloads only when you ask: tSQLt, SQL Server's Docker image and Git.

#### Side panel
- **Previews in the side panel,** with a small live view of each (migrations by month, the designer's draft, the latest rehearsal, simulation and playground runs), and quick actions for the table a chat is about.

## 0.8.1 — 12 December 2026

Fixes for the sandbox on LocalDB, faster preview pages, and sample data with ranges. If you have 0.5.0 or later, the **Update** button in Crux's title bar installs this one. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.8.1)

#### Fixed
- **A sandbox on LocalDB no longer shows "Could not reach" by mistake.** LocalDB stops itself after a few idle minutes and starts again when a program connects. If two programs started it at once, one of them could fail, and Crux reported the failure at once. Crux now tries twice more, over a few seconds, before saying anything.
- **"Could not reach" now offers Try again first.** Before, the only button was **Rebuild now**, which would rebuild a healthy sandbox from every migration. If LocalDB really won't start, the message says how to restart it.
- **Preview tours no longer jump from the first step to the last.** A tour could start before the page had drawn its parts (for example before the sandbox was set up). It now leaves out steps whose part isn't on screen, and waits for a later visit when nothing is.

#### Faster
- **The playground opens at once.** It no longer waits for the sandbox to answer: the page opens from the migrations, and the sandbox's state and row counts follow.
- **Preview pages show their shape while they open,** with what Crux is doing, instead of a line of text. If it takes a while, the seconds so far and the reason are shown.

#### Sample data
- **A share of the rows can be a range:** `50% 0 to 1, 33% 2 to 10, 17% 11 to 15`, or `60% last 30 days`. Type it by hand, or say it in words ("half are phones, a third are browsers, the rest desktop apps").
- **When a model changes one column twice, Crux asks it again.** Before, only the last change was kept, so a sentence describing three groups could end up as one of them.

## 0.8.0 — 12 December 2026

Start using migrations on a database that has none, sandbox previews on made-up rows, a visual history, and Crux in the editor. If you have 0.5.0 or later, the **Update** button in Crux's title bar installs this one. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.8.0)

#### Start using migrations
For SQL Server databases changed straight in SSMS, with no migration scripts.
- **+ → No migrations yet** connects to the database and writes the scripts that build it as it is today. On the command line: `crux baseline`.
- **Reads the catalog only.** Crux never reads rows and never changes the database. A login with `VIEW DEFINITION` is enough.
- **Four formats:**
  - plain numbered SQL;
  - Flyway, with a `flyway.toml` that holds no password;
  - DbUp;
  - Liquibase formatted SQL.

  Each comes with a README that says how to mark the scripts as already run on the existing database.
- **Checked in the sandbox.** Crux builds an empty database from the scripts and compares it with the real one, object by object. Without full-text search (as on LocalDB), full-text objects show as **not checked** rather than failed.
- **Saved on a branch.** A new folder gets its own repository. An existing one gets a branch `crux/start-migrations`. Push and pull request happen only when you click.
- **Very big databases:** choose which schemas to include. Whatever the chosen objects need comes along, and both lists are shown.
- **Never written, always listed with a reason:** logins, users and permissions, encrypted modules, and server-level objects.

#### Sandbox previews: sample data, rehearsals, the query playground and simulations
These run in the sandbox, on made-up rows. Crux still never reads rows from your own database, and a model only ever sees the names of tables and columns.
- **Sample data:** made-up rows that fit the schema's keys, checks and types, sized like production.
  - Change them in words ("70% of orders are shipped") or by hand.
  - Values can go together, for example a cancel date only when an order is cancelled.
- **Rehearse a migration:** run it on a production-sized copy to see how long it takes, what it locks and whether it fails.
- **Query playground:** write and run queries in the sandbox. Each run's changes are undone.
- **Simulate:** see which queries slow down or stop working when the data changes ("ten times as many rows", "one customer has 90%"). The slow ones are grouped by cause, with the fix that suits each.
- **A short tour** for each of these pages, on first use and from Settings.

#### Visual history (preview)
- **Watch the tables grow, migration by migration,** on a map of every table that ever existed.
- **Opens from:**
  - **Visual history** on the database's home page;
  - **History** on a table;
  - `/history [table]` in the chat.
- **Drag the timeline or press play.** Each migration shows its date, author, pull request and what it changed.
- **Pick a table** to see its whole life, from created to dropped.

#### Crux in the editor (preview)
- **`crux lsp`** is a language server that brings Crux's history to where you write SQL:
  - **Hover** a table or column for who added it, when, in which pull request and why.
  - **Notes above each migration** show what every statement changed and what became of it.
  - **Checks as you write:** a new migration gets the same checks as `/script`.
- It reads migrations, git and GitHub only, never a database.
- The VS Code extension that uses it isn't on the Marketplace yet.

#### Faster and steadier
- **Starts faster on big repositories.** The migrations' git history is saved between starts: on a repository with 554 migrations, commits are ready in under a tenth of a second instead of about 15 seconds.
- **Stop now stops Ollama too.** Before, a long request kept the model busy for minutes after you pressed Stop.
- **Reasoning models in Ollama no longer go round in circles.** qwen3 could think for many minutes without answering. It now uses the settings its makers recommend.
- **Ollama on localhost** no longer waits on IPv6 first.
- **A tidier home page.** The previews are now tiles, two per row, under one Previews heading. Click a tile to open it.

## 0.7.0 — 10 December 2026

Azure SQL with Microsoft Entra sign-in, a schema designer (preview), and a sandbox in Docker with one click. If you have 0.5.0 or later, the **Update** button in Crux's title bar installs this one. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.7.0)

#### Azure SQL: Microsoft Entra sign-in with MFA
- **Microsoft Entra** is now a sign-in choice in **Connect to a running database**, alongside Windows sign-in and SQL Server login. Enter your email (optional) and press Connect.
- Windows' own account window opens over Crux for your password and MFA. No password is saved.
- Windows keeps the sign-in for the whole machine, so Crux usually doesn't ask again.
- **Command line and CI:** use a connection string with `Authentication=Active Directory Default`, which signs in with `az login`, Visual Studio or a managed identity. On a machine with no screen, use `Authentication=Active Directory Device Code Flow`.
- **Clearer errors** when you're signed in but have no user in the database (Crux shows the `CREATE USER … FROM EXTERNAL PROVIDER` fix), and when Azure's firewall blocks your computer.
- **The sandbox is never made on Azure SQL Database**, since every new database there is billed.

#### Schema designer (preview)
- **Change tables in a grid, or describe the change in words.** Crux writes the migration in your repository's style, shows what each change touches, and checks it. It never applies anything to a database: the result is a migration file to review and merge like any other.
- **Opens from:** **Design…** on a table, **Edit in designer** under a relationships diagram, **Open the designer** on the home page, or `/design [table]` in the chat.
- **What you can edit:**
  - columns: type, NULL, default, identity, description;
  - the primary key;
  - indexes and unique constraints, with key order, INCLUDE and filter;
  - foreign keys, with ON DELETE and ON UPDATE.
- **Several tables at once, including new ones.** A live diagram highlights what's added, changed and dropped.
- SQL Server only for now.

#### Sandbox in Docker
- **Sandbox → Set up a sandbox… → Run one in Docker** starts Docker Desktop if needed and makes Crux's own `crux-sql` container (SQL Server 2025), reachable from this computer only.
- Its random `sa` password is kept encrypted.
- Crux waits for SQL Server, then builds the sandbox there. You no longer need a SQL Server of your own for the sandbox.

#### Smaller changes
- With seed data loaded, the "Ran in the sandbox" section says how many rows the sandbox held.
- The **New test…** tooltip now says what the button does: Crux drafts a test in the chat, for you to save and run.
- Docs for the GitHub Action's `seed`, `tests`, `tests-fail-on` and `tsqlt-version` inputs.
- `samples/build-bitwarden-database.ps1`:
  - can load the demo schema into an existing Azure SQL database (`-Login`);
  - retries when the connection drops;
  - `-Resume` carries on after a run that stopped.

## 0.6.0 — 4 December 2026

Database tests: seed data, tests that must return no rows, and tSQLt, run in Crux's sandbox in CI and now in the app. If you have 0.5.0 or later, the **Update** button in Crux's title bar installs this one. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.6.0)

#### In the app
- **Database tests** box under the sandbox, and a **Tests** tab beside Details and Files. Tests are grouped by tSQLt class and by folder. You can use **Run all**, **Run failing**, **Run class**, or **Run** on one test (a tSQLt test case runs on its own). While tests run you see progress, and **Stop** halts them.
- Each result says what happened: the rows a test returned, SQL Server's error with its number and line, a syntax error, or tSQLt's message. It also gives the likely cause, how long the test took, and **Open at line**, **Run again** and **Ask Crux**.
- **Get tSQLt…** downloads the pinned tSQLt release, checks its SHA-256, keeps it with Crux's data, and rebuilds the sandbox to install it. Each step shows as it happens.
- `/tests [class or folder]` in the chat runs the tests and reports them grouped.

#### Seed data
- `.sql` files in a `seed` (or `seeds`, `test-data`) folder beside the migrations load representative rows into the sandbox after the migrations. Use `--seed` / `CRUX_SEED` to name another folder, or `none` to turn it off.
- This catches failures that only happen with rows: a text column converted to `INT` while a row holds `'N/A'`, a unique index over duplicates, or `NOT NULL` on a column with NULLs.

#### Database tests in CI
- Each `.sql` file in a `tests` folder beside the migrations is a test. It passes when it returns no rows and raises no error. Tests run in a transaction that is always rolled back.
- **tSQLt** test classes run in the same folder. Crux finds tSQLt with `--tsqlt`, in a `tSQLt` folder beside the migrations, or in the tests folder.
- In a pull request, the tests run before and after the change. A test the change breaks fails the check, controlled by `--tests-fail-on new|any|never`. A test that already failed is a warning, and a test the change fixes is reported as fixed.
- The report groups tests by class and folder, with a dropdown for each failing group.
- `crux test --sandbox <connection>` runs the tests once, from the working tree.
- `crux check --checks <file>` writes migrations, SQL Readiness and database tests as three separate results, which the GitHub Action can post as separate checks.

## 0.5.10 — 4 December 2026

The CI report shows the scripts its SQL Readiness fixes point to. If you have 0.5.0 or later, the **Update** button in Crux's title bar installs this one. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.5.10)

- **Fixed:** a new finding in CI whose fix is a script, such as a missing foreign key, said "A script is below" with no script in the comment. The SQL Readiness section now ends with each one's script, labelled by column, ready to check and save as a migration.

## 0.5.9 — 4 December 2026

SQL Readiness catches more unclear names and missing foreign keys. If you have 0.5.0 or later, the **Update** button in Crux's title bar installs this one. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.5.9)

- **Abbreviated names.** A column whose name has a short abbreviation, such as `flg2`, `TxnDt` or `order_nbr`, is now an unclear name. Acronyms in capitals (`JSON`, `SKU`) and well-known short words (`Html`, `Gb`) are not flagged. The finding names the word.
- **`Ref` columns.** A column ending in `Ref`, such as `CustRef`, is checked for a missing foreign key like one ending in `Id`, and gets the script that adds it.
- Naming findings are described in plain words.

## 0.5.8 — 4 December 2026

A clearer CI report when SQL Readiness fails a pull request. If you have 0.5.0 or later, the **Update** button in Crux's title bar installs this one. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.5.8)

- **The failure comes first.** When the sandbox or a SQL Readiness gate fails the check, the report and the pull request comment open with a red **This check fails** box that names the columns. Before, it opened with "No problems found" from reading the scripts.
- **An unchanged score is explained.** The SQL Readiness section leads with the failure. When a change adds findings but the score stays the same, for example undescribed columns on a table that already had no descriptions, it says why. The new findings are still counted, and they're what `readiness-fail-on-new` checks.

## 0.5.7 — 4 December 2026

SQL Readiness is now part of Crux: how ready a database is for text-to-SQL, in the app and on every pull request. If you have 0.5.0 or later, the **Update** button in Crux's title bar installs this one. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.5.7)

- **`/readiness`** scores a connected SQL Server database 0–100 for how well a model can write SQL against it, in nine dimensions: naming, descriptions, keys and more. It lists the tables to start with, each finding with its fix, and the change since the last scan. The side panel and Settings, Databases show the latest score, with **Scan again**.
- **Fixes, checked first.** Missing descriptions point to `/describe`, unclear names to `/impact`. The scan's foreign-key and rename scripts come with **Check**, which runs them in the sandbox and shows what they affect, and **Save as a migration**. **Check** now appears on every script you can save.
- **`crux readiness`** on the command line (`--min-score` fails below a score), and **`get_readiness`** in Crux's MCP server for AI tools.
- **In CI:** `crux check --sandbox ... --readiness` scores the database before and after a pull request's scripts and reports the change, the new findings with their fixes, and the findings it resolves. It only reports, unless you set `--readiness-fail-on-new`, `--readiness-max-drop` or `--readiness-min-score`. The [GitHub Action](https://github.com/ZEUSXXIV/crux-action) does this by default from v1.1.0.
- **A score that means something on small databases.** Every table now counts, including empty ones, and descriptions are scored as the share of each table's columns that have one. A database with few rows and no descriptions no longer scores "Ready".
- Crux reads the database only; it never runs a fix on it.

## 0.5.6 — 28 November 2026

SQL Server versions in the sandbox, and a licence agreement. If you have 0.5.0 or later, the **Update** button in Crux's title bar installs this one. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.5.6)

- **The sandbox knows its version.** Reports name the sandbox's SQL Server version and, with a running database connected, say when it differs from production's. A new sandbox takes production's compatibility level.
- **A newer function is not a mistake.** An error from a built-in function newer than the sandbox (such as `GREATEST` on SQL Server 2019) is called a likely version difference and reported as a warning, in the app and in CI.
- **Licence:** Crux is free to use while it is a preview, under the [Crux End-User Licence Agreement](EULA.md), which Setup asks you to accept on a new install. Settings, About links it and lists the open-source components Crux includes.

## 0.5.5 — 21 November 2026

Every setting in one place. If you have 0.5.0 or later, the **Update** button in Crux's title bar installs this one. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.5.5)

- **Settings**, from the gear at the bottom of the sidebar or **Ctrl+,**: General (theme, suggestions, send key, start mode), Models, GitHub, Databases, AI tools, Privacy and data, Updates and About. Changes apply at once.
- **Light or dark by choice**, not only by Windows' setting.
- **Claude without environment variables:** add a Claude API key in Settings, Models. It is checked with a request that costs nothing and kept encrypted. `ANTHROPIC_API_KEY` still comes first when set.
- **Ollama on another machine:** set its address in Settings, with a Test button that lists its models.
- **Privacy and data** shows what leaves your machine, and can clear all chats or remove the saved keys and sign-ins.

## 0.5.4 — 21 November 2026

Your GitHub account gets its own place in Crux. If you have 0.5.0 or later, the **Update** button in Crux's title bar installs this one. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.5.4)

- **Your GitHub account at the bottom of the sidebar**, with your picture and name. Click it to choose the repositories Crux may read, open your profile, or sign out. Signed out, it is a **Sign in to GitHub** button: a code to enter at github.com, no token needed. **Models and keys** now holds only models and the NVIDIA key.
- **Fixed:** switching between Ask and Plan while a suggestion showed in the question box drew the placeholder over it.

## 0.5.3 — 20 November 2026

Check every pull request's migrations by running them: Crux now has a GitHub Action. If you have 0.5.0 or later, the **Update** button in Crux's title bar installs this one. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.5.3)

- **[ZEUSXXIV/crux-action](https://github.com/ZEUSXXIV/crux-action).** On each pull request it starts a throwaway SQL Server on the runner, builds a database from the migrations on the branch being merged into, runs the pull request's new scripts and rolls them back. It comments with SQL Server's errors and the views, procedures, functions and triggers the change breaks, marks them on the diff's lines, and fails the check. Everything stays on the runner.
- **`crux check --sandbox`** does the same against any SQL Server that lets you create databases; `--summary`, `--label` and GitHub annotations for CI.
- Each release now includes **crux-linux-x64.tar.gz**, Crux's command line for Linux.
- **Fixed:** an error inside a view a script refreshes was placed on the wrong line.

## 0.5.2 — 20 November 2026

Private repositories, without the GitHub CLI: sign in to GitHub from Crux. If you have 0.5.0 or 0.5.1, the **Update** button in Crux's title bar installs this one. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.5.2)

- **Sign in to GitHub.** Models and keys → **Sign in to GitHub…** shows a code to enter at github.com/login/device. Crux signs in through its own GitHub App, so it reads only the repositories you choose (**Choose repositories…**), and only reads: code, pull requests and linked issues. A fine-grained token can be pasted instead.
- The login is saved encrypted for your Windows user and used to clone and update private repositories and read their pull requests, in the app and through MCP.
- When GitHub hides a repository, Crux says it needs a sign-in, or that it isn't one you chose, instead of leaving pull requests out.

## 0.5.1 — 20 November 2026

The chat checks its own SQL, plans before it writes, and shows query plans at production size. If you have 0.5.0, the **Update** button in Crux's title bar installs this one. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.5.1)

- **Checked fixes.** SQL the chat writes is checked before you see it: names your migrations don't have, errors SQL Server gives in the sandbox, and code a migration breaks go back to the model with the real columns. The answer shows the corrected script, marked "Corrected before it was shown".
- **Plan mode.** An **Ask | Plan** switch by the chat box. Describe a schema change and get a plan first: the steps, what each touches, risks and how to back out. **Generate migrations** writes one migration per step, checked and run together in order in the sandbox; **Save all as migrations** writes them with your repository's naming.
- **Plans at production size.** With a database connected, the sandbox's tables are given the real row counts inside the rolled-back run, and SQL Server's estimated plans show what a query would read, flag big scans, and say whether a new index is used.

## 0.5.0 — 20 November 2026

The first full release since 0.2.1, with everything from the 0.3 and 0.4 previews. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.5.0)

- **A sandbox that runs your scripts for real.** Crux builds a database of its own from your migrations (on LocalDB or a SQL Server you choose), runs each script you check in it and rolls it back. It reports SQL Server's errors, every view and procedure that no longer compiles, and the schema before and after. It is fenced: only Crux's own marked database, a user with no login, scripts that reach outside refused, every run rolled back.
- **Crux updates itself.** An **Update** button in the title bar installs a newer Crux and reopens it. This is the last version you install by hand.
- **From the previews:** PostgreSQL; quick look, history on hover, the status bar and "why did my query fail" in SSMS 22; checked queries and migrations in the chat; attached files; context and Compact.

## 0.4.3 (preview) — 19 November 2026

Crux on SSMS's status bar, and why a query failed. A preview: 0.2.1 stays the main download. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.4.3)

- **Crux on the status bar** follows what you select in a query (`Crux · Organization · 2017 · used by 45`); a click opens the quick look.
- **⚠ Crux: why?** When a query fails on a missing table or column, Crux says what happened to it: renamed (to what, in which script), dropped, in a migration not run here, or never there, with the nearest names. **Copy fixed query** and **Ask Crux to fix it**.
- **Queries the chat writes are checked** against the migrations: a table or column they don't have is flagged under the answer.
- A query window's own connection and database are used, including one picked from SSMS's drop-down.

## 0.4.2 (preview) — 19 November 2026

Crux in SSMS without opening the panel. A preview: 0.2.1 stays the main download. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.4.2)

- **Includes Crux's SSMS extension again.** The previews since 0.3.0 were built without it; install this one if you added Crux to SSMS.
- **Quick look:** Crux → Quick look in Object Explorer, or Ctrl+K, Ctrl+Q on a name in a query, opens a small card in SSMS's colours: type, when it was made and changed with its pull request, size, and what uses it.
- **History on hover** over names in a query, with table aliases and bare column names understood. Turn it off from the query editor's menu.
- **Use SSMS's connection:** with Windows sign-in, one click connects Crux to the database, read only, for sizes, `/usage` and `/drift`.
- **Fixed:** in a repository that moved or copied its migrations folder, scripts said they were written by the move. Crux now finds the commit that really wrote them.

## 0.4.1 (preview) — 18 November 2026

The chat writes and checks SQL, takes attached files, and handles long conversations. A preview: 0.2.1 stays the main download. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.4.1)

- **Scripts the model writes are checked.** Each query or migration is shown under the answer to copy; a migration is named your repository's way, with **Save as a migration…**, and Crux checks it as written. Nothing is run.
- **On PostgreSQL, a missing pair of double quotes is an error:** `Recipient` for a table created as `"Recipient"` would fail.
- **Attach text files** (scripts, logs, errors, query plans) with the paperclip, by dropping or by pasting. Attached scripts are checked before the model answers.
- **Context** in the side panel shows how much of the model's context a chat uses, with a limit per model. Long chats leave out old lookups past 80%, and Claude's requests are cached.
- **Compact**, or `/compact`, summarises the chat so far and carries on from the summary.
- **`/deployed` on PostgreSQL** lists scripts not run yet, and failed and rolled-back runs.
- A tidier side panel.

## 0.4.0 (preview) — 18 November 2026

Crux connects to a running PostgreSQL database. A preview: 0.2.1 stays the main download. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.4.0)

- **Connect a PostgreSQL database** with host, port, user, password and SSL mode, or a `postgresql://` address. Read only, and any user that can connect is enough.
- **`/drift`** compares it with its migrations, allowing for how PostgreSQL rewrites types, defaults, index expressions and views. Documenso, Mattermost and Conductor, built from their migrations, show no differences.
- **`/deployed`** from Flyway's, Prisma's or golang-migrate's history table, and **`/usage`** from PostgreSQL's statistics and `pg_stat_statements`, with the quietest hours once Crux has a week of hourly readings.
- **Lock and rewrite warnings for PostgreSQL** in `/pr` and Check this script, sized against your tables: `CONCURRENTLY`, type changes, defaults, `SET NOT NULL`, `NOT VALID`, `lock_timeout`.
- **A Documenso demo database** for PostgreSQL in [demo-database](demo-database).
- `crux report /drift` (or any report) prints one report from the command line, without a model.

## 0.3.1 (preview) — 18 November 2026

PostgreSQL support checked against real databases. A preview: 0.2.1 stays the main download. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.3.1)

- **Matches real PostgreSQL databases.** Documenso's, Mattermost's and Conductor's migrations were run on PostgreSQL 17.7: every table, column, type, nullability, index and foreign key Crux works out now matches the database.
- **Fixed on the way:** `IF NOT EXISTS` does nothing when the object is there; unnamed keys and indexes get PostgreSQL's own names; primary key columns are NOT NULL; `DEFAULT NULL` is no default.
- **A tag for each database's kind**, **MSSQL** or **PG**, in the sidebar and at the top of a chat.

## 0.3.0 (preview) — 18 November 2026

Crux reads PostgreSQL migrations. A preview: 0.2.1 stays the main download. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.3.0)

- **PostgreSQL migrations, read with PostgreSQL's own parser.** Why and when, `/impact` (including PL/pgSQL functions and triggers), pull request and script checks, the reports and MCP all work as for SQL Server. Checked against more than 1,000 real migrations without a parse error.
- **Flyway, Prisma and golang-migrate layouts**, plus `COMMENT ON` descriptions, `DO` blocks and `SET search_path`.
- **Crux works out whether a repository is SQL Server or PostgreSQL**, says which on the database's page, and lets you change it.
- Not yet: connecting to a running PostgreSQL database (`/drift`, `/usage`, sizes).

## 0.2.1 — 17 November 2026

A fix for Crux in SSMS 22; update if you added Crux to SSMS with 0.2.0. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.2.1)

- **Works on every SSMS 22 update.** 0.2.0's SSMS extension was tied to the exact SSMS build it was made with, so on newer SSMS 22 releases its menu could not load. It now uses whatever SSMS is installed.
- **Can no longer take SSMS down.** If something gets in Crux's way, that Crux feature switches off and the reason goes to `%LOCALAPPDATA%\Crux\ssms.log`, while SSMS carries on.

## 0.2.0 — 17 November 2026

Crux comes to the tools you already work in. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.2.0)

**Crux in SSMS 22**
- Right-click a table, column, view, procedure or function in Object Explorer: **Crux → Why does this exist? / What depends on it? / How is it used?**
- Right-click in a query window: **Crux: Check this script** shows what a script would break before you run it, such as procedures still using a column it drops, risky column changes, and statements that would lock a big table, with the quietest time to run them. Nothing is run.
- Answers open in a docked Crux panel that follows SSMS's theme. Crux works out which of your databases the connection is, and asks once when it can't tell.
- Setup offers **Add Crux to SSMS 22**.

**Crux in AI tools (MCP)**
- Claude Code, Claude Desktop, VS Code and Cursor can use Crux as an MCP server (`Crux.exe mcp`); **Settings → Use Crux in AI tools** shows the setup.
- Read-only tools with links to every source, including `check_script` for checking a migration an agent wrote. A prompt for every report. Crux picks the database from your project, the one you last opened, or the table you named.

**Better pull request checks**
- A connected database is compared with the base branch as it is now, so changes deployed after a branch started, or a script merged under another name, aren't reported as hand changes. Index warnings name only the index that changed.

**One place for your data**
- Data now lives in `C:\Users\<you>\.crux`, the same however Crux is started. Earlier data is brought over automatically.

## 0.1.0 — 16 November 2026

The first public build: the Crux desktop app, with chats per database, ready-made reports (`/explain`, `/impact`, `/pr`, `/drift`, `/usage` and more), a guided tour, Markdown pull requests and commits, a built-in terminal and file viewer, and an installer. [Download](https://github.com/ZEUSXXIV/crux-downloads/releases/tag/v0.1.0)
