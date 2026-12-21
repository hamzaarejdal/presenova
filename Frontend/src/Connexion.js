
import React, { useState } from "react";
import "./Connexion.css";

const API_URL = "http://localhost/Presenova/Backend/api";

function Connexion() {
  const [page, setPage] = useState("connexion");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  // Connexion avec PHP Backend
  const connexion = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/login.php`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify({
          email: email,
          password: password
        })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        alert(data.message || "Email ou mot de passe incorrect");
        return;
      }

      alert("Connexion réussie !");
      setPage("dashboard");

    } catch (error) {
      console.error("Erreur de connexion :", error);
      alert("Impossible de contacter le serveur.");
    } finally {
      setLoading(false);
    }
  };

  // Déconnexion avec PHP Backend
  const deconnexion = async () => {
    try {
      const response = await fetch(`${API_URL}/auth/logout.php`, {
        method: "POST",
        credentials: "include"
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        alert(data.message || "Erreur de déconnexion");
        return;
      }

      setPage("connexion");
      setEmail("");
      setPassword("");

      alert("Déconnexion réussie !");

    } catch (error) {
      console.error("Erreur de déconnexion :", error);
      alert("Impossible de contacter le serveur.");
    }
  };

  return (
    <div>
      {page === "connexion" && (
        <div className="login">
          <h1>Gestion des Absences</h1>

          <form onSubmit={connexion}>
            <h2>Connexion</h2>

            <input
              type="email"
              placeholder="Adresse Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? "Connexion..." : "Se connecter"}
            </button>
          </form>
        </div>
      )}

      {page === "dashboard" && (
        <div>
          <h1>Tableau de bord</h1>

          <button onClick={() => setPage("qr")}>
            QR Code
          </button>

          <button onClick={() => setPage("stagiaires")}>
            Stagiaires
          </button>

          <button onClick={() => setPage("absences")}>
            Absences
          </button>

          <button onClick={() => setPage("justificatifs")}>
            Justificatifs
          </button>

          <button onClick={() => setPage("statistiques")}>
            Statistiques
          </button>

          <button onClick={() => setPage("notifications")}>
            Notifications
          </button>

          <button onClick={deconnexion}>
            Déconnexion
          </button>
        </div>
      )}

      {page === "qr" && <h1>Page QR Code</h1>}

      {page === "stagiaires" && <h1>Page Stagiaires</h1>}

      {page === "absences" && <h1>Page Absences</h1>}

      {page === "justificatifs" && <h1>Page Justificatifs</h1>}

      {page === "statistiques" && <h1>Page Statistiques</h1>}

      {page === "notifications" && <h1>Page Notifications</h1>}
    </div>
  );
}

export default Connexion;
