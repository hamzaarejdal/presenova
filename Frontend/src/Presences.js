
import React, { useState } from "react";
import "./Presences.css";

function Presences() {

  const [presences, setPresences] = useState([
    {
      id: 1,
      matricule: "STG001",
      stagiaire: "Yassine Ahmed",
      groupe: "DEVOWFS202",
      date: "2026-12-01",
      statut: "Présent"
    },
    {
      id: 2,
      matricule: "STG002",
      stagiaire: "Sara Amrani",
      groupe: "DEVOWFS202",
      date: "2026-12-01",
      statut: "Absent"
    },
    {
      id: 3,
      matricule: "STG003",
      stagiaire: "Omar Alaoui",
      groupe: "DEVOWFS202",
      date: "2026-12-01",
      statut: "Justifié"
    },
    {
      id: 4,
      matricule: "STG004",
      stagiaire: "Salma Bennani",
      groupe: "DEVOWFS202",
      date: "2026-12-02",
      statut: "Présent"
    },
    {
      id: 5,
      matricule: "STG002",
      stagiaire: "Sara Amrani",
      groupe: "DEVOWFS202",
      date: "2026-12-02",
      statut: "Absent"
    }
  ]);

  const [recherche, setRecherche] = useState("");
  const [filtreStatut, setFiltreStatut] = useState("Tous");
  const [filtreGroupe, setFiltreGroupe] = useState("Tous");
  const [filtreDate, setFiltreDate] = useState("");

  // Modifier le statut
  const changerStatut = (id, nouveauStatut) => {
    setPresences(
      presences.map((p) =>
        p.id === id
          ? { ...p, statut: nouveauStatut }
          : p
      )
    );
  };

  // Recherche et filtres
  const resultat = presences.filter((p) => {

    const correspondRecherche =
      (p.stagiaire + " " + p.matricule)
        .toLowerCase()
        .includes(recherche.toLowerCase());

    const correspondStatut =
      filtreStatut === "Tous" ||
      p.statut === filtreStatut;

    const correspondGroupe =
      filtreGroupe === "Tous" ||
      p.groupe === filtreGroupe;

    const correspondDate =
      filtreDate === "" ||
      p.date === filtreDate;

    return (
      correspondRecherche &&
      correspondStatut &&
      correspondGroupe &&
      correspondDate
    );
  });

  // Statistiques
  const totalPresent = presences.filter(
    (p) => p.statut === "Présent"
  ).length;

  const totalAbsent = presences.filter(
    (p) => p.statut === "Absent"
  ).length;

  const totalJustifie = presences.filter(
    (p) => p.statut === "Justifié"
  ).length;

  return (
    <div className="presences-page">

      {/* En-tête */}
      <div className="presences-header">
        <div>
          <h1>Gestion des présences</h1>
          <p>Suivi des présences et des absences des stagiaires</p>
        </div>
      </div>

      {/* Statistiques */}
      <div className="presences-stats">

        <div className="stat-card presence">
          <h2>{totalPresent}</h2>
          <p>Présents</p>
        </div>

        <div className="stat-card absence">
          <h2>{totalAbsent}</h2>
          <p>Absents</p>
        </div>

        <div className="stat-card justifie">
          <h2>{totalJustifie}</h2>
          <p>Absences justifiées</p>
        </div>

        <div className="stat-card total">
          <h2>{presences.length}</h2>
          <p>Total des enregistrements</p>
        </div>

      </div>

      {/* Recherche et filtres */}
      <div className="presences-filtres">

        <input
          type="text"
          placeholder="Rechercher un stagiaire..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />

        <select
          value={filtreStatut}
          onChange={(e) => setFiltreStatut(e.target.value)}
        >
          <option value="Tous">Tous les statuts</option>
          <option value="Présent">Présent</option>
          <option value="Absent">Absent</option>
          <option value="Justifié">Justifié</option>
        </select>

        <select
          value={filtreGroupe}
          onChange={(e) => setFiltreGroupe(e.target.value)}
        >
          <option value="Tous">Tous les groupes</option>
          <option value="DEVOWFS202">DEVOWFS202</option>
        </select>

        <input
          type="date"
          value={filtreDate}
          onChange={(e) => setFiltreDate(e.target.value)}
        />

        <button
          className="btn-reset"
          onClick={() => {
            setRecherche("");
            setFiltreStatut("Tous");
            setFiltreGroupe("Tous");
            setFiltreDate("");
          }}
        >
          Réinitialiser
        </button>

      </div>

      {/* Tableau des présences */}
      <div className="presences-table">

        <h2>Liste des présences</h2>

        <table>
          <thead>
            <tr>
              <th>Matricule</th>
              <th>Stagiaire</th>
              <th>Groupe</th>
              <th>Date</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {resultat.map((p) => (
              <tr key={p.id}>

                <td>{p.matricule}</td>
                <td>{p.stagiaire}</td>
                <td>{p.groupe}</td>
                <td>{p.date}</td>

                <td>
                  <span
                    className={`statut ${
                      p.statut === "Présent"
                        ? "statut-present"
                        : p.statut === "Absent"
                        ? "statut-absent"
                        : "statut-justifie"
                    }`}
                  >
                    {p.statut}
                  </span>
                </td>

                <td>

                  {p.statut === "Absent" && (
                    <>
                      <button
                        className="btn-justifier"
                        onClick={() =>
                          changerStatut(p.id, "Justifié")
                        }
                      >
                        Justifier
                      </button>

                      <button
                        className="btn-present"
                        onClick={() =>
                          changerStatut(p.id, "Présent")
                        }
                      >
                        Présent
                      </button>
                    </>
                  )}

                  {p.statut === "Justifié" && (
                    <button
                      className="btn-annuler"
                      onClick={() =>
                        changerStatut(p.id, "Absent")
                      }
                    >
                      Annuler justification
                    </button>
                  )}

                  {p.statut === "Présent" && (
                    <span className="aucune-action">-</span>
                  )}

                </td>

              </tr>
            ))}

            {resultat.length === 0 && (
              <tr>
                <td colSpan="6">
                  Aucun résultat trouvé.
                </td>
              </tr>
            )}

          </tbody>
        </table>

        <p className="resultat-count">
          {resultat.length} enregistrement(s) trouvé(s)
        </p>

      </div>

    </div>
  );
}

export default Presences;
