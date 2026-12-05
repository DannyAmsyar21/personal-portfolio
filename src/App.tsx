import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { useTheme } from './hooks/useTheme';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Education } from './pages/Education';
import { Home } from './pages/Home';
import { ProjectDetails } from './pages/ProjectDetails';
import { Projects } from './pages/Projects';
import { Qualities } from './pages/Qualities';
import { Skills } from './pages/Skills';

export const App: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <BrowserRouter>
      <Layout theme={theme} onToggleTheme={toggleTheme}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/education" element={<Education />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetails />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/qualities" element={<Qualities />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
};

export default App;
