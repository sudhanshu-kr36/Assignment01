import React from 'react';
import InputFieldDemo from './components/InputFieldDemo';
import DataTableDemo from './components/DataTableDemo';
import './App.css';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>🎯 React Component Development Assignment</h1>
        <p>Two working React components with modern practices and clean design</p>
      </header>
      
      <main className="app-main">
        <section className="component-section">
          <h2>🧩 Component 1: InputField</h2>
          <p>A reusable input component with validation, accessibility, and modern styling</p>
          <InputFieldDemo />
        </section>

        <section className="component-section">
          <h2>📊 Component 2: DataTable</h2>
          <p>A data display component with sorting, filtering, and responsive design</p>
          <DataTableDemo />
        </section>
      </main>

      <footer className="app-footer">
        <p>Built with React, TypeScript, and modern web standards</p>
      </footer>
    </div>
  );
}

export default App;