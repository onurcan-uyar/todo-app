import React, { useState } from "react";

function Todoitem({ item, onUpdate, onToggle, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newDescription, setNewDescription] = useState(item.description);
  const [newTitle, setNewTitle] = useState(item.title);

  function handleSave() {
    if (!newTitle.trim()) return;

    onUpdate(item.id, newTitle, newDescription);
    setIsEditing(false);
  }

  function handleCancel() {
    setNewTitle(item.title);
    setNewDescription(item.description);
    setIsEditing(false);
  }
  return (
    <div
      className={`flex items-start gap-3 py-2 px-3 border rounded-lg
        ${item.checked ? "bg-green-200 border-green-500 " : "bg-gray-100 border-gray-300"}
        `}
    >
      {isEditing ? (
        <div className="flex flex-col w-full">
          <input
            type="text"
            placeholder="Title"
            className="border border-gray-400 bg-gray-200 rounded-md px-2 py-1 mb-1"
            value={newTitle}
            onChange={(event) => setNewTitle(event.target.value)}
          />
          <textarea
            placeholder="Description"
            className="border border-gray-400 bg-gray-200 rounded-md px-2 py-1 mb-1"
            value={newDescription}
            onChange={(event) => setNewDescription(event.target.value)}
          />
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="bg-blue-200 border border-blue-400 text-900 px-3 py-1 rounded-md"
            >
              Save
            </button>
            <button
              onClick={handleCancel}
              className="bg-gray-300 border border-gray-400 text-gray-900 px-3 py-1 rounded-md"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between w-full gap-3">
          <input
            type="checkbox"
            checked={item.check}
            onClick={() => onToggle(item.id)}
          />
          <div className="flex items-center justify-between w-full gap-2">
            <div className="flex flex-col w-full">
              <span
                className={`font-semibold ${item.checked ? "line-through" : ""}`}
              >
                {item.title}
              </span>
              <p className="text-sn text-gray-600">{item.description}</p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setIsEditing(true)}
                className="bg-blue-200 border border-blue-300 text-blue-900 px-3 py-1 rounded-md"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(item.id)}
                className="bg-red-200 text-red-900 border border-red-300 px-3 py-1 rounded-md"
              >Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Todoitem;
