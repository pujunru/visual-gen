import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { GenerationProvider } from './context/GenerationContext';
import { Layout } from './components/layout/Layout';
import { GeneratePage } from './pages/GeneratePage';
import { HistoryPage } from './pages/HistoryPage';
import './App.css';

function App() {
  return (
    <Router>
      <GenerationProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<GeneratePage />} />
            <Route path="/history" element={<HistoryPage />} />
          </Routes>
        </Layout>
      </GenerationProvider>
    </Router>
  );
}

export default App;
