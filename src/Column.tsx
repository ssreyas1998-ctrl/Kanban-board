import React, { useState } from 'react';
import type { Column as ColumnType } from './types';
import TaskComponent from './Task';

interface ColumnProps {
  column: ColumnType;
  onAddTask: (columnId: string, content: string) => void;
  onEditTask: (taskId: string, content: string) => void;
  onDeleteTask: (taskId: string) => void;
  onDropTask: (taskId: string, targetColumnId: string) => void;
}

const MAX_TASK_LENGTH = 250;

const Column: React.FC<ColumnProps> = ({
  column,
  onAddTask,
  onEditTask,
  onDeleteTask,
  onDropTask,
}) => {
  const [newTaskContent, setNewTaskContent] = useState('');
  const [error, setError] = useState('');

  const validateTask = (content: string): boolean => {
    if (!content.trim()) {
      setError('Task cannot be empty');
      return false;
    }
    if (content.length > MAX_TASK_LENGTH) {
      setError(`Task cannot exceed ${MAX_TASK_LENGTH} characters`);
      return false;
    }
    setError('');
    return true;
  };

  const handleAddTask = () => {
    if (validateTask(newTaskContent)) {
      onAddTask(column.id, newTaskContent);
      setNewTaskContent('');
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('taskId');
    if (taskId) {
      onDropTask(taskId, column.id);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  return (
    <div
      className="column"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      <h2>{column.title}</h2>
      <div>
        <input
          type="text"
          value={newTaskContent}
          onChange={(e) => {
            setNewTaskContent(e.target.value);
            setError('');
          }}
          placeholder="Add a task (max 250 characters)"
          onKeyDown={(e) => e.key === 'Enter' && handleAddTask()}
          maxLength={MAX_TASK_LENGTH}
        />
        {error && <div className="error-message">{error}</div>}
        <button onClick={handleAddTask}>Add</button>
      </div>
      <div className="tasks">
        {column.tasks.map((task) => (
          <TaskComponent
            key={task.id}
            task={task}
            onEdit={onEditTask}
            onDelete={onDeleteTask}
          />
        ))}
      </div>
    </div>
  );
};

export default Column;