import React, { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import "./QRCodePage.css";

function QRCode() {
  const [stagiaires] = useState([
    { id: "STG001", nom: "Ahmed", prenom: "Yassine", groupe: "DEVOWFS202" },
    { id: "STG002", nom: "Amrani", prenom: "Sara", groupe: "DEVOWFS202" },
    { id: "STG003", nom: "Alaoui", prenom: "Omar", groupe: "DEVOWFS202" },
    { id: "STG004", nom: "Bennani", prenom: "Salma", groupe: "DEVOWFS202" }
  ]);

  const [recherche, setRecherche] = useState("");
  const [stagiaireSelectionne, setStagiaireSelectionne] = useState(null);

  const resultat = stagiaires.filter((s) =>
    (s.nom + " " + s.prenom + " " + s.id)
      .toLowerCase()
      .includes(recherche.toLowerCase())
  );

  const telechargerQR = () => {
    const canvas = document.getElementById("qr-code");
    if (!canvas) return;

    const lien = document.createElement("a");
    lien.href = canvas.toDataURL("image/png");
    lien.download = `QR-${stagiaireSelectionne.id}.png`;
    lien.click();
  };

  return (
    <div className="qr-page">
      <div className="qr-header">
        <div>
          <h1>Gestion des QR Codes</h1>
          <p>Gérer les QR Codes personnels des stagiaires</p>
        </div>
      </div>

      <div className="qr-stat">
        <h3>{stagiaires.length}</h3>
        <p>Total des stagiaires</p>
      </div>

      <div className="qr-search">
        <input
          type="text"
          placeholder="Rechercher un stagiaire..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
      </div>

      <div className="qr-table">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nom</th>
              <th>Prénom</th>
              <th>Groupe</th>
              <th>QR Code</th>
            </tr>
          </thead>

          <tbody>
            {resultat.map((s) => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.nom}</td>
                <td>{s.prenom}</td>
                <td>{s.groupe}</td>
                <td>
                  <button
                    className="qr-btn"
                    onClick={() => setStagiaireSelectionne(s)}
                  >
                    Voir QR Code
                  </button>
                </td>
              </tr>
            ))}
            {resultat.length === 0 && (
              <tr>
                <td colSpan="5">Aucun stagiaire trouvé</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {stagiaireSelectionne && (
        <div className="qr-modal">
          <div className="qr-content">
            <button
              className="qr-close"
              onClick={() => setStagiaireSelectionne(null)}
            >
              ×
            </button>

            <h2>QR Code du stagiaire</h2>

            <h3>
              {stagiaireSelectionne.prenom} {stagiaireSelectionne.nom}
            </h3>

            <p>{stagiaireSelectionne.id}</p>

            <div className="qr-image">
              <QRCodeCanvas
                id="qr-code"
                value={stagiaireSelectionne.id}
                size={220}
                level="H"
              />
            </div>

            <button className="qr-download" onClick={telechargerQR}>
              Télécharger QR Code
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default QRCode;