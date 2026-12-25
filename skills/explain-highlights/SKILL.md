---
name: explain-highlights
description: Present an answer or document on a locally hosted site. Use when the user says "site", asks to highlight or discuss part of an earlier answer, or sends a question through a configured highlight-site watcher.
---

# Explain highlights

Treat a standalone "site" as a request for the latest substantive answer. If the user names a different output, use that output. When a new request includes "site", complete the work and put the result on the site.

Use the interactive workflow when a compatible local highlight-site runtime and its session watcher are available. It supports a tab per session, sections added from replies or documents, and threaded questions attached to selected text. Use the static workflow below when the user only needs a readable local page or the runtime is unavailable.

## Interactive site

This workflow uses separately configured helpers named serve.py, watch.py, and build.py, plus the page template. Resolve their paths and the site's data directory from the installation. Use its configured loopback URL and verify the health endpoint before opening the page. If a server or watcher needs to be started, follow the installed runtime's commands and keep both available through the session. Use the active harness session ID.

- **Add a section.** Copy the original Markdown verbatim so selected spans can be matched later. Make a section with a descriptive title, the date, the original Markdown, and an empty thread list. Add it to the appropriate page using build.py and the runtime's active session ID. Retain any user-defined tab name. Open the tab and return its local URL.
- **Answer a watcher question.** Treat the event as routing metadata and load the complete thread and selected passage from the authorized local page. Claim it before writing. Skip duplicates, claims held by another session, and stopped questions. Explain what the phrase means in this context and why it matters. Check facts against permitted sources when the answer depends on them. Post the answer through the local API and verify the answered status. If the user stops the thread or the server rejects an answer as stopped, leave it stopped. If a different session is taking over, make that clear in the reply.
- **Explain a quote received in chat.** Answer using the exact passage and its surrounding context. When adding it to the site, store each quote as a separate answered thread and verify that every highlight matches the original Markdown.
- **Preserve interaction state.** When maintaining the installed runtime, keep section collapse state, tab titles, and thread state. Navigation from a thread should reopen its section. Verify changes with the runtime's browser tests against synthetic content.

A compatible runtime may support voice input or publication. Use external services or publish only when the user has authorized that action. Audio summaries can use the [audio-summary skill](../audio-summary/SKILL.md) when requested.

## Local report fallback

1. Make a dedicated output directory containing only the report and its intended downloads. Use an established ignored output path where available. Preserve findings, caveats, references, and downloads. Use readable typography, responsive layouts, and semantic headings.
2. Make sections independently collapsible, with an expand/collapse chevron to the left of each title. Start them expanded and make navigation links reopen collapsed sections. Include a Light / Dark / System appearance control.
3. Copy [theme.js](assets/theme.js) into the report directory. Load it in the head before the first paint. Add a labeled select with data-appearance and option values system, light, and dark. Define complementary colors with CSS variables and use the data-theme attribute on the root element for dark mode. The helper follows system appearance by default and persists the selection where browser storage allows it.
4. Use a local server rooted at the dedicated output directory and bound to 127.0.0.1. Reuse an existing server for the report or start a static server on a free port in a persistent command session. Verify the page, downloads, themes, and controls where possible. Open the URL in the user's browser and leave the server running for them.
