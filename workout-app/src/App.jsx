import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ColorConverter from './components/ColorConverter/ColorConverter';
import TrainingTracker from './components/TrainingTracker/TrainingTracker';

function App() {
  return (
    <Router>
      <nav>
        <ul>
          <li><Link to="/">Конвертер цветов</Link></li>
          <li><Link to="/training">Учёт тренировок</Link></li>
        </ul>
      </nav>
      
      <Routes>
        <Route path="/" element={<ColorConverter />} />
        <Route path="/training" element={<TrainingTracker />} />
      </Routes>
    </Router>
  );
}

export default App;