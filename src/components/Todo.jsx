import React from "react";

function Todo({ todo, onDeleteTodo, onEditTodo }) {
  return (
    <div onClick={() => onEditTodo(todo)}>
      <div className="flex justify-between">
        {todo.image && (
          <img
            src={`${import.meta.env.VITE_API_URL}/${todo.image}`}
            alt="todo"
            className="w-32 h-32 object-cover mr-2 rounded"
          />
        )}
        <h3 className="text-lg">
          {todo.title} - {todo.status}
        </h3>
        <button
          className="p-1 mx-1 bg-red-500 text-white rounded-lg hover:bg-red-200 transition"
          onClick={() => onDeleteTodo(todo.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default Todo;
