// components/TodoList.jsx
import React from 'react';
import { useTodos } from '../context/TodoContext';
import TodoItem from './TodoItem';

const TodoList = () => {
  const { todos, filter } = useTodos();
  console.log(todos);

  return (
    <div style={{ marginTop: '1.5rem' }}>
      {/* Todo items will go here */}
      {todos.length === 0 && <p>No todos yet</p>}

      {filter === 'all' && (
        <>
          {todos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </>
      )}

      {filter === 'active' && (
        <>
          {todos.map(
            (todo) =>
              todo.completed == false && <TodoItem key={todo.id} todo={todo} />
          )}
        </>
      )}
      {filter === 'completed' && (
        <>
          {todos.map(
            (todo) => todo.completed && <TodoItem key={todo.id} todo={todo} />
          )}
        </>
      )}
    </div>
  );
};

export default TodoList;
