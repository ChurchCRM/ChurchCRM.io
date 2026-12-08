---
title: "Sicherheitsrichtlinie"
description: "So melden Sie Sicherheitslücken in ChurchCRM und bleiben über Sicherheitsupdates und veröffentlichte CVEs auf dem Laufenden."
date: "2026-04-23"
lastmod: "2026-12-08"
---

## Auf dem Laufenden bleiben

Wir veröffentlichen Ankündigungen zu Sicherheitskorrekturen, CVE-Offenlegungen und Updates von Abhängigkeiten im Kanal **#security** auf unserem Discord-Server.

**[Discord beitreten](https://discord.gg/tuWyFzj3Nj)** und dem Kanal **#security** folgen, um die Ankündigungen zu erhalten.

Bitte senden Sie den Verantwortlichen keine Direktnachrichten zu Sicherheitsproblemen, teilen Sie keine Details zu Sicherheitslücken in anderen Discord-Kanälen und fragen Sie in öffentlichen Kanälen nicht nach unveröffentlichten Sicherheitslücken. Der Kanal #security ist schreibgeschützt und dient ausschließlich für Ankündigungen.

---

## Eine Sicherheitslücke melden

Melden Sie Probleme, die Angreifer ausnutzen könnten, vertraulich über die Funktion [Security Advisory](https://github.com/ChurchCRM/CRM/security/advisories/new) von GitHub. **Erstellen Sie für Sicherheitslücken kein öffentliches GitHub-Issue**. Bei einer öffentlichen Meldung könnten Angreifer die Lücke ausnutzen, bevor eine Korrektur verfügbar ist.

Melden Sie unter anderem diese Fälle vertraulich:

- **Cross-Site Scripting (XSS)** — Einschleusen schädlicher Skripte
- **SQL-Injection** — unbefugter Zugriff auf die Datenbank
- **Umgehen der Authentifizierung oder Autorisierung** — Zugriff auf Daten ohne die erforderlichen Berechtigungen
- **Session-Hijacking** — Übernehmen oder Manipulieren von Benutzersitzungen
- **Entfernte Codeausführung** — Ausführen beliebigen Codes auf dem Server
- **Offenlegung sensibler Daten** — Preisgabe von Passwörtern, personenbezogenen Informationen oder Finanzdaten
- **Cross-Site Request Forgery (CSRF)** — Auslösen unbeabsichtigter Aktionen im Namen von Benutzern

Ihre Meldung sollte Folgendes enthalten:

- Beschreibung der Sicherheitslücke und ihrer möglichen Auswirkungen
- Schritte zur Reproduktion
- Betroffene Versionen
- Angaben zur Umgebung und Konfiguration
- Einen Machbarkeitsnachweis, falls verfügbar

Wir bestätigen den Eingang innerhalb **einer Woche** und halten Sie über den Zeitplan für die Korrektur auf dem Laufenden.

Wenn Sie unsicher sind, ob ein Problem sicherheitsrelevant ist, nutzen Sie vorsichtshalber die vertrauliche Meldung.

---

## Fehler ohne Sicherheitsrisiko

Melden Sie Fehler ohne Sicherheitsrisiko über [GitHub Issues](https://github.com/ChurchCRM/CRM/issues):

- Probleme mit der Benutzeroberfläche oder Darstellung
- Funktionen, die sich anders als erwartet verhalten
- Fehlermeldungen oder Abstürze ohne Sicherheitsauswirkungen
- Leistungsprobleme
- Fehler in der Dokumentation
- Probleme bei der Installation oder Aktualisierung

---

## Unterstützte Versionen

Wir unterstützen ausschließlich die neueste Version von ChurchCRM. Sicherheitskorrekturen erscheinen in neuen Versionen. Ältere Versionen bleiben verfügbar, erhalten aber keine Patches oder Rückportierungen. Prüfen Sie vor einem Upgrade die [Systemanforderungen](https://docs.churchcrm.io/installation/system-requirements).

---

## Empfohlene Sicherheitsmaßnahmen

Betreiben Sie ChurchCRM **ausschließlich über HTTPS**. Wenn Sie kein SSL-Zertifikat haben, erhalten Sie bei [Let’s Encrypt](https://letsencrypt.org/) kostenlose Zertifikate für beliebige Domains.

Sie betreiben ChurchCRM auf Ihrem eigenen Server? Der Leitfaden [Installation absichern](https://docs.churchcrm.io/installation/securing-your-installation) zeigt, wie Sie die Installation sicher ins Internet stellen: öffentliches HTTPS mit der integrierten Anmeldung, ein vorgeschalteter Schutz wie Cloudflare Access oder ein VPN, und warum es wichtig ist, die Installation aktuell zu halten, da Sicherheitskorrekturen nur in der neuesten Version erscheinen.

---

## Sicherheitstests in Demo-Umgebungen

Führen Sie in den Demo-Umgebungen von ChurchCRM keine Sicherheitstests durch. Die Demo dient ausschließlich dazu, das Produkt kennenzulernen. Verwenden Sie für Tests Ihre eigene lokale Installation oder eine eigene Staging-Umgebung.

---

## Sicherheit für Mitwirkende

Das [GitHub-Repository des Projekts](https://github.com/ChurchCRM/CRM) dokumentiert die empfohlenen Sicherheitsmaßnahmen für Mitwirkende, darunter die Einhaltung der Content Security Policy (CSP).

---

## Kontakt

- **Sicherheitsmeldungen** — [GitHub Security Advisory](https://github.com/ChurchCRM/CRM/security/advisories/new)
- **#security auf Discord** — [discord.gg/tuWyFzj3Nj](https://discord.gg/tuWyFzj3Nj), nur für Ankündigungen
- **Allgemeine Fragen** — [info@churchcrm.io](mailto:info@churchcrm.io)
