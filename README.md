# To-Do App (`to_do_app`)

A lightweight, light-themed TodoMVC-inspired task manager built from scratch with **Vanilla JavaScript**, **Tailwind CSS v4**, and **Vite**, featuring `localStorage` persistence and drag-and-drop reordering.

## Features

- **Create tasks:** Press `Enter` in the input bar to add a trimmed task (empty submissions are ignored).
- **Toggle & bulk complete:** Mark individual tasks complete or click the toggle-all control to mark all tasks complete/incomplete.
- **Inline editing:** Double-click a task label to edit in place—press `Enter` or blur to save (deleting the task if cleared), or `Escape` to cancel.
- **Filter views:** Switch between **All**, **Active**, and **Completed** tasks from the footer bar.
- **Live counter & clear completed:** Tracks remaining active items (`1 item left` / `X items left`) and clears finished tasks in one click.
- **Drag-and-drop reordering:** Drag tasks vertically to reorder them, with the updated order synced to `localStorage`.
- **Persistence:** Saves task state as JSON in `localStorage` so changes survive page reloads.

## Folder Structure

```text
to_do_app/
├── images/           # Static image assets
├── node_modules/     # Installed dependencies (ignored by Git)
├── .gitignore        # Git ignore rules
├── index.html        # App markup and Tailwind/script entry points
├── package.json      # Project scripts and dependencies
├── package-lock.json # Locked dependency versions
├── README.md         # Project documentation
├── script.js         # State management, rendering, events, and drag-and-drop logic
├── style.css         # Tailwind CSS v4 import (@import "tailwindcss";)
└── vite.config.js    # Vite configuration with @tailwindcss/vite plugin
