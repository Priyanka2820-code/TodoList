import React, { useState } from 'react';
import './App.css';

const App = () => {
  const [toDo, setToDo] = useState('');
  const [toDoList, setToDoList] = useState([]);
  const [count, setCount] = useState(1);
  const [editingId, setEditingId] = useState(null);
  const [editedStatus, setEditedStatus] = useState('');

  const getDateCreatedAt = () => new Date().toLocaleString();

  const handleAddTask = () => {
    if (toDo.trim() === '') return;

    setToDoList([
      ...toDoList,
      {
        id: Date.now(),
        Sno: count,
        text: toDo,
        status: 'InProgress',
        CreatedAt: getDateCreatedAt(),
      },
    ]);
    setCount(count + 1);
    setToDo('');
  };

  const handleStatusEdit = (id, status) => {
    setEditingId(id);
    setEditedStatus(status);
  };

  const handleStatusChange = (e, id) => {
    setEditedStatus(e.target.value);
  };

  const handleStatusSave = (id) => {
    setToDoList(
      toDoList.map((item) =>
        item.id === id ? { ...item, status: editedStatus } : item
      )
    );
    setEditingId(null);
  };

  return (
    <div className="todo-container">
      <h1>Todo List</h1>
      <div className="todo-input-container">
        <input
          type="text"
          placeholder="Add new task"
          value={toDo}
          onChange={(e) => setToDo(e.target.value)}
          className="input-field"
        />
        <button onClick={handleAddTask} className="add-btn">
          Add Task
        </button>
      </div>

      <div className="table-responsive">
        <table className="todo-table">
          <thead>
            <tr>
              <th>S.No</th>
              <th>Task</th>
              <th>CreatedAt</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {toDoList.map((item) => (
              <tr key={item.id}>
                <td>{item.Sno}</td>
                <td>{item.text}</td>
                <td>{item.CreatedAt}</td>
                <td>
                  <td>
                    {editingId === item.id ? (
                      <input
                        type="text"
                        value={editedStatus}
                        onChange={handleStatusChange}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            handleStatusSave(item.id);
                          }
                        }}
                        onBlur={() => handleStatusSave(item.id)} // 👉 save on blur
                        autoFocus
                        className="status-input"
                      />
                    ) : (
                      <span
                        className="status-text"
                        onClick={() => handleStatusEdit(item.id, item.status)}
                      >
                        {item.status}
                      </span>
                    )}
                  </td>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default App;
