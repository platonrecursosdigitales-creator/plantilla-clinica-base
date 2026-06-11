import { Routes, Route } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Home } from '@/pages/Home';
import { About } from '@/pages/About';
import { Treatments } from '@/pages/Treatments';
import { Contact } from '@/pages/Contact';
import { Panel } from '@/pages/Panel';

export function App() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/nosotros" element={<About />} />
          <Route path="/tratamientos" element={<Treatments />} />
          <Route path="/contacto" element={<Contact />} />
          <Route path="/panel/*" element={<Panel />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
