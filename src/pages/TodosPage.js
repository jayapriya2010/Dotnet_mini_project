import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import todoService from '../services/todoService';
import TodoCard from '../components/TodoCard';
import TodoForm from '../components/TodoForm';
import api from '../api/api';

export default function TodosPage() {
  const { user } = useAuth();
  const [todos, setTodos] = useState([]);
  const [users, setUsers] = useState([]); // optional, if API exposes users
  const [loading, setLoading] = useState(false);
  const isManager = user?.role === 'Manager';

  useEffect(() => {
    load();
    if (isManager) {
      // Optionally load users if your API has /api/users
      (async () => {
        try {
          const res = await api.get('/api/users');
          setUsers(res.data);
        } catch (e) {
          // ignore if endpoint not available
        }
      })();
    }
    // eslint-disable-next-line
  }, []);

  const load = async () => {
    setLoading(true);
    try {
      const data = await todoService.getAll();
      setTodos(data);
    } catch (err) {
      console.error(err);
      alert('Failed to load todos');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async payload => {
    try {
      await todoService.createTodo(payload);
      load();
    } catch (err) {
      console.error(err);
      alert('Create failed');
    }
  };

  const handleToggleComplete = async (todo) => {
    try {
      await todoService.updateTodo(todo.id, { isCompleted: !todo.isCompleted });
      load();
    } catch (err) {
      console.error(err);
      alert('Update failed');
    }
  };

  const handleDelete = async id => {
    if (!window.confirm('Delete todo?')) return;
    try {
      await todoService.deleteTodo(id);
      load();
    } catch (err) {
      console.error(err);
      alert('Delete failed');
    }
  };

  return (
    <div>
      <h3>ToDos</h3>
      {isManager && <TodoForm onSubmit={handleCreate} users={users} />}
      {loading && <div>Loading...</div>}
      {!loading && todos.length === 0 && <div className="text-muted">No todos found.</div>}
      {todos.map(t => (
        <TodoCard
          key={t.id}
          todo={t}
          onToggleComplete={handleToggleComplete}
          onDelete={handleDelete}
          isManager={isManager}
        />
      ))}
    </div>
  );
}