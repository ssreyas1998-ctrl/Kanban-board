# Kanban Board

A Trello-style Kanban board built with React and TypeScript, featuring drag-and-drop functionality and persistent state using localStorage.

## Features

- **Three Columns**: To Do, In Progress, Done
- **Task Management**: Create, edit, and delete tasks
- **Drag-and-Drop**: Move tasks between columns using HTML5 native drag events
- **Persistence**: All data is saved to localStorage and persists across page reloads
- **Inline Editing**: Double-click or click edit button to modify tasks
- **Clean UI**: Card-based layout with smooth interactions

## Setup Steps

### Prerequisites
- Node.js (v16 or higher)
- npm (comes with Node.js)

### Installation

1. Clone or navigate to the project directory:
   ```bash
   cd "Kanban board"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Application

### Development Mode
Start the development server with hot module reloading (HMR):
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Production Build
Build the project for production:
```bash
npm run build
```

The optimized build will be created in the `dist` folder.

## Usage Instructions

### Adding a Task
1. Type your task description in the input field at the top of any column
2. Press **Enter** or click the **Add** button
3. The task will be created and appear at the bottom of the column

### Editing a Task
- **Double-click** on a task card to enter edit mode, or
- Click the **Edit** button on the task card
- Modify the text in the input field
- Press **Enter** to save or **Escape** to cancel

### Deleting a Task
- Click the **Delete** button on the task card
- The task will be removed immediately

### Moving Tasks Between Columns
1. Click and hold on a task card to start dragging
2. Drag the task to the target column
3. Release to drop the task in the new column
4. The task will be moved automatically

## Assumptions

1. **Browser Compatibility**: The application uses HTML5 Drag and Drop API, which is supported in all modern browsers (Chrome, Firefox, Safari, Edge)

2. **localStorage Availability**: The app assumes localStorage is available and enabled in the browser. It requires approximately 1KB of storage for a typical board with ~50 tasks

3. **Unique Task IDs**: Task IDs are generated using `Date.now()` as a simple unique identifier. This is sufficient for typical use but may have collisions if multiple tasks are created within the same millisecond

4. **Client-Side Only**: This is a client-side application with no backend. All data is stored locally in the user's browser

5. **Single User**: The application is designed for single-user use. Multiple tabs or windows won't synchronize in real-time

6. **No Authentication**: There is no login or user authentication. Anyone with access to the browser can view and modify tasks

7. **Mobile Responsiveness**: The application is optimized for desktop viewing. Mobile drag-and-drop support may vary by device

## Future Enhancement Ideas

- Export/import board data as JSON
- Task descriptions and detailed notes
- Task colors and priority levels
- Undo/redo functionality
- Keyboard shortcuts
- Dark mode theme
