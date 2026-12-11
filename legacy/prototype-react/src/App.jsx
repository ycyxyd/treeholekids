import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Treehole from './pages/Treehole';
import GameHall from './pages/GameHall';
import Diary from './pages/Diary';
import Parents from './pages/Parents';
import Login from './pages/Login';
import Learning from './pages/Learning';

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <Router>
          <Layout>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/" element={<Home />} />
              <Route path="/treehole" element={<Treehole />} />
              <Route path="/games" element={<GameHall />} />
              <Route path="/diary" element={<Diary />} />
              <Route path="/parents" element={<Parents />} />
              <Route path="/learning" element={<Learning />} />
            </Routes>
          </Layout>
        </Router>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;
