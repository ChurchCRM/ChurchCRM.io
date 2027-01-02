---
title: "ChurchCRM avec Docker : installation facile, avantages et hébergeurs"
description: "Exécutez ChurchCRM avec Docker simplement. Guide en mots clairs : ce qu'est Docker, avantages et inconvénients, et deux voies : un hébergeur confirmé ou votre propre serveur."
date: "2026-12-28"
lastmod: "2027-01-02"
layout: docker
keywords: "ChurchCRM Docker, logiciel de gestion d'église Docker, Docker Compose, logiciel d'église auto-hébergé, PikaPods, Elestio, hébergement ChurchCRM"
faqs:
  - q: "Faut-il comprendre Docker pour utiliser ChurchCRM ?"
    a: >-
      Pas si vous choisissez un hébergeur. Un hébergeur comme PikaPods fait tourner Docker pour vous, et vous vous contentez de vous connecter à ChurchCRM. L'exécuter sur votre propre serveur demande quelqu'un à l'aise avec les serveurs, et notre guide de documentation l'accompagne à chaque étape.
  - q: "ChurchCRM sur Docker reste-t-il gratuit ?"
    a: >-
      Le logiciel est gratuit et open source, sous licence MIT. Le seul coût est l'endroit où il fonctionne : l'abonnement mensuel d'un hébergeur, ou le serveur que vous louez.
  - q: "Où se trouvent les données de notre église ?"
    a: >-
      Chez un hébergeur, dans la copie de ChurchCRM qu'il exécute pour vous. Sur votre propre serveur, sur ce serveur. Dans les deux cas, les dossiers appartiennent à votre église, et les administrateurs peuvent tout exporter.
  - q: "Qui garde ChurchCRM à jour ?"
    a: >-
      Avec un hébergeur géré, c'est lui qui s'occupe des mises à jour. Sur votre propre serveur, les mises à jour vous reviennent : vous récupérez la nouvelle image et vous redémarrez, en suivant le guide Docker.
  - q: "Pouvons-nous passer plus tard d'un hébergeur à notre serveur, ou l'inverse ?"
    a: >-
      Oui. Vos données peuvent être exportées d'un côté et reprises de l'autre, le choix n'est donc pas définitif.
  - q: "Quel hébergeur est le plus proche de notre église ?"
    a: >-
      Choisissez la région la plus proche de votre communauté pour que les pages se chargent vite. PikaPods place les églises aux États-Unis ou dans l'UE. Elestio propose bien plus de régions chez de nombreux fournisseurs cloud.
---

ChurchCRM est un logiciel de gestion d'église gratuit et open source, et Docker est l'une des façons les plus répandues de l'exécuter. Cette page explique Docker en mots clairs, présente honnêtement les avantages et les inconvénients, et vous oriente vers l'une de deux voies.

**La réponse courte :** si votre église n'a pas de personnel technique, choisissez un hébergeur qui exécute ChurchCRM avec Docker pour vous. Si quelqu'un dans votre église est à l'aise avec un serveur, exécutez notre paquet Docker officiel sur un serveur à vous.

<div style="display:flex;flex-wrap:wrap;gap:12px;margin:20px 0 8px">
<a class="btn-ed" href="#provider">Choisir un hébergeur</a>
<a class="btn-ed" href="#own-server">L'exécuter sur votre propre serveur</a>
</div>

## Ce qu'est Docker, en mots clairs

Pensez à Docker comme à un conteneur de transport pour logiciels. ChurchCRM, avec tout ce dont il a besoin pour fonctionner, est emballé dans une boîte scellée (appelée image). Tout serveur capable d'ouvrir la boîte exécute ChurchCRM de la même façon, quoi qu'il y ait d'autre sur ce serveur.

Vous n'avez pas besoin de savoir comment la boîte est fabriquée. L'équipe ChurchCRM publie l'image officielle, nommée `churchcrm/crm`, sur [Docker Hub](https://hub.docker.com/r/churchcrm/crm), avec un fichier Compose prêt à l'emploi qui démarre ChurchCRM et sa base de données ensemble.

## Pourquoi les églises aiment exécuter ChurchCRM dans Docker

- **Le même résultat partout.** Ce qui marche sur un serveur marche sur un autre, avec moins de surprises.
- **Pas d'écran de base de données.** Vous renseignez quelques réglages, Docker crée la base à partir de ceux-ci, et l'assistant d'installation reste fermé.
- **Mises à jour simples.** Pour passer à une nouvelle version, vous récupérez la nouvelle image et vous redémarrez.
- **Facile à déplacer.** Votre église peut commencer chez un hébergeur et passer plus tard sur son propre serveur, ou l'inverse.
- **Vos données restent les vôtres.** Vos dossiers restent dans une base que votre église contrôle et peut exporter.

## Les inconvénients, honnêtement

- **Il vous faut toujours un endroit où l'exécuter.** Docker n'est pas un service d'hébergement. Il vous faut un serveur à vous, ou un hébergeur qui exécute Docker pour vous.
- **Les mises à jour sont pour vous, sauf si un hébergeur les gère.** Sur votre propre serveur, quelqu'un doit appliquer les mises à jour et vérifier que les sauvegardes fonctionnent.
- **Un peu d'aisance technique aide sur votre propre serveur.** Un hébergeur supprime ce besoin.

## Deux façons d'exécuter ChurchCRM avec Docker

| | Hébergeur | Votre propre serveur |
| --- | --- | --- |
| Idéal pour | Les églises sans personnel technique | Les églises avec quelqu'un à l'aise avec un serveur |
| Qui configure Docker | L'hébergeur | Vous |
| Mises à jour et sauvegardes | L'hébergeur gère les mises à jour ; sur PikaPods, votre église connecte son stockage et active les sauvegardes (voir chaque hébergeur ci-dessous) | Votre travail |
| Par où commencer | [Hébergeurs ci-dessous](#provider) | [Étapes avec serveur propre](#own-server) |

<h2 id="provider">Voie 1 : passer par un hébergeur Docker</h2>

Ces hébergeurs ont confirmé qu'ils exécutent ChurchCRM avec Docker, et les installations faites chez eux apparaissent déjà dans nos rapports d'installation. Ce sont des entreprises indépendantes, et le projet ChurchCRM ne fournit pas d'hébergement lui-même.

Déployez près de votre église. Une région proche accélère le chargement des pages pour votre équipe et vos membres : la région la plus proche est donc le meilleur point de départ.

### PikaPods

**[PikaPods](https://www.pikapods.com/apps/churchcrm)** exécute ChurchCRM pour vous et est disponible depuis décembre 2026.

- **Régions :** États-Unis ou Union européenne.
- Votre copie est prête en environ une minute, sans assistant d'installation ni étape de base de données.
- Les mises à jour sont testées avant d'arriver sur votre copie.
- Les sauvegardes nocturnes peuvent aller vers un stockage que votre église contrôle, une fois que vous les activez.
- Vous pouvez utiliser votre propre nom de domaine avec un certificat de sécurité gratuit.

<div style="border:1px solid rgba(21,25,30,0.15);border-radius:12px;padding:20px 24px;margin:16px 0 8px;max-width:560px">
<p style="margin:0 0 4px"><strong>PikaPods</strong></p>
<p style="margin:0 0 14px">Le meilleur premier choix pour les églises des États-Unis ou d'Europe qui veulent ChurchCRM en marche tout de suite.</p>
<a class="btn-ed" href="https://www.pikapods.com/apps/churchcrm">Ouvrir ChurchCRM sur PikaPods</a>
</div>

PikaPods reverse une partie de ses revenus d'hébergement ChurchCRM au projet, sans coût supplémentaire pour vous.

### Elestio

**Elestio** a confirmé un service ChurchCRM entièrement géré, construit sur notre configuration de production Docker Compose avec MariaDB 11.4. Sa page ChurchCRM sera bientôt en ligne, et les installations Elestio apparaissent déjà dans nos rapports.

- **Régions :** plus de 100 régions chez 11 fournisseurs cloud, pour placer une église près de presque n'importe où.
- Elestio donne à chaque service son propre serveur dédié et s'occupe de l'installation.
- Sauvegardes quotidiennes avec restauration depuis un tableau de bord, certificats de sécurité, et mises à jour logicielles dans une fenêtre hebdomadaire de votre choix.

Quand la page ChurchCRM d'Elestio sera en ligne, cette page y renverra. D'ici là, les églises hors des États-Unis et d'Europe peuvent choisir la voie du serveur propre.

### Quel hébergeur d'abord ?

| Où est votre église | Commencez par |
| --- | --- |
| États-Unis | PikaPods, région États-Unis |
| Europe | PikaPods, région UE |
| Ailleurs dans le monde | Elestio, dans la région la plus proche, quand sa page sera en ligne ; ou votre propre serveur |

Consultez toutes les options d'hébergement, y compris les installateurs en un clic et l'hébergement gratuit pour associations, sur la **[page d'hébergement](/fr/hosting.html)**.

<h2 id="own-server">Voie 2 : l'exécuter sur votre propre serveur</h2>

Si votre église a un bénévole technique, ou souhaite simplement tout garder chez elle, le paquet Docker officiel est une façon prise en charge d'exécuter ChurchCRM pour une vraie église. Les étapes, en bref :

1. **Louez un petit serveur** (souvent appelé VPS) chez l'entreprise de votre choix, dans une région proche de votre église. Consultez la [configuration requise](https://docs.churchcrm.io/installation/system-requirements).
2. **Installez Docker** dessus.
3. **Téléchargez notre pile Compose** dans la documentation et renseignez quelques réglages, comme le mot de passe de la base de données.
4. **Démarrez-la.** Docker crée la base de données et lance ChurchCRM.
5. **Sécurisez-la.** Suivez le guide [Securing Your Installation](https://docs.churchcrm.io/installation/securing-your-installation), puis mettez en place des sauvegardes régulières.

Les commandes et fichiers exacts se trouvent dans le **[guide d'installation Docker](https://docs.churchcrm.io/installation/docker)**, que nous tenons à jour. Ce guide fait foi pour les étapes techniques.

## Pour aller plus loin

- **[Guide d'installation Docker](https://docs.churchcrm.io/installation/docker)** : installation et mises à jour pas à pas.
- **[Page de l'image sur Docker Hub](https://hub.docker.com/r/churchcrm/crm)** : l'image officielle `churchcrm/crm`.
- **[Page d'installation](/fr/install.html)** : toutes les façons d'installer ChurchCRM.
- **[Page d'hébergement](/fr/hosting.html)** : tous les endroits où ChurchCRM peut fonctionner.
- **[Démo en direct](/fr/demo.html)** : essayez ChurchCRM avec des données d'exemple avant de choisir.
