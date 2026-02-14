import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTask, editTask } from "../features/tasks/taskSlice";

function Task({ task }) {
  const dispatch = useDispatch();
  const [editMode, setEditMode] = useState(false);
  const [newDesc, setNewDesc] = useState(task.description);

  const handleEdit = () => {
    dispatch(editTask({ id: task.id, description: newDesc }));
    setEditMode(false);
  };

  return (
    <div>
      {editMode ? (
        <>
          <input
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
          />
          <button onClick={handleEdit}>Save</button>
        </>
      ) : (
        <>
          <span
            onClick={() => dispatch(toggleTask(task.id))}
            style={{
              textDecoration: task.isDone ? "line-through" : "none",
              cursor: "pointer"
            }}
          >
            {task.description}
          </span>
          <button onClick={() => setEditMode(true)}>Edit</button>
        </>
      )}
    </div>
  );
}

export default Task;
