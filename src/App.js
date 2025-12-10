// src/App.js
import React from 'react';
import { Routes, Route } from "react-router-dom";
import Voting from './Voting.js'; // Your main voting page
import Result from './Result.js'; // Your new results page
import './App.css'; // Global styles if needed

function App() {
  return (
    <Routes>
      {/* Main Voting Page */}
      <Route path="/" element={<Voting />} />
      
      {/* New Results Page */}
      <Route path="/results" element={<Result />} />
      
      {/* Fallback to home */}
      <Route path="*" element={<Voting />} />
    </Routes>
  );
}

export default App;