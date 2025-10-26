// context/TodoContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';

const TodoContext = createContext();

export const TodoProvider = ({ children }) => {
  const [todos, setTodos] = useState(() => {
    const localStorageTodos = localStorage.getItem('todos');
    return localStorageTodos ? JSON.parse(localStorageTodos) : [];
  });

  const [filter, setFilter] = useState('all');

  const addTodo = (todoItem) => {
    setTodos([...todos, todoItem]);
  };

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const deleteTodo = (id) => {
    setTodos((currentTodo) => currentTodo.filter((todo) => todo.id !== id));
  };

  const toggleTodo = (id, isCompleted) => {
    setTodos((currentTodo) =>
      currentTodo.map((todo) =>
        todo.id === id ? { ...todo, completed: isCompleted } : todo
      )
    );
  };

  const editTodo = (id, newText) => {
    setTodos((currentTodo) =>
      currentTodo.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  };
  const changeFilter = (filterType) => {
    setFilter(filterType);
  };

  const value = {
    todos,
    filter,
    addTodo,
    deleteTodo,
    toggleTodo,
    editTodo,
    changeFilter,
  };

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};

export const useTodos = () => useContext(TodoContext);
