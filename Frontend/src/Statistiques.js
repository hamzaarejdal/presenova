
import React, { useState } from "react";
import "./Statistiques.css";

function Statistiques() {
  const [periode, setPeriode] = useState("Cette année");
  const [groupe, setGroupe] = useState("Tous les groupes");

  const groupes = [
    { nom: "Groupe A", taux: 12.5 },
    { nom: "Groupe B", taux: 8.3 },
    { nom: "Groupe C", taux: 15 },
    { nom: "Groupe D", taux: 6.7 }
  ];

  const stagiaires = [
    { nom: "Ahmed El Amine", groupe: "Groupe A", absences: 3 },
    { nom: "Fatima Zahra", groupe: "Groupe B", absences: 3 },
    { nom: "Mohamed Amine", groupe: "Groupe C", absences: 3 }
  ];

  const mois = [
    { nom: "Jan", absence: 8, retard: 4 },
    { nom: "Fév", absence: 10, retard: 5 },
    { nom: "Mar", absence: 9, retard: 4 },
    { nom: "Avr", absence: 11, retard: 6 },
    { nom: "Mai", absence: 10, retard: 5 },
    { nom: "Juin", absence: 8, retard: 4 },
    { nom: "Juil", absence: 12, retard: 6 },
    { nom: "Août", absence: 14, retard: 7 },
    { nom: "Sep", absence: 16, retard: 8 },
    { nom: "Oct", absence: 20, retard: 9 },
    { nom: "Nov", absence: 15, retard: 7 },
    { nom: "Déc", absence: 10, retard: 5 }
  ];

  const exporter = (format) => {
    alert("Export " + format + " : à connecter au backend.");
  };

  const stagiairesFiltres = stagiaires.filter((s) => {
    return groupe === "Tous les groupes" || s.groupe === groupe;
  });

  return (
    <div className="stats-page">

      <div className="stats-header">
        <div>
          <h1>Statistiques</h1>
          <p>Analyse détaillée des absences et suivi des stagiaires</p>
        </div>

        <div className="stats-filters">
          <select
            value={periode}
            onChange={(e) => setPeriode(e.target.value)}
          >
            <option>Cette année</option>
            <option>Ce mois</option>
            <option>Cette semaine</option>
          </select>

          <select
            value={groupe}
            onChange={(e) => setGroupe(e.target.value)}
          >
            <option>Tous les groupes</option>
            <option>Groupe A</option>
            <option>Groupe B</option>
            <option>Groupe C</option>
            <option>Groupe D</option>
          </select>

          <button onClick={() => exporter("PDF")}>
            ↓ Exporter PDF
          </button>

          <button onClick={() => exporter("Excel")}>
            ↓ Exporter Excel
          </button>
        </div>
      </div>

      {/* INDICATEURS KPI */}

      <div className="stats-kpis">

        <div className="stats-card blue">
          <span>Total Stagiaires</span>
          <h2>120</h2>
          <small>↑ +5%</small>
        </div>

        <div className="stats-card green">
          <span>Total Séances</span>
          <h2>48</h2>
          <small>↑ +8%</small>
        </div>

        <div className="stats-card red">
          <span>Absences</span>
          <h2>27</h2>
          <small>↑ +12%</small>
        </div>

        <div className="stats-card orange">
          <span>Retards</span>
          <h2>14</h2>
          <small>↑ +7%</small>
        </div>

      </div>

      {/* GRAPHIQUES */}

      <div className="stats-charts">

        <div className="stats-box">
          <h3>Évolution des absences</h3>

          <div className="chart-legend">
            <span className="legend-red">● Absences</span>
            <span className="legend-orange">● Retards</span>
          </div>

          <div className="monthly-chart">
            {mois.map((m, index) => (
              <div className="month-column" key={index}>
                <div className="month-bars">
                  <div
                    className="month-bar absence-bar"
                    style={{ height: `${m.absence * 6}px` }}
                    title={`Absences : ${m.absence}`}
                  />

                  <div
                    className="month-bar retard-bar"
                    style={{ height: `${m.retard * 6}px` }}
                    title={`Retards : ${m.retard}`}
                  />
                </div>
                <small>{m.nom}</small>
              </div>
            ))}
          </div>
        </div>

        <div className="stats-box">
          <h3>Répartition des absences</h3>

          <div className="donut-content">
            <div className="donut-chart">
              <div className="donut-center">
                <strong>40%</strong>
                <small>Taux global</small>
              </div>
            </div>

            <div className="donut-legend">
              <p><i className="dot red-dot"></i> Absences : 27 (40%)</p>
              <p><i className="dot orange-dot"></i> Retards : 14 (20%)</p>
              <p><i className="dot green-dot"></i> Présents : 26 (40%)</p>
            </div>
          </div>
        </div>

      </div>

      {/* TAUX PAR GROUPE ET STAGIAIRES */}

      <div className="stats-bottom">

        <div className="stats-box">
          <h3>Taux d'absence par groupe</h3>

          <div className="group-chart">
            {groupes
              .filter(g => groupe === "Tous les groupes" || g.nom === groupe)
              .map((g, index) => (
                <div className="group-column" key={index}>
                  <strong>{g.taux}%</strong>

                  <div
                    className="group-bar"
                    style={{ height: `${g.taux * 9}px` }}
                  />

                  <small>{g.nom}</small>
                </div>
              ))}
          </div>
        </div>

        <div className="stats-box">
          <div className="stats-table-header">
            <h3>Stagiaires à suivre</h3>
            <a href="/stagiaires">Voir tout →</a>
          </div>

          <table>
            <thead>
              <tr>
                <th>Nom & Prénom</th>
                <th>Groupe</th>
                <th>Absences non justifiées</th>
              </tr>
            </thead>

            <tbody>
              {stagiairesFiltres.map((s, index) => (
                <tr key={index}>
                  <td>{s.nom}</td>
                  <td>{s.groupe}</td>
                  <td>
                    <span className="absence-count">
                      {s.absences}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>

    </div>
  );
}

export default Statistiques;
