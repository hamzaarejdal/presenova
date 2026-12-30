/*M!999999\- enable the sandbox mode */ 
-- MariaDB dump 10.19  Distrib 10.11.20-MariaDB, for debian-linux-gnu (x86_64)
--
-- Host: localhost    Database: gestion_absences
-- ------------------------------------------------------
-- Server version	10.11.20-MariaDB-ubu2204

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `absences`
--

DROP TABLE IF EXISTS `absences`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `absences` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `stagiaire_id` int(10) unsigned NOT NULL,
  `seance_id` int(10) unsigned NOT NULL,
  `statut` enum('present','absent','retard') NOT NULL DEFAULT 'present',
  `justification` enum('sans_objet','non_justifiee','justifiee') NOT NULL DEFAULT 'sans_objet',
  `observation` varchar(255) DEFAULT NULL,
  `enregistre_par` int(10) unsigned DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_absence` (`stagiaire_id`,`seance_id`),
  KEY `idx_absences_statut` (`stagiaire_id`,`statut`,`justification`),
  KEY `fk_abs_seance` (`seance_id`),
  KEY `fk_abs_user` (`enregistre_par`),
  CONSTRAINT `fk_abs_seance` FOREIGN KEY (`seance_id`) REFERENCES `seances` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_abs_stagiaire` FOREIGN KEY (`stagiaire_id`) REFERENCES `stagiaires` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_abs_user` FOREIGN KEY (`enregistre_par`) REFERENCES `utilisateurs` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=33 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `absences`
--

LOCK TABLES `absences` WRITE;
/*!40000 ALTER TABLE `absences` DISABLE KEYS */;
INSERT INTO `absences` VALUES
(1,1,1,'absent','non_justifiee',NULL,2,'2026-12-16 17:04:10','2026-12-16 17:04:10'),
(2,1,2,'absent','non_justifiee',NULL,2,'2026-12-16 17:04:10','2026-12-16 17:04:10'),
(3,1,3,'absent','non_justifiee',NULL,2,'2026-12-16 17:04:10','2026-12-16 17:04:10'),
(4,1,4,'absent','non_justifiee',NULL,2,'2026-12-16 17:04:10','2026-12-16 17:04:10'),
(5,1,5,'present','sans_objet',NULL,2,'2026-12-16 17:04:10','2026-12-16 17:04:10'),
(6,1,6,'present','sans_objet',NULL,2,'2026-12-16 17:04:10','2026-12-16 17:04:10'),
(7,4,1,'absent','non_justifiee',NULL,2,'2026-12-16 17:04:10','2026-12-16 17:04:10'),
(8,4,2,'retard','sans_objet',NULL,2,'2026-12-16 17:04:10','2026-12-16 17:04:10'),
(9,4,3,'present','sans_objet',NULL,2,'2026-12-16 17:04:10','2026-12-16 17:04:10'),
(10,4,4,'present','sans_objet',NULL,2,'2026-12-16 17:04:10','2026-12-16 17:04:10'),
(11,4,5,'present','sans_objet',NULL,2,'2026-12-16 17:04:10','2026-12-16 17:04:10'),
(12,4,6,'present','sans_objet',NULL,2,'2026-12-16 17:04:10','2026-12-16 17:04:10'),
(13,5,1,'present','sans_objet',NULL,2,'2026-12-16 17:04:10','2026-12-16 17:04:10'),
(14,5,2,'present','sans_objet',NULL,2,'2026-12-16 17:04:10','2026-12-16 17:04:10'),
(15,5,3,'present','sans_objet',NULL,2,'2026-12-16 17:04:10','2026-12-16 17:04:10'),
(16,5,4,'absent','non_justifiee',NULL,2,'2026-12-16 17:04:10','2026-12-16 17:04:10'),
(17,5,5,'present','sans_objet',NULL,2,'2026-12-16 17:04:10','2026-12-16 17:04:10'),
(18,5,6,'present','sans_objet',NULL,2,'2026-12-16 17:04:10','2026-12-16 17:04:10'),
(19,10,1,'present','sans_objet',NULL,2,'2026-12-16 17:04:10','2026-12-16 17:04:10'),
(20,10,2,'present','sans_objet',NULL,2,'2026-12-16 17:04:10','2026-12-16 17:04:10'),
(21,10,3,'present','sans_objet',NULL,2,'2026-12-16 17:04:10','2026-12-16 17:04:10'),
(22,10,4,'present','sans_objet',NULL,2,'2026-12-16 17:04:10','2026-12-16 17:04:10'),
(23,10,5,'absent','non_justifiee',NULL,2,'2026-12-16 17:04:10','2026-12-16 17:04:10'),
(24,10,6,'present','sans_objet',NULL,2,'2026-12-16 17:04:10','2026-12-16 17:04:10'),
(25,11,7,'absent','justifiee',NULL,4,'2026-12-17 12:22:21','2026-12-17 12:24:44'),
(26,12,7,'present','sans_objet',NULL,4,'2026-12-17 12:22:21','2026-12-17 12:22:21'),
(27,2,8,'present','sans_objet',NULL,4,'2026-12-17 12:35:34','2026-12-17 12:35:34'),
(28,6,8,'absent','non_justifiee',NULL,NULL,'2026-12-17 14:12:25','2026-12-17 14:12:25'),
(29,8,8,'absent','non_justifiee',NULL,NULL,'2026-12-17 14:12:25','2026-12-17 14:12:25'),
(30,3,9,'absent','non_justifiee',NULL,NULL,'2026-12-21 21:26:40','2026-12-21 21:26:40'),
(31,7,9,'absent','non_justifiee',NULL,NULL,'2026-12-21 21:26:40','2026-12-21 21:26:40'),
(32,9,9,'absent','non_justifiee',NULL,NULL,'2026-12-21 21:26:40','2026-12-21 21:26:40');
/*!40000 ALTER TABLE `absences` ENABLE KEYS */;
UNLOCK TABLES;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb3 */ ;
/*!50003 SET character_set_results = utf8mb3 */ ;
/*!50003 SET collation_connection  = utf8mb3_general_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_AUTO_CREATE_USER,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER trg_absences_bi BEFORE INSERT ON absences
FOR EACH ROW
BEGIN
  IF NEW.statut = 'absent' AND NEW.justification = 'sans_objet' THEN
    SET NEW.justification = 'non_justifiee';
  ELSEIF NEW.statut <> 'absent' THEN
    SET NEW.justification = 'sans_objet';
  END IF;
END 
*/;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb3 */ ;
/*!50003 SET character_set_results = utf8mb3 */ ;
/*!50003 SET collation_connection  = utf8mb3_general_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_AUTO_CREATE_USER,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER trg_absences_ai AFTER INSERT ON absences
FOR EACH ROW
BEGIN
  IF NEW.statut = 'absent' THEN
    CALL sp_verifier_alerte(NEW.stagiaire_id);
  END IF;
END 
*/;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb3 */ ;
/*!50003 SET character_set_results = utf8mb3 */ ;
/*!50003 SET collation_connection  = utf8mb3_general_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_AUTO_CREATE_USER,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER trg_absences_bu BEFORE UPDATE ON absences
FOR EACH ROW
BEGIN
  IF NEW.statut <> 'absent' THEN
    SET NEW.justification = 'sans_objet';
  ELSEIF OLD.statut <> 'absent' AND NEW.justification = 'sans_objet' THEN
    SET NEW.justification = 'non_justifiee';
  END IF;
END 
*/;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb3 */ ;
/*!50003 SET character_set_results = utf8mb3 */ ;
/*!50003 SET collation_connection  = utf8mb3_general_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_AUTO_CREATE_USER,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER trg_absences_au AFTER UPDATE ON absences
FOR EACH ROW
BEGIN
  IF OLD.statut <> NEW.statut THEN
    INSERT INTO historique_absences (absence_id, ancien_statut, nouveau_statut, modifie_par)
    VALUES (OLD.id, OLD.statut, NEW.statut, @current_user_id);
  END IF;
  IF NEW.statut = 'absent' THEN
    CALL sp_verifier_alerte(NEW.stagiaire_id);
  END IF;
END 
*/;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;

--
-- Table structure for table `filieres`
--

DROP TABLE IF EXISTS `filieres`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `filieres` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `nom_filiere` varchar(120) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `nom_filiere` (`nom_filiere`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `filieres`
--

LOCK TABLES `filieres` WRITE;
/*!40000 ALTER TABLE `filieres` DISABLE KEYS */;
INSERT INTO `filieres` VALUES
(1,'Développement Digital'),
(2,'Infographie');
/*!40000 ALTER TABLE `filieres` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `formateurs`
--

DROP TABLE IF EXISTS `formateurs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `formateurs` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `utilisateur_id` int(10) unsigned DEFAULT NULL,
  `nom` varchar(100) NOT NULL,
  `prenom` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`),
  UNIQUE KEY `utilisateur_id` (`utilisateur_id`),
  CONSTRAINT `fk_formateurs_user` FOREIGN KEY (`utilisateur_id`) REFERENCES `utilisateurs` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `formateurs`
--

LOCK TABLES `formateurs` WRITE;
/*!40000 ALTER TABLE `formateurs` DISABLE KEYS */;
INSERT INTO `formateurs` VALUES
(1,2,'Ziani','Mehdi','formateur@suptech.ma'),
(2,NULL,'Idrissi','Hanane','h.idrissi@suptech.ma'),
(3,4,'Formateur Test','','formateur@presenova.ma');
/*!40000 ALTER TABLE `formateurs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `groupes`
--

