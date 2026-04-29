import type { Todo } from "../types/todo";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number, currentStatus: boolean) => void;
  onDelete: (id: number) => void;
}

function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg bg-white hover:border-blue-300 hover:shadow-sm transition-all group">
      <div className="flex items-center gap-4 flex-1">
        <input
          type="checkbox"
          className="w-5 h-5 cursor-pointer accent-blue-600"
          checked={todo.is_done}
          onChange={() => onToggle(todo.id, todo.is_done)}
        />
        <span
          className={`text-lg font-medium select-none ${
            todo.is_done ? "text-gray-400 line-through" : "text-gray-700"
          }`}
        >
          {todo.title}
        </span>
      </div>
      <button
        onClick={() => onDelete(todo.id)}
        className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-md opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
      >
        삭제
      </button>
    </div>
  );
}

export default TodoItem;
