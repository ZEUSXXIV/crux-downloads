# Crux for Claude

Claude writes application code and migrations well. What it can't see is the database itself: production is out of
reach, the history is hundreds of scripts, and the team's habits are written down nowhere. So each session it either
spends many steps finding these out again, or guesses.

Crux already knows them. With Crux, Claude asks before it writes, writes the migration the way the repository's
developers would, and has each script tried in Crux's sandbox before it says it is done.

Crux writes no code. It never changes a real database, and it reads metadata only, never rows. The one thing it writes
is a new database's first scripts, into a folder you name.

## What it looks like

```
> drop Device.PushToken, the app no longer uses it
  ⎿ crux · plan_change Device.PushToken     4 procedures and 1 view use it · added 2017 in the initial setup [M1]
  ⎿ crux · prepare_migration                 next file: util/Migrator/DbScripts/2026-12-14_00_DropDevicePushToken.sql
  ⎿ Write 2026-12-14_00_DropDevicePushToken.sql
  ⎿ crux (hook) ✗ Device_Create still inserts PushToken, so it no longer compiles after the script runs
  ⎿ Update … (Claude changes the procedures in the same script)
  ⎿ crux (hook) ✓ no problems · ran in the sandbox and rolled back
```

## Setting it up

Crux's Setup offers it: under **Add Crux to**, tick **Claude Desktop** and **Claude Code** (each is shown only when
it is on the computer). Setup adds Crux to Claude Desktop's settings and installs the plugin in Claude Code, with
the path of the installed Crux filled in. Untick them and run Setup again, or uninstall Crux, and they are taken out
again.

## Claude Code: the plugin

Without Setup, install it once:

```
claude plugin marketplace add ZEUSXXIV/crux-downloads
claude plugin install crux@crux
```

The plugin finds Crux on its own, so its **Crux program** option can stay empty:

- **Windows:** the installed Crux app, or `crux` on the PATH. Hooks need Crux 0.11.0 or later; with an older app they
  do nothing and say to update it.
- **Linux and macOS**, including Claude Code in WSL, in a container or in the cloud: `crux` on the PATH, or else the
  plugin downloads Crux's command line for its own version from this repository's releases the first time it starts.
  It checks the download against the release's SHA-256 and keeps it in the plugin's data folder. It needs `curl` or
  `wget` and `tar`.

Set the option (`claude plugin configure crux@crux`) only to use another Crux program.

The plugin brings four things:

- **Crux's tools.** These are the same tools as Crux's other AI tools (Settings → AI tools in the app), plus three for changing the database:

  | Tool | When Claude uses it |
  |---|---|
  | `plan_change` | Before writing anything. For each table, column, view or procedure the change touches, it shows what it is, what depends on it, how production uses it and when it's quiet, why it exists (with sources), and the risks of the change. |
  | `prepare_migration` | Before creating the file. It gives the exact path and name the next migration needs, the repository's habits (guards, brackets, batches, naming), and a short recent script to copy the shape of. It writes nothing. |
  | `try_migration` | After writing. It reads every new or changed migration (uncommitted ones too) against the history, runs the new ones in the sandbox and rolls them back. It also says where a view or procedure the change does not edit gives different results after it (preview). With `rehearse`, it also times them on made-up rows shaped like production's. It says what CI will say about the branch. |

- **A skill** that teaches Claude the loop: plan, prepare, write, try, fix, try again. It also tells Claude never to drop
  or rename anything without `plan_change` first.
- **Two slash commands**: `/crux:plan-change <change>` and `/crux:check`.
- **Hooks**, which run without Claude being asked:
  - *When a session starts* in a repository with migrations, Crux tells Claude where they are, the next file name, the
    style, and whether a sandbox and production facts are there. It says nothing elsewhere.
  - *When Claude edits a migration*, Crux reads it against the history within a few seconds. Problems go straight back
    to Claude, so it fixes them in the next step.
  - *Before Claude finishes*, if migrations were written in the session and a sandbox is set up, Crux runs them in it.
    If they fail, Claude keeps working. Crux asks only once for each version of the files, so it never loops.
    Turn on **Rehearse before finishing** in the plugin's settings to time them on rows like production's too. That
    adds a minute or more.

Turn on **Check application code (preview)** in the plugin's settings (`claude plugin configure crux@crux`) for Crux to
read the repository's C# too. It is off by default, Claude cannot turn it on, and it needs Crux 0.15.0 and SQL Server
migrations. `plan_change` then lists the C# that calls the procedures a change touches, and `try_migration` and the
hooks report each call the script breaks at its C# line, such as a dropped procedure, or a parameter removed or added.

**What a change does to results (preview).** `try_migration` runs the views and read-only procedures a change reaches on
the same rows, before it and after it, and Claude tells you which ones differ. It uses the rows your sandbox has, or rows
Crux makes up when Claude asks for them, never a real database's. It is for SQL Server and needs Crux 0.16.0. On Windows
the plugin uses the Crux app, so update the app to get it.

Only want the tools, without the hooks?

```
claude mcp add crux --scope user -- "%LOCALAPPDATA%\Programs\Crux\Crux.exe" mcp
```

## Claude Desktop and VS Code: views

In hosts that can show them (Claude Desktop, VS Code's Copilot Chat and others that support MCP Apps), two of the
tools come with a view inside the conversation:

- **Before a change** (`plan_change`): each object's size, what reads and writes it, its quiet hours as bars, its
  risks, its keys and unread columns, and links to its relationships and history.
- **Trying the migrations** (`try_migration`): the verdict, each problem with its file and line and an **Ask Claude to
  fix** button, what the sandbox changed, any code that no longer compiles (grouped by error), the rehearsal's times,
  and **Run again**.

Everywhere else, including Claude Code's terminal, the same answer comes as text.

To add Crux to Claude Desktop without Setup, open **Use Crux in AI tools** in the Crux app, choose **Claude
Desktop**, then **Add to Claude Desktop**. Crux shows exactly what it will write first. It adds only its own entry, keeps every other setting,
and saves the file as it was as `claude_desktop_config.json.bak`. Restart Claude Desktop afterwards.

## The sandbox

`try_migration` and the hook before Claude finishes need a sandbox: a database on a SQL Server that Crux builds from
the migrations and owns. Each script runs inside a transaction that is always rolled back.

- **On Windows with LocalDB** (it comes with Visual Studio and SQL Server Express), there is nothing to set up. Crux
  makes one on LocalDB named after the repository's folder, such as `crux_sandbox_shop_1a2b3c_ai`, for SQL Server
  repositories.
- **A sandbox set up in the app** (Settings → Databases → Sandbox) is used instead. AI tools get their own copy beside
  it, with `_ai` after its name, so they never rebuild the app's.
- **Anywhere else**, such as Linux, macOS or the cloud, set `CRUX_SANDBOX` to a SQL Server connection string. For
  example, put it in Claude Code's settings:

  ```json
  { "env": { "CRUX_SANDBOX": "Server=localhost,1433;User Id=sa;Password=...;TrustServerCertificate=true" } }
  ```

  The server can be SQL Server in Docker (`mcr.microsoft.com/mssql/server`). Crux makes and owns its own database on
  it; it never touches the others.
- `CRUX_SANDBOX=off` turns the sandbox off.

**It is ready before Claude needs it.** When a session starts, Crux builds the sandbox in the background (or brings it
up to date) from the migrations as they are on the branch's base. On a repository with 554 migrations that takes about
15 seconds the first time, and later `try_migration` calls take a second or two. Crux also keeps LocalDB from stopping
while the session is open, since LocalDB stops itself after a few idle minutes and can take minutes to start again.

Without a sandbox, Claude still gets everything else, and `try_migration` still reads the scripts against the history.

## Serial key

From 1 April 2027 Crux needs a serial key. On Windows, the plugin uses the key entered in the Crux app (Settings →
About). On Linux and macOS, put it in Claude Code's settings:

```json
{ "env": { "CRUX_LICENSE": "CRUX-…" } }
```

Without one, from that day, Claude's calls to Crux answer that a key is needed, and the hooks do nothing.

## Production facts without production

If the repository has a committed `crux-production.json` snapshot (made with `crux snapshot`), Crux uses
it for sizes, usage, quiet hours and rehearsals when no connection is set up. These are the same facts CI uses, and
nobody needs a way into production.

## What Crux never does

- Change your code or migrations. Claude writes them; Crux reads them. Only when asked to save a new database does it
  write files, into the folder you name.
- Change a real database. The only database it writes to is the sandbox it built, and every script there is rolled
  back.
- Read rows. Crux reads names, definitions, sizes and usage counts. Query text and plans never leave Crux.
- Need a model key. Claude's own model writes the answers; Crux gives it facts with sources.