DROP TABLE IF EXISTS `groupes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `groupes` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `nom_groupe` varchar(50) NOT NULL,
  `filiere_id` int(10) unsigned NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_groupe_filiere` (`nom_groupe`,`filiere_id`),
  KEY `fk_groupes_filiere` (`filiere_id`),
  CONSTRAINT `fk_groupes_filiere` FOREIGN KEY (`filiere_id`) REFERENCES `filieres` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `groupes`
--

LOCK TABLES `groupes` WRITE;
/*!40000 ALTER TABLE `groupes` DISABLE KEYS */;
INSERT INTO `groupes` VALUES
(1,'DEV101',1),
(2,'DEV102',1),
(4,'DEVOWFS202',1),
(3,'ID201',2);
/*!40000 ALTER TABLE `groupes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `historique_absences`
--

DROP TABLE IF EXISTS `historique_absences`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `historique_absences` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `absence_id` int(10) unsigned NOT NULL,
  `ancien_statut` enum('present','absent','retard') NOT NULL,
  `nouveau_statut` enum('present','absent','retard') NOT NULL,
  `modifie_par` int(10) unsigned DEFAULT NULL,
  `date_modification` timestamp NOT NULL DEFAULT current_timestamp(),
  `motif` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_hist_absence` (`absence_id`),
  KEY `fk_hist_user` (`modifie_par`),
  CONSTRAINT `fk_hist_absence` FOREIGN KEY (`absence_id`) REFERENCES `absences` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_hist_user` FOREIGN KEY (`modifie_par`) REFERENCES `utilisateurs` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `historique_absences`
--

LOCK TABLES `historique_absences` WRITE;
/*!40000 ALTER TABLE `historique_absences` DISABLE KEYS */;
/*!40000 ALTER TABLE `historique_absences` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `justificatifs`
--

DROP TABLE IF EXISTS `justificatifs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `justificatifs` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `absence_id` int(10) unsigned NOT NULL,
  `fichier_nom` varchar(255) NOT NULL,
  `fichier_path` varchar(255) NOT NULL,
  `type_fichier` enum('pdf','jpg','png') NOT NULL,
  `date_depot` timestamp NOT NULL DEFAULT current_timestamp(),
  `etat` enum('en_attente','valide','refuse') NOT NULL DEFAULT 'en_attente',
  `valide_par` int(10) unsigned DEFAULT NULL,
  `date_decision` datetime DEFAULT NULL,
  `commentaire` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `absence_id` (`absence_id`),
  KEY `fk_just_user` (`valide_par`),
  CONSTRAINT `fk_just_absence` FOREIGN KEY (`absence_id`) REFERENCES `absences` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_just_user` FOREIGN KEY (`valide_par`) REFERENCES `utilisateurs` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `justificatifs`
--

LOCK TABLES `justificatifs` WRITE;
/*!40000 ALTER TABLE `justificatifs` DISABLE KEYS */;
INSERT INTO `justificatifs` VALUES
(1,7,'certificat_medical.pdf','uploads/justificatifs/demo_certificat.pdf','pdf','2026-12-16 17:04:10','refuse',6,'2026-12-17 03:06:30',NULL),
(2,25,'js controle continu.pdf','justificatifs/AqoDOpbJPPWqin2DVW2NC5nZLMRM9KUBPoIopS3t.pdf','pdf','2026-12-17 12:23:31','valide',6,'2026-12-17 12:24:44',NULL);
/*!40000 ALTER TABLE `justificatifs` ENABLE KEYS */;
UNLOCK TABLES;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb3 */ ;
/*!50003 SET character_set_results = utf8mb3 */ ;
/*!50003 SET collation_connection  = utf8mb3_general_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_AUTO_CREATE_USER,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER trg_justificatifs_ai AFTER INSERT ON justificatifs
FOR EACH ROW
BEGIN
  INSERT INTO notifications (utilisateur_id, stagiaire_id, type, message)
  SELECT u.id, a.stagiaire_id, 'justificatif',
         CONCAT('Nouveau justificatif déposé par ', s.prenom, ' ', s.nom, '.')
  FROM absences a
  JOIN stagiaires s ON s.id = a.stagiaire_id
  JOIN utilisateurs u ON u.role = 'responsable' AND u.actif = 1
  WHERE a.id = NEW.absence_id;
END 
*/;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb3 */ ;
/*!50003 SET character_set_results = utf8mb3 */ ;
/*!50003 SET collation_connection  = utf8mb3_general_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_AUTO_CREATE_USER,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER trg_justificatifs_au AFTER UPDATE ON justificatifs
FOR EACH ROW
BEGIN
  IF OLD.etat <> NEW.etat THEN
    IF NEW.etat = 'valide' THEN
      UPDATE absences SET justification = 'justifiee' WHERE id = NEW.absence_id AND statut = 'absent';
    ELSEIF NEW.etat = 'refuse' THEN
      UPDATE absences SET justification = 'non_justifiee' WHERE id = NEW.absence_id AND statut = 'absent';
    END IF;
  END IF;
END 
*/;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;

--
-- Table structure for table `migrations`
--

DROP TABLE IF EXISTS `migrations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `migrations` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `migrations`
--

LOCK TABLES `migrations` WRITE;
/*!40000 ALTER TABLE `migrations` DISABLE KEYS */;
INSERT INTO `migrations` VALUES
(1,'2026_12_16_173228_create_personal_access_tokens_table',1);
/*!40000 ALTER TABLE `migrations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `notifications`
--

DROP TABLE IF EXISTS `notifications`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `notifications` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `utilisateur_id` int(10) unsigned NOT NULL,
  `stagiaire_id` int(10) unsigned DEFAULT NULL,
  `type` enum('alerte','justificatif','correction','info') NOT NULL DEFAULT 'info',
  `message` varchar(255) NOT NULL,
  `date_notification` timestamp NOT NULL DEFAULT current_timestamp(),
  `lu` tinyint(1) NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`),
  KEY `idx_notif_user` (`utilisateur_id`,`lu`,`date_notification`),
  KEY `fk_notif_stagiaire` (`stagiaire_id`),
  CONSTRAINT `fk_notif_stagiaire` FOREIGN KEY (`stagiaire_id`) REFERENCES `stagiaires` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_notif_user` FOREIGN KEY (`utilisateur_id`) REFERENCES `utilisateurs` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `notifications`
--

LOCK TABLES `notifications` WRITE;
/*!40000 ALTER TABLE `notifications` DISABLE KEYS */;
INSERT INTO `notifications` VALUES
(1,1,1,'alerte','Amine El Idrissi a atteint 3 absences non justifiées.','2026-12-16 17:04:10',0),
(2,3,1,'alerte','Amine El Idrissi a atteint 3 absences non justifiées.','2026-12-16 17:04:10',0),
(4,3,4,'justificatif','Nouveau justificatif déposé par Imane Tazi.','2026-12-16 17:04:10',0),
(5,3,11,'justificatif','Nouveau justificatif déposé par hamza arejdal.','2026-12-17 12:23:31',0),
(6,6,11,'justificatif','Nouveau justificatif déposé par hamza arejdal.','2026-12-17 12:23:31',1),
(8,7,11,'info','Votre justificatif du 2026-12-17 a été validé.','2026-12-17 12:24:44',1),
(9,4,2,'info','Sara Benali a été marqué(e) présent(e).','2026-12-17 12:35:34',0),
(10,4,NULL,'info','Séance du 2026-12-17 clôturée : 2 absent(s).','2026-12-17 14:12:25',0),
(11,4,NULL,'info','Séance du 2026-12-21 clôturée : 3 absent(s).','2026-12-21 21:26:40',0);
/*!40000 ALTER TABLE `notifications` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `parametres`
--

DROP TABLE IF EXISTS `parametres`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `parametres` (
  `cle` varchar(50) NOT NULL,
  `valeur` varchar(255) NOT NULL,
  PRIMARY KEY (`cle`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `parametres`
--

LOCK TABLES `parametres` WRITE;
/*!40000 ALTER TABLE `parametres` DISABLE KEYS */;
INSERT INTO `parametres` VALUES
('seuil_alerte','3');
/*!40000 ALTER TABLE `parametres` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `personal_access_tokens`
--

DROP TABLE IF EXISTS `personal_access_tokens`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `personal_access_tokens` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `tokenable_type` varchar(255) NOT NULL,
  `tokenable_id` bigint(20) unsigned NOT NULL,
  `name` text NOT NULL,
  `token` varchar(64) NOT NULL,
  `abilities` text DEFAULT NULL,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`),
  KEY `personal_access_tokens_expires_at_index` (`expires_at`)
) ENGINE=InnoDB AUTO_INCREMENT=50 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `personal_access_tokens`
--

LOCK TABLES `personal_access_tokens` WRITE;
/*!40000 ALTER TABLE `personal_access_tokens` DISABLE KEYS */;
INSERT INTO `personal_access_tokens` VALUES
(1,'App\\Models\\User',1,'presenova','c6557018101be2225f52b1e1683cfb0d6eb858b34cd0ad6783149ebeaddf36fd','[\"*\"]',NULL,NULL,'2026-12-16 17:50:22','2026-12-16 17:50:22'),
(2,'App\\Models\\User',1,'presenova','cc22a3e85743ef36e9182f4812d1bc79da4e102e566d23ceac586063427c8a8e','[\"*\"]',NULL,NULL,'2026-12-16 17:59:23','2026-12-16 17:59:23'),
(3,'App\\Models\\User',1,'presenova','09bd34daa314ce7198146c16ceef6ef2b59700a59b479b888ec58c752e446236','[\"*\"]','2026-12-16 18:19:42',NULL,'2026-12-16 18:19:40','2026-12-16 18:19:42'),
(4,'App\\Models\\User',1,'presenova','04b2452c44b1d9fb6c2d9db57fbe4f0e41f574ec6445ffe160d5b33c757801c8','[\"*\"]',NULL,NULL,'2026-12-16 18:34:24','2026-12-16 18:34:24'),
(8,'App\\Models\\User',4,'presenova','a37a7def6d3b536a36f696a5b53a1b590a9d65bb577434e5b2f7568cc997afbc','[\"*\"]',NULL,NULL,'2026-12-16 19:37:48','2026-12-16 19:37:48'),
(14,'App\\Models\\User',5,'presenova','1d6e3090dc59df664a5ff1a44a07c3ff3c26cf0c9b81c2815faefda0eef5e6f2','[\"*\"]','2026-12-16 21:19:34',NULL,'2026-12-16 20:20:51','2026-12-16 21:19:34'),
(16,'App\\Models\\User',1,'presenova','e1dd7f4f05a8f8dc0b51c9d3c766db722c5ba703a4795fa991e59ad3c09b6c80','[\"*\"]','2026-12-16 21:31:48',NULL,'2026-12-16 20:30:24','2026-12-16 21:31:48'),
(17,'App\\Models\\User',6,'presenova','cd69199f22c4d138cca04012546436652c9012ce9d64747fecea3215269d5090','[\"*\"]',NULL,NULL,'2026-12-16 21:09:48','2026-12-16 21:09:48'),
(20,'App\\Models\\User',7,'presenova','5780fc8ad7ecc3e0ff21b6f4dddfe0431fa9f9f9245e87726e606e8e754373db','[\"*\"]','2026-12-16 21:36:06',NULL,'2026-12-16 21:36:06','2026-12-16 21:36:06'),
(24,'App\\Models\\User',7,'presenova','24e12ec6b349536989cbb16939b89eab30a1fa31b0b9f47f73a18cc6e539c422','[\"*\"]','2026-12-16 22:55:35',NULL,'2026-12-16 22:55:31','2026-12-16 22:55:35'),
(26,'App\\Models\\User',1,'presenova','9e21408a08f51cf51a4d77fe40353cde63f82421826e012979cdefb06614bf49','[\"*\"]','2026-12-16 23:18:01',NULL,'2026-12-16 23:17:59','2026-12-16 23:18:01'),
(31,'App\\Models\\User',6,'presenova','964c1e27c78cf2b4ef5f9002c3912c138fda7ce17921f712ce67c8d6cdf8bf4a','[\"*\"]','2026-12-17 02:56:52',NULL,'2026-12-17 02:56:06','2026-12-17 02:56:52'),
(34,'App\\Models\\User',6,'presenova','d7eadec1bcc59cbcb08fc2531987c0fec0859f2006271729e8b7961b7df80b42','[\"*\"]','2026-12-17 03:14:29',NULL,'2026-12-17 03:06:02','2026-12-17 03:14:29'),
(35,'App\\Models\\User',6,'presenova','f7ee21dc07cf551bc389b17b0c8228ce437957cfd66c12e7b5ca06c269281219','[\"*\"]',NULL,NULL,'2026-12-17 12:18:59','2026-12-17 12:18:59'),
(37,'App\\Models\\User',7,'presenova','a0aa40e1c29a31b018911dec36ab690832eec2a193339bd80a875fc76b202cca','[\"*\"]','2026-12-17 14:37:39',NULL,'2026-12-17 12:19:36','2026-12-17 14:37:39'),
(41,'App\\Models\\User',6,'presenova','69783798bd3f8aeea5b03fc52e444bd1fc107558c9032dc9830aeb0ec49fdf42','[\"*\"]','2026-12-17 12:35:25',NULL,'2026-12-17 12:27:44','2026-12-17 12:35:25'),
(43,'App\\Models\\User',4,'presenova','3f1a126a7155605b6562e396314914bae49bf39914ead9b110c0c86163038e39','[\"*\"]','2026-12-17 12:35:38',NULL,'2026-12-17 12:34:07','2026-12-17 12:35:38'),
(44,'App\\Models\\User',4,'presenova','2ba1299e41623d9984aece5bac3a86b39debf88b7cd9720dabc6b316b4faf57f','[\"*\"]','2026-12-20 16:31:42',NULL,'2026-12-20 16:30:40','2026-12-20 16:31:42'),
(46,'App\\Models\\User',7,'presenova','f14c092ad0319df4ebd8c33463ab97282db57c7be947217324c7f16ee9e9bd4a','[\"*\"]','2026-12-21 21:35:07',NULL,'2026-12-21 21:26:37','2026-12-21 21:35:07'),
(47,'App\\Models\\User',7,'presenova','1702a0f0e31fd2acb8b047ac06b0da58b2822fa58608d23961dbcbe90ea3f269','[\"*\"]','2026-12-21 21:44:08',NULL,'2026-12-21 21:36:51','2026-12-21 21:44:08'),
(49,'App\\Models\\User',7,'presenova','25ede1f725997a4cafe9e6852c080c679cd8f6c4b6183b0903abe2956079f6f6','[\"*\"]','2026-12-21 22:14:11',NULL,'2026-12-21 22:12:35','2026-12-21 22:14:11');
/*!40000 ALTER TABLE `personal_access_tokens` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `qr_seances`
--

DROP TABLE IF EXISTS `qr_seances`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `qr_seances` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `seance_id` int(10) unsigned NOT NULL,
  `token_hash` char(64) NOT NULL,
  `expire_le` datetime NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `token_hash` (`token_hash`),
  KEY `idx_qr_seance` (`seance_id`),
  CONSTRAINT `fk_qr_seance` FOREIGN KEY (`seance_id`) REFERENCES `seances` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `qr_seances`
--

LOCK TABLES `qr_seances` WRITE;
/*!40000 ALTER TABLE `qr_seances` DISABLE KEYS */;
/*!40000 ALTER TABLE `qr_seances` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `seances`
--

DROP TABLE IF EXISTS `seances`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `seances` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `date_seance` date NOT NULL,
  `heure_debut` time NOT NULL,
  `heure_fin` time NOT NULL,
  `groupe_id` int(10) unsigned NOT NULL,
  `formateur_id` int(10) unsigned NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_seance` (`groupe_id`,`date_seance`,`heure_debut`),
  KEY `idx_seances_date` (`date_seance`),
  KEY `fk_seances_formateur` (`formateur_id`),
  CONSTRAINT `fk_seances_formateur` FOREIGN KEY (`formateur_id`) REFERENCES `formateurs` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_seances_groupe` FOREIGN KEY (`groupe_id`) REFERENCES `groupes` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `chk_seance_heures` CHECK (`heure_fin` > `heure_debut`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `seances`
--

LOCK TABLES `seances` WRITE;
/*!40000 ALTER TABLE `seances` DISABLE KEYS */;
INSERT INTO `seances` VALUES
(1,'2026-09-12','08:30:00','10:30:00',1,1),
(2,'2026-09-19','08:30:00','10:30:00',1,1),
(3,'2026-10-03','08:30:00','10:30:00',1,1),
(4,'2026-10-17','08:30:00','10:30:00',1,2),
(5,'2026-11-07','08:30:00','10:30:00',1,2),
(6,'2026-11-14','08:30:00','10:30:00',1,1),
(7,'2026-12-17','00:00:00','23:59:59',4,3),
(8,'2026-12-17','12:34:58','14:34:58',2,3),
(9,'2026-12-21','20:02:13','22:02:13',3,3);
/*!40000 ALTER TABLE `seances` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `stagiaires`
--

DROP TABLE IF EXISTS `stagiaires`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `stagiaires` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `utilisateur_id` int(10) unsigned DEFAULT NULL,
  `nom` varchar(100) NOT NULL,
  `prenom` varchar(100) NOT NULL,
  `cin` varchar(15) NOT NULL,
  `groupe_id` int(10) unsigned NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `cin` (`cin`),
  UNIQUE KEY `utilisateur_id` (`utilisateur_id`),
  KEY `idx_stagiaires_groupe` (`groupe_id`),
  KEY `idx_stagiaires_nom` (`nom`,`prenom`),
  CONSTRAINT `fk_stagiaires_groupe` FOREIGN KEY (`groupe_id`) REFERENCES `groupes` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_stagiaires_user` FOREIGN KEY (`utilisateur_id`) REFERENCES `utilisateurs` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `stagiaires`
--

LOCK TABLES `stagiaires` WRITE;
/*!40000 ALTER TABLE `stagiaires` DISABLE KEYS */;
INSERT INTO `stagiaires` VALUES
(1,5,'El Idrissi','Amine','AB123456',1,'2026-12-16 17:04:10'),
(2,NULL,'Benali','Sara','BK778812',2,'2026-12-16 17:04:10'),
(3,NULL,'Rami','Youssef','CD556701',3,'2026-12-16 17:04:10'),
(4,NULL,'Tazi','Imane','EE902345',1,'2026-12-16 17:04:10'),
(5,NULL,'Alaoui','Omar','AA450987',1,'2026-12-16 17:04:10'),
(6,NULL,'Chraibi','Salma','BE661120',2,'2026-12-16 17:04:10'),
(7,NULL,'Lahlou','Karim','BH334455',3,'2026-12-16 17:04:10'),
(8,NULL,'Mansouri','Nadia','CB908877',2,'2026-12-16 17:04:10'),
(9,NULL,'Fassi','Hamza','DA121314',3,'2026-12-16 17:04:10'),
(10,NULL,'Zahidi','Lina','EA778899',1,'2026-12-16 17:04:10'),
(11,7,'arejdal','hamza','AA126718',4,'2026-12-16 21:29:35'),
(12,13,'benlakhder','hamza','AE347046',4,'2026-12-16 21:31:46');
/*!40000 ALTER TABLE `stagiaires` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `utilisateurs`
--

DROP TABLE IF EXISTS `utilisateurs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `utilisateurs` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `nom` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('administrateur','formateur','responsable','stagiaire') NOT NULL,
  `actif` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `utilisateurs`
--

LOCK TABLES `utilisateurs` WRITE;
/*!40000 ALTER TABLE `utilisateurs` DISABLE KEYS */;
INSERT INTO `utilisateurs` VALUES
(1,'Administrateur','admin@suptech.ma','$2y$12$KAado66QU951SJ6gKAYsXuHz1QU4XnL.8v9ZyrL0k8PvBMat1kKiC','administrateur',1,'2026-12-16 17:04:10'),
(2,'Formateur Ziani','formateur@suptech.ma','$2y$12$ygJazH4B2Umj92ynuZg9Qu6fDl9utSrK0cdSslSh4XubXnuH7lDV.','formateur',1,'2026-12-16 17:04:10'),
(3,'Responsable pédagogique','resp@suptech.ma','$2y$12$ojo1ZrTHymgsqbjx7i5U3er2MpcMwjv7O2d0JGUQYYwZE//d147OG','responsable',1,'2026-12-16 17:04:10'),
(4,'Formateur Test','formateur@presenova.ma','$2y$12$hX0JbFWRtUdbuGgvT.OcSO/HEIgfEemIdrr6m2k3eZ12D.MDTyBm2','formateur',1,'2026-12-16 19:33:28'),
(5,'Amine El Idrissi','amine.elidrissi@exemple.ma','$2y$12$obvybdyKLYOeF0bVwLXEle/pt21k/Go6ziKPrRSX2Yl1gLXBrDlNe','stagiaire',1,'2026-12-16 20:10:49'),
(6,'Responsable Pedagogique','responsable@suptech.ma','$2y$12$o/EBoRf3N87yP8lnQDUdCuC5Ohg1wOeCmA1.2sfch8nSUEHxQDW3G','responsable',1,'2026-12-16 21:05:27'),
(7,'hamza arejdal','hamzaarej03@gmail.com','$2y$12$vdKu8BguU6zaEGnspZB8f.RPTQ9T70BO6WKPgl5pL5KE465bYkpCm','stagiaire',1,'2026-12-16 21:29:35'),
(13,'hamza benlakhder','hamzazizoben86@gmail.com','$2y$12$4oaMjsgUG0ObPsYpCi0myOR4xw4CNj1ZguhZxhhdcJXOqa4f.D3la','stagiaire',1,'2026-12-16 21:31:46');
/*!40000 ALTER TABLE `utilisateurs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Temporary table structure for view `v_absences_par_mois`
--

DROP TABLE IF EXISTS `v_absences_par_mois`;
/*!50001 DROP VIEW IF EXISTS `v_absences_par_mois`*/;
SET @saved_cs_client     = @@character_set_client;
SET character_set_client = utf8mb4;
/*!50001 CREATE VIEW `v_absences_par_mois` AS SELECT
 NULL AS `mois`,
 NULL AS `nb_absences` */;
SET character_set_client = @saved_cs_client;

--
-- Temporary table structure for view `v_stagiaires_a_suivre`
--

DROP TABLE IF EXISTS `v_stagiaires_a_suivre`;
/*!50001 DROP VIEW IF EXISTS `v_stagiaires_a_suivre`*/;
SET @saved_cs_client     = @@character_set_client;
SET character_set_client = utf8mb4;
/*!50001 CREATE VIEW `v_stagiaires_a_suivre` AS SELECT
 NULL AS `stagiaire_id`,
 NULL AS `nom`,
 NULL AS `prenom`,
 NULL AS `cin`,
 NULL AS `nom_groupe`,
 NULL AS `nom_filiere`,
 NULL AS `nb_seances`,
 NULL AS `nb_absences`,
 NULL AS `nb_retards`,
 NULL AS `nb_absences_nj`,
 NULL AS `taux_absence` */;
SET character_set_client = @saved_cs_client;

--
-- Temporary table structure for view `v_stats_groupe`
--

DROP TABLE IF EXISTS `v_stats_groupe`;
/*!50001 DROP VIEW IF EXISTS `v_stats_groupe`*/;
SET @saved_cs_client     = @@character_set_client;
SET character_set_client = utf8mb4;
/*!50001 CREATE VIEW `v_stats_groupe` AS SELECT
 NULL AS `groupe_id`,
 NULL AS `nom_groupe`,
 NULL AS `nom_filiere`,
 NULL AS `nb_enregistrements`,
 NULL AS `nb_absences`,
 NULL AS `taux_absence` */;
