import { Routes, Route } from 'react-router-dom';
import Header from './Header';
import Home from './Home';
import CountryDetail from './CountryDetail';

function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/country/:code" element={<CountryDetail />} />
      </Routes>
    </div>
  )
}

export default App;
