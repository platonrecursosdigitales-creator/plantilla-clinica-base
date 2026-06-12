import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnalyticsProvider } from './components/providers/AnalyticsProvider';
import { Home } from './pages/Home';
import { Admin } from './pages/Admin';
import { Agendar } from './pages/Agendar';

function App() {
  return (
    <Router>
      <AnalyticsProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/agendar" element={<Agendar />} />
        </Routes>
      </AnalyticsProvider>
    </Router>
  );
}

export default App;
