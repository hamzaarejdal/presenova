import React, { useEffect, useState } from "react";
import QRCode from "qrcode";
import { ArrowLeft, Printer } from "lucide-react";
import "./Badges.css";

export default function BadgesPage({ api }) {
  const [filieres, setFilieres] = useState(null);
  const [filiereId, setFiliereId] = useState("");
  const [groupeId, setGroupeId] = useState(null);
  const [images, setImages] = useState({});
  const [error, setError] = useState("");

  useEffect(() => {
    api("/badges").then(({ data }) => setFilieres(data)).catch(e => setError(e.message));
  }, []);

  const filiere = filieres?.find(f => String(f.id) === filiereId);
  const groupe = filiere?.groupes.find(g => g.id === groupeId);

  // Les images QR du groupe ouvert
  useEffect(() => {
    setImages({});
    if (!groupe) return;
    let active = true;
    Promise.all(groupe.stagiaires.map(async s => [s.id, await QRCode.toDataURL(s.qr, { width: 400, margin: 1 })]))
      .then(list => { if (active) setImages(Object.fromEntries(list)); })
      .catch(() => { if (active) setError("Impossible de générer les QR Codes."); });
    return () => { active = false; };
  }, [groupe]);

  const ready = groupe && groupe.stagiaires.length > 0 && groupe.stagiaires.every(s => images[s.id]);

  if (error) return <p className="error-text">{error}</p>;
  if (!filieres) return <p className="muted">Chargement...</p>;

  if (groupe) return <>
    <div className="page-heading badges-screen-only">
      <div><h1>Badges {groupe.nom}</h1><p className="muted">{filiere.nom}, {groupe.stagiaires.length} stagiaire(s)</p></div>
      <div className="button-row">
        <button className="secondary-button" onClick={() => setGroupeId(null)}><ArrowLeft size={16}/> Retour aux groupes</button>
        <button className="primary-button" disabled={!ready} onClick={() => window.print()}><Printer size={16}/> Imprimer les badges</button>
      </div>
    </div>
    {groupe.stagiaires.length === 0 && <p className="muted">Aucun stagiaire dans ce groupe.</p>}
    <div className="badge-sheet">
      {groupe.stagiaires.map(s => <article className="badge-card" key={s.id}>
        <div className="badge-head"><span>Presenova</span><span>Carte de stagiaire</span></div>
        <div className="badge-body">
          <div className="badge-infos">
            <div className="badge-name">{s.prenom} {s.nom}</div>
            <dl>
              <dt>CIN</dt><dd>{s.cin}</dd>
              <dt>Groupe</dt><dd>{groupe.nom}</dd>
              <dt>Filière</dt><dd>{filiere.nom}</dd>
              <dt>E-mail</dt><dd>{s.email || "-"}</dd>
            </dl>
          </div>
          {images[s.id] && <img className="badge-qr" src={images[s.id]} alt={`QR Code de ${s.prenom} ${s.nom}`}/>}
        </div>
      </article>)}
    </div>
  </>;

  return <>
    <div className="page-heading"><div><h1>Badges des stagiaires</h1><p className="muted">Choisissez une filière, puis un groupe.</p></div></div>
    <section className="panel">
      <label className="field-label">Filière
        <select className="input" value={filiereId} onChange={e => setFiliereId(e.target.value)}>
          <option value="">Choisir une filière</option>
          {filieres.map(f => <option key={f.id} value={f.id}>{f.nom}</option>)}
        </select>
      </label>
    </section>
    {filiere && <div className="group-grid">
      {filiere.groupes.map(g => <button className="group-tile" key={g.id} onClick={() => setGroupeId(g.id)}>
        <span className="group-tile-name">{g.nom}</span>
        <span>{g.stagiaires.length} stagiaire(s)</span>
      </button>)}
      {filiere.groupes.length === 0 && <p className="muted">Aucun groupe dans cette filière.</p>}
    </div>}
  </>;
}