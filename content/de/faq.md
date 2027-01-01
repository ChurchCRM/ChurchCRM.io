---
title: "Häufige Fragen"
description: "Häufige Fragen zu Installation, Anmeldung, Fehlerbehebung und Best Practices für ChurchCRM."
date: "2026-03-16"
lastmod: "2026-11-28"
layout: faq
faqs:
  - q: "Ist ChurchCRM wirklich kostenlos und Open Source?"
    a: >-
      ChurchCRM ist freie Open-Source-Software unter der MIT-Lizenz, ohne Lizenz- oder Abogebühren.

  - q: "Brauche ich einen eigenen Server, oder kann ich ChurchCRM auf meinem lokalen Computer installieren?"
    a: >-
      Sie betreiben ChurchCRM selbst oder wählen einen unabhängigen Hosting-Anbieter. Das Projekt bietet kein Managed Hosting an. Die Kosten hängen von Anbieter und Tarif ab. Ein vorhandenes kompatibles Hosting-Konto kann ohne Zusatzkosten genutzt werden. Die Kapazität hängt von Gemeindegröße, Nutzung, Konfiguration und Hosting-Ressourcen ab. Systemanforderungen: <https://docs.churchcrm.io/installation/system-requirements>. Für Shared Hosting nutzen Sie Softaculous: <https://docs.churchcrm.io/installation/softaculous>. Für einen VPS ist Docker Compose der Standardweg: <https://docs.churchcrm.io/installation/docker>

  - q: "Wo kann ich ChurchCRM vor der Installation testen?"
    a: >-
      Softaculous erstellt für jeden Besucher eine private, temporäre Demo mit vollen Administratorrechten. Testen Sie alle Funktionen mit Beispieldaten von 60+ Familien und 230+ Personen. [Softaculous](/de/demo.html)

  - q: "Welche Serveranforderungen gibt es?"
    a: >-
      Systemanforderungen: <https://docs.churchcrm.io/installation/system-requirements>

  - q: "Was ist der schnellste Installationsweg?"
    a: "Folgen Sie der Installationsanleitung unter [/de/install.html](/de/install.html). Wenn Ihr Hoster Softaculous anbietet, ist das meist der schnellste Weg."
  - q: "Wie melde ich mich nach einer frischen Installation an?"
    a: "Eine neue Installation erstellt ein Admin-Konto mit Benutzername `admin` und Passwort `changeme`. Ändern Sie das Passwort direkt nach der ersten Anmeldung."
  - q: "Ich sehe \"Too Many Redirects\" oder API-Fehler. Was prüfen?"
    a: "Prüfen Sie zuerst, ob Apache mod_rewrite aktiv ist und ob die Rewrite-Regeln korrekt sind."
  - q: "Wie behebe ich einen Internal Server Error (500)?"
    a: "Prüfen Sie zuerst Dateiberechtigungen und Server-Logs. Offizielle Anleitung: https://docs.churchcrm.io/administration/troubleshooting#500-internal-server-error"
  - q: "Wie aktiviere ich Debugging und Logs?"
    a: "Aktivieren Sie Anwendungsprotokolle in den Systemeinstellungen und erhöhen Sie bei Bedarf die PHP-Fehlerausgabe."
  - q: "Wie füge ich ein eigenes Logo oder Briefpapier update-sicher hinzu?"
    a: "Laden Sie die Datei in das Images-Verzeichnis hoch und hinterlegen Sie den Pfad in den Report-Einstellungen. Ersetzen Sie keine Standarddateien direkt, damit Updates Ihre Anpassungen nicht überschreiben."
  - q: "Wo bekomme ich Hilfe oder melde Bugs?"
    a: >-
      Die meisten Fragen auf Discord werden innerhalb weniger Stunden beantwortet. [Discord](https://discord.gg/tuWyFzj3Nj) · [GitHub Issues](https://github.com/ChurchCRM/CRM/issues) · [Sicherheitslücken vertraulich über GitHub Security Advisories melden](https://github.com/ChurchCRM/CRM/security/advisories/new). Nur die neueste Version wird unterstützt. Sicherheitskorrekturen erscheinen in neuen Versionen. Ältere Versionen bleiben ohne Patches und Rückportierungen verfügbar.
  - q: "Was hat sich in ChurchCRM 7.x geändert?"
    a: "Die wichtigste Neuerung ist ein komplett überarbeitetes Interface in 7.1.0 (Tabler/Bootstrap 5), Dunkelmodus, Plugin-System, Karten mit OpenStreetMap ohne API-Schlüssel und Unterstützung für 50 Sprachen."

  - q: "Benötige ich einen Google Maps API-Schlüssel?"
    a: "Nein. Karten werden mit OpenStreetMap und Leaflet dargestellt — kein API-Schlüssel erforderlich."

  - q: "Kann ich ChurchCRM mit Plugins erweitern?"
    a: "Ja. ChurchCRM umfasst ein Plugin-System mit einem Community-Plugin-Verzeichnis, über das geprüfte Plugins direkt im Admin-Panel installiert werden können."

  - q: "Gibt es einen Dunkelmodus?"
    a: "Ja. Jeder Benutzer kann den Dunkelmodus individuell unter Meine Einstellungen → Design aktivieren."

  - q: "Wie führe ich ein Upgrade von 6.x auf 7.x durch?"
    a: "Datenbank sichern, Anwendungsdateien durch das neue Paket ersetzen und die Seite aufrufen. Die Datenbankmigration läuft automatisch beim Start."

  - q: "Wo liegen unsere Gemeindedaten?"
    a: >-
      Gemeindedaten werden in Ihrer Installation gespeichert. Das Projekt sammelt sie nicht zentral. Von Administratoren eingerichtete Integrationen können Daten an ihre Anbieter übermitteln. Die Anwendung sendet standardmäßig Fehlerberichte, Installations- und Upgrade-Ereignisse sowie Systeminformationen an PostHog. Seitenaufrufe werden nur gesendet, wenn ein Administrator die Stufe „Full“ wählt. Gemeindedaten werden nie gesendet.


---

Kurze Antworten auf häufige Fragen zu Einrichtung, Betrieb und Fehlerbehebung in ChurchCRM.
