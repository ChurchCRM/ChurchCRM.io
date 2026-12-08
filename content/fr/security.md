---
title: "Politique de sécurité"
description: "Découvrez comment signaler une vulnérabilité dans ChurchCRM et suivre les annonces de correctifs de sécurité et de publication de CVE."
date: "2026-04-23"
lastmod: "2026-12-08"
---

## Rester informé

Nous publions les annonces de correctifs de sécurité, les divulgations de CVE et les avis de mise à jour des dépendances dans le canal **#security** de notre serveur Discord.

**[Rejoignez Discord](https://discord.gg/tuWyFzj3Nj)** et suivez **#security** pour recevoir ces annonces.

Évitez de contacter directement les responsables du projet par message privé au sujet de problèmes de sécurité, de publier des détails sur des vulnérabilités dans d’autres canaux Discord ou de poser des questions en public sur des vulnérabilités encore confidentielles. Le canal #security est en lecture seule et réservé aux annonces.

---

## Signaler une vulnérabilité

Utilisez la fonction privée d’[avis de sécurité](https://github.com/ChurchCRM/CRM/security/advisories/new) de GitHub pour signaler tout problème qu’un attaquant pourrait exploiter. **N’ouvrez pas de ticket public sur GitHub pour signaler une vulnérabilité**. Une divulgation publique laisse aux attaquants le temps d’exploiter le problème avant qu’un correctif soit disponible.

Utilisez les avis de sécurité pour signaler notamment :

- **Injection de script intersite (XSS)** — injection de scripts malveillants
- **Injection SQL** — accès non autorisé à la base de données
- **Contournement de l’authentification ou des autorisations** — accès à des données sans les permissions requises
- **Détournement de session** — vol ou manipulation de sessions utilisateur
- **Exécution de code à distance** — exécution de code arbitraire sur le serveur
- **Exposition de données sensibles** — fuite de mots de passe, de renseignements personnels ou de données financières
- **Falsification de requête intersite (CSRF)** — faire exécuter à un utilisateur une action qu’il n’a pas voulue

Dans le signalement, indiquez :

- La description de la vulnérabilité et ses conséquences possibles
- Les étapes pour la reproduire
- Les versions touchées
- Les détails de l’environnement et de la configuration
- Une preuve de concept, si vous en disposez

Nous accuserons réception sous **une semaine** et vous tiendrons informé du calendrier prévu pour le correctif.

En cas de doute sur la nature du problème, utilisez par prudence un avis de sécurité privé.

---

## Anomalies sans incidence sur la sécurité

Pour les anomalies qui ne présentent aucun risque pour la sécurité, utilisez [GitHub Issues](https://github.com/ChurchCRM/CRM/issues) :

- Problèmes d’interface ou d’affichage
- Fonctionnalités qui ne se comportent pas comme prévu
- Messages d’erreur ou plantages sans incidence sur la sécurité
- Problèmes de performance
- Erreurs dans la documentation
- Problèmes d’installation ou de mise à niveau

---

## Versions prises en charge

Seule la version la plus récente de ChurchCRM est prise en charge. Les correctifs de sécurité sont publiés dans de nouvelles versions. Les versions précédentes restent disponibles sans correctifs ni rétroportages. Consultez la [configuration requise](https://docs.churchcrm.io/installation/system-requirements) avant de mettre à niveau votre installation.

---

## Bonnes pratiques de sécurité

ChurchCRM doit **fonctionner uniquement via HTTPS**. Si vous ne disposez pas d’un certificat SSL, [Let’s Encrypt](https://letsencrypt.org/) en fournit gratuitement pour tout nom de domaine.

Vous faites tourner ChurchCRM sur votre propre serveur ? Le guide [Sécuriser votre installation](https://docs.churchcrm.io/installation/securing-your-installation) explique comment le mettre sur Internet en toute sécurité : HTTPS public avec la connexion intégrée, une protection en amont comme Cloudflare Access ou un VPN, et pourquoi il est important de garder l'installation à jour, car les correctifs de sécurité ne sont publiés que dans la dernière version.

---

## Tests sur les sites de démonstration

N’effectuez pas de tests de sécurité dans les environnements de démonstration de ChurchCRM. Ils servent uniquement à évaluer le logiciel. Veuillez effectuer vos tests de sécurité sur votre propre installation locale ou de préproduction.

---

## Sécurité pour les contributeurs

Le [dépôt GitHub du projet](https://github.com/ChurchCRM/CRM) documente les bonnes pratiques de sécurité pour les contributeurs, notamment le respect de la politique de sécurité du contenu (CSP).

---

## Contact

- **Signalements de sécurité** — [avis de sécurité sur GitHub](https://github.com/ChurchCRM/CRM/security/advisories/new)
- **#security sur Discord** — [discord.gg/tuWyFzj3Nj](https://discord.gg/tuWyFzj3Nj), réservé aux annonces
- **Questions d’ordre général** — [info@churchcrm.io](mailto:info@churchcrm.io)
