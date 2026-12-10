# Skills Scanner

A Windows app that maps the AI setup on your computer: skills, MCP servers, agents, connections, dev tools and AI settings, across Claude Code, Claude Desktop, Cursor, Gemini, opencode and more. It shows what is installed, what it does, what it is connected to and whether it works. It can also connect skills and MCP servers to your agents, always with a preview and your approval before anything is written.

**Read-only by default · secret values are never read or shown · no telemetry, no network.** The one exception is "Test connection" for an MCP server, and only when you click it.

The interface is in English or Hebrew (Settings → Language; automatic follows Windows).

## Download

Get the latest installer from **[Releases](../../releases/latest)**: `SkillsScanner-Setup-<version>-x64.exe`.

### "Windows protected your PC"

The installer is not code-signed, so Microsoft SmartScreen warns about it the first time. To go on: **More info → Run anyway**.

To check that the file is the one published here, compare its SHA-256 with `SHA256SUMS.txt` in the same release:

```powershell
Get-FileHash .\SkillsScanner-Setup-1.0.39-x64.exe -Algorithm SHA256
```

## Install

1. Double-click the installer in File Explorer. No admin rights needed; it installs for the current user only.
2. To remove it: Windows Settings → Apps → Skills Scanner. Nothing is left behind.

Quiet install: `SkillsScanner-Setup-<version>-x64.exe --quiet [--no-startup] [--no-desktop]`

**Needs:** Windows 10 or 11 (x64) and the Microsoft Edge WebView2 Runtime, which comes with Windows 11. If it is missing, the app offers Microsoft's official download page.

## Where things are

| What | Where |
|---|---|
| The app | `%LOCALAPPDATA%\Programs\SkillsScanner\` |
| Your data (database, settings, change journal, backups) | `%LOCALAPPDATA%\SkillsScanner\` |

Your scan data stays on your computer. Nothing is uploaded.

## Terms

Free to use. The source code is not published. See the terms of use (`LICENSE.txt`) and the third-party notices (`THIRD-PARTY-NOTICES.txt`), which are also in the install folder, under `ui\legal`.

Copyright (c) 2026 Matan Elkayam.

---

<div dir="rtl">

## בעברית

Skills Scanner היא אפליקציית Windows שממפה את סביבת ה-AI במחשב: סקילים, שרתי MCP, סוכנים, חיבורים, כלי פיתוח והגדרות AI. היא מראה מה מותקן, מה זה עושה ולאן זה מחובר. היא גם מחברת סקילים ושרתי MCP לסוכנים, תמיד עם תצוגה מקדימה ואישור שלך לפני כל כתיבה.

**הורדה:** מ-**[Releases](../../releases/latest)**.

**אזהרת SmartScreen:** קובץ ההתקנה לא חתום, ולכן Windows מזהיר בפעם הראשונה. כדי להמשיך: "מידע נוסף" ← "הפעל בכל זאת". אפשר לוודא שהקובץ הוא הקובץ שפורסם כאן לפי `SHA256SUMS.txt`.

**התקנה:** לחיצה כפולה מסייר הקבצים, בלי הרשאות מנהל. הסרה: הגדרות Windows ← אפליקציות.

הממשק בעברית או באנגלית (הגדרות ← שפה).

</div>
