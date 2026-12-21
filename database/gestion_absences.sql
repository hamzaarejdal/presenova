CREATE DATABASE IF NOT EXISTS gestion_absences
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE gestion_absences;

CREATE TABLE utilisateurs (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('administrateur','formateur','responsable','stagiaire') NOT NULL,
  actif TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE filieres (
  id           INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nom_filiere  VARCHAR(120) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE groupes (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nom_groupe  VARCHAR(50) NOT NULL,
  filiere_id  INT UNSIGNED NOT NULL,
  UNIQUE KEY uq_groupe_filiere (nom_groupe, filiere_id),
  CONSTRAINT fk_groupes_filiere FOREIGN KEY (filiere_id) REFERENCES filieres(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE formateurs (
  id              INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  utilisateur_id  INT UNSIGNED NULL UNIQUE,          -- lien vers le compte de connexion
  nom             VARCHAR(100) NOT NULL,
  prenom          VARCHAR(100) NOT NULL,
  email           VARCHAR(150) NOT NULL UNIQUE,
  CONSTRAINT fk_formateurs_user FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id)
    ON UPDATE CASCADE ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE stagiaires (
  id              INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  utilisateur_id  INT UNSIGNED NULL UNIQUE,
  nom             VARCHAR(100) NOT NULL,
  prenom          VARCHAR(100) NOT NULL,
  cin             VARCHAR(15)  NOT NULL UNIQUE,
  groupe_id       INT UNSIGNED NOT NULL,
  created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY idx_stagiaires_groupe (groupe_id),
  KEY idx_stagiaires_nom (nom, prenom),
  CONSTRAINT fk_stagiaires_user   FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id)
    ON UPDATE CASCADE ON DELETE SET NULL,
  CONSTRAINT fk_stagiaires_groupe FOREIGN KEY (groupe_id) REFERENCES groupes(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE seances (
  id           INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  date_seance  DATE NOT NULL,
  heure_debut  TIME NOT NULL,
  heure_fin    TIME NOT NULL,
  groupe_id    INT UNSIGNED NOT NULL,
  formateur_id INT UNSIGNED NOT NULL,
  UNIQUE KEY uq_seance (groupe_id, date_seance, heure_debut),
  KEY idx_seances_date (date_seance),
  CONSTRAINT chk_seance_heures CHECK (heure_fin > heure_debut),
  CONSTRAINT fk_seances_groupe    FOREIGN KEY (groupe_id)    REFERENCES groupes(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_seances_formateur FOREIGN KEY (formateur_id) REFERENCES formateurs(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
 ) ENGINE=InnoDB;

CREATE TABLE qr_seances (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  seance_id INT UNSIGNED NOT NULL,
  token_hash CHAR(64) NOT NULL UNIQUE,
  expire_le DATETIME NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY idx_qr_seance (seance_id),
  CONSTRAINT fk_qr_seance FOREIGN KEY (seance_id) REFERENCES seances(id)
    ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE absences (
  id             INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  stagiaire_id   INT UNSIGNED NOT NULL,
  seance_id      INT UNSIGNED NOT NULL,
  statut         ENUM('present','absent','retard') NOT NULL DEFAULT 'present',
  justification  ENUM('sans_objet','non_justifiee','justifiee') NOT NULL DEFAULT 'sans_objet',
  observation    VARCHAR(255) NULL,
  enregistre_par INT UNSIGNED NULL,                  
  created_at     TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at     TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_absence (stagiaire_id, seance_id),
  KEY idx_absences_statut (stagiaire_id, statut, justification),
  CONSTRAINT fk_abs_stagiaire FOREIGN KEY (stagiaire_id)   REFERENCES stagiaires(id)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_abs_seance    FOREIGN KEY (seance_id)      REFERENCES seances(id)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_abs_user      FOREIGN KEY (enregistre_par) REFERENCES utilisateurs(id)
    ON UPDATE CASCADE ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE justificatifs (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  absence_id    INT UNSIGNED NOT NULL UNIQUE,
  fichier_nom   VARCHAR(255) NOT NULL,               
  fichier_path  VARCHAR(255) NOT NULL,               
  type_fichier  ENUM('pdf','jpg','png') NOT NULL,
  date_depot    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  etat          ENUM('en_attente','valide','refuse') NOT NULL DEFAULT 'en_attente',
  valide_par    INT UNSIGNED NULL,
  date_decision DATETIME NULL,
  commentaire   VARCHAR(255) NULL,
  CONSTRAINT fk_just_absence FOREIGN KEY (absence_id) REFERENCES absences(id)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_just_user    FOREIGN KEY (valide_par) REFERENCES utilisateurs(id)
    ON UPDATE CASCADE ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE notifications (
  id                INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  utilisateur_id    INT UNSIGNED NOT NULL,
  stagiaire_id      INT UNSIGNED NULL,
  type              ENUM('alerte','justificatif','correction','info') NOT NULL DEFAULT 'info',
  message           VARCHAR(255) NOT NULL,
  date_notification TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  lu                TINYINT(1) NOT NULL DEFAULT 0,
  KEY idx_notif_user (utilisateur_id, lu, date_notification),
  CONSTRAINT fk_notif_user      FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_notif_stagiaire FOREIGN KEY (stagiaire_id)   REFERENCES stagiaires(id)
    ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE historique_absences (
  id                INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  absence_id        INT UNSIGNED NOT NULL,
  ancien_statut     ENUM('present','absent','retard') NOT NULL,
  nouveau_statut    ENUM('present','absent','retard') NOT NULL,
  modifie_par       INT UNSIGNED NULL,
  date_modification TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  motif             VARCHAR(255) NULL,
  KEY idx_hist_absence (absence_id),
  CONSTRAINT fk_hist_absence FOREIGN KEY (absence_id)  REFERENCES absences(id)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_hist_user    FOREIGN KEY (modifie_par) REFERENCES utilisateurs(id)
    ON UPDATE CASCADE ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE parametres (
  cle     VARCHAR(50) PRIMARY KEY,
  valeur  VARCHAR(255) NOT NULL
) ENGINE=InnoDB;

INSERT INTO parametres (cle, valeur) VALUES ('seuil_alerte', '3');

CREATE OR REPLACE VIEW v_taux_absence AS
SELECT
  s.id AS stagiaire_id, s.nom, s.prenom, s.cin,
  g.nom_groupe, f.nom_filiere,
  COUNT(a.id)                                                        AS nb_seances,
  COALESCE(SUM(a.statut = 'absent'), 0)                              AS nb_absences,
  COALESCE(SUM(a.statut = 'retard'), 0)                              AS nb_retards,
  COALESCE(SUM(a.statut = 'absent' AND a.justification = 'non_justifiee'), 0) AS nb_absences_nj,
  IF(COUNT(a.id) = 0, 0, ROUND(SUM(a.statut = 'absent') / COUNT(a.id) * 100, 1)) AS taux_absence
FROM stagiaires s
JOIN groupes  g ON g.id = s.groupe_id
JOIN filieres f ON f.id = g.filiere_id
LEFT JOIN absences a ON a.stagiaire_id = s.id
GROUP BY s.id, s.nom, s.prenom, s.cin, g.nom_groupe, f.nom_filiere;

CREATE OR REPLACE VIEW v_stagiaires_a_suivre AS
SELECT v.*
FROM v_taux_absence v
WHERE v.nb_absences_nj >= (SELECT CAST(valeur AS UNSIGNED) FROM parametres WHERE cle = 'seuil_alerte')
ORDER BY v.nb_absences_nj DESC;

CREATE OR REPLACE VIEW v_absences_par_mois AS
SELECT DATE_FORMAT(se.date_seance, '%Y-%m') AS mois, COUNT(*) AS nb_absences
FROM absences a
JOIN seances se ON se.id = a.seance_id
WHERE a.statut = 'absent'
GROUP BY DATE_FORMAT(se.date_seance, '%Y-%m')
ORDER BY mois;

CREATE OR REPLACE VIEW v_stats_groupe AS
SELECT g.id AS groupe_id, g.nom_groupe, f.nom_filiere,
       COUNT(a.id) AS nb_enregistrements,
       COALESCE(SUM(a.statut = 'absent'), 0) AS nb_absences,
       IF(COUNT(a.id) = 0, 0, ROUND(SUM(a.statut = 'absent') / COUNT(a.id) * 100, 1)) AS taux_absence
FROM groupes g
JOIN filieres f ON f.id = g.filiere_id
LEFT JOIN stagiaires s ON s.groupe_id = g.id
LEFT JOIN absences a ON a.stagiaire_id = s.id
GROUP BY g.id, g.nom_groupe, f.nom_filiere;

DELIMITER $$

CREATE PROCEDURE sp_verifier_alerte(IN p_stagiaire_id INT UNSIGNED)
BEGIN
  DECLARE v_seuil INT DEFAULT 3;
  DECLARE v_nj INT DEFAULT 0;
  DECLARE v_nom VARCHAR(220);

  SELECT CAST(valeur AS UNSIGNED) INTO v_seuil FROM parametres WHERE cle = 'seuil_alerte';
  SELECT COUNT(*) INTO v_nj FROM absences
   WHERE stagiaire_id = p_stagiaire_id AND statut = 'absent' AND justification = 'non_justifiee';

  IF v_nj >= v_seuil THEN
    SELECT CONCAT(prenom, ' ', nom) INTO v_nom FROM stagiaires WHERE id = p_stagiaire_id;
    INSERT INTO notifications (utilisateur_id, stagiaire_id, type, message)
    SELECT u.id, p_stagiaire_id, 'alerte',
           CONCAT(v_nom, ' a atteint ', v_nj, ' absences non justifiées.')
    FROM utilisateurs u
    WHERE u.role IN ('responsable','administrateur') AND u.actif = 1
      AND NOT EXISTS (SELECT 1 FROM notifications n
                      WHERE n.utilisateur_id = u.id AND n.stagiaire_id = p_stagiaire_id
                        AND n.type = 'alerte' AND n.lu = 0);
  END IF;
END$$

CREATE TRIGGER trg_absences_bi BEFORE INSERT ON absences
FOR EACH ROW
BEGIN
  IF NEW.statut = 'absent' AND NEW.justification = 'sans_objet' THEN
    SET NEW.justification = 'non_justifiee';
  ELSEIF NEW.statut <> 'absent' THEN
    SET NEW.justification = 'sans_objet';
  END IF;
END$$

CREATE TRIGGER trg_absences_ai AFTER INSERT ON absences
FOR EACH ROW
BEGIN
  IF NEW.statut = 'absent' THEN
    CALL sp_verifier_alerte(NEW.stagiaire_id);
  END IF;
END$$

CREATE TRIGGER trg_absences_bu BEFORE UPDATE ON absences
FOR EACH ROW
BEGIN
  IF NEW.statut <> 'absent' THEN
    SET NEW.justification = 'sans_objet';
  ELSEIF OLD.statut <> 'absent' AND NEW.justification = 'sans_objet' THEN
    SET NEW.justification = 'non_justifiee';
  END IF;
END$$


CREATE TRIGGER trg_absences_au AFTER UPDATE ON absences
FOR EACH ROW
BEGIN
  IF OLD.statut <> NEW.statut THEN
    INSERT INTO historique_absences (absence_id, ancien_statut, nouveau_statut, modifie_par)
    VALUES (OLD.id, OLD.statut, NEW.statut, @current_user_id);
  END IF;
  IF NEW.statut = 'absent' THEN
    CALL sp_verifier_alerte(NEW.stagiaire_id);
  END IF;
END$$

CREATE TRIGGER trg_justificatifs_au AFTER UPDATE ON justificatifs
FOR EACH ROW
BEGIN
  IF OLD.etat <> NEW.etat THEN
    IF NEW.etat = 'valide' THEN
      UPDATE absences SET justification = 'justifiee' WHERE id = NEW.absence_id AND statut = 'absent';
    ELSEIF NEW.etat = 'refuse' THEN
      UPDATE absences SET justification = 'non_justifiee' WHERE id = NEW.absence_id AND statut = 'absent';
    END IF;
  END IF;
END$$

CREATE TRIGGER trg_justificatifs_ai AFTER INSERT ON justificatifs
FOR EACH ROW
BEGIN
  INSERT INTO notifications (utilisateur_id, stagiaire_id, type, message)
  SELECT u.id, a.stagiaire_id, 'justificatif',
         CONCAT('Nouveau justificatif déposé par ', s.prenom, ' ', s.nom, '.')
  FROM absences a
  JOIN stagiaires s ON s.id = a.stagiaire_id
  JOIN utilisateurs u ON u.role = 'responsable' AND u.actif = 1
  WHERE a.id = NEW.absence_id;
END$$

DELIMITER ;


INSERT INTO utilisateurs (id, nom, email, password, role) VALUES
 (1, 'Administrateur',          'admin@suptech.ma',     '$2y$12$UkWQDnuvorLn9BMHZ8GfwOdlvbyNzC3SDcpSyJs8t6NNV4IgvycOm', 'administrateur'),
 (2, 'Formateur Ziani',         'formateur@suptech.ma', '$2y$12$ygJazH4B2Umj92ynuZg9Qu6fDl9utSrK0cdSslSh4XubXnuH7lDV.', 'formateur'),
 (3, 'Responsable pédagogique', 'resp@suptech.ma',      '$2y$12$ojo1ZrTHymgsqbjx7i5U3er2MpcMwjv7O2d0JGUQYYwZE//d147OG', 'responsable');

INSERT INTO filieres (id, nom_filiere) VALUES
 (1, 'Développement Digital'),
 (2, 'Infographie');

INSERT INTO groupes (id, nom_groupe, filiere_id) VALUES
 (1, 'DEV101', 1),
 (2, 'DEV102', 1),
 (3, 'ID201',  2);

INSERT INTO formateurs (id, utilisateur_id, nom, prenom, email) VALUES
 (1, 2,    'Ziani',   'Mehdi',  'formateur@suptech.ma'),
 (2, NULL, 'Idrissi', 'Hanane', 'h.idrissi@suptech.ma');

INSERT INTO stagiaires (id, nom, prenom, cin, groupe_id) VALUES
 (1,  'El Idrissi', 'Amine',   'AB123456', 1),
 (2,  'Benali',     'Sara',    'BK778812', 2),
 (3,  'Rami',       'Youssef', 'CD556701', 3),
 (4,  'Tazi',       'Imane',   'EE902345', 1),
 (5,  'Alaoui',     'Omar',    'AA450987', 1),
 (6,  'Chraibi',    'Salma',   'BE661120', 2),
 (7,  'Lahlou',     'Karim',   'BH334455', 3),
 (8,  'Mansouri',   'Nadia',   'CB908877', 2),
 (9,  'Fassi',      'Hamza',   'DA121314', 3),
 (10, 'Zahidi',     'Lina',    'EA778899', 1);

INSERT INTO seances (id, date_seance, heure_debut, heure_fin, groupe_id, formateur_id) VALUES
 (1, '2026-09-12', '08:30:00', '10:30:00', 1, 1),
 (2, '2026-09-19', '08:30:00', '10:30:00', 1, 1),
 (3, '2026-10-03', '08:30:00', '10:30:00', 1, 1),
 (4, '2026-10-17', '08:30:00', '10:30:00', 1, 2),
 (5, '2026-11-07', '08:30:00', '10:30:00', 1, 2),
 (6, '2026-11-14', '08:30:00', '10:30:00', 1, 1);

INSERT INTO absences (stagiaire_id, seance_id, statut, enregistre_par) VALUES
 (1, 1, 'absent', 2), (1, 2, 'absent', 2), (1, 3, 'absent', 2), (1, 4, 'absent', 2), (1, 5, 'present', 2), (1, 6, 'present', 2),
 (4, 1, 'absent', 2), (4, 2, 'retard', 2), (4, 3, 'present', 2), (4, 4, 'present', 2), (4, 5, 'present', 2), (4, 6, 'present', 2),
 (5, 1, 'present', 2), (5, 2, 'present', 2), (5, 3, 'present', 2), (5, 4, 'absent', 2), (5, 5, 'present', 2), (5, 6, 'present', 2),
 (10,1, 'present', 2), (10,2, 'present', 2), (10,3, 'present', 2), (10,4, 'present', 2), (10,5, 'absent', 2), (10,6, 'present', 2);

INSERT INTO justificatifs (absence_id, fichier_nom, fichier_path, type_fichier)
SELECT id, 'certificat_medical.pdf', 'uploads/justificatifs/demo_certificat.pdf', 'pdf'
FROM absences WHERE stagiaire_id = 4 AND seance_id = 1;
