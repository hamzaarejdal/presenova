
import React, { useState } from "react";
import "./Stagiaires.css";

function Stagiaires() {
  const [stagiaires, setStagiaires] = useState([
    {
      id: "STG001",
      nom: "Ahmed",
      prenom: "Yassine",
      email: "yassine@gmail.com",
      groupe: "DEVOWFS202"
    },
    {
      id: "STG002",
      nom: "Amrani",
      prenom: "Sara",
      email: "sara@gmail.com",
      groupe: "DEVOWFS202"
    },
    {
      id: "STG003",
      nom: "Alaoui",
      prenom: "Omar",
      email: "omar@gmail.com",
      groupe: "DEVOWFS202"
    }
  ]);

  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    email: "",
    groupe: ""
  });

  const [recherche, setRecherche] = useState("");
  const [modifierId, setModifierId] = useState(null);
  const [afficherForm, setAfficherForm] = useState(false);

  const changerForm = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const ajouterStagiaire = (e) => {
    e.preventDefault();

    if (!form.nom || !form.prenom || !form.email || !form.groupe) {
      alert("Veuillez remplir tous les champs !");
      return;
    }

    if (modifierId) {
      setStagiaires(
        stagiaires.map((s) =>
          s.id === modifierId ? { ...s, ...form } : s
        )
      );
      setModifierId(null);
    } else {
      const nouveau = {
        id: "STG" + String(Date.now()).slice(-5),
        ...form
      };

      setStagiaires([...stagiaires, nouveau]);
    }

    setForm({
      nom: "",
      prenom: "",
      email: "",
      groupe: ""
    });

    setAfficherForm(false);
  };

  const modifierStagiaire = (s) => {
    setForm({
      nom: s.nom,
      prenom: s.prenom,
      email: s.email,
      groupe: s.groupe
    });

    setModifierId(s.id);
    setAfficherForm(true);
  };

  const supprimerStagiaire = (id) => {
    if (window.confirm("Voulez-vous supprimer ce stagiaire ?")) {
      setStagiaires(stagiaires.filter((s) => s.id !== id));
    }
  };

  const resultat = stagiaires.filter((s) =>
    (s.nom + " " + s.prenom + " " + s.id + " " + s.groupe)
      .toLowerCase()
      .includes(recherche.toLowerCase())
  );

  return (
    <div className="stagiaires-page">

      <div className="stagiaires-header">
        <div>
          <h1>Gestion des stagiaires</h1>
          <p>Gérer les informations des stagiaires</p>
        </div>

        <button
          className="btn-ajouter"
          onClick={() => {
            setForm({
              nom: "",
              prenom: "",
              email: "",
              groupe: ""
            });
            setModifierId(null);
            setAfficherForm(true);
          }}
        >
          + Ajouter un stagiaire
        </button>
      </div>

      <div className="stagiaires-stat">
        <h2>{stagiaires.length}</h2>
        <p>Total des stagiaires</p>
      </div>

      <input
        className="recherche-stagiaire"
        type="text"
        placeholder="Rechercher par nom, ID ou groupe..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />

      {afficherForm && (
        <div className="form-stagiaire">
          <h2>
            {modifierId ? "Modifier le stagiaire" : "Ajouter un stagiaire"}
          </h2>

          <form onSubmit={ajouterStagiaire}>
            <input
              type="text"
              name="nom"
              placeholder="Nom"
              value={form.nom}
              onChange={changerForm}
            />

            <input
              type="text"
              name="prenom"
              placeholder="Prénom"
              value={form.prenom}
              onChange={changerForm}
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={changerForm}
            />

            <input
              type="text"
              name="groupe"
              placeholder="Groupe"
              value={form.groupe}
              onChange={changerForm}
            />

            <div className="form-actions">
              <button type="submit" className="btn-ajouter">
                {modifierId ? "Enregistrer" : "Ajouter"}
              </button>

              <button
                type="button"
                className="btn-annuler"
                onClick={() => setAfficherForm(false)}
              >
                Annuler
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="table-stagiaires">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nom</th>
              <th>Prénom</th>
              <th>Email</th>
              <th>Groupe</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {resultat.map((s) => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.nom}</td>
                <td>{s.prenom}</td>
                <td>{s.email}</td>
                <td>{s.groupe}</td>

                <td>
                  <button
                    className="btn-modifier"
                    onClick={() => modifierStagiaire(s)}
                  >
                    Modifier
                  </button>

                  <button
                    className="btn-supprimer"
                    onClick={() => supprimerStagiaire(s.id)}
                  >
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}

            {resultat.length === 0 && (
              <tr>
                <td colSpan="6">Aucun stagiaire trouvé</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default Stagiaires;
