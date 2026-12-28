---
title: "Où héberger ChurchCRM"
description: "Les endroits où ChurchCRM peut fonctionner, en mots simples : essayez la démo, installez en un clic, laissez un service tout configurer pour vous, hébergement gratuit pour les églises à but non lucratif, ou votre propre serveur."
date: "2026-12-06"
lastmod: "2026-12-28"
keywords: "hébergement ChurchCRM, installer ChurchCRM, Softaculous, PikaPods, RepoCloud, Weeny Cloud, hébergement gratuit pour les associations, Docker"
---

ChurchCRM est un logiciel gratuit et open source (licence MIT). Il ne coûte rien à télécharger ni à utiliser, en 50 langues, pour vos personnes, familles, groupes, événements, présence, dons et suivi financier.

Ce qu'il faut à votre église, c'est un endroit où le faire fonctionner. Cet endroit coûte en général quelques dollars par mois. Cette page énumère les choix, du plus simple au plus avancé.

## La réponse courte

Si votre église n'a pas de personnel technique, commencez par PikaPods ou, si vous payez déjà un hébergement web, par Softaculous. Les deux mettent ChurchCRM en route avec très peu de travail de votre part.

| Choix | Idéal pour | Coût | Qui s'occupe du serveur |
| --- | --- | --- | --- |
| Softaculous | Les églises qui paient déjà un hébergement web | Inclus dans votre hébergement | Votre hébergeur |
| PikaPods | Fonctionner tout de suite, sans serveur à surveiller | À partir de 2,35 $ US par mois | PikaPods |
| RepoCloud | Votre propre serveur, avec l'installation faite pour vous | Voir les prix actuels chez RepoCloud | Vous |
| Weeny Cloud | Un déploiement en un clic sur un petit serveur à vous, avec une courte configuration à terminer | 8 $ US par mois pour le forfait 4 Go | Vous |
| InterServer | Les églises à but non lucratif vérifiées aux États-Unis | Compte d'hébergement gratuit ; un nom de domaine est à part | InterServer |
| Docker | Les églises avec quelqu'un capable de s'occuper d'un serveur | Le coût de votre serveur | Vous |
| Votre propre serveur (VPS) | Le contrôle total de la configuration | Le coût de votre serveur | Vous |

---

## Commencez par la démo

Avant de choisir un hébergeur, essayez la **[démo en direct](/fr/demo.html)**. Elle crée une copie privée et temporaire de ChurchCRM rien que pour vous, remplie d'informations inventées, pour que vous puissiez cliquer partout et voir si le logiciel convient à votre église. Rien à installer et rien à payer.

---

## La manière facile : un clic

Ces services mettent ChurchCRM en route pour vous avec très peu de travail. Ils configurent la base de données, donc il n'y a aucun écran où vous devriez taper les informations de la base de données.

### Softaculous

Si votre église paie déjà un hébergement web, vérifiez si son panneau de contrôle comprend **Softaculous**, un installateur en un clic présent dans beaucoup de comptes d'hébergement.

