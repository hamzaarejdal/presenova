
import React, { useState } from "react";
import "./Notifications.css";

function Notifications() {

  const [seuil, setSeuil] = useState(3);
  const [showSettings, setShowSettings] = useState(false);

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "Alerte",
      nom: "Amine El Idrissi (DEV101)",
      message: "a atteint 3 absences non justifiées.",
      date: "Il y a 5 min",
      icon: "⚠",
      read: false
    },
    {
      id: 2,
      type: "Alerte",
      nom: "Sara Benali (DEV102)",
      message: "a atteint 3 absences non justifiées.",
      date: "Il y a 2 h",
      icon: "⚠",
      read: false
    },
    {
      id: 3,
      type: "Justificatif",
      nom: "Omar Alaoui",
      message: "a déposé un nouveau justificatif (Robotique Médicale).",
      date: "Hier",
      icon: "📄",
      read: false
    },
    {
      id: 4,
      type: "Correction",
      nom: "Demande de modification",
      message: "d'une présence – séance du 17/11.",
      date: "Hier",
      icon: "✎",
      read: true
    }
  ]);

  const marquerCommeLu = (id) => {
    setNotifications(
      notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      )
    );
  };

  const toutMarquerCommeLu = () => {
    setNotifications(
      notifications.map((n) => ({
        ...n,
        read: true
      }))
    );
  };

  const nonLues = notifications.filter(n => !n.read).length;

  const enregistrerSeuil = () => {
    if (seuil < 1) {
      alert("Le seuil doit être supérieur à zéro.");
      return;
    }

    setShowSettings(false);
    alert("Seuil configuré : " + seuil + " absences non justifiées.");
  };

  return (
    <div className="notifications-page">

      <div className="notifications-header">

        <div>
          <h1>Notifications</h1>
          <p>
            Consultez les alertes et les événements de votre application.
          </p>
        </div>

        <button
          className="mark-all-btn"
          onClick={toutMarquerCommeLu}
        >
          ✓ Tout marquer comme lu
        </button>

      </div>

      <div className="notification-summary">

        <div className="notification-summary-card">
          <span>Notifications</span>
          <h2>{notifications.length}</h2>
        </div>

        <div className="notification-summary-card">
          <span>Non lues</span>
          <h2>{nonLues}</h2>
        </div>

        <div className="notification-summary-card">
          <span>Seuil d'alerte</span>
          <h2>{seuil} absences</h2>
        </div>

      </div>

      <div className="notification-section">

        <div className="notification-section-title">
          <h3>Centre de notifications</h3>
          <span>{nonLues} nouvelles</span>
        </div>

        {notifications.length === 0 ? (

          <div className="empty-notifications">
            <span>✓</span>
            <h3>Aucune notification</h3>
            <p>Vous êtes à jour !</p>
          </div>

        ) : (

          notifications.map((n) => (

            <div
              className={`notification-card ${n.type.toLowerCase()} ${n.read ? "is-read" : ""}`}
              key={n.id}
            >

              <div className="notification-icon">
                {n.icon}
              </div>

              <div className="notification-content">

                <div className="notification-main">

                  <div className="notification-info">

                    <span className={`notification-badge ${n.type.toLowerCase()}`}>
                      {n.type}
                    </span>

                    <p>
                      <strong>{n.nom}</strong> {n.message}
                    </p>

                  </div>

                  {!n.read && (
                    <span className="unread-dot"></span>
                  )}

                </div>

                <div className="notification-footer">

                  <small>{n.date}</small>

                  <div className="notification-actions">

                    {!n.read && (
                      <button
                        className="read-btn"
                        onClick={() => marquerCommeLu(n.id)}
                      >
                        Marquer comme lu
                      </button>
                    )}

                    <a href="/stagiaires">
                      Voir le profil →
                    </a>

                  </div>

                </div>

              </div>

            </div>

          ))

        )}

      </div>

      <div className="notification-settings">

        <div>
          <h3>Configuration des alertes</h3>
          <p>
            Définissez le nombre d'absences non justifiées
            nécessaire pour déclencher une alerte.
          </p>
        </div>

        <button
          onClick={() => setShowSettings(!showSettings)}
        >
          ⚙ Configurer le seuil
        </button>

      </div>

      {showSettings && (

        <div className="threshold-modal">

          <div className="threshold-content">

            <h3>Configurer le seuil d'alerte</h3>

            <label>
              Nombre d'absences non justifiées
            </label>

            <input
              type="number"
              min="1"
              value={seuil}
              onChange={(e) => setSeuil(Number(e.target.value))}
            />

            <div className="threshold-actions">

              <button
                className="cancel-threshold"
                onClick={() => setShowSettings(false)}
              >
                Annuler
              </button>

              <button
                className="save-threshold"
                onClick={enregistrerSeuil}
              >
                Enregistrer
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default Notifications;
