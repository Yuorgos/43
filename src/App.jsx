import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';

const activeStyle = {
  fontWeight: 'bold',
  color: 'red',
  textDecoration: 'underline',
};

function App() {
  return (
    <BrowserRouter>
      <nav style={{ marginBottom: '20px' }}>
        <NavLink to="/" style={({ isActive }) => (isActive ? activeStyle : undefined)} end>
          Home
        </NavLink>{' '}
        |{' '}
        <NavLink to="/about" style={({ isActive }) => (isActive ? activeStyle : undefined)}>
          About
        </NavLink>{' '}
        |{' '}
        <NavLink to="/contact" style={({ isActive }) => (isActive ? activeStyle : undefined)}>
          Contact
        </NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
