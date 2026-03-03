import { useEffect, useState } from "react";
import { loadTodos, saveTodos } from "./utils/storage";
import Todoitem from "./component/Todoitem";

function App() {
  const [todos, setTodos] = useState(() => loadTodos());
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  function handleAddTodo() {
    if (!title.trim()) return;

    const newTodo = {
      id: crypto.randomUUID(),
      title,
      description,
      checked: false,
    };

    setTodos((previousTodos) => [...previousTodos, newTodo]);
    setTitle("");
    setDescription("");
  }
  function handleUpdate(id, newTitle, newDescription) {
    setTodos((previousTodos) =>
      previousTodos.map((item)=>
        item.id === id
          ? { ...item, title: newTitle, description: newDescription }
          : item,
      ),
    );
  }

  function handleToggle(id) {
    setTodos((previousTodos) =>
      previousTodos.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item,
      ),
    );
  }

  function handleDelete(id){
    setTodos(previousTodos => previousTodos.filter((item) => item.id !==id));
  }
  return (
    <div className="w-150 mx-auto my-4">
      <h1 className="text-lg font-bold">Todo App</h1>
      <div className="flex flex-col gap-2 py-4">
        <input
          type="text"
          placeholder="Title"
          className="border 
      border-gray-300 bg-gray-100 px-3 py-2 rounded-lg"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
        <textarea
          placeholder="Description"
          className="border 
      border-gray-300 bg-gray-100 px-3 py-2 rounded-lg"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />

        <button
          onClick={handleAddTodo}
          className="p-2 bg-amber-700 text-white rounded-lg"
        >
          Add New Todo{" "}
        </button>
      </div>
      <ul className="flex flex-col gap-3">
        {todos.map((todoItem) => (
          <Todoitem
            key={todoItem.id}
            item={todoItem}
            onUpdate={handleUpdate}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        ))}
      </ul>
    </div>
  );
}

export default App;