SET character_set_client = @saved_cs_client;

--
-- Temporary table structure for view `v_taux_absence`
--

DROP TABLE IF EXISTS `v_taux_absence`;
/*!50001 DROP VIEW IF EXISTS `v_taux_absence`*/;
SET @saved_cs_client     = @@character_set_client;
SET character_set_client = utf8mb4;
/*!50001 CREATE VIEW `v_taux_absence` AS SELECT
 NULL AS `stagiaire_id`,
 NULL AS `nom`,
 NULL AS `prenom`,
 NULL AS `cin`,
 NULL AS `nom_groupe`,
 NULL AS `nom_filiere`,
 NULL AS `nb_seances`,
 NULL AS `nb_absences`,
 NULL AS `nb_retards`,
 NULL AS `nb_absences_nj`,
 NULL AS `taux_absence` */;
SET character_set_client = @saved_cs_client;

--
-- Dumping routines for database 'gestion_absences'
--
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_AUTO_CREATE_USER,NO_ENGINE_SUBSTITUTION' */ ;
/*!50003 DROP PROCEDURE IF EXISTS `sp_verifier_alerte` */;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb3 */ ;
/*!50003 SET character_set_results = utf8mb3 */ ;
/*!50003 SET collation_connection  = utf8mb3_general_ci */ ;
DELIMITER ;;
CREATE DEFINER=`root`@`localhost` PROCEDURE `sp_verifier_alerte`(IN p_stagiaire_id INT UNSIGNED)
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
END
;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;

