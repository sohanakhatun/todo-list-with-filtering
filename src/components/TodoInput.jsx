// components/TodoInput.jsx
import React, { useState } from 'react';
import { useTodos } from '../context/TodoContext';
const TodoInput = () => {
  const [text, setText] = useState('');

  const { addTodo } = useTodos();

  const addTodoHandler = () => {
    const newTodo = {
      id: `${new Date().getTime()}`,
      text: text,
      completed: false,
    };
    addTodo(newTodo);
    setText('');
  };

  return (
    <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.5rem' }}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new todo..."
        style={{
          flex: 1,
          padding: '0.5rem',
          borderRadius: '5px',
          border: '1px solid #ccc',
        }}
      />
      <button
        onClick={(e) => {
          e.preventDefault();
          addTodoHandler();
        }}
        style={{
          padding: '0.5rem 1rem',
          border: 'none',
          backgroundColor: '#007bff',
          color: 'white',
          borderRadius: '5px',
          cursor: 'pointer',
        }}
      >
        Add
      </button>
    </div>
  );
};

export default TodoInput;
