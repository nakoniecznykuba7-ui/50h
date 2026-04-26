import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Regulamin from './pages/Regulamin';
import PolitykaPrywatnosci from './pages/PolitykaPrywatnosci';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/regulamin" element={<Regulamin />} />
      <Route path="/polityka-prywatnosci" element={<PolitykaPrywatnosci />} />
    </Routes>
  );
}

export default App;
