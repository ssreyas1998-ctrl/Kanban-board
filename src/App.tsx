import { useState, useEffect } from 'react';
import './App.css';
import type { Board as BoardType, Task } from './types';
import Board from './Board';

const initialBoard: BoardType = [
  { id: 'todo', title: 'To Do', tasks: [] },
  { id: 'inprogress', title: 'In Progress', tasks: [] },
  { id: 'done', title: 'Done', tasks: [] },
];

function App() {
  const [board, setBoard] = useState<BoardType>(() => {
    const saved = localStorage.getItem('kanban-board');
    return saved ? JSON.parse(saved) : initialBoard;
  });

  useEffect(() => {
    localStorage.setItem('kanban-board', JSON.stringify(board));
  }, [board]);

  const addTask = (columnId: string, content: string) => {
    const newTask: Task = { id: Date.now().toString(), content };
    setBoard((prev) =>
      prev.map((col) =>
        col.id === columnId ? { ...col, tasks: [...col.tasks, newTask] } : col
      )
    );
  };

  const editTask = (taskId: string, content: string) => {
    setBoard((prev) =>
      prev.map((col) => ({
        ...col,
        tasks: col.tasks.map((task) =>
          task.id === taskId ? { ...task, content } : task
        ),
      }))
    );
  };

  const deleteTask = (taskId: string) => {
    setBoard((prev) =>
      prev.map((col) => ({
        ...col,
        tasks: col.tasks.filter((task) => task.id !== taskId),
      }))
    );
  };

  const dropTask = (taskId: string, targetColumnId: string) => {
    let taskToMove: Task | undefined;
    let sourceColumnId: string | undefined;

    setBoard((prev) => {
      // First pass: find and remove the task from source column
      const newBoard = prev.map((col) => {
        const taskIndex = col.tasks.findIndex((task) => task.id === taskId);
        if (taskIndex !== -1) {
          taskToMove = col.tasks[taskIndex];
          sourceColumnId = col.id;
          if (sourceColumnId === targetColumnId) {
            // Same column, don't remove
            return col;
          }
          return {
            ...col,
            tasks: col.tasks.filter((task) => task.id !== taskId),
          };
        }
        return col;
      });

      // Second pass: add task to target column if different from source
      if (taskToMove && sourceColumnId !== targetColumnId) {
        return newBoard.map((col) =>
          col.id === targetColumnId
            ? { ...col, tasks: [...col.tasks, taskToMove!] }
            : col
        );
      }
      return newBoard;
    });
  };

  return (
    <div className="App">
      <h1>Kanban Board</h1>
      <Board
        board={board}
        onAddTask={addTask}
        onEditTask={editTask}
        onDeleteTask={deleteTask}
        onDropTask={dropTask}
      />
    </div>
  );
}

export default App;
