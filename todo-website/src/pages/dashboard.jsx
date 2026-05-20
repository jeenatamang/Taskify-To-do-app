import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addBlog, deleteBlog, editBlog } from '../redux/blogslice';

const Dashboard = () => {
  const [taskInput, setTaskInput] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [filter, setFilter] = useState('all'); 

  const tasks = useSelector((state) => state.todo.blog);
  const dispatch = useDispatch();

  const handleAdd = (e) => {
    e.preventDefault();
    if (!taskInput.trim()) return;

    const newTask = {
      id: Date.now().toString(),
      text: taskInput,
      completed: false,
    };

    dispatch(addBlog(newTask));
    setTaskInput('');
  };

  const handleStartEdit = (task) => {
    setEditingId(task.id);
    setEditText(task.text);
  };

  const handleSaveEdit = (id, currentStatus) => {
    if (!editText.trim()) return;

    dispatch(
      editBlog({
        id,
        text: editText,
        completed: currentStatus,
      })
    );

    setEditingId(null);
  };

  const handleToggleComplete = (task) => {
    dispatch(editBlog({ ...task, completed: !task.completed }));
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden md:max-w-2xl border border-gray-100">
        <div className="p-8">

          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-sm text-gray-500 mt-1">
                Task Management App
              </p>
            </div>

            <span className="bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">
              {tasks.filter((t) => !t.completed).length} Active
            </span>
          </div>

          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1 rounded text-sm border ${
                filter === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600'
              }`}
            >
              All
            </button>

            <button
              onClick={() => setFilter('active')}
              className={`px-3 py-1 rounded text-sm border ${
                filter === 'active'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600'
              }`}
            >
              Active
            </button>

            <button
              onClick={() => setFilter('completed')}
              className={`px-3 py-1 rounded text-sm border ${
                filter === 'completed'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600'
              }`}
            >
              Completed
            </button>
          </div>

          <form onSubmit={handleAdd} className="mb-6 flex gap-2">
            <input
              type="text"
              value={taskInput}
              onChange={(e) => setTaskInput(e.target.value)}
              placeholder="What needs to be done?"
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="px-5 py-3 text-sm font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700"
            >
              Add
            </button>
          </form>

          {filteredTasks.length === 0 ? (
            <div className="text-center py-12 border-2 border-dashed border-gray-200 rounded-xl">
              <p className="text-sm text-gray-400">No tasks found</p>
            </div>
          ) : (
            <ul className="divide-y divide-gray-100 border border-gray-100 rounded-xl overflow-hidden">
              {filteredTasks.map((task) => (
                <li
                  key={task.id}
                  className={`flex items-center justify-between p-4 ${
                    task.completed ? 'bg-gray-50' : 'bg-white'
                  }`}
                >
                  <div className="flex items-center space-x-3 flex-1">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => handleToggleComplete(task)}
                    />

                    {editingId === task.id ? (
                      <input
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        className="border px-2 py-1 text-sm rounded w-full"
                      />
                    ) : (
                      <span
                        className={`text-sm ${
                          task.completed
                            ? ' text-gray-400'
                            : 'text-gray-700'
                        }`}
                      >
                        {task.text}
                      </span>
                    )}
                  </div>

                  <div className="flex gap-2">
                    {editingId === task.id ? (
                      <button
                        onClick={() =>
                          handleSaveEdit(task.id, task.completed)
                        }
                        className="px-2 py-1 text-xs bg-green-600 text-white rounded"
                      >
                        Save
                      </button>
                    ) : (
                      <button
                        onClick={() => handleStartEdit(task)}
                        className="px-2 py-1 text-xs border rounded"
                      >
                        Edit
                      </button>
                    )}

                    <button
                      onClick={() => dispatch(deleteBlog(task.id))}
                      className="px-2 py-1 text-xs text-red-600 border rounded"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;