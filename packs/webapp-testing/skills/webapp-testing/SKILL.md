---
name: webapp-testing
description:
  Tests a local web app in a real browser through the Playwright MCP server.
  Starts the app, reads the rendered page, clicks and types, and checks the
  result, the console and screenshots. Use to check that a web interface works,
  to debug its behavior in the browser, or to capture screenshots or browser
  logs.
license: Apache-2.0
---

# Web app testing

_Changed from `skills/webapp-testing` in github.com/anthropics/skills, under the
Apache License 2.0; the license text installs with this pack._

Drive a real browser with the tools of the `playwright` MCP server that this
pack configures, such as `browser_navigate`, `browser_snapshot` and
`browser_click`. Your agent may show them with a prefix.

## Set up once

The server runs from the project's own dependencies, so nothing is downloaded
when a session starts. When its tools are missing from your session:

1. Check the root package manifest for `@playwright/mcp`. If it is missing, ask
   the user before you add a dependency. Then add `@playwright/mcp` at the exact
   version `0.0.88` to the root manifest's dev dependencies, with the project's
   package manager (`stack.packageManager`).
2. Tell the user the agent loads MCP servers when a session starts, so the tools
   appear after a restart. Stop here until then.
3. If the server reports a missing browser, follow the install step its error
   message names. Ask the user first when it installs software system-wide.

## Choose the approach

```
What are you testing?
├─ A static HTML file
│    Read the file to find the elements, then serve its folder with a local
│    static file server and open that URL. The server blocks file:// URLs.
└─ A dynamic web app
     Is it already running?
     ├─ No  → start it (below), then continue with "Yes".
     └─ Yes → look first, then act (below).
```

## Start the app

- Start the dev server with the dev command (`commands.dev`), as a background
  process you can stop later. If the fact is missing, ask the user how to start
  the app.
- Read the server's output for the URL and port, and wait until the URL answers
  before you open it.
- When the app needs several servers, such as an API and a front end, start each
  one and wait for each.
- Stop every server you started when you are done. Leave alone a server that was
  already running.

## Look first, then act

1. **Open the page** with `browser_navigate`.
2. **Wait for it to settle.** Pages that render in the browser keep loading
   after navigation. Wait for the text or element you expect with
   `browser_wait_for` before you read the page; reading too early is the most
   common mistake.
3. **Read the page** with `browser_snapshot`. It returns the accessibility tree
   with a reference for each element, and costs less than a screenshot. Take a
   screenshot with `browser_take_screenshot` when the check is visual: layout,
   color, overlap.
4. **Act on the references** from the snapshot: `browser_click`, `browser_type`,
   `browser_fill_form`, `browser_select_option`, `browser_press_key`.
5. **Check the result.** Take a new snapshot after each action that changes the
   page; old references can be stale. Compare what the page shows with what it
   should show.

## What to check

- **The console.** Read `browser_console_messages` after loading and after each
  important action. An error or warning there is a finding even when the page
  looks right.
- **The network.** Use `browser_network_requests` when data is missing or wrong,
  to see failed or unexpected requests.
- **Each state.** Loading, empty, error and filled; a narrow window with
  `browser_resize`; and the keyboard alone with `browser_press_key`.
- **Accessible names.** Find elements by role and visible text, as a user does.
  An element you cannot find that way is often a finding in itself.

## Make it last

A check in the browser proves the app works today. When the project has a
browser test suite, turn the steps you took into a test there, using roles and
text rather than CSS selectors, and run it with the test command
(`commands.test`).

## Finish

- Close the browser with `browser_close` and stop the servers you started.
- Report what you checked, what passed, what failed with the steps to reproduce
  it, and the console errors you saw. Name any screenshot files you saved.
