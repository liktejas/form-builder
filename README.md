# Form Builder

A drag-and-drop form builder built with React, Redux Toolkit, and Tailwind CSS. Compose forms visually by dragging field types onto a canvas, configure each field, preview the live form, and export or import the structure as JSON.

## Features

- **Drag and drop** — Drag field types (Text, Dropdown, Checkbox, Date, File) from the palette into the form canvas.
- **Reordering** — Drag dropped fields up or down within the canvas to reorder them.
- **Field configuration** — Expand any dropped field to set its label, placeholder, required flag, and (for Dropdown/Checkbox) a custom list of options.
- **Live preview mode** — Toggle preview to render the form as an end user would see it, without the editing controls.
- **Undo / redo** — Step backward and forward through changes to the form structure.
- **Save / delete** — Persist the current form structure to the browser's `localStorage` and reload it automatically on your next visit, or delete it.
- **Import / export JSON** — Export the form structure as a `.json` file, or import a previously exported file to restore a form.

## Tech stack

- [React 19](https://react.dev/)
- [Redux Toolkit](https://redux-toolkit.js.org/) + [React Redux](https://react-redux.js.org/) for state management
- [Vite](https://vite.dev/) for tooling and dev server
- [Tailwind CSS 4](https://tailwindcss.com/) for styling
- [Heroicons](https://heroicons.com/) for icons

## Getting started

### Prerequisites

- Node.js (LTS recommended)
- npm

### Installation

```bash
git clone https://github.com/liktejas/form-builder.git
cd form-builder
npm install
```

### Development

Start the dev server with hot module reloading:

```bash
npm run dev
```

If you make changes to Tailwind classes and need the compiled stylesheet to rebuild automatically, run this in a separate terminal:

```bash
npm run styles
```

### Build

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Usage

1. Drag a field type from the **Available Elements** panel on the left into the **drop zone** on the right.
2. Click a dropped field to expand its configuration panel, then set its label, placeholder, required state, and options (for dropdowns/checkboxes).
3. Reorder fields by dragging them within the drop zone, or remove a field with the ✕ button.
4. Use **Undo/Redo** to step through your edit history.
5. Click **Save** to persist the form to `localStorage`, or **Delete** to clear it.
6. Use the export/import icons to download the form structure as JSON or load one back in.
7. Toggle **Preview** to see the rendered form as an end user would.

## Project structure

```
src/
├── App.jsx                # Main drag-and-drop builder UI
├── components/
│   ├── FieldConfig.jsx     # Field settings panel (label, options, etc.)
│   └── FormPreview.jsx     # Renders the live preview of the built form
├── features/
│   └── forms.js            # Redux slice for form builder state
├── store/
│   └── store.js             # Redux store configuration
├── functions.jsx           # Shared helper functions (e.g. unique ID generation)
├── main.jsx                # App entry point
└── index.css / output.css  # Tailwind source and compiled styles
```

## License

No license specified yet.