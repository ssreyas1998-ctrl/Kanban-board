import React, { useState } from 'react';
import type { Task as TaskType } from './types';

interface TaskProps {
  task: TaskType;
  onEdit: (id: string, content: string) => void;
  onDelete: (id: string) => void;
}

const MAX_TASK_LENGTH = 250;

const Task: React.FC<TaskProps> = ({ task, onEdit, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(task.content);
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

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData('taskId', task.id);
  };

  const handleSave = () => {
    if (validateTask(editContent)) {
      onEdit(task.id, editContent);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditContent(task.content);
    setIsEditing(false);
    setError('');
  };

  return (
    <div
      className="task"
      draggable
      onDragStart={handleDragStart}
    >
      {isEditing ? (
        <div className="task-edit-container">
          <input
            type="text"
            value={editContent}
            onChange={(e) => {
              setEditContent(e.target.value);
              setError('');
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSave();
              if (e.key === 'Escape') handleCancel();
            }}
            maxLength={MAX_TASK_LENGTH}
            autoFocus
          />
          {error && <div className="error-message">{error}</div>}
          <div className="task-button-group">
            <button className="btn-save" onClick={handleSave}>Save</button>
            <button className="btn-cancel" onClick={handleCancel}>Cancel</button>
          </div>
        </div>
      ) : (
        <div className="task-view-container" onDoubleClick={() => setIsEditing(true)}>
          <div className="task-content">{task.content}</div>
          <div className="task-button-group">
            <button className="btn-edit" onClick={() => setIsEditing(true)}>Edit</button>
            <button className="btn-delete" onClick={() => onDelete(task.id)}>Delete</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Task;