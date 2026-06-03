import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Hero from './components/Hero'; 
import Dashboard from './components/Dashboard'; 
import MyLearning from './components/MyLearning'; 
import Assignments from './components/Assignments'; 
import Leaderboard from './components/Leaderboard'; 
import Challenges from './components/Challenges'; 
import Performance from './components/Performance'; 
import AdminPanel from './components/AdminPanel'; // Added Import
import EnglishRoadmap from './components/EnglishRoadmap'; 
import MathsRoadmap from './components/MathsRoadmap'; 
import AptitudeRoadmap from './components/AptitudeRoadmap'; 
import EnglishPractice from './components/EnglishPractice'; 
import Auth from './components/Auth';
import Profile from './components/Profile';
import './App.css'; 

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Core Navigation */}
        <Route path="/" element={<Hero />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/learning" element={<MyLearning />} />
        <Route path="/assignments" element={<Assignments />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/challenges" element={<Challenges />} />
        <Route path="/performance" element={<Performance />} /> 
        <Route path="/admin" element={<AdminPanel />} /> {/* Added Admin Route */}
        <Route path="/auth" element={<Auth />} />
        <Route path="/profile" element={<Profile />} />
        
        {/* Curriculum Roadmaps */}
        <Route path="/roadmap/english" element={<EnglishRoadmap />} />
        <Route path="/roadmap/maths" element={<MathsRoadmap />} /> 
        <Route path="/roadmap/aptitude" element={<AptitudeRoadmap />} /> 
        
        {/* Interactive Practice Labs */}
        <Route path="/practice/english" element={<EnglishPractice />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;