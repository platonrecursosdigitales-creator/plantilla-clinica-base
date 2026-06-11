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
    <div className="dental-layout bg-white text-smile-dark-blue">
      <div style={{ gridArea: 'header' }}>
        <Header />
      </div>
      <main style={{ gridArea: 'main' }} className="w-full">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/nosotros" element={<About />} />
          <Route path="/tratamientos" element={<Treatments />} />
          <Route path="/contacto" element={<Contact />} />
          <Route path="/panel/*" element={<Panel />} />
        </Routes>
      </main>
      <div style={{ gridArea: 'footer' }}>
        <Footer />
      </div>
    </div>
  );
}

export default App;