Softaculous propose la version actuelle de ChurchCRM. Vous remplissez un court formulaire, et il configure les fichiers et la base de données (l'endroit où ChurchCRM garde les informations de votre église) pour vous. Le [guide d'installation Softaculous](https://docs.churchcrm.io/installation/softaculous) vous accompagne étape par étape.

### PikaPods

**[PikaPods](https://www.pikapods.com/apps/churchcrm)** est un service d'hébergement conçu pour les logiciels open source comme ChurchCRM. Il commence à 2,35 $ US par mois, et votre copie est prête en environ une minute.

<div style="border:1px solid rgba(21,25,30,0.15);border-radius:12px;padding:20px 24px;margin:16px 0 8px;max-width:560px">
<p style="margin:0 0 4px"><strong>PikaPods</strong></p>
<p style="margin:0 0 14px">À partir de 2,35 $ US par mois. Votre copie de ChurchCRM est prête en environ une minute, et PikaPods s'occupe du serveur pour vous.</p>
<a class="btn-ed" href="https://www.pikapods.com/apps/churchcrm">Ouvrir ChurchCRM chez PikaPods</a>
</div>

PikaPods s'occupe du fonctionnement : les mises à jour sont testées avant d'arriver sur votre copie, et les sauvegardes nocturnes peuvent aller vers un stockage que vous contrôlez une fois que vous les activez. Vous pouvez utiliser votre propre nom de domaine avec un certificat de sécurité gratuit.

Il convient à une église qui veut ChurchCRM en route tout de suite, sans aucun serveur à surveiller.

---

## Le faire installer sur un serveur à vous

### RepoCloud

**[RepoCloud](https://repocloud.io/details/churchcrm/)** donne à votre église son propre petit serveur privé, avec un accès complet à celui-ci (SSH root). L'assistant de RepoCloud installe ChurchCRM sur ce serveur pour vous, en suivant notre propre guide d'installation.

Après l'installation, s'occuper du serveur vous revient. Il convient à une église qui veut son propre serveur et qui a quelqu'un à l'aise pour s'en occuper, mais qui préfère ne pas faire l'installation elle-même.

### Weeny Cloud

**[Weeny Cloud](https://weeny.cloud/deploy/churchcrm)** démarre ChurchCRM sur un petit serveur privé en un clic. Le forfait 4 Go coûte 8 $ US par mois, et les données, les réglages et les photos de votre église restent en place quand le serveur redémarre.

Le déploiement installe aujourd'hui ChurchCRM 7.8.8, et la mise à jour vers la version actuelle depuis là est prise en charge. Cette voie utilise toujours l'assistant d'installation de ChurchCRM : la [recette Weeny Cloud](https://weeny.cloud/recipes/churchcrm) parcourt les écrans, y compris où trouver le mot de passe de la base de données que l'assistant demande. Notre [guide VPS et cloud](https://docs.churchcrm.io/installation/vps-cloud) couvre cette installation.

### InterServer

**[InterServer](https://www.interserver.net/webhosting/non-profit-hosting.html)** offre son hébergement web standard sans frais aux églises des États-Unis qui sont des organisations à but non lucratif vérifiées (501(c)(3)).

L'offre gratuite couvre le compte d'hébergement. Un nom de domaine est à part si votre église n'en possède pas déjà un. Soyez prêt à montrer une preuve du statut à but non lucratif de votre église, et vérifiez les exigences ci-dessous avant d'installer.

---

## Le faire fonctionner sur votre propre serveur

### Docker

ChurchCRM publie un paquet Docker officiel, et la configuration que nous documentons est une manière prise en charge de faire fonctionner ChurchCRM pour une vraie église.

Vous fournissez quelques réglages, et Docker crée la base de données pour vous à partir de ces réglages. Le [guide Docker](https://docs.churchcrm.io/installation/docker) couvre la configuration. Notre [page Docker](/fr/docker.html) explique Docker en mots clairs et compare les hébergeurs par région avec l'exécution par vos soins.

### Votre propre serveur

Vous pouvez aussi louer un petit serveur privé (souvent appelé VPS) et suivre le [guide d'installation auto-hébergée](https://docs.churchcrm.io/installation/self-hosted).

Une fois qu'il fonctionne, le guide [Sécuriser votre installation](https://docs.churchcrm.io/installation/securing-your-installation) explique comment le mettre sur internet en sécurité.

---

## Ce qu'il faut à chaque choix

Quel que soit votre choix, l'endroit où ChurchCRM fonctionne a besoin de :

- PHP 8.4 ou plus récent
- MySQL 8.4 ou plus récent, ou MariaDB 10.11 ou plus récent

La liste complète se trouve sur la page des [exigences système](https://docs.churchcrm.io/installation/system-requirements). Si vous posez la question à un hébergeur avant de vous engager, ces deux lignes sont les questions à poser.

Prêt à installer ? La **[page d'installation](/fr/install.html)** présente chaque méthode, et la **[page d'assistance](/support.html)** explique comment obtenir de l'aide en route.
