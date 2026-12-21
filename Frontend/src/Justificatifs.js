
import React, { useState } from "react";
import "./Justificatifs.css";

function Justificatifs() {

  const [justificatifs, setJustificatifs] = useState([
    {
      id: 1,
      matricule: "STG002",
      stagiaire: "Sara Amrani",
      groupe: "DEVOWFS202",
      dateAbsence: "2026-12-01",
      fichier: "certificat_medical.pdf",
      url: null,
      statut: "En attente"
    },
    {
      id: 2,
      matricule: "STG003",
      stagiaire: "Omar Alaoui",
      groupe: "DEVOWFS202",
      dateAbsence: "2026-11-28",
      fichier: "justificatif.pdf",
      url: null,
      statut: "Accepté"
    },
    {
      id: 3,
      matricule: "STG001",
      stagiaire: "Yassine Ahmed",
      groupe: "DEVOWFS202",
      dateAbsence: "2026-11-25",
      fichier: "document.pdf",
      url: null,
      statut: "Refusé"
    }
  ]);

  const [recherche, setRecherche] = useState("");
  const [filtreStatut, setFiltreStatut] = useState("Tous");

  const [form, setForm] = useState({
    matricule: "",
    stagiaire: "",
    groupe: "",
    dateAbsence: "",
    fichier: null
  });

  // Changer les champs du formulaire
  const changerForm = (e) => {
    const { name, value, files } = e.target;

    setForm({
      ...form,
      [name]: name === "fichier" ? files[0] : value
    });
  };

  // Ajouter un justificatif PDF
  const ajouterJustificatif = (e) => {
    e.preventDefault();

    if (!form.fichier) {
      alert("Veuillez sélectionner un fichier PDF !");
      return;
    }

    if (form.fichier.type !== "application/pdf") {
      alert("Seuls les fichiers PDF sont acceptés !");
      return;
    }

    const nouveau = {
      id: Date.now(),
      matricule: form.matricule,
      stagiaire: form.stagiaire,
      groupe: form.groupe,
      dateAbsence: form.dateAbsence,
      fichier: form.fichier.name,
      url: URL.createObjectURL(form.fichier),
      statut: "En attente"
    };

    setJustificatifs([...justificatifs, nouveau]);

    setForm({
      matricule: "",
      stagiaire: "",
      groupe: "",
      dateAbsence: "",
      fichier: null
    });

    e.target.reset();

    alert("Justificatif ajouté avec succès !");
  };

  // Accepter ou refuser un justificatif
  const changerStatut = (id, nouveauStatut) => {
    setJustificatifs(
      justificatifs.map((j) =>
        j.id === id
          ? { ...j, statut: nouveauStatut }
          : j
      )
    );
  };

  // Supprimer un justificatif
  const supprimerJustificatif = (id) => {
    if (window.confirm("Voulez-vous supprimer ce justificatif ?")) {
      setJustificatifs((anciens) => {
        const element = anciens.find((j) => j.id === id);

        if (element && element.url) {
          URL.revokeObjectURL(element.url);
        }

        return anciens.filter((j) => j.id !== id);
      });
    }
  };

  // Rechercher et filtrer
  const resultat = justificatifs.filter((j) => {

    const rechercheOK =
      (j.stagiaire + " " + j.matricule)
        .toLowerCase()
        .includes(recherche.toLowerCase());

    const statutOK =
      filtreStatut === "Tous" ||
      j.statut === filtreStatut;

    return rechercheOK && statutOK;
  });

  // Statistiques
  const total = justificatifs.length;

  const enAttente = justificatifs.filter(
    (j) => j.statut === "En attente"
  ).length;

  const acceptes = justificatifs.filter(
    (j) => j.statut === "Accepté"
  ).length;

  const refuses = justificatifs.filter(
    (j) => j.statut === "Refusé"
  ).length;

  // Consulter le PDF
  const consulterPDF = (j) => {
    if (j.url) {
      window.open(j.url, "_blank");
    } else {
      alert("Ce fichier est un exemple. Aucun PDF réel n'est enregistré.");
    }
  };

  return (
    <div className="justificatifs-page">

      {/* En-tête */}
      <div className="justificatifs-header">
        <div>
          <h1>Gestion des justificatifs</h1>
          <p>Consulter et gérer les justificatifs des stagiaires</p>
        </div>
      </div>

      {/* Statistiques */}
      <div className="justificatifs-stats">

        <div className="just-stat total">
          <h2>{total}</h2>
          <p>Total des justificatifs</p>
        </div>

        <div className="just-stat attente">
          <h2>{enAttente}</h2>
          <p>En attente</p>
        </div>

        <div className="just-stat accepte">
          <h2>{acceptes}</h2>
          <p>Acceptés</p>
        </div>

        <div className="just-stat refuse">
          <h2>{refuses}</h2>
          <p>Refusés</p>
        </div>

      </div>

      {/* Formulaire d'ajout */}
      <div className="ajout-justificatif">

        <h2>Ajouter un justificatif PDF</h2>

        <form onSubmit={ajouterJustificatif}>

          <input
            type="text"
            name="matricule"
            placeholder="Matricule du stagiaire"
            value={form.matricule}
            onChange={changerForm}
            required
          />

          <input
            type="text"
            name="stagiaire"
            placeholder="Nom et prénom"
            value={form.stagiaire}
            onChange={changerForm}
            required
          />

          <input
            type="text"
            name="groupe"
            placeholder="Groupe"
            value={form.groupe}
            onChange={changerForm}
            required
          />

          <input
            type="date"
            name="dateAbsence"
            value={form.dateAbsence}
            onChange={changerForm}
            required
          />

          <input
            type="file"
            name="fichier"
            accept=".pdf,application/pdf"
            onChange={changerForm}
            required
          />

          <button type="submit" className="btn-ajouter-just">
            + Ajouter le justificatif
          </button>

        </form>

      </div>

      {/* Recherche et filtre */}
      <div className="justificatifs-filtres">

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
          <option value="En attente">En attente</option>
          <option value="Accepté">Accepté</option>
          <option value="Refusé">Refusé</option>
        </select>

      </div>

      {/* Tableau */}
      <div className="justificatifs-table">

        <h2>Liste des justificatifs</h2>

        <table>

          <thead>
            <tr>
              <th>Matricule</th>
              <th>Stagiaire</th>
              <th>Groupe</th>
              <th>Date d'absence</th>
              <th>Document PDF</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {resultat.map((j) => (
              <tr key={j.id}>

                <td>{j.matricule}</td>
                <td>{j.stagiaire}</td>
                <td>{j.groupe}</td>
                <td>{j.dateAbsence}</td>

                <td>
                  <button
                    className="btn-pdf"
                    onClick={() => consulterPDF(j)}
                  >
                    Voir PDF
                  </button>
                  <span className="nom-fichier">
                    {j.fichier}
                  </span>
                </td>

                <td>
                  <span
                    className={`just-statut ${
                      j.statut === "Accepté"
                        ? "just-accepte"
                        : j.statut === "Refusé"
                        ? "just-refuse"
                        : "just-attente"
                    }`}
                  >
                    {j.statut}
                  </span>
                </td>

                <td>

                  {j.statut === "En attente" && (
                    <>
                      <button
                        className="btn-accepter"
                        onClick={() =>
                          changerStatut(j.id, "Accepté")
                        }
                      >
                        Accepter
                      </button>

                      <button
                        className="btn-refuser"
                        onClick={() =>
                          changerStatut(j.id, "Refusé")
                        }
                      >
                        Refuser
                      </button>
                    </>
                  )}

                  <button
                    className="btn-supprimer-just"
                    onClick={() => supprimerJustificatif(j.id)}
                  >
                    Supprimer
                  </button>

                </td>

              </tr>
            ))}

            {resultat.length === 0 && (
              <tr>
                <td colSpan="7">
                  Aucun justificatif trouvé.
                </td>
              </tr>
            )}

          </tbody>

        </table>

        <p className="just-resultat">
          {resultat.length} justificatif(s) trouvé(s)
        </p>

      </div>

    </div>
  );
}

export default Justificatifs;
