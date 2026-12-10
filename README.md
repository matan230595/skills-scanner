<div align="center">

# Skills Scanner

**See every AI skill, MCP server and agent on your Windows PC, in one place.**

Then connect them to the tools you use, with a preview and your approval before anything is written.

[**Download for Windows**](../../releases/latest) · Free · Windows 10 / 11 (x64) · English and Hebrew

![The Skills Scanner dashboard](screenshots/dashboard.webp)

</div>

---

## Why

If you use more than one AI coding tool, your setup is spread across dozens of hidden folders: skills in `.claude\skills`, `.cursor\skills` and `.agents\skills`, MCP servers in five different JSON formats, agents, API keys in `.env` files, plugin caches. Nobody remembers what is installed where, which copy is the current one, or which tool actually sees a skill.

Skills Scanner reads all of it, shows it in one searchable list, and tells you what each item is and where it is connected. It never changes anything unless you ask, and it never reads the values of your secrets.

## What it finds

| Category | Examples |
|---|---|
| **Skills** | `SKILL.md` folders in every agent's skill folder, plugin caches, and folders you add |
| **MCP servers** | Every server in every config file (Claude Desktop, Claude Code, Cursor, VS Code, Windsurf…) |
| **Agents** | Agent definitions of Claude Code, Cursor, Continue, CodeBuddy and opencode, and `AGENT.md` files |
| **Connections** | `.env` files and key files. **Names only**: values are never read or shown |
| **Dev tools** | CLIs on your PATH (node, python, git, docker…), global npm packages and NVM. Versions are read from the files; nothing is run |
| **AI settings** | Settings folders of Claude, Cursor, Copilot, ChatGPT, opencode, Cline and Continue, and AI config files |

**22 tools are recognized:** Claude Code, Claude Desktop, Cursor, VS Code, Windsurf, Gemini CLI, Codex, opencode, Continue, Cline, Roo, Kilo Code, CodeBuddy, Augment, Factory, Junie, Kiro, Trae, Qoder, Qwen, Lingma and Grok.

## A tour

### Explorer: find anything in a second

Search every item by name, path or type. Typos are forgiven (`github-helpr` finds `github-helper`). Filter by category or favorites, move with the keyboard, and press Enter for details.

![Explorer](screenshots/explorer.webp)

### Details: what it is and where it is connected

Each item says what it is, which tool it belongs to, how it is used, and which agents can see it. MCP config files list their servers, with a **Test connection** button.

![Item details](screenshots/drawer.webp)

### Hub: connect skills and MCP servers to your agents

A matrix of skills × agents. Connect a skill to Cursor, share an MCP server with Claude Code and Windsurf, or install a skill from a folder or a zip file (it is scanned for risky content first).

Every change works the same safe way:

1. **Plan.** You see exactly what will be created or changed, and the number of files that will be deleted (normally 0).
2. **Approve.** You tick "I have read the preview" and confirm in a Windows dialog.
3. **Journal.** Every change is recorded, with a backup of anything it touched.
4. **Undo.** One click restores the exact previous state.

Nothing is ever written by a scheduled scan or in the background.

![Hub: a plan waiting for approval](screenshots/hub.webp)

### Health: is everything working?

Real checks, not guesses: the database, the scanned folders, WebView2, start with Windows, recent errors, and **exposed secrets** (a key file inside a git project that does not ignore it, for example). Where a fix is safe, it is one click.

![Health](screenshots/health.webp)

### Export: one report to keep or send

A single self-contained HTML file that opens in any browser, with no internet needed. Your Windows user name is removed from paths by default, and secrets are never included.

![Export](screenshots/export.webp)

### Keyboard first

`Ctrl+K` opens a command palette for every action and item. `/` searches, `G` then `D`/`E`/`H`/`S`/`X` moves between screens.

![Command palette](screenshots/palette.webp)

## Examples

- **"Which of my tools can actually use the `pdf` skill?"** Search `pdf` in the Explorer and open it: the details list every agent that sees it.
- **"I installed a skill in Claude Code, and now I want it in Cursor too."** Hub → find the skill → Cursor → review the plan → approve. It is linked, not copied, so there is one copy to keep up to date.
- **"Is my GitHub MCP server still working?"** Open its config file in the Explorer and click **Test connection** next to the server. You get a yes or no, the server's name and version, and how many tools it offers.
- **"What changed since yesterday?"** The dashboard shows what was added, removed or changed since the previous scan.
- **"Did I leave an API key somewhere it shouldn't be?"** Health → Exposed secrets.
- **"Send my setup to a colleague."** Export → HTML report, with your user name removed from paths.

