import React, { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import BadgesPage from "./Badges.jsx";
import { Html5Qrcode } from "html5-qrcode";
import {
  Users, QrCode, ClipboardCheck, FileCheck2, ChartNoAxesCombined,
  Bell, LogOut, Menu, Search, Plus, Download, Eye, Pencil, Trash2, X,
  CalendarDays, CheckCircle2, AlertTriangle, Upload, Camera, ShieldCheck,
  ChevronRight, Mail, LockKeyhole, Filter, FileText, CircleHelp, IdCard
} from "lucide-react";

const initialTrainees = [
  { id: 1, nom: "El Idrissi", prenom: "Amine", cin: "AB123456", groupe: "DEV101", filiere: "Développement Digital", email: "amine.elidrissi@exemple.ma", absences: 5, seances: 40 },
  { id: 2, nom: "Benali", prenom: "Sara", cin: "BK778812", groupe: "DEV102", filiere: "Développement Digital", email: "sara.benali@exemple.ma", absences: 4, seances: 40 },
  { id: 3, nom: "Rami", prenom: "Youssef", cin: "CD556701", groupe: "ID201", filiere: "Infographie", email: "youssef.rami@exemple.ma", absences: 3, seances: 40 },
  { id: 4, nom: "Tazi", prenom: "Imane", cin: "EE902345", groupe: "DEV101", filiere: "Développement Digital", email: "imane.tazi@exemple.ma", absences: 3, seances: 40 },
  { id: 5, nom: "Alaoui", prenom: "Omar", cin: "AA450987", groupe: "DEV101", filiere: "Développement Digital", email: "omar.alaoui@exemple.ma", absences: 1, seances: 40 },
  { id: 6, nom: "Chraibi", prenom: "Salma", cin: "BE661120", groupe: "DEV102", filiere: "Développement Digital", email: "salma.chraibi@exemple.ma", absences: 0, seances: 40 },
  { id: 7, nom: "Lahlou", prenom: "Karim", cin: "BH334455", groupe: "ID201", filiere: "Infographie", email: "karim.lahlou@exemple.ma", absences: 2, seances: 40 },
  { id: 8, nom: "Mansouri", prenom: "Nadia", cin: "CB908877", groupe: "DEV102", filiere: "Développement Digital", email: "nadia.mansouri@exemple.ma", absences: 1, seances: 40 }
];
const nav = [
  ["qr", "QR Code", QrCode],
  ["trainees", "Stagiaires", Users],
  ["badges", "Badges", IdCard],
  ["attendance", "Présence", ClipboardCheck],
  ["proofs", "Justificatifs", FileCheck2],
  ["stats", "Statistiques", ChartNoAxesCombined],
  ["notifications", "Notifications", Bell]
];
const rolePermissions = {
  administrateur: ["qr", "trainees", "badges", "attendance", "proofs", "stats", "notifications"],
  responsable: ["trainees", "badges", "attendance", "proofs", "stats", "notifications"],
  formateur: ["qr", "attendance", "notifications"],
  stagiaire: ["qr", "proofs", "notifications"]
};
// Accepte "Formateur", " formateur ", { name: "formateur" } ou roles: [...]
const getRole = (user) => {
  const raw = user?.role ?? user?.roles?.[0];
  const name = typeof raw === "string" ? raw : raw?.name ?? raw?.nom;
  return String(name || "").trim().toLowerCase();
};
const DELAI = 10 * 60 * 1000; // 10 minutes après le début de la séance
// Mode sombre : surcharge des classes de styles.css
const DARK_CSS = `
:root[data-theme="dark"] { color-scheme: dark; }
[data-theme="dark"] body, [data-theme="dark"] .app-shell, [data-theme="dark"] .main-area, [data-theme="dark"] .page-wrap { background: #0f172a !important; color: #e2e8f0 !important; }
[data-theme="dark"] :is(.topbar, .panel, .stat-card, .modal-card, .notification-card, .user-chip) { background: #1e293b !important; border-color: #334155 !important; color: #e2e8f0 !important; }
[data-theme="dark"] .sidebar { background: #0b1220 !important; }
[data-theme="dark"] .main-area :is(h1, h2, h3, h4, b, strong, td, label), [data-theme="dark"] .modal-card :is(h2, h3, h4, b, label, p) { color: #f1f5f9 !important; }
[data-theme="dark"] :is(.muted, small, th, .breadcrumb, .date-label) { color: #94a3b8 !important; }
[data-theme="dark"] :is(input, select, .secondary-button, .file-drop, .bottom-note, .qr-reader, thead tr, th, .help-card, .icon-button) { background: #273449 !important; border-color: #3b4a63 !important; color: #e2e8f0 !important; }
[data-theme="dark"] :is(td, th, tr, .table-footer, .modal-header) { border-color: #334155 !important; }
`;
const today = new Date().toISOString().slice(0, 10);
const pct = (a, s) => s ? ((a / s) * 100).toFixed(1) : "0.0";
const readStore = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};

