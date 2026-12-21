import './App.css';
import './Assets/Css/Global.css';
import './Assets/Css/Animations.css';

import { BrowserRouter } from 'react-router-dom';

import AppRoutes from './Routers/AppRoutes';

import Header from './Components/Header';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';

function App() {
    return (
        <BrowserRouter>
            <div className="App">

                <Header />
                <Navbar />
                <AppRoutes />
                <Footer />
            </div>
        </BrowserRouter>
    );
}

export default App;