// App.jsx
import React from 'react';

import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import Filters from './components/Filters';
import { TodoProvider } from './context/TodoContext';

function App() {
  return (
    <TodoProvider>
      <div
        style={{
          padding: '2rem',
          fontFamily: 'sans-serif',
          maxWidth: '600px',
          margin: 'auto',
        }}
      >
        <h1>📝 Todo App </h1>
        <TodoInput />
        <Filters />
        <TodoList />
      </div>
    </TodoProvider>
  );
}

export default App;