export default function App() {
  const [logged, setLogged] = useState(() => Boolean(sessionStorage.getItem("presenova_token")));
  const [currentUser, setCurrentUser] = useState(() => {
    try { return JSON.parse(sessionStorage.getItem("presenova_user") || "null"); } catch { return null; }
  });
  const [page, setPage] = useState("attendance");
  const role = getRole(currentUser);
  const allowedPages = rolePermissions[role] || [];
  const visibleNav = nav.filter(([id]) => allowedPages.includes(id));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [trainees, setTrainees] = useState(() => readStore("ga_trainees", initialTrainees));
  const [attendance, setAttendance] = useState([]);
  const [proofs, setProofs] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [selected, setSelected] = useState(null);
  const [toast, setToast] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);
  const [dark, setDark] = useState(() => readStore("presenova_dark", false));
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("presenova_dark", JSON.stringify(dark));
  }, [dark]);
  const [session, setSession] = useState(null);

  useEffect(() => { localStorage.setItem("ga_trainees", JSON.stringify(trainees)); }, [trainees]);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(""), 2800); return () => clearTimeout(t); }, [toast]);
  useEffect(() => {
    if (logged && allowedPages.length > 0 && !allowedPages.includes(page)) setPage(allowedPages[0]);
  }, [logged, role, page]);


  const changePage = (p) => {
    if (!allowedPages.includes(p)) return;
    setPage(p);
    setMobileOpen(false);
    setSelected(null);
  };
  const API_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8082/api";
  // Appel API authentifié
  const api = async (path, method = "GET", body) => {
    const response = await fetch(`${API_URL}${path}`, {
      method,
      headers: { "Content-Type": "application/json", "Accept": "application/json", "Authorization": `Bearer ${sessionStorage.getItem("presenova_token")}` },
      body: body ? JSON.stringify(body) : undefined
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Erreur du serveur.");
    return data;
  };
  // Les stagiaires viennent de la base de données
  const loadTrainees = async () => {
    const { data } = await api("/stagiaires");
    setTrainees(data.map(t => ({ ...t, email: t.email || "", absences: 0, seances: 0 })));
  };
  useEffect(() => {
    if (logged) loadTrainees().catch(e => setToast(e.message));
  }, [logged, currentUser?.email]);
  // Présences et séance : la base de données fait foi
  const sessionRef = useRef(null);
  const loadPresences = async () => {
    const [{ data, session: s }, justificatifs, notifs] = await Promise.all([
      api("/presences"),
      role !== "formateur" ? api("/justificatifs") : null,
      api("/notifications")
    ]);
    const next = s ? { ...s, startedAt: Date.now() - s.elapsed * 1000 } : null;
    const before = sessionRef.current;
    if (before && !before.closed && next?.closed && before.group === next.group) setToast(`Séance ${next.group} clôturée`);
    sessionRef.current = next;
    setAttendance(data);
    setSession(next);
    if (justificatifs) setProofs(justificatifs.data);
    setNotifications(notifs.data);
  };
  const loadRef = useRef(loadPresences);
  loadRef.current = loadPresences;
  useEffect(() => {
    if (!logged) { sessionRef.current = null; setAttendance([]); setProofs([]); setNotifications([]); setSession(null); return; }
    let busy = false;
    const load = async () => {
      if (busy || document.hidden) return;
      busy = true;
      try { await loadRef.current(); } catch (e) { console.error(e); } finally { busy = false; }
    };
    loadRef.current().catch(e => console.error(e));
    const timer = setInterval(load, 10000);
    return () => clearInterval(timer);
  }, [logged, currentUser?.email]);
  const startSession = async (group) => {
    try {
      const { created } = await api("/seances", "POST", { groupe: group });
      if (!created) setToast(`Une séance ${group} existe déjà aujourd'hui`);
      await loadRef.current();
    } catch (e) { setToast(e.message); }
  };
  const scan = async (value, isQr = false) => {
    try {
      const { nom } = await api("/pointage", "POST", isQr ? { qr: value } : { code: String(value) });
      setToast(`${nom} : présence confirmée`);
      await loadRef.current();
    } catch (e) { setToast(e.message); }
  };
  const savePresences = async (date, rows) => {
    await api("/presences", "PUT", { date, rows });
    await loadRef.current();
  };
  // Justificatifs : envoi du PDF, décision et consultation
  const authHeaders = () => ({ "Accept": "application/json", "Authorization": `Bearer ${sessionStorage.getItem("presenova_token")}` });
  const uploadProof = async (absenceId, file) => {
    const form = new FormData();
    form.append("absence_id", absenceId);
    form.append("fichier", file);
    const response = await fetch(`${API_URL}/justificatifs`, { method: "POST", headers: authHeaders(), body: form });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Envoi impossible.");
    await loadRef.current();
  };
  const decideProof = async (id, status) => {
    try { await api(`/justificatifs/${id}`, "PUT", { status }); await loadRef.current(); setToast(`Justificatif ${status.toLowerCase()}`); }
    catch (e) { setToast(e.message); }
  };
  const openProof = async (id) => {
    const tab = window.open("", "_blank");
    try {
      const response = await fetch(`${API_URL}/justificatifs/${id}/fichier`, { headers: authHeaders() });
      if (!response.ok) throw new Error("Fichier introuvable.");
      const url = URL.createObjectURL(await response.blob());
      if (tab) tab.location = url; else window.location.assign(url);
    } catch (e) { tab?.close(); setToast(e.message); }
  };
  const markRead = async (id) => {
    try { await api(id ? `/notifications/${id}/lu` : "/notifications/lu", "PUT"); await loadRef.current(); }
    catch (e) { setToast(e.message); }
  };
  const changePassword = (data) => api("/password", "PUT", data);
  const login = async (email, password) => {
    const response = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({ email, password })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Email ou mot de passe incorrect.");
    if (!rolePermissions[getRole(data.user)]) throw new Error("Rôle utilisateur inconnu.");
    sessionStorage.setItem("presenova_token", data.token);
    sessionStorage.setItem("presenova_user", JSON.stringify(data.user));
    setCurrentUser(data.user);
    setLogged(true);
    setToast("Connexion réussie");
  };
  const logout = () => {
    const token = sessionStorage.getItem("presenova_token");
    // On quitte l'écran tout de suite, le serveur est prévenu en arrière-plan
    sessionStorage.removeItem("presenova_token");
    sessionStorage.removeItem("presenova_user");
    setCurrentUser(null);
    setLogged(false);
    setSelected(null);
    setProfileOpen(false);
    setPage("attendance");
    if (token) {
      fetch(`${API_URL}/logout`, {
        method: "POST",
        headers: { "Accept": "application/json", "Authorization": `Bearer ${token}` }
      }).catch(error => console.error("Erreur de déconnexion :", error));
    }
  };

  if (!logged) return <Login onLogin={login} />;
  const myId = trainees.find(t => t.email.toLowerCase() === currentUser?.email?.toLowerCase())?.id;
  const displayName = (currentUser?.nom || "Utilisateur").replace(/\s+test$/i, "");
  const unread = notifications.filter(n => !n.read).length;
  // Statistiques = données initiales + présences enregistrées
  const traineesStats = trainees.map(t => {
    const records = attendance.filter(a => a.traineeId === t.id && !a.pending);
    return { ...t, seances: t.seances + records.length, absences: t.absences + records.filter(a => a.status === "Absent").length };
  });

  return <div className="app-shell">
    <aside className={`sidebar ${mobileOpen ? "open" : ""}`}>
      <div className="brand"><div className="brand-mark"><ShieldCheck size={23}/></div><div><strong>Presenova</strong><small>Gestion des présences</small></div></div>
      <div className="nav-label">MENU PRINCIPAL</div>
      <nav>{visibleNav.map(([id, label, Icon]) => <button key={id} className={`nav-link ${page === id ? "active" : ""}`} onClick={() => changePage(id)}><Icon size={19}/><span>{label}</span>{id === "notifications" && unread > 0 && <b className="nav-count">{unread}</b>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="help-card"><CircleHelp size={18}/><div><b>Besoin d'aide ?</b><small>Consultez le guide</small></div></div><button className="nav-link logout" onClick={logout}><LogOut size={19}/><span>Déconnexion</span></button></div>
    </aside>
    {mobileOpen && <div className="mobile-overlay" onClick={() => setMobileOpen(false)} />}
    <main className="main-area">
      <header className="topbar"><button className="icon-button menu-button" onClick={() => setMobileOpen(!mobileOpen)}><Menu/></button><div className="breadcrumb">Espace {role} <ChevronRight size={14}/> <b>{visibleNav.find(n => n[0] === page)?.[1]}</b></div><div className="top-actions"><span className="date-label"><CalendarDays size={15}/> {new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}</span><button className="icon-button notification-top" onClick={() => changePage("notifications")}><Bell size={19}/>{unread > 0 && <i/>}</button><div className="user-chip" role="button" tabIndex={0} title="Mon profil" style={{ cursor: "pointer" }} onClick={() => setProfileOpen(true)} onKeyDown={e => e.key === "Enter" && setProfileOpen(true)}><div className="avatar small">{displayName.slice(0, 2).toUpperCase()}</div><div><b>{displayName}</b><small>{role || "Compte"}</small></div></div></div></header>
      <div className="page-wrap">
        {allowedPages.includes("qr") && page === "qr" && <QRPage api={api} role={role} userEmail={currentUser?.email} trainees={trainees} session={session} onStart={startSession} onScan={scan} />}
        {allowedPages.includes("trainees") && page === "trainees" && <TraineesPage trainees={trainees} api={api} reload={loadTrainees} onSelect={setSelected} notify={setToast}/>}
        {allowedPages.includes("badges") && page === "badges" && <BadgesPage api={api}/>}
        {allowedPages.includes("attendance") && page === "attendance" && <AttendancePage trainees={trainees} attendance={attendance} savePresences={savePresences} notify={setToast}/>}
        {allowedPages.includes("proofs") && page === "proofs" && <ProofsPage role={role} userEmail={currentUser?.email} trainees={trainees} attendance={attendance} proofs={proofs} uploadProof={uploadProof} decideProof={decideProof} openProof={openProof} notify={setToast}/>}
        {allowedPages.includes("stats") && page === "stats" && <StatsPage trainees={traineesStats} attendance={attendance}/>}
        {allowedPages.includes("notifications") && page === "notifications" && <NotificationsPage notifications={notifications} markRead={markRead}/>}
        {allowedPages.length === 0 && <Empty text="Rôle non reconnu. Déconnectez-vous puis reconnectez-vous."/>}
      </div>
    </main>
    {selected && <ProfileModal trainee={traineesStats.find(t => t.id === selected.id) || selected} attendance={attendance} onClose={() => setSelected(null)}/>}
    {profileOpen && <AccountModal changePassword={changePassword} name={displayName} email={currentUser?.email} role={role} trainee={role === "stagiaire" ? traineesStats.find(t => t.id === myId) : null} dark={dark} setDark={setDark} onClose={() => setProfileOpen(false)}/>}
    <style>{DARK_CSS}</style>
    {toast && <div className="toast"><CheckCircle2 size={18}/>{toast}</div>}
  </div>;
}

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) { setError("Veuillez remplir tous les champs."); return; }
    setError("");
    setLoading(true);
    try { await onLogin(email.trim(), password); }
    catch (err) { setError(err.message || "Impossible de contacter le serveur."); }
    finally { setLoading(false); }
  };
  return <div className="login-screen"><div className="login-decoration"><div className="decor-circle one"/><div className="decor-circle two"/><div className="login-brand"><div className="brand-mark large"><ShieldCheck size={30}/></div><h1>Presenova</h1><p>Gestion des absences des stagiaires</p></div><div className="login-footer">Plateforme de suivi pédagogique · 2026</div></div><div className="login-panel"><form className="login-card" onSubmit={submit}><div className="login-icon"><LockKeyhole size={25}/></div><p className="eyebrow">BIENVENUE</p><h2>Connexion</h2><p className="muted">Connectez-vous à votre espace de gestion.</p><label>Adresse e-mail</label><div className="field-icon"><Mail size={17}/><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="nom@etablissement.ma"/></div><label>Mot de passe</label><div className="field-icon"><LockKeyhole size={17}/><input type={show ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} placeholder="Votre mot de passe"/><button type="button" className="show-password" onClick={() => setShow(!show)}>{show ? "Masquer" : "Afficher"}</button></div>{error && <p className="error-text">{error}</p>}<button className="primary-button full" type="submit" disabled={loading}>{loading ? "Connexion..." : "Se connecter"} <ChevronRight size={17}/></button></form></div></div>;
}

function PageHeading({ eyebrow = "GESTION PÉDAGOGIQUE", title, subtitle, action }) {
  return <div className="page-heading"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="muted">{subtitle}</p></div>{action}</div>;
}
function StatCard({ label, value, hint, icon: Icon, color = "blue" }) {
  return <div className="stat-card"><div className={`stat-icon ${color}`}><Icon size={20}/></div><div className="stat-content"><span>{label}</span><strong>{value}</strong><small>{hint}</small></div></div>;
}
function Empty({ text }) { return <div className="empty-state"><FileText size={25}/><p>{text}</p></div>; }

function QRPage({ api, role, userEmail, trainees, session, onStart, onScan }) {
  const groups = [...new Set(trainees.map(t => t.groupe))];
  const [group, setGroup] = useState(session && !session.closed ? session.group : groups[0]);
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const i = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(i); }, []);
  const running = Boolean(session && !session.closed);
  const left = running ? Math.max(0, Math.ceil((session.startedAt + DELAI - now) / 1000)) : 0;
  // La caméra reste active : on garde toujours la dernière version de onScan
  const onScanRef = useRef(onScan);
  onScanRef.current = onScan;
  const lastScan = useRef("");
  // Le stagiaire ne voit que son propre QR Code
  const qrList = role === "stagiaire" ? trainees.filter(t => t.email.toLowerCase() === userEmail?.toLowerCase()) : trainees;
  const [current, setCurrent] = useState(qrList[0]?.id || "");
  const [qr, setQr] = useState("");
  const [scanMessage, setScanMessage] = useState("");
  const scannerInstance = useRef(null);
  const trainee = qrList.find(t => String(t.id) === String(current)) || qrList[0];
  const canScan = role !== "stagiaire";
  const canShowQr = role === "stagiaire";
  const [qrError, setQrError] = useState("");
  // Jeton permanent signé par le serveur
  useEffect(() => {
    if (!canShowQr) return;
    let active = true;
    const load = async () => {
      try {
        const { token } = await api("/qr");
        const image = await QRCode.toDataURL(token, { width: 260, margin: 2, color: { dark: "#173f70", light: "#ffffff" } });
        if (active) { setQr(image); setQrError(""); }
      } catch (e) { if (active) { setQr(""); setQrError(e.message); } }
    };
    load();
    return () => { active = false; };
  }, [canShowQr]);
  const stopScanner = () => {
    if (scannerInstance.current?.isScanning) scannerInstance.current.stop().catch(() => {});
  };
  useEffect(() => () => stopScanner(), []);
  const startScanner = async () => {
    try {
      if (!scannerInstance.current) scannerInstance.current = new Html5Qrcode("qr-reader");
      if (scannerInstance.current.isScanning) return;
      await scannerInstance.current.start({ facingMode: "environment" }, { fps: 10, qrbox: { width: 220, height: 220 } }, (decoded) => {
        if (decoded === lastScan.current) return;
        lastScan.current = decoded;
        if (!decoded.startsWith("PRESENOVA:S:")) { setScanMessage("QR Code non valide."); return; }
        onScanRef.current(decoded, true); setScanMessage("Code lu.");
      }, () => {});
      lastScan.current = "";
      onStart(group);
    } catch { setScanMessage("Impossible d'ouvrir la caméra. Vérifiez l'autorisation ou utilisez la saisie manuelle."); }
  };
  return <><PageHeading title="Présence par QR Code" subtitle="Chaque stagiaire possède un QR Code personnel pour valider rapidement sa présence."/><div className="two-col qr-layout" style={canScan && canShowQr ? undefined : { display: "block", maxWidth: 640, margin: "0 auto" }}>{canShowQr && <section className="panel qr-generate"><div className="panel-heading"><div><h3>Mon QR Code</h3><p className="muted">Présentez-le au formateur. Il est personnel et permanent.</p></div><span className="soft-badge"><QrCode size={14}/> QR permanent</span></div>{trainee && <div className="qr-person"><div className="qr-image">{qr && <img src={qr} alt="Mon QR Code"/>}</div><h3>{trainee.prenom} {trainee.nom}</h3><p className="muted">{trainee.cin} · {trainee.groupe}</p></div>}{qrError && <p className="error-text">{qrError}</p>}</section>}{canScan && <section className="panel"><div className="panel-heading"><div><h3>Scanner un QR Code</h3><p className="muted">Utilisez la caméra de votre appareil.</p></div><div className="quick-icon"><Camera size={19}/></div></div><label className="form-label">Groupe de la séance</label><select className="input" value={running ? session.group : group} disabled={running} onChange={e => setGroup(e.target.value)}>{groups.map(g => <option key={g}>{g}</option>)}</select>{running && <p className="helper-text">Temps restant : {Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}</p>}{session && session.closed && session.date === today && <p className="helper-text">Séance {session.group} clôturée.</p>}<div id="qr-reader" className="qr-reader"><div className="camera-placeholder"><Camera size={30}/><b>Zone de lecture</b><span>La caméra s'affichera ici après activation.</span></div></div><div className="button-row"><button className="primary-button" onClick={startScanner}><Camera size={17}/> Activer la caméra</button><button className="secondary-button" onClick={stopScanner}>Arrêter</button></div>{scanMessage && <p className="helper-text">{scanMessage}</p>}<div className="manual-scan"><label className="form-label">Ou saisir l'identifiant / CIN</label><ManualScan onScan={onScan}/></div></section>}</div></>;
}
function ManualScan({ onScan }) { const [value, setValue] = useState(""); return <div className="inline-form"><input className="input" value={value} onChange={e => setValue(e.target.value)} placeholder="Ex. 1 ou AB123456"/><button className="primary-button" onClick={() => { if (value.trim()) onScan(value.trim()); setValue(""); }}>Valider</button></div>; }

