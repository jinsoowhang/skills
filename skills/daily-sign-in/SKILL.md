---
name: daily-sign-in
description: Prepare a daily note from a configured notes workspace, calendar, and pending tasks. Use when the user asks to start their day or invokes daily sign-in.
---

# Daily sign-in

Use the user's configured notes location, local date, task tracker, and templates. Resolve destinations from existing notes or settings. If the layout is absent, use a daily Markdown note in the authorized location or ask if that location is unknown.

1. Find the latest note dated before today. Reuse today's note if it exists. Preserve user-written content and make additions idempotent.
2. Build today's schedule from authorized calendar reads and planned blocks. Use the user's timezone, include all-day events, sort timed events, and skip canceled or declined events. Prepare the note even if the calendar is unavailable. Move a planned block only after it appears in today's note. Carry unresolved non-meeting items forward without preserving an obsolete time.
3. Carry unchecked tasks forward with project and nested context. Update the tracker when configured. Match by a stable ID or by text within the correct project and parent. Preserve unrelated tasks and completion dates. Keep schedule entries separate from the task tracker.
4. Prepare meeting sections in the existing template. File substantive meeting notes only when the user uses that workflow. Preserve existing notes and verify the filing destination before replacing the old block with a link. Move postponed preparation only once.
5. Archive older notes only under the configured retention rule and after verifying that meeting content and links are in place. Leave unclassified scratch notes where they are. Check that repeating the workflow creates no duplicates.

Report today's note and summarize any carryover, filing, archiving, or missing calendar information.
