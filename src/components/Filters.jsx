// components/Filters.jsx
import React from 'react';
import { useTodos } from '../context/TodoContext';

const Filters = () => {
  const { changeFilter } = useTodos();

  return (
    <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
      <button
        onClick={(e) => {
          e.preventDefault();
          changeFilter('all');
        }}
      >
        All
      </button>
      <button
        onClick={(e) => {
          e.preventDefault();
          changeFilter('active');
        }}
      >
        Active
      </button>
      <button
        onClick={(e) => {
          e.preventDefault();
          changeFilter('completed');
        }}
      >
        Completed
      </button>
    </div>
  );
};

export default Filters;
