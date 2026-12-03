import Aprovados from './components/Aprovados';
import Deficit from './components/Deficit';
import Dossie from './components/Dossie';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import Redes from './components/Redes';

export default function App() {
  return (
    <>
      <Header />
      <main id="conteudo" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <Deficit />
        <Dossie />
        <Aprovados />
        <Redes />
      </main>
      <Footer />
    </>
  );
}
