import { useState, useEffect } from "react";
import axios from "axios";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import type { Todo } from "./types/todo";

const API_URL = "http://localhost:8000/api/todos/";

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const response = await axios.get(API_URL);
        setTodos(response.data);
      } catch (error) {
        console.error("Todo 목록 불러오기 실패:", error);
      }
    };
    void fetchTodos();
  }, []);

  const addTodo = async (title: string) => {
    try {
      const response = await axios.post(API_URL, { title });
      setTodos([response.data, ...todos]);
    } catch (error) {
      console.error("Todo 추가 실패:", error);
    }
  };

  const toggleTodo = async (id: number, currentStatus: boolean) => {
    try {
      const response = await axios.patch(`${API_URL}${id}/`, {
        is_done: !currentStatus,
      });
      setTodos(todos.map((todo) => (todo.id === id ? response.data : todo)));
    } catch (error) {
      console.error("Todo 상태 변경 실패:", error);
    }
  };

  const deleteTodo = async (id: number) => {
    try {
      await axios.delete(`${API_URL}${id}/`);
      setTodos(todos.filter((todo) => todo.id !== id));
    } catch (error) {
      console.error("Todo 삭제 실패:", error);
    }
  };

  return (
    <div className="min-h-screen py-10">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-md">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          나의 할 일 목록
        </h1>
        <TodoForm onAdd={addTodo} />
        <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
      </div>
    </div>
  );
}

export default App;
