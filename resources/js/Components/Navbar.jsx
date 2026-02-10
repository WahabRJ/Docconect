import React from "react";

import About from './About';
import Services from './Services';
import Reach from './Reach';
import Connect from './Connect';

import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Welcome from "./Welcome";
export default function Navbar() {

    return (
<>
        <nav className="navbar">
            <div className="logo">
                Docconnect
            </div>

            <div className="nav-links">

                <a to="/">Welcome</a>
                <a to="/about">Experties</a>
                <a to="/Services">Connect</a>
                <a to="/Story">Our Story</a>
                <a to="/Reach">Reach Out</a>



            </div>
        </nav>

    <Routes>

        <Route path='/' element={<Welcome/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/services' element={<Services/>} />
        <Route path='/reach' element={<Reach/>} />
        <Route path='/connect' element={<Connect/>} />
    </Routes>
</>

    );
}