function TraineesPage({ trainees, api, reload, onSelect, notify }) {
  const [query, setQuery] = useState(""); const [group, setGroup] = useState("Tous"); const [modal, setModal] = useState(false); const [edit, setEdit] = useState(null);
  const filtered = trainees.filter(t => `${t.nom} ${t.prenom} ${t.cin}`.toLowerCase().includes(query.toLowerCase()) && (group === "Tous" || t.groupe === group));
  const [shown, more] = useMore(filtered, `${query}|${group}`);
  const save = async (data) => {
    try {
      await api(edit ? `/stagiaires/${edit.id}` : "/stagiaires", edit ? "PUT" : "POST", data);
      await reload();
      setModal(false); setEdit(null); notify(edit ? "Stagiaire modifié" : "Stagiaire ajouté");
    } catch (e) { notify(e.message); }
  };
  const remove = async (t) => {
    if (!window.confirm(`Supprimer ${t.prenom} ${t.nom} ?`)) return;
    try { await api(`/stagiaires/${t.id}`, "DELETE"); await reload(); notify("Stagiaire supprimé"); }
    catch (e) { notify(e.message); }
  };
  return <><PageHeading title="Gestion des stagiaires" subtitle="Consultez les profils, recherchez et gérez les stagiaires." action={<button className="primary-button" onClick={() => { setEdit(null); setModal(true); }}><Plus size={17}/> Ajouter un stagiaire</button>}/><section className="panel"><div className="toolbar"><div className="search-box"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Rechercher par nom, prénom ou CIN..."/></div><div className="select-wrap"><Filter size={16}/><select value={group} onChange={e => setGroup(e.target.value)}><option>Tous</option>{[...new Set(trainees.map(t => t.groupe))].map(g => <option key={g}>{g}</option>)}</select></div><span className="result-count">{filtered.length} stagiaire(s)</span></div><div className="table-wrap"><table><thead><tr><th>Stagiaire</th><th>CIN</th><th>Groupe</th><th>Filière</th><th>Taux d'absence</th><th>Actions</th></tr></thead><tbody>{shown.map(t => <tr key={t.id}><td><div className="person-cell"><div className="avatar">{t.prenom[0]}{t.nom[0]}</div><div><b>{t.prenom} {t.nom}</b><small>{t.email}</small></div></div></td><td>{t.cin}</td><td><span className="group-tag">{t.groupe}</span></td><td>{t.filiere}</td><td><b>{pct(t.absences, t.seances)} %</b></td><td><div className="actions"><button title="Voir le profil" onClick={() => onSelect(t)}><Eye size={16}/></button><button title="Modifier" onClick={() => { setEdit(t); setModal(true); }}><Pencil size={16}/></button><button title="Supprimer" className="delete" onClick={() => remove(t)}><Trash2 size={16}/></button></div></td></tr>)}</tbody></table>{filtered.length === 0 && <Empty text="Aucun stagiaire trouvé."/>}</div>{more}</section>{modal && <TraineeForm trainee={edit} onClose={() => setModal(false)} onSave={save}/>}</>;
}
function TraineeForm({ trainee, onClose, onSave }) { const [form, setForm] = useState(trainee || { nom: "", prenom: "", cin: "", groupe: "DEV101", filiere: "Développement Digital", email: "" }); const set = (k, v) => setForm(f => ({ ...f, [k]: v })); return <Modal title={trainee ? "Modifier le stagiaire" : "Ajouter un stagiaire"} onClose={onClose}><form onSubmit={e => { e.preventDefault(); onSave(form); }} className="form-grid"><Field label="Nom"><input required className="input" value={form.nom} onChange={e => set("nom", e.target.value)}/></Field><Field label="Prénom"><input required className="input" value={form.prenom} onChange={e => set("prenom", e.target.value)}/></Field><Field label="CIN"><input required className="input" value={form.cin} onChange={e => set("cin", e.target.value)}/></Field><Field label="Groupe"><input required className="input" value={form.groupe} onChange={e => set("groupe", e.target.value)}/></Field><Field label="Filière"><input required className="input" value={form.filiere} onChange={e => set("filiere", e.target.value)}/></Field><Field label="E-mail"><input type="email" required className="input" value={form.email} onChange={e => set("email", e.target.value)}/></Field>{!trainee && <Field label="Mot de passe (8 caractères min.)"><input type="password" minLength={8} className="input" value={form.password || ""} onChange={e => set("password", e.target.value)}/></Field>}<div className="modal-actions"><button type="button" className="secondary-button" onClick={onClose}>Annuler</button><button className="primary-button">Enregistrer</button></div></form></Modal>; }
function Field({ label, children }) { return <label className="field-label">{label}{children}</label>; }
function Modal({ title, onClose, children }) { return <div className="modal-backdrop" onMouseDown={onClose}><div className="modal-card" onMouseDown={e => e.stopPropagation()}><div className="modal-header"><h3>{title}</h3><button className="icon-button" onClick={onClose}><X size={19}/></button></div>{children}</div></div>; }
function ProfileModal({ trainee, attendance, onClose }) { const records = attendance.filter(a => a.traineeId === trainee.id); return <Modal title="Profil du stagiaire" onClose={onClose}><div className="profile-top"><div className="avatar profile-avatar">{trainee.prenom[0]}{trainee.nom[0]}</div><div><h2>{trainee.prenom} {trainee.nom}</h2><p className="muted">{trainee.cin} · {trainee.groupe}</p><span className={`status ${trainee.absences >= 5 ? "danger" : trainee.absences >= 3 ? "warning" : "success"}`}>{trainee.absences >= 5 ? "Alerte" : trainee.absences >= 3 ? "À suivre" : "Normal"}</span></div></div><div className="profile-stats"><div><b>{trainee.seances}</b><small>Séances</small></div><div><b>{trainee.absences}</b><small>Absences</small></div><div><b>{pct(trainee.absences, trainee.seances)} %</b><small>Taux d'absence</small></div></div><div className="profile-details"><p><Mail size={16}/>{trainee.email}</p><p><Users size={16}/>{trainee.filiere}</p></div><h4 className="section-subtitle">Historique récent</h4>{records.length ? records.slice(-5).reverse().map(r => <div className="history-row" key={r.id}><span>{r.date}</span><span className={`status ${r.status === "Présent" ? "success" : r.status === "Absent" ? "danger" : "warning"}`}>{r.status}</span></div>) : <p className="muted">Aucune présence enregistrée dans cette démonstration.</p>}</Modal>; }

function PasswordForm({ changePassword }) {
  const empty = { current: "", password: "", password_confirmation: "" };
  const [form, setForm] = useState(empty);
  const [message, setMessage] = useState("");
  const submit = async (e) => {
    e.preventDefault();
    if (form.password !== form.password_confirmation) return setMessage("Les deux mots de passe sont différents.");
    try { await changePassword(form); setForm(empty); setMessage("Mot de passe modifié."); }
    catch (err) { setMessage(err.message); }
  };
  const input = (key, label) => <Field label={label}><input type="password" required minLength={key === "current" ? undefined : 8} className="input" value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}/></Field>;
  return <form onSubmit={submit} className="upload-form">{input("current", "Mot de passe actuel")}{input("password", "Nouveau mot de passe (8 caractères min.)")}{input("password_confirmation", "Confirmer le nouveau mot de passe")}{message && <p className="helper-text">{message}</p>}<button className="primary-button full">Changer le mot de passe</button></form>;
}

function AccountModal({ changePassword, name, email, role, trainee, dark, setDark, onClose }) {
  const infos = [["Nom", name], ["E-mail", email || "—"], ["Rôle", role]];
  if (trainee) infos.push(["CIN", trainee.cin], ["Groupe", trainee.groupe], ["Filière", trainee.filiere], ["Absences", trainee.absences], ["Taux d'absence", `${pct(trainee.absences, trainee.seances)} %`]);
  return <Modal title="Mon profil" onClose={onClose}>
    <div className="profile-top"><div className="avatar profile-avatar">{name.slice(0, 2).toUpperCase()}</div><div><h2>{name}</h2><p className="muted">{role}</p></div></div>
    {infos.map(([label, value]) => <div className="history-row" key={label}><span className="muted">{label}</span><b>{value}</b></div>)}
    <h4 className="section-subtitle">Paramètres</h4>
    <div className="history-row"><span>Mode sombre</span><button type="button" className="secondary-button" onClick={() => setDark(!dark)}>{dark ? "Désactiver" : "Activer"}</button></div>
    <PasswordForm changePassword={changePassword}/>
  </Modal>;
}

function AttendancePage({ trainees, attendance, savePresences, notify }) {
  const [date, setDate] = useState(today); const [group, setGroup] = useState(() => sessionStorage.getItem("presenova_group") || "Tous");
  useEffect(() => { sessionStorage.setItem("presenova_group", group); }, [group]); const [statuses, setStatuses] = useState({}); const [notes, setNotes] = useState({});
  useEffect(() => { setStatuses({}); setNotes({}); }, [date]);
  const groups = [...new Set(trainees.map(t => t.groupe))]; const visible = trainees.filter(t => group === "Tous" || t.groupe === group);
  const record = (t) => attendance.find(a => a.traineeId === t.id && a.date === date);
  const statusOf = (t) => statuses[t.id] || record(t)?.status || "Présent";
  const noteOf = (t) => notes[t.id] ?? record(t)?.note ?? "";
  const setStatus = (id, status) => setStatuses(s => ({ ...s, [id]: status }));
  const save = async () => {
    // pendant une séance, les "Absent" provisoires non modifiés ne sont pas enregistrés
    const rows = visible.filter(t => !record(t)?.pending || statuses[t.id]).map(t => ({ traineeId: t.id, status: statusOf(t), note: noteOf(t) }));
    if (!rows.length) return notify("Aucune modification à enregistrer");
    try { await savePresences(date, rows); setStatuses({}); setNotes({}); notify("Les présences ont été enregistrées"); }
    catch (e) { notify(e.message); }
  };
  const [shown, more] = useMore(visible, `${group}|${date}`);
  const counts = visible.reduce((a, t) => { const s = statusOf(t); a[s] = (a[s] || 0) + 1; return a; }, {});
  return <><PageHeading title="Présence" subtitle="Enregistrez Présent, Absent ou Retard pour une séance." action={<button className="primary-button" onClick={save}><CheckCircle2 size={17}/> Enregistrer</button>}/><section className="panel"><div className="filters-row"><Field label="Date"><input className="input" type="date" value={date} onChange={e => setDate(e.target.value)}/></Field><Field label="Groupe"><select className="input" value={group} onChange={e => setGroup(e.target.value)}><option>Tous</option>{groups.map(g => <option key={g}>{g}</option>)}</select></Field><div className="attendance-counters"><span className="counter green">{counts["Présent"] || 0} Présents</span><span className="counter red">{counts["Absent"] || 0} Absents</span><span className="counter orange">{counts["Retard"] || 0} Retards</span></div></div><div className="table-wrap"><table><thead><tr><th>#</th><th>Stagiaire</th><th>Groupe</th><th>Statut</th><th>Observation</th></tr></thead><tbody>{shown.map((t, i) => <tr key={t.id}><td>{i + 1}</td><td><b>{t.prenom} {t.nom}</b></td><td>{t.groupe}</td><td><div className="status-choice">{["Présent", "Absent", "Retard"].map(s => <button key={s} className={statusOf(t) === s ? "chosen " + (s === "Présent" ? "is-green" : s === "Absent" ? "is-red" : "is-orange") : ""} onClick={() => setStatus(t.id, s)}>{s}</button>)}</div></td><td><input className="table-input" placeholder="Observation facultative" value={noteOf(t)} onChange={e => setNotes(n => ({ ...n, [t.id]: e.target.value }))}/></td></tr>)}</tbody></table></div>{more}<div className="table-footer"><span className="muted">{visible.length} stagiaire(s) dans la liste</span><button className="primary-button" onClick={save}>Enregistrer les présences</button></div></section></>;
}

