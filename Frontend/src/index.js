import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

import reportWebVitals from './reportWebVitals';
import Connexion from '.Connexion';
import Presences from "./Presences";
import Stagiaires from "./Stagiaires";
import QRCodePage from "./QRCodePage";
import Justificatifs from "./Justificatifs";
import Notifications from "./Notifications";

import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';

import { Provider } from 'react-redux';




const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <Provider>
      <BrowserRouter>
      <Link to="/connexion"> Gestion de la connexion</Link>
      <Link to="/stagiaires"> Gestion des stagiaires</Link>
      <Link to="/qr-code"> Générer un QR Code</Link>
      <Link to="/presences"> Gestion des présences</Link>
      <Link to="/justificatifs"> Gestion des justificatifs</Link>
      <Link to="/notifications"> Gestion des notifications</Link>

      
        <Routes>
          <Route path="/connexion" element={<Connexion />} />
          <Route path="/stagiaires" element={<Stagiaires />} />
          <Route path="/qr-code" element={<QRCodePage />} />
          <Route path="/presences" element={<Presences />} />
          <Route path="/justificatifs" element={<Justificatifs />} />
          <Route path="/notifications" element={<Notifications />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);

reportWebVitals();