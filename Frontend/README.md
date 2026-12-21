# Presenova

Application frontend React pour la gestion des présences des stagiaires.

## Démarrage

```bash
npm install
npm run dev
```

## Compilation

```bash
npm run build
```

## Pages incluses

- Connexion
- QR Code
- Gestion des stagiaires
- Présence (Présent / Absent / Retard)
- Justificatifs
- Statistiques
- Notifications

La page « Tableau de bord » a été supprimée. Les indicateurs sont regroupés dans « Statistiques ».

Les données de cette version de démonstration sont conservées dans le stockage local du navigateur. Le raccordement à l'API PHP/MySQL reste à effectuer pour une utilisation en production.

## Compte de démonstration

- E-mail : `admin@presenova.ma`
- Mot de passe : `admin123`

La connexion est une démonstration côté frontend : elle vérifie les champs, mais n'authentifie pas encore auprès d'un serveur.
