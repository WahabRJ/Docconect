import './bootstrap';
import ReactDOM from 'react-dom/client';
import Welcome from './Components/Welcome';
import { BrowserRouter } from 'react-router-dom';
import React from 'react';


import './app.css';
import Navbar from './Components/Navbar';



ReactDOM.createRoot(document.getElementById('app')).render(


    <React.StrictMode>
        <BrowserRouter>
            <Navbar />
        </BrowserRouter>




    </React.StrictMode>


)
