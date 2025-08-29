
import Contato from './componentes/Contato';
import Footer from './componentes/Footer';
import Home from './componentes/Home';
import Menu from './componentes/Menu';
import Projetos from './componentes/Projetos';
import SobreMim from './componentes/SobreMim';

function App() {
  return (
    <div>
      <Menu />
      <Home />
      <SobreMim />
      <Projetos />
      <Contato />
      <Footer />
    </div>
  );
}

export default App;
