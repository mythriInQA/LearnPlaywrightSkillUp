# Keyboard Shortcuts

## Windows General Shortcuts
- `Win + D` — Show desktop (toggle)
- `Win + E` — Open File Explorer
- `Win + I` — Open Settings
- `Win + L` — Lock PC
- `Win + S` — Search
- `Win + V` — Clipboard history
- `Win + .` — Emoji picker
- `Win + Tab` — Task View
- `Win + left/right arrow` — Snap window
- `Win + up/down arrow` — Maximize / restore / minimize
- `Win + Shift + S` — Snipping Tool (screenshot)
- `Alt + Tab` — Switch between open apps
- `Alt + F4` — Close active window
- `Ctrl + Shift + Esc` — Task Manager
- `Ctrl + C` / `Ctrl + V` / `Ctrl + X` — Copy / Paste / Cut
- `Ctrl + Z` / `Ctrl + Y` — Undo / Redo
- `Ctrl + A` — Select all
- `Ctrl + Shift + N` — New folder (in File Explorer)
- `F2` — Rename selected item
- `F5` — Refresh
- `Del` — Delete (Recycle Bin)
- `Shift + Del` — Permanent delete

## Browser Shortcuts (Chrome / Edge)
- `Ctrl + T` — New tab
- `Ctrl + W` — Close tab
- `Ctrl + Shift + T` — Reopen last closed tab
- `Ctrl + Tab` / `Ctrl + Shift + Tab` — Next / previous tab
- `Ctrl + L` — Focus address bar
- `Ctrl + Shift + N` — New Incognito / InPrivate window
- `Ctrl + J` — Downloads
- `Ctrl + H` — History
- `Ctrl + D` — Bookmark page
- `Ctrl + Shift + Del` — Clear browsing data
- `Ctrl + R` / `F5` — Refresh
- `Ctrl + Shift + R` — Hard refresh (bypass cache)
- `F11` — Full screen (toggle)
- `Ctrl + +` / `Ctrl + -` — Zoom in / out
- `Ctrl + 0` — Reset zoom
- `Ctrl + F` — Find on page
- `Ctrl + P` — Print
- `Ctrl + S` — Save page

### Browser DevTools Shortcuts
- `F12` or `Ctrl + Shift + I` — Open DevTools
- `Ctrl + Shift + C` — Inspect element (inspect mode)
- `Ctrl + Shift + J` — Console panel
- `Ctrl + [` / `Ctrl + ]` — Previous / next panel
- `F8` — Pause / resume script execution
- `F10` — Step over next function call
- `F11` — Step into next function call
- `Ctrl + /` — Toggle comment in Console/Sources
- `Ctrl + L` — Clear Console
- `Ctrl + \` — Toggle drawer (Console within other panels)
- `Ctrl + Shift + F` — Search across all sources

## VS Code Shortcuts
### Navigation & Editing
- `Ctrl + ,` — Search files/symbols (Navigate To)
- `F12` — Go to Definition
- `Ctrl + F12` — Go to Declaration
- `Ctrl + -` / `Ctrl + Shift + -` — Navigate backward/forward
- `Ctrl + K, Ctrl + I` — Quick Info
- `F9` — Toggle breakpoint
- `F5` — Start debugging
- `Ctrl + Shift + F5` — Restart debugging
- `Shift + Alt + Enter` — Toggle full-screen

### Code generation & refactoring
- `Ctrl + .` (or `Alt + Enter`) — Quick Actions / lightbulb menu
- `Ctrl + R, Ctrl + R` — Rename symbol
- `Ctrl + R, Ctrl + M` — Extract method
- `Ctrl + K, Ctrl + D` — Format document
- `Ctrl + K, Ctrl + F` — Format selection
- `Ctrl + K, Ctrl + C` — Comment selection
- `Ctrl + K, Ctrl + U` — Uncomment selection

### Selection & multi-caret
- `Shift + Alt + .` — Add next matching caret
- `Shift + Alt + ]` — Select block (expand)
- `Shift + Alt + [` — Select block (shrink)
- `Ctrl + Shift + }` — Match brace / bracket
- `Ctrl + D` — Duplicate line (requires Productivity Power Tools)
- `Alt + Shift + arrow` — Move line up/down (requires Productivity Power Tools)

### Find & replace
- `Ctrl + F` — Find
- `Ctrl + H` — Replace
- `Ctrl + Shift + F` — Find in files
- `Ctrl + Shift + H` — Replace in files

### Window management
- `Ctrl + Tab` — Switch between open files
- `Ctrl + Alt + L` — Open Solution Explorer
- `Ctrl + \, Ctrl + E` — Solution Explorer focus
- `Ctrl + \, Ctrl + M` — Toggle tab group vertical/horizontal
- `Ctrl + W, Ctrl + W` — Close current tab
- `Ctrl + F6` — Next tab

## Playwright-Specific Shortcuts

### Playwright Test Runner (CLI)
- `npx playwright test` — Run all tests
- `npx playwright test --headed` — Run with browser visible
- `npx playwright test --ui` — Run in UI mode
- `npx playwright test --debug` — Run with debugger (Step-Through mode)
- `npx playwright test --project=chromium` — Run specific browser
- `npx playwright test --grep "smoke"` — Run tests matching pattern
- `npx playwright test tests/foo.spec.ts` — Run specific file
- `npx playwright codegen` — Open code generator (record actions)
- `npx playwright show-report` — View HTML report
- `npx playwright test --trace on` — Run with trace capture

### UI Mode Keyboard Shortcuts
- `F5` — Rerun tests
- `F6` — Step to next action
- `F8` — Resume
- `Ctrl + F` — Search tests

### In-Code Helpers
- `await page.pause()` — Pause execution (opens Playwright Inspector)
- `await page.screenshot()` — Take screenshot
- `await page.video()` — Record video

### Common Playwright Actions
- `page.locator('selector').click()` — Click element
- `page.locator('selector').fill('text')` — Fill input
- `page.locator('selector').press('Enter')` — Press key
- `page.goto('url')` — Navigate to URL
- `page.waitForSelector('selector')` — Wait for element
- `expect(page.locator('selector')).toBeVisible()` — Assert visibility
- `page.getByRole('button', { name: 'Submit' })` — Accessible locator
- `page.getByText('Hello')` — Text locator
- `page.getByPlaceholder('Enter name')` — Placeholder locator
