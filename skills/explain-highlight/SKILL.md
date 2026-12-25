---
name: explain-highlight
description: Turn the assistant's output into a readable website served on localhost and open it for the user. Use when the user says "site" as a standalone instruction or shorthand for presenting the current or requested output, or explicitly asks to open an answer or report in a locally hosted site. Ordinary discussion of websites and requests involving a remote site use their own workflows.
---

# Explain Highlight

Treat "site" on its own as a request to present the latest substantive assistant output from the active conversation. When the user requests new work and adds "site", do that work and present the resulting output on localhost. Use a named output or revision when the user specifies one.

1. Preserve the source's findings, figures, caveats, references, and downloadable deliverables. Give the page a useful title and surface the main takeaways. Use charts or filterable tables where they make the content easier to inspect. Keep the page usable on narrow screens, with semantic headings, labeled controls, and locally served assets. In multi-section reports, let readers collapse each section independently with a chevron to the left of its title. Start sections expanded. Use keyboard-accessible disclosures, and make table-of-contents links reopen collapsed sections.
2. Include an accessible appearance control with Light and Dark options. Copy [theme.js](assets/theme.js) into the output directory and load it in the document head without `defer` for first paint. Add a labeled select with `data-appearance` and options with values `system`, `light`, and `dark`. Style the page with CSS variables and an `html[data-theme="dark"]` override, including tables, links, graphs, and focus states. The script follows system appearance by default and remembers explicit choices on the same origin when storage is available.
3. Create or update a dedicated output directory that contains only files meant for this report. Use the project's established ignored output path where available. If the report already has a local server, reuse it. Otherwise choose a free port and start a static server in a persistent command session, bound to `127.0.0.1`, with the report directory as its root. For example, use `python3 -m http.server <port> --bind 127.0.0.1 --directory <report-directory>`. Keep it running for the user.
4. Verify that the page and linked artifacts load from the actual URL. When browser tooling is available, check both themes and any interactive controls. Open the URL in the user's browser using the local environment's opener. On WSL, use the Windows browser through PowerShell `Start-Process` or `explorer.exe`. Return the clickable localhost URL, and report any failure to open the browser separately from whether the server is running.

This workflow presents the output locally. Publishing externally or changing a deployed application requires a separate request.
