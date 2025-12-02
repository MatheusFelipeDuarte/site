import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ProjectDetails from './pages/ProjectDetails';

function App() {
    const [lang, setLang] = useState('pt'); // 'pt' or 'en'

    const toggleLang = () => {
        setLang(prev => prev === 'pt' ? 'en' : 'pt');
    };

    return (
        <Router>
            <div className="app">
                <Navbar lang={lang} toggleLang={toggleLang} />
                <Routes>
                    <Route path="/" element={<Home lang={lang} />} />
                    <Route path="/project/:id" element={<ProjectDetails lang={lang} />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;
