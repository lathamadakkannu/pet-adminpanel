import React from 'react';
import { DateFormatProvider } from './DateFormatContext';
import ExampleComponent from './ExampleComponent';
import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <DateFormatProvider format="MM/dd/yyyy">
      <div className="App">
        <header className="App-header">
          <img src={logo} className="App-logo" alt="logo" />
          <h1>Welcome to My App</h1>
          <p>
            Edit <code>src/App.js</code> and save to reload.
          </p>
          <a
            className="App-link"
            href="https://reactjs.org"
            target="_blank"
            rel="noopener noreferrer"
          >
            Learn React
          </a>
        </header>
        <ExampleComponent />
      </div>
    </DateFormatProvider>
  );
}

export default App;
