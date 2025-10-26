import { createRoot } from 'react-dom/client'
import './index.css'
import Particles from './components/Particals';
import App from './App.jsx'
import React from "react";
import ReactDOM from "react-dom/client";
import StartScreen from "./components/StartScreen.jsx";
import { BrowserRouter } from 'react-router';
import Router from './Router/Router';
createRoot(document.getElementById('root')).render(
  <>
  <BrowserRouter>
  <App />
  </BrowserRouter>
    </>
)