function ProofsPage({ role, userEmail, trainees, attendance, proofs, uploadProof, decideProof, openProof, notify }) {
  const isStagiaire = role === "stagiaire";
  const isResponsable = role === "responsable";
  const canValidate = role === "administrateur" || isResponsable;
  const list = isStagiaire ? trainees.filter(t => t.email.toLowerCase() === userEmail?.toLowerCase()) : trainees;
  const visibleProofs = isStagiaire ? proofs.filter(p => list.some(t => t.id === p.traineeId)) : proofs;
  const [traineeId, setTraineeId] = useState("");
  const [absenceId, setAbsenceId] = useState("");
  const [file, setFile] = useState(null);
  const [sending, setSending] = useState(false);
  const trainee = list.find(t => String(t.id) === String(traineeId)) || list[0];
  // Absences sans justificatif (ou avec un justificatif refusé)
  const absences = attendance.filter(a => trainee && a.traineeId === trainee.id && a.status === "Absent" && !a.pending
    && !proofs.some(p => p.absenceId === a.id && p.status !== "Refusé")).slice().reverse();
  const absence = absences.find(a => String(a.id) === String(absenceId)) || absences[0];
  const countOf = (status) => visibleProofs.filter(p => p.status === status).length;
  const upload = async (e) => {
    e.preventDefault();
    const form = e.target;
    if (!absence) return notify("Aucune absence à justifier");
    if (!file) return notify("Choisissez un fichier PDF");
    if (file.type !== "application/pdf") return notify("Seuls les fichiers PDF sont acceptés");
    if (file.size > 2 * 1024 * 1024) return notify("Le fichier dépasse 2 Mo");
    setSending(true);
    try { await uploadProof(absence.id, file); setFile(null); form.reset(); notify("Justificatif déposé avec succès"); }
    catch (err) { notify(err.message); }
    finally { setSending(false); }
  };
  return <><PageHeading title="Justificatifs d'absence" subtitle={isResponsable ? "Consultez les justificatifs, puis validez ou refusez-les." : "Déposez et gérez les documents justificatifs au format PDF."}/>{isResponsable ? <div className="stats-grid"><StatCard label="Documents reçus" value={visibleProofs.length} hint="Tous les justificatifs" icon={FileText} color="blue"/><StatCard label="En attente" value={countOf("En attente")} hint="À traiter" icon={AlertTriangle} color="orange"/><StatCard label="Validés" value={countOf("Validé")} hint="Justificatifs acceptés" icon={CheckCircle2} color="purple"/><StatCard label="Refusés" value={countOf("Refusé")} hint="Justificatifs rejetés" icon={X} color="red"/></div> : <div className="two-col"><section className="panel"><div className="panel-heading"><div><h3>Déposer un justificatif</h3><p className="muted">Formats acceptés : PDF · Taille maximale : 2 Mo</p></div><div className="quick-icon"><Upload size={19}/></div></div><form onSubmit={upload} className="upload-form"><Field label="Stagiaire"><select className="input" value={trainee?.id || ""} onChange={e => setTraineeId(e.target.value)}>{list.map(t => <option key={t.id} value={t.id}>{t.prenom} {t.nom} — {t.groupe}</option>)}</select></Field><Field label="Absence à justifier"><select className="input" value={absence?.id || ""} onChange={e => setAbsenceId(e.target.value)}>{absences.length ? absences.map(a => <option key={a.id} value={a.id}>{a.date}</option>) : <option value="">Aucune absence à justifier</option>}</select></Field><label className="file-drop"><Upload size={27}/><b>{file ? file.name : "Choisir un document PDF"}</b><span>{file ? `${(file.size / 1024).toFixed(0)} Ko` : "Cliquez pour parcourir vos fichiers"}</span><input type="file" accept="application/pdf,.pdf" onChange={e => setFile(e.target.files?.[0] || null)}/></label><button className="primary-button full" disabled={sending || !absence}><Upload size={17}/> {sending ? "Envoi..." : "Envoyer le justificatif"}</button></form></section><section className="panel info-panel"><div className="info-icon"><ShieldCheck size={22}/></div><h3>Cycle de validation</h3><p className="muted">Après le dépôt, le document attend la vérification du responsable pédagogique.</p><div className="step-list"><div><i className="step blue-step">1</i><span><b>Dépôt du document</b><small>Le stagiaire envoie son PDF.</small></span></div><div><i className="step orange-step">2</i><span><b>En attente</b><small>Le responsable consulte le justificatif.</small></span></div><div><i className="step green-step">3</i><span><b>Validation ou refus</b><small>Le statut du document est mis à jour.</small></span></div></div></section></div>}<section className="panel list-panel"><div className="panel-heading"><div><h3>Documents déposés</h3><p className="muted">{visibleProofs.length} justificatif(s)</p></div></div>{visibleProofs.length ? <div className="table-wrap"><table><thead><tr><th>Stagiaire</th><th>Date d'absence</th><th>Document</th><th>Statut</th><th>Actions</th></tr></thead><tbody>{visibleProofs.map(p => <tr key={p.id}><td><b>{p.trainee}</b></td><td>{p.date}</td><td><FileText size={16} className="inline-icon"/> {p.name}</td><td><span className={`status ${p.status === "Validé" ? "success" : p.status === "Refusé" ? "danger" : "warning"}`}>{p.status}</span></td><td><div className="actions"><button onClick={() => openProof(p.id)} title="Voir le PDF"><Eye size={16}/></button>{canValidate && <><button onClick={() => decideProof(p.id, "Validé")} title="Valider"><CheckCircle2 size={16}/></button><button className="delete" onClick={() => decideProof(p.id, "Refusé")} title="Refuser"><X size={16}/></button></>}</div></td></tr>)}</tbody></table></div> : <Empty text="Aucun justificatif déposé pour le moment."/>}</section></>;
}

// CSV lisible par Excel (séparateur ; et BOM pour les accents)
function exportCsv(filename, rows) {
  const cell = (v) => { let x = String(v ?? ""); if (/^[=+\-@]/.test(x)) x = "'" + x; return `"${x.replace(/"/g, '""')}"`; };
  const blob = new Blob(["\uFEFF" + rows.map(r => r.map(cell).join(";")).join("\r\n")], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

// Affiche la liste par paquets de 10
function useMore(list, resetKey, step = 10) {
  const [limit, setLimit] = useState(step);
  useEffect(() => { setLimit(step); }, [resetKey]);
  const rest = list.length - limit;
  const more = list.length > step && <div className="table-footer"><span className="muted">{Math.min(limit, list.length)} sur {list.length}</span><div className="button-row">{rest > 0 && <button type="button" className="secondary-button" onClick={() => setLimit(l => l + step)}>Voir plus ({Math.min(step, rest)})</button>}{limit > step && <button type="button" className="secondary-button" onClick={() => setLimit(step)}>Réduire</button>}</div></div>;
  return [list.slice(0, limit), more];
}

function StatsPage({ trainees, attendance }) {
  const [group, setGroup] = useState("Tous");
  const [month, setMonth] = useState(today.slice(0, 7));
  const [query, setQuery] = useState("");
  const found = trainees.filter(t => `${t.prenom} ${t.nom} ${t.cin} ${t.groupe}`.toLowerCase().includes(query.trim().toLowerCase()) && (group === "Tous" || t.groupe === group))
    .slice().sort((a, b) => b.absences - a.absences || a.nom.localeCompare(b.nom));
  const [shown, more] = useMore(found, `${query}|${group}`);
  const exportExcel = () => {
    const rows = attendance.filter(a => !a.pending && a.date.startsWith(month)).map(a => ({ a, t: trainees.find(t => t.id === a.traineeId) }))
      .filter(r => r.t && (group === "Tous" || r.t.groupe === group))
      .sort((x, y) => x.a.date.localeCompare(y.a.date) || x.t.nom.localeCompare(y.t.nom));
    exportCsv(`presences-${group}-${month || "tout"}.csv`, [["Date", "Nom", "Prénom", "CIN", "Groupe", "Statut", "Observation"], ...rows.map(({ a, t }) => [a.date, t.nom, t.prenom, t.cin, t.groupe, a.status, a.note])]);
  };
  const total = trainees.reduce((s, t) => s + t.absences, 0); const sessions = trainees.reduce((s, t) => s + t.seances, 0); const taux = pct(total, sessions);
  const groups = [...new Set(trainees.map(t => t.groupe))].map(g => ({ g, total: trainees.filter(t => t.groupe === g).reduce((s, t) => s + t.absences, 0) }));
  // 6 derniers mois, calculés à partir des absences enregistrées
  const [year, m] = today.split("-").map(Number);
  const keys = [5, 4, 3, 2, 1, 0].map(n => new Date(Date.UTC(year, m - 1 - n, 1)).toISOString().slice(0, 7));
  const months = keys.map(k => new Date(`${k}-01T00:00:00Z`).toLocaleDateString("fr-FR", { month: "short", timeZone: "UTC" }));
  const monthVals = keys.map(k => attendance.filter(a => !a.pending && a.status === "Absent" && a.date.startsWith(k)).length);
  const max = Math.max(1, ...monthVals);
  return <><PageHeading title="Statistiques" subtitle="Analysez les absences par groupe et suivez leur évolution." action={<button className="secondary-button" onClick={() => window.print()}><Download size={17}/> Exporter / Imprimer</button>}/><section className="panel"><div className="filters-row"><Field label="Groupe"><select className="input" value={group} onChange={e => setGroup(e.target.value)}><option>Tous</option>{[...new Set(trainees.map(t => t.groupe))].map(g => <option key={g}>{g}</option>)}</select></Field><Field label="Mois"><input type="month" className="input" value={month} onChange={e => setMonth(e.target.value)}/></Field><button className="primary-button" onClick={exportExcel}><Download size={17}/> Exporter Excel</button></div></section><div className="stats-grid"><StatCard label="Absences totales" value={total} hint="Toutes périodes" icon={AlertTriangle} color="red"/><StatCard label="Séances suivies" value={sessions} hint="Total des séances" icon={ClipboardCheck} color="blue"/><StatCard label="Taux global" value={`${taux} %`} hint="Absences / séances × 100" icon={ChartNoAxesCombined} color="orange"/><StatCard label="Stagiaires à suivre" value={trainees.filter(t => t.absences >= 3).length} hint="3 absences ou plus" icon={Users} color="purple"/></div><div className="dashboard-grid"><section className="panel"><div className="panel-heading"><div><h3>Évolution mensuelle</h3><p className="muted">Nombre d'absences par mois</p></div></div><div className="bar-chart">{monthVals.map((v, i) => <div className="bar-column" key={months[i]}><b>{v}</b><div className="bar-track"><div className="bar" style={{ height: `${v / max * 100}%` }}/></div><small>{months[i]}</small></div>)}</div></section><section className="panel"><div className="panel-heading"><div><h3>Absences par groupe</h3><p className="muted">Répartition selon les groupes</p></div></div>{groups.map(g => <div className="group-stat" key={g.g}><div><b>{g.g}</b><span>{g.total} absence(s)</span></div><div className="progress"><i style={{ width: `${total ? g.total / total * 100 : 0}%` }}/></div></div>)}</section></div><section className="panel"><div className="panel-heading"><div><h3>Détail par stagiaire</h3><p className="muted">Calcul automatique du taux d'absence</p></div></div><div className="toolbar"><div className="search-box"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Rechercher par nom, CIN ou groupe..."/></div><span className="result-count">{found.length} stagiaire(s)</span></div><div className="table-wrap"><table><thead><tr><th>Stagiaire</th><th>Groupe</th><th>Séances</th><th>Absences</th><th>Taux</th></tr></thead><tbody>{shown.map(t => <tr key={t.id}><td><b>{t.prenom} {t.nom}</b></td><td>{t.groupe}</td><td>{t.seances}</td><td>{t.absences}</td><td><b>{pct(t.absences, t.seances)} %</b></td></tr>)}</tbody></table></div>{more}</section></>;
}

function NotificationsPage({ notifications, markRead }) {
  const markAll = () => markRead();
  const mark = (id) => markRead(id);
  const iconFor = (type) => type === "warning" ? AlertTriangle : type === "success" ? CheckCircle2 : type === "info" ? FileCheck2 : Bell;
  return <><PageHeading title="Notifications" subtitle="Retrouvez les alertes et les événements récents de la plateforme." action={<button className="secondary-button" onClick={markAll}>Tout marquer comme lu</button>}/><div className="notification-list">{notifications.length ? notifications.map(n => { const Icon = iconFor(n.type); return <article className={`notification-card ${n.read ? "read" : ""}`} key={n.id}><div className={`notification-icon ${n.type}`}><Icon size={20}/></div><div className="notification-body"><div className="notification-title"><b>{n.title}</b>{!n.read && <span className="new-dot">Nouveau</span>}</div><p>{n.message}</p><small>{n.date}</small></div><button className="text-button" onClick={() => mark(n.id)}>{n.read ? "Lu" : "Marquer comme lu"}</button></article>; }) : <Empty text="Aucune notification pour le moment."/>}</div><div className="bottom-note"><Bell size={18}/><span>Les alertes peuvent être générées automatiquement lorsque le nombre d'absences non justifiées atteint le seuil défini par l'établissement.</span></div></>;
}