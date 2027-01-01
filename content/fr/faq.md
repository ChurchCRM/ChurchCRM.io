---
title: "Foire Aux Questions"
description: "Questions fréquentes sur l'installation, la connexion, le dépannage et les bonnes pratiques de ChurchCRM."
date: "2026-03-16"
lastmod: "2026-11-28"
layout: faq
faqs:
  - q: "ChurchCRM est-il vraiment gratuit et open source ?"
    a: >-
      ChurchCRM est un logiciel libre et open source sous licence MIT, sans frais de licence ni d’abonnement.

  - q: "Ai-je besoin de mon propre serveur, ou puis-je installer ChurchCRM sur mon ordinateur local ?"
    a: >-
      Vous hébergez ChurchCRM vous-même ou choisissez un hébergeur indépendant. Le projet ne propose pas d’hébergement géré. Le coût dépend du prestataire et de l’offre. Un compte compatible existant peut éviter des frais supplémentaires. La capacité dépend de la taille de la communauté, de l’utilisation, de la configuration et des ressources d’hébergement. configuration requise: <https://docs.churchcrm.io/installation/system-requirements>. Pour un hébergement mutualisé, utilisez Softaculous : <https://docs.churchcrm.io/installation/softaculous>. Pour un VPS, Docker Compose est la méthode standard : <https://docs.churchcrm.io/installation/docker>

  - q: "Où puis-je essayer ChurchCRM avant l'installation ?"
    a: >-
      Softaculous crée pour chaque visiteur une instance privée et temporaire avec des droits administrateur complets. Explorez toutes les fonctions avec des données d’exemple de plus de 60 familles et de plus de 230 personnes. [Softaculous](/fr/demo.html)

  - q: "Quelles sont les exigences serveur ?"
    a: >-
      configuration requise: <https://docs.churchcrm.io/installation/system-requirements>

  - q: "Quelle est la méthode la plus rapide pour installer ChurchCRM ?"
    a: "Suivez le guide d'installation : [/fr/install.html](/fr/install.html). Si Softaculous est disponible chez votre hébergeur, c'est souvent la méthode la plus rapide."
  - q: "Comment se connecter à une nouvelle installation ?"
    a: "Une installation neuve crée un compte administrateur avec l'identifiant `admin` et le mot de passe `changeme`. Modifiez le mot de passe immédiatement."
  - q: "Je vois \"Too Many Redirects\" ou des erreurs API. Que vérifier ?"
    a: "Vérifiez d'abord que Apache mod_rewrite est activé et que les règles de réécriture sont correctes."
  - q: "Comment diagnostiquer une erreur interne serveur (500) ?"
    a: "Vérifiez d'abord les permissions de fichiers et les logs serveur. Guide officiel : https://docs.churchcrm.io/administration/troubleshooting#500-internal-server-error"
  - q: "Comment activer le débogage et les journaux ?"
    a: "Activez les logs applicatifs dans les paramètres système et augmentez le niveau de rapport d'erreurs PHP lors du dépannage."
  - q: "Comment ajouter un logo ou un en-tête personnalisé sans risque ?"
    a: "Téléversez votre fichier dans le dossier Images et configurez ce chemin dans les paramètres de rapports. Évitez de remplacer directement les fichiers par défaut pour rester compatible avec les mises à jour."
  - q: "Où demander de l'aide ou signaler un bug ?"
    a: >-
      La plupart des questions sur Discord reçoivent une réponse en quelques heures. [Discord](https://discord.gg/tuWyFzj3Nj) · [GitHub Issues](https://github.com/ChurchCRM/CRM/issues) · [Signaler les vulnérabilités en privé via GitHub Security Advisories](https://github.com/ChurchCRM/CRM/security/advisories/new). Seule la dernière version est prise en charge. Les correctifs de sécurité sont livrés dans de nouvelles versions. Les anciennes versions restent accessibles sans correctif ni rétroportage.
  - q: "Qu'est-ce qui a changé dans ChurchCRM 7.x ?"
    a: "La principale nouveauté est une interface entièrement repensée (Tabler/Bootstrap 5), le mode sombre, un système de plugins, des cartes via OpenStreetMap sans clé d'API et la prise en charge de 50 langues."

  - q: "Ai-je besoin d'une clé API Google Maps ?"
    a: "Non. Les cartes utilisent OpenStreetMap et Leaflet — aucune clé API n'est nécessaire."

  - q: "Puis-je étendre ChurchCRM avec des plugins ?"
    a: "Oui. ChurchCRM inclut un système de plugins avec un registre communautaire pour installer des plugins approuvés directement depuis le panneau d'administration."

  - q: "Y a-t-il un mode sombre ?"
    a: "Oui. Chaque utilisateur peut activer le mode sombre individuellement dans Mes Paramètres → Thème."

  - q: "Comment mettre à niveau de 6.x vers 7.x ?"
    a: "Sauvegardez la base de données, remplacez les fichiers de l'application par le nouveau package et visitez le site. La migration de la base de données s'effectue automatiquement au démarrage."

  - q: "Où sont stockées les données de notre communauté ?"
    a: >-
      Les données de la communauté sont stockées dans votre installation. Le projet ne les collecte pas de façon centralisée. Les intégrations configurées par un administrateur peuvent transmettre des données à leurs prestataires. Par défaut, l’application envoie à PostHog les rapports d’erreurs, les événements d’installation et de mise à niveau et des informations système. Les pages vues ne sont envoyées que si un administrateur choisit le niveau Full. Les données de l’église ne sont jamais envoyées.


---

Réponses rapides aux questions les plus courantes sur la configuration, l'utilisation et le dépannage de ChurchCRM.