## Privacy

- **Read-only by default.** It writes only when you approve a plan in the Hub, and every write can be undone.
- **Secret values are never read or shown.** For `.env` and key files, only the names of the variables are listed.
- **Your data stays on your computer.** No account and no telemetry.
- **The app goes online only when you click:**
  - **Check for updates** (Settings → About and updates) asks GitHub for the latest version number. It sends nothing about you.
  - **Test connection** contacts one MCP server you chose.

## Download and install

1. Download `SkillsScanner-Setup-<version>-x64.exe` from [**Releases**](../../releases/latest).
2. Double-click it in File Explorer. No admin rights are needed; it installs for the current user only.

### "Windows protected your PC"

The installer is not code-signed, so Microsoft SmartScreen warns about it the first time. Click **More info**, then **Run anyway**.

To make sure the file is the one published here, compare its SHA-256 with `SHA256SUMS.txt` in the same release:

```powershell
Get-FileHash .\SkillsScanner-Setup-*-x64.exe -Algorithm SHA256
```

### Updating

Settings → About and updates → **Check for updates**. If there is a new version, **Open the download page**, download it and run it. It installs over the current version and keeps your data and settings.

### Removing

Windows Settings → Apps → Skills Scanner → Uninstall. The app, its shortcuts and its registry entries are removed.
Your data (`%LOCALAPPDATA%\SkillsScanner\`) is kept, so a later install picks up where you left off. Delete that folder to remove it too.

Quiet install for scripts: `SkillsScanner-Setup-<version>-x64.exe --quiet [--no-startup] [--no-desktop]`

## Requirements

- Windows 10 or 11, 64-bit
- Microsoft Edge WebView2 Runtime. It comes with Windows 11; if it is missing, the app offers Microsoft's official download page.
- About 125 MB of disk space. A typical scan uses up to ~200 MB of memory; at rest the app sits in the tray at 25-55 MB.

## Questions

**Does it change my config files?** Only when you approve a plan in the Hub. Scans only read.

**Does it work without the internet?** Yes, completely. The internet is used only for the two buttons above.

**Why is the installer 120 MB?** It includes the .NET runtime, so nothing else needs to be installed.

**Where is the source code?** It is not published. The app is free to use under the terms in `LICENSE.txt`.

**I found a bug.** Open an [issue](../../issues) with what you did and what you expected. Please don't attach scan reports or paths you'd rather keep private.

## Terms

Free to use. See the terms of use ([`LICENSE.txt`](LICENSE.txt)) and the third-party notices ([`THIRD-PARTY-NOTICES.txt`](THIRD-PARTY-NOTICES.txt)). Both are also in the install folder, under `ui\legal`.

Copyright (c) 2026 Matan Elkayam.

---

<div dir="rtl">

## בעברית

**Skills Scanner** מראה במקום אחד את כל הסקילים, שרתי ה-MCP והסוכנים של כלי ה-AI במחשב Windows. הוא מראה מה מותקן, מה כל פריט עושה ולאילו כלים הוא מחובר. אפשר גם לחבר סקילים ושרתי MCP לסוכנים, תמיד עם תצוגה מקדימה ואישור שלכם לפני כל שינוי, ועם ביטול בלחיצה.

![לוח הבקרה בעברית](screenshots/dashboard-he.webp)

- **הורדה:** מ-[**Releases**](../../releases/latest). התקנה בלחיצה כפולה, בלי הרשאות מנהל.
- **אזהרת SmartScreen:** קובץ ההתקנה לא חתום, ולכן Windows מזהיר בפעם הראשונה. כדי להמשיך: "מידע נוסף" ← "הפעל בכל זאת". אפשר לוודא שהקובץ הוא הקובץ שפורסם כאן לפי `SHA256SUMS.txt`.
- **פרטיות:**
  - ערכי סודות לא נקראים אף פעם.
  - אין טלמטריה.
  - האפליקציה פונה לרשת רק כשלוחצים על "בדיקת עדכונים" או על "בדוק חיבור".
- **שפה:** עברית או אנגלית, בהגדרות ← שפה. ברירת המחדל לפי שפת Windows.
- **עדכון:** הגדרות ← אודות ועדכונים ← בדיקת עדכונים.

</div>
