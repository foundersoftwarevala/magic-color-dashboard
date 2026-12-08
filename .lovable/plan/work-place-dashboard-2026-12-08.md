# Work Place dashboard

## Goal
Add a VS Code-inspired workflow workspace named **Work Place**, reachable from the main and role-switch sidebars.

## Build
- Add an authenticated `/work-place` screen with a dark editor layout: activity rail, explorer, tabs, editable workflow/document area, workflow list, output panel, and an agent-request panel.
- Make common workspace interactions usable: switch explorer views, open tabs, edit and locally save workspace documents, create/reorder workflow steps, toggle panels, and use a command palette/search.
- Keep user-created workspace state in browser storage; do not claim it edits the app repository or runs operating-system commands.
- Add the Work Place navigation entry to the Control Panel sidebar and the shared dashboard sidebar, including mobile navigation.
- Use the existing design tokens and route metadata conventions; update the project roadmap and architecture notes.

## Safety boundary
The requested unrestricted agent control will not be enabled. The workspace will not execute arbitrary shell commands, access secrets, change account or production data, or perform destructive/publishing actions without an explicit protected implementation and user approval.

## Verification
Check desktop and mobile layouts in the running preview, exercise editor/workflow/navigation interactions, inspect build/runtime logs, and run any relevant existing tests.
