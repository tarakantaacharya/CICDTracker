import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Projects from './pages/Projects';
import Runs from './pages/Runs';
import RunDetails from './pages/RunDetails';
export default function App(){ return (
  <BrowserRouter>
    <nav className="p-4 bg-blue-600 text-white"><Link to="/">CI/CD Tracker</Link></nav>
    <div className="p-6 max-w-5xl mx-auto">
      <Routes>
        <Route path="/" element={<Projects/>}/>
        <Route path="/projects/:projectId/runs" element={<Runs/>}/>
        <Route path="/runs/:runId" element={<RunDetails/>}/>
      </Routes>
    </div>
  </BrowserRouter>
); }
