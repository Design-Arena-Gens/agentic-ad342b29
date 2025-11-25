'use client';

import { useState, useEffect } from 'react';

export default function TodoList() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const saved = localStorage.getItem('todos');
    if (saved) {
      setTodos(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (inputValue.trim()) {
      setTodos([...todos, { id: Date.now(), text: inputValue, completed: false }]);
      setInputValue('');
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeTodoCount = todos.filter(todo => !todo.completed).length;

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>My To-Do List</h1>

        <div style={styles.inputContainer}>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTodo()}
            placeholder="What needs to be done?"
            style={styles.input}
          />
          <button onClick={addTodo} style={styles.addButton}>Add</button>
        </div>

        <div style={styles.filterContainer}>
          <button
            onClick={() => setFilter('all')}
            style={{...styles.filterButton, ...(filter === 'all' ? styles.activeFilter : {})}}
          >
            All ({todos.length})
          </button>
          <button
            onClick={() => setFilter('active')}
            style={{...styles.filterButton, ...(filter === 'active' ? styles.activeFilter : {})}}
          >
            Active ({activeTodoCount})
          </button>
          <button
            onClick={() => setFilter('completed')}
            style={{...styles.filterButton, ...(filter === 'completed' ? styles.activeFilter : {})}}
          >
            Completed ({todos.length - activeTodoCount})
          </button>
        </div>

        <ul style={styles.todoList}>
          {filteredTodos.length === 0 ? (
            <li style={styles.emptyState}>
              {filter === 'all' ? 'No tasks yet. Add one above!' :
               filter === 'active' ? 'No active tasks!' : 'No completed tasks!'}
            </li>
          ) : (
            filteredTodos.map(todo => (
              <li key={todo.id} style={styles.todoItem}>
                <label style={styles.todoLabel}>
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                    style={styles.checkbox}
                  />
                  <span style={{
                    ...styles.todoText,
                    ...(todo.completed ? styles.completedText : {})
                  }}>
                    {todo.text}
                  </span>
                </label>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  style={styles.deleteButton}
                >
                  ×
                </button>
              </li>
            ))
          )}
        </ul>

        {todos.some(todo => todo.completed) && (
          <button onClick={clearCompleted} style={styles.clearButton}>
            Clear Completed
          </button>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '16px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
    padding: '40px',
    width: '100%',
    maxWidth: '600px',
  },
  title: {
    fontSize: '36px',
    fontWeight: '700',
    color: '#333',
    marginTop: 0,
    marginBottom: '30px',
    textAlign: 'center',
  },
  inputContainer: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px',
  },
  input: {
    flex: 1,
    padding: '12px 16px',
    fontSize: '16px',
    border: '2px solid #e0e0e0',
    borderRadius: '8px',
    outline: 'none',
    transition: 'border-color 0.3s',
  },
  addButton: {
    padding: '12px 24px',
    fontSize: '16px',
    fontWeight: '600',
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
  },
  filterContainer: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px',
    justifyContent: 'center',
  },
  filterButton: {
    padding: '8px 16px',
    fontSize: '14px',
    backgroundColor: '#f5f5f5',
    color: '#666',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    transition: 'all 0.3s',
  },
  activeFilter: {
    backgroundColor: '#667eea',
    color: 'white',
  },
  todoList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  emptyState: {
    textAlign: 'center',
    color: '#999',
    padding: '40px 20px',
    fontSize: '16px',
  },
  todoItem: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '16px',
    borderBottom: '1px solid #f0f0f0',
    transition: 'background-color 0.2s',
  },
  todoLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    flex: 1,
    cursor: 'pointer',
  },
  checkbox: {
    width: '20px',
    height: '20px',
    cursor: 'pointer',
  },
  todoText: {
    fontSize: '16px',
    color: '#333',
    transition: 'all 0.3s',
  },
  completedText: {
    textDecoration: 'line-through',
    color: '#999',
  },
  deleteButton: {
    width: '32px',
    height: '32px',
    fontSize: '24px',
    backgroundColor: '#ff5252',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background-color 0.3s',
  },
  clearButton: {
    width: '100%',
    padding: '12px',
    marginTop: '20px',
    fontSize: '14px',
    fontWeight: '600',
    backgroundColor: '#ff5252',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
  },
};
