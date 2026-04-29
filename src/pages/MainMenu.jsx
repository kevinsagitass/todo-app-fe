import React, { useContext, useEffect, useState } from "react";
import Todo from "../components/Todo";
import { useMutation } from "@tanstack/react-query";
import { AuthContext } from "../context/AuthContext";
import {
  createTodo,
  updateTodo,
  updateTodoByUserId,
  deleteTodo,
  deleteTodoByUserId,
  getTodosByUserId,
} from "../services/TodoService";

function MainMenu() {
  const [filter, setFilter] = useState("All");
  const [todoInput, setTodoInput] = useState("");
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(false);
  const [titleError, setTitleError] = useState("");
  const [image, setImage] = useState(null);

  const { user, logout } = useContext(AuthContext);

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        setLoading(true);

        // Dijalankan pertama
        const todos = await getTodosByUserId(user.id);

        setTodos(
          todos.map((todo) => {
            return {
              id: todo.id,
              title: todo.title,
              status: todo.is_completed ? "Completed" : "Pending",
              is_completed: todo.is_completed,
              image: todo.image,
            };
          }),
        );
      } catch (e) {
        // Saat ada error bagian sini dijalankan
        setError(e);
      } finally {
        // Akan jalan di terakhir mau berhasil ataupun error
        setLoading(false);
      }
    };

    fetchTodos();
  }, [refresh]);

  const todosFiltered = todos.filter((todo) => {
    if (filter === "All") return true;
    else return todo.status === filter;
  });

  const mutation = useMutation({
    mutationFn: async () => {
      const formData = new FormData();
      formData.append("title", todoInput);
      formData.append("user_id", 1);

      if (image) {
        formData.append("image", image);
      }

      await createTodo(formData);
      setTodoInput("");
      setImage(null);
      setRefresh((prev) => !prev);
    },
  });

  const onAddTodo = () => {
    if (titleError === "") {
      mutation.mutate();
    }
  };

  const handleUpdateByUserId = async () => {
    const updateTodos = async () => {
      try {
        setLoading(true);

        const result = await updateTodoByUserId(user.id, true);

        if (result.message == "Success") {
          // set Todo menjadi completed semua
          setTodos((prev) =>
            prev.map((todo) => {
              return {
                ...todo,
                status: "Completed",
                is_completed: true,
              };
            }),
          );
        }
      } catch (e) {
        setError(e);
      } finally {
        setLoading(false);
      }
    };

    updateTodos();
  };

  const handleDeleteByUserId = async () => {
    const deleteTodos = async () => {
      try {
        setLoading(true);
        const result = await deleteTodoByUserId(user.id);
      } catch (e) {
        setError(e);
      } finally {
        setLoading(false);
        setRefresh((prev) => !prev);
      }
    };

    deleteTodos();
  };

  const onDeleteTodo = async (id) => {
    await deleteTodo(id);
    setRefresh((prev) => !prev);
  };

  const onEditTodo = async (todo) => {
    await updateTodo({
      ...todo,
      is_completed: !todo.is_completed,
    });
    setRefresh((prev) => !prev);
  };

  const handleLogout = () => {
    logout();
  };

  const handleChangeTodoInput = (e) => {
    const value = e.target.value;
    setTodoInput(value);

    if (value.length < 5) {
      setTitleError("Todo Title Must be a Minimum of 5 Characters");
    } else {
      setTitleError("");
    }
  };

  return (
    <>
      <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-2xl shadow-md space-y-6">
        <div className="flex justify-between">
          <h2 className="text-lg">The Todo</h2>
          <button
            onClick={handleLogout}
            className="px-2 py-1 bg-red-600 rounded-lg hover:bg-red-300 text-white"
          >
            Logout
          </button>
        </div>

        {/* Input */}
        <div className="flex gap-2">
          <input
            type="text"
            value={todoInput}
            onChange={handleChangeTodoInput}
            placeholder="Add a new todo..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          {titleError && <div className="text-red-400">{titleError}</div>}
          <button
            onClick={onAddTodo}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            Add
          </button>
        </div>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
        />

        {/* Filter Buttons */}
        <div className="flex justify-between">
          <button
            onClick={() => setFilter("All")}
            className="flex-1 py-2 mx-1 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
          >
            All
          </button>
          <button
            onClick={() => setFilter("Pending")}
            className="flex-1 py-2 mx-1 bg-yellow-100 text-yellow-700 rounded-lg hover:bg-yellow-200 transition"
          >
            Pending
          </button>
          <button
            onClick={() => setFilter("Complete")}
            className="flex-1 py-2 mx-1 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition"
          >
            Complete
          </button>
        </div>

        {/* Todo List */}
        <div className="space-y-3">
          {todosFiltered.map((item, index) => (
            <div
              key={index}
              className="p-3 bg-gray-50 rounded-lg border border-gray-200"
            >
              <Todo
                todo={item}
                onDeleteTodo={onDeleteTodo}
                onEditTodo={onEditTodo}
              />
            </div>
          ))}
          <div className="flex justify-between">
            <button
              onClick={handleUpdateByUserId}
              className="px-2 py-1 bg-green-400 rounded-lg hover:bg-green-200 transition"
            >
              Complete All
            </button>
            <button
              onClick={handleDeleteByUserId}
              className="px-2 py-1 bg-red-400 rounded-lg hover:bg-red-200 transition"
            >
              Delete All
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default MainMenu;