--
-- Final view structure for view `v_absences_par_mois`
--

/*!50001 DROP VIEW IF EXISTS `v_absences_par_mois`*/;
/*!50001 SET @saved_cs_client          = @@character_set_client */;
/*!50001 SET @saved_cs_results         = @@character_set_results */;
/*!50001 SET @saved_col_connection     = @@collation_connection */;
/*!50001 SET character_set_client      = utf8mb3 */;
/*!50001 SET character_set_results     = utf8mb3 */;
/*!50001 SET collation_connection      = utf8mb3_general_ci */;
/*!50001 CREATE ALGORITHM=UNDEFINED */
/*!50013 DEFINER=`root`@`localhost` SQL SECURITY DEFINER */
/*!50001 VIEW `v_absences_par_mois` AS select date_format(`se`.`date_seance`,'%Y-%m') AS `mois`,count(0) AS `nb_absences` from (`absences` `a` join `seances` `se` on(`se`.`id` = `a`.`seance_id`)) where `a`.`statut` = 'absent' group by date_format(`se`.`date_seance`,'%Y-%m') order by date_format(`se`.`date_seance`,'%Y-%m') */;
/*!50001 SET character_set_client      = @saved_cs_client */;
/*!50001 SET character_set_results     = @saved_cs_results */;
/*!50001 SET collation_connection      = @saved_col_connection */;

--
-- Final view structure for view `v_stagiaires_a_suivre`
--

/*!50001 DROP VIEW IF EXISTS `v_stagiaires_a_suivre`*/;
/*!50001 SET @saved_cs_client          = @@character_set_client */;
/*!50001 SET @saved_cs_results         = @@character_set_results */;
/*!50001 SET @saved_col_connection     = @@collation_connection */;
/*!50001 SET character_set_client      = utf8mb3 */;
/*!50001 SET character_set_results     = utf8mb3 */;
/*!50001 SET collation_connection      = utf8mb3_general_ci */;
/*!50001 CREATE ALGORITHM=UNDEFINED */
/*!50013 DEFINER=`root`@`localhost` SQL SECURITY DEFINER */
/*!50001 VIEW `v_stagiaires_a_suivre` AS select `v`.`stagiaire_id` AS `stagiaire_id`,`v`.`nom` AS `nom`,`v`.`prenom` AS `prenom`,`v`.`cin` AS `cin`,`v`.`nom_groupe` AS `nom_groupe`,`v`.`nom_filiere` AS `nom_filiere`,`v`.`nb_seances` AS `nb_seances`,`v`.`nb_absences` AS `nb_absences`,`v`.`nb_retards` AS `nb_retards`,`v`.`nb_absences_nj` AS `nb_absences_nj`,`v`.`taux_absence` AS `taux_absence` from `v_taux_absence` `v` where `v`.`nb_absences_nj` >= (select cast(`parametres`.`valeur` as unsigned) from `parametres` where `parametres`.`cle` = 'seuil_alerte') order by `v`.`nb_absences_nj` desc */;
/*!50001 SET character_set_client      = @saved_cs_client */;
/*!50001 SET character_set_results     = @saved_cs_results */;
/*!50001 SET collation_connection      = @saved_col_connection */;

--
-- Final view structure for view `v_stats_groupe`
--

/*!50001 DROP VIEW IF EXISTS `v_stats_groupe`*/;
/*!50001 SET @saved_cs_client          = @@character_set_client */;
/*!50001 SET @saved_cs_results         = @@character_set_results */;
/*!50001 SET @saved_col_connection     = @@collation_connection */;
/*!50001 SET character_set_client      = utf8mb3 */;
/*!50001 SET character_set_results     = utf8mb3 */;
/*!50001 SET collation_connection      = utf8mb3_general_ci */;
/*!50001 CREATE ALGORITHM=UNDEFINED */
/*!50013 DEFINER=`root`@`localhost` SQL SECURITY DEFINER */
/*!50001 VIEW `v_stats_groupe` AS select `g`.`id` AS `groupe_id`,`g`.`nom_groupe` AS `nom_groupe`,`f`.`nom_filiere` AS `nom_filiere`,count(`a`.`id`) AS `nb_enregistrements`,coalesce(sum(`a`.`statut` = 'absent'),0) AS `nb_absences`,if(count(`a`.`id`) = 0,0,round(sum(`a`.`statut` = 'absent') / count(`a`.`id`) * 100,1)) AS `taux_absence` from (((`groupes` `g` join `filieres` `f` on(`f`.`id` = `g`.`filiere_id`)) left join `stagiaires` `s` on(`s`.`groupe_id` = `g`.`id`)) left join `absences` `a` on(`a`.`stagiaire_id` = `s`.`id`)) group by `g`.`id`,`g`.`nom_groupe`,`f`.`nom_filiere` */;
/*!50001 SET character_set_client      = @saved_cs_client */;
/*!50001 SET character_set_results     = @saved_cs_results */;
/*!50001 SET collation_connection      = @saved_col_connection */;

--
-- Final view structure for view `v_taux_absence`
--

/*!50001 DROP VIEW IF EXISTS `v_taux_absence`*/;
/*!50001 SET @saved_cs_client          = @@character_set_client */;
/*!50001 SET @saved_cs_results         = @@character_set_results */;
/*!50001 SET @saved_col_connection     = @@collation_connection */;
/*!50001 SET character_set_client      = utf8mb3 */;
/*!50001 SET character_set_results     = utf8mb3 */;
/*!50001 SET collation_connection      = utf8mb3_general_ci */;
/*!50001 CREATE ALGORITHM=UNDEFINED */
/*!50013 DEFINER=`root`@`localhost` SQL SECURITY DEFINER */
/*!50001 VIEW `v_taux_absence` AS select `s`.`id` AS `stagiaire_id`,`s`.`nom` AS `nom`,`s`.`prenom` AS `prenom`,`s`.`cin` AS `cin`,`g`.`nom_groupe` AS `nom_groupe`,`f`.`nom_filiere` AS `nom_filiere`,count(`a`.`id`) AS `nb_seances`,coalesce(sum(`a`.`statut` = 'absent'),0) AS `nb_absences`,coalesce(sum(`a`.`statut` = 'retard'),0) AS `nb_retards`,coalesce(sum(`a`.`statut` = 'absent' and `a`.`justification` = 'non_justifiee'),0) AS `nb_absences_nj`,if(count(`a`.`id`) = 0,0,round(sum(`a`.`statut` = 'absent') / count(`a`.`id`) * 100,1)) AS `taux_absence` from (((`stagiaires` `s` join `groupes` `g` on(`g`.`id` = `s`.`groupe_id`)) join `filieres` `f` on(`f`.`id` = `g`.`filiere_id`)) left join `absences` `a` on(`a`.`stagiaire_id` = `s`.`id`)) group by `s`.`id`,`s`.`nom`,`s`.`prenom`,`s`.`cin`,`g`.`nom_groupe`,`f`.`nom_filiere` */;
/*!50001 SET character_set_client      = @saved_cs_client */;
/*!50001 SET character_set_results     = @saved_cs_results */;
/*!50001 SET collation_connection      = @saved_col_connection */;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-22 10:03:30
