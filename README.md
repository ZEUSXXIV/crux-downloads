# Crux — downloads

This repository only hosts the **public installers** for Crux, the desktop app that explains why and when each table and column in your SQL Server database (or PostgreSQL) came to be, citing the migrations, commits and pull requests behind every answer.

**Download:** [`CruxSetup.exe`](../../releases/latest/download/CruxSetup.exe) for Windows (x64). This link always fetches the newest full release. Older versions, previews and any Arm64 builds are on the [releases page](../../releases).

What's in each version: [CHANGELOG.md](CHANGELOG.md).

**See what Crux does:** [the Crux deck online](https://zeusxxiv.github.io/crux-downloads/deck/), 17 slides on the problems it solves, what Crux does and where, the sandbox, checked fixes, Plan mode and query plans at production size, and how it is built. Use the arrow keys, or **Present** (P) for a presenter view with speaker notes. The [previous deck](https://zeusxxiv.github.io/crux-downloads/deck-2026-11-18/) from 18 November is kept, with its [PowerPoint](../../raw/main/deck-2026-11-18/Crux-deck.pptx) and [PDF](../../raw/main/deck-2026-11-18/Crux-deck.pdf).

**Try it with a real database:** [demo-database](demo-database) builds Bitwarden's schema from its ~550 migration scripts on SQL Server LocalDB, or Documenso's from its 169 migrations on PostgreSQL, ready for Crux to connect to.

Crux works in its own window, and also:

- **In SSMS 22:** right-click a table or column in Object Explorer to ask why it exists, or right-click a query to check what it would break before you run it. Setup offers to add it.
- **In Claude:** Claude plans each database change with Crux, writes the migration in your repository's style, and has Crux try it in its sandbox before it finishes. Setup adds Crux to Claude Desktop, and its plugin to Claude Code; or install the plugin yourself:

  ```
  claude plugin marketplace add ZEUSXXIV/crux-downloads
  claude plugin install crux@crux
  ```

  See [Crux for Claude](claude-plugin/README.md).
- **In other AI tools:** VS Code and Cursor can use Crux as an MCP server too. The app's **Settings → AI tools** shows how.

Crux's source is kept private; installers are published here as GitHub releases.

## Installing

Run the installer. Crux installs for your Windows user only, so it needs no administrator rights, and adds itself to the Start menu and to **Installed apps**, where you can uninstall it. Under **Add Crux to**, choose where else it goes: the desktop, and SSMS 22, Claude Desktop and Claude Code when you have them. Adding Crux to SSMS asks for Windows' permission once, because SSMS only loads extensions from its own folder under Program Files.

The app is not signed yet, so if Windows SmartScreen warns, choose **More info**, then **Run anyway**. Crux needs [Git](https://git-scm.com/download/win) and the Microsoft Edge WebView2 Runtime, which Windows 11 and recent Windows 10 already have.

## Licence

Crux is proprietary software: free to use while it is a preview, under the [Crux End-User Licence Agreement](EULA.md), which Setup asks you to accept. It may not be redistributed, resold, decompiled or used to build a competing product. See [LICENSE](LICENSE). The open-source components Crux includes, and their licences, are listed in [THIRD-PARTY-NOTICES.txt](THIRD-PARTY-NOTICES.txt).

Copyright © 2026 ZEUSXXIV. All rights reserved.
