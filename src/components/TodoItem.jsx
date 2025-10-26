// components/TodoItem.jsx
import { useState } from 'react';
import { useTodos } from '../context/TodoContext';

const TodoItem = ({ todo }) => {
  const { toggleTodo, deleteTodo, editTodo } = useTodos();
  const [edit, setEdit] = useState(false);
  const [currentTodo, setCurrentTodo] = useState(todo.text);

  const deleteTodoHandler = () => {
    deleteTodo(todo.id);
  };

  const editTodoHandler = () => {
    editTodo(todo.id, currentTodo);
    setEdit(false);
  };

  return (
    <>
      {edit ? (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            backgroundColor: '#f8f9fa',
            padding: '0.75rem 1rem',
            borderRadius: '5px',
            marginBottom: '0.5rem',
          }}
        >
          <div>
            <input
              type="text"
              value={currentTodo}
              onChange={(e) => setCurrentTodo(e.target.value)}
            />
          </div>
          <button
            onClick={(e) => {
              e.preventDefault();
              editTodoHandler();
            }}
            style={{
              border: 'none',
              background: 'transparent',
              color: '#e63946',
              cursor: 'pointer',
            }}
          >
            Save
          </button>
        </div>
      ) : (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            backgroundColor: '#f8f9fa',
            padding: '0.75rem 1rem',
            borderRadius: '5px',
            marginBottom: '0.5rem',
          }}
        >
          <div>
            <input
              type="checkbox"
              checked={todo.completed ? true : false}
              onChange={(e) => toggleTodo(todo.id, e.target.checked)}
            />
            {todo.completed ? (
              <span
                style={{ marginLeft: '0.5rem', textDecoration: 'line-through' }}
              >
                {todo.text}
              </span>
            ) : (
              <span style={{ marginLeft: '0.5rem' }}>{todo.text}</span>
            )}
          </div>
          <button
            onClick={(e) => {
              e.preventDefault();
              setEdit(true);
            }}
            style={{
              border: 'none',
              background: 'transparent',
              color: '#e63946',
              cursor: 'pointer',
            }}
          >
            Edit
          </button>
          <button
            onClick={(e) => {
              e.preventDefault();
              deleteTodoHandler();
            }}
            style={{
              border: 'none',
              background: 'transparent',
              color: '#e63946',
              cursor: 'pointer',
            }}
          >
            ❌
          </button>
        </div>
      )}
    </>
  );
};

export default TodoItem;
