import type { Board as BoardType } from './types';
import Column from './Column';

interface BoardProps {
  board: BoardType;
  onAddTask: (columnId: string, content: string) => void;
  onEditTask: (taskId: string, content: string) => void;
  onDeleteTask: (taskId: string) => void;
  onDropTask: (taskId: string, targetColumnId: string) => void;
}

const Board: React.FC<BoardProps> = ({
  board,
  onAddTask,
  onEditTask,
  onDeleteTask,
  onDropTask,
}) => {
  return (
    <div className="board">
      {board.map((column) => (
        <Column
          key={column.id}
          column={column}
          onAddTask={onAddTask}
          onEditTask={onEditTask}
          onDeleteTask={onDeleteTask}
          onDropTask={onDropTask}
        />
      ))}
    </div>
  );
};

export default Board;