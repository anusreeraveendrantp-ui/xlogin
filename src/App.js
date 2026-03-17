
import './App.css';
import Login from './Login';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SuccessPage from './SuccessPage';

function App() {
    return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/success" element={<SuccessPage />} />
      </Routes>
    </Router>
  );
}

export default App;
