---
title: "ChurchCRM mit Docker: einfache Installation, Vorteile und Anbieter"
description: "ChurchCRM einfach mit Docker betreiben. Leitfaden in klaren Worten: was Docker ist, Vorteile und Nachteile, und zwei Wege: ein bestätigter Anbieter oder Ihr eigener Server."
date: "2026-12-28"
lastmod: "2027-01-02"
layout: docker
keywords: "ChurchCRM Docker, Gemeindeverwaltung Docker, Docker Compose, selbst gehostete Gemeindesoftware, PikaPods, Elestio, ChurchCRM Hosting"
faqs:
  - q: "Müssen wir Docker verstehen, um ChurchCRM zu nutzen?"
    a: >-
      Nicht, wenn Sie einen Hosting-Anbieter wählen. Ein Anbieter wie PikaPods betreibt Docker für Sie, und Sie melden sich nur bei ChurchCRM an. Auf einem eigenen Server braucht es jemanden, der sich mit Servern wohlfühlt, und unsere Anleitung in der Dokumentation führt durch jeden Schritt.
  - q: "Bleibt ChurchCRM mit Docker kostenlos?"
    a: >-
      Die Software ist kostenlos und Open Source unter der MIT-Lizenz. Kosten entstehen nur für den Ort, an dem sie läuft: den Monatstarif eines Anbieters oder den Server, den Sie mieten.
  - q: "Wo liegen die Daten unserer Gemeinde?"
    a: >-
      Bei einem Anbieter in der ChurchCRM-Kopie, die der Anbieter für Sie betreibt. Auf Ihrem eigenen Server liegen sie auf diesem Server. In beiden Fällen gehören die Daten Ihrer Gemeinde, und Administratoren können alles exportieren.
  - q: "Wer hält ChurchCRM auf dem neuesten Stand?"
    a: >-
      Bei einem verwalteten Anbieter kümmert sich der Anbieter um Updates. Auf Ihrem eigenen Server sind Updates Ihre Aufgabe: Sie laden das neue Image und starten neu, nach der Docker-Anleitung.
  - q: "Können wir später vom Anbieter auf einen eigenen Server wechseln, oder umgekehrt?"
    a: >-
      Ja. Ihre Daten lassen sich an einem Ort exportieren und am anderen wieder einspielen, die Entscheidung ist also nicht endgültig.
  - q: "Welcher Anbieter ist unserer Gemeinde am nächsten?"
    a: >-
      Wählen Sie die Region, die Ihrer Gemeinde am nächsten liegt, damit Seiten schnell laden. PikaPods stellt Gemeinden in den USA oder der EU bereit. Elestio bietet deutlich mehr Regionen bei vielen Cloud-Anbietern.
---

ChurchCRM ist kostenlose Open-Source-Software zur Gemeindeverwaltung, und Docker ist einer der beliebtesten Wege, sie zu betreiben. Diese Seite erklärt Docker in klaren Worten, zeigt ehrlich Vorteile und Nachteile und weist Ihnen einen von zwei Wegen.

**Die kurze Antwort:** Wenn Ihre Gemeinde kein technisches Personal hat, wählen Sie einen Hosting-Anbieter, der ChurchCRM mit Docker für Sie betreibt. Wenn jemand in Ihrer Gemeinde sich mit Servern auskennt, betreiben Sie unser offizielles Docker-Paket auf einem eigenen Server.

<div style="display:flex;flex-wrap:wrap;gap:12px;margin:20px 0 8px">
<a class="btn-ed" href="#provider">Einen Hosting-Anbieter nutzen</a>
<a class="btn-ed" href="#own-server">Auf dem eigenen Server betreiben</a>
</div>

## Was Docker ist, in klaren Worten

Stellen Sie sich Docker als Transportcontainer für Software vor. ChurchCRM samt allem, was es zum Laufen braucht, ist in einer versiegelten Kiste verpackt (einem Image). Jeder Server, der die Kiste öffnen kann, betreibt ChurchCRM auf dieselbe Weise, egal was sonst auf diesem Server läuft.

Sie müssen nicht wissen, wie die Kiste gebaut wird. Das ChurchCRM-Team veröffentlicht das offizielle Image `churchcrm/crm` auf [Docker Hub](https://hub.docker.com/r/churchcrm/crm), zusammen mit einer fertigen Compose-Datei, die ChurchCRM und seine Datenbank gemeinsam startet.

## Warum Gemeinden ChurchCRM gern mit Docker betreiben

- **Überall dasselbe Ergebnis.** Was auf einem Server funktioniert, funktioniert auf einem anderen, mit weniger Überraschungen.
- **Kein Datenbank-Bildschirm.** Sie tragen ein paar Einstellungen ein, Docker erstellt daraus die Datenbank, und der Einrichtungsassistent bleibt geschlossen.
- **Einfache Updates.** Für eine neue Version laden Sie das neue Image und starten neu.
- **Leicht umzuziehen.** Ihre Gemeinde kann bei einem Anbieter beginnen und später auf den eigenen Server wechseln, oder umgekehrt.
- **Ihre Daten bleiben Ihre.** Ihre Daten liegen in einer Datenbank, die Ihre Gemeinde kontrolliert und exportieren kann.

## Ehrliche Nachteile

- **Sie brauchen weiterhin einen Ort zum Betrieb.** Docker ist kein Hosting-Dienst. Sie brauchen einen eigenen Server oder einen Anbieter, der Docker für Sie betreibt.
- **Updates sind Ihre Sache, wenn kein Anbieter sie übernimmt.** Auf dem eigenen Server muss jemand Updates einspielen und prüfen, ob die Sicherungen funktionieren.
- **Auf dem eigenen Server hilft etwas technische Erfahrung.** Ein Anbieter nimmt Ihnen das ab.

## Zwei Wege, ChurchCRM mit Docker zu betreiben

| | Hosting-Anbieter | Ihr eigener Server |
| --- | --- | --- |
| Am besten für | Gemeinden ohne technisches Personal | Gemeinden mit jemandem, der sich mit Servern auskennt |
| Wer Docker einrichtet | Der Anbieter | Sie |
| Updates und Sicherungen | Der Anbieter übernimmt Updates; bei PikaPods verbindet Ihre Gemeinde ihren eigenen Speicher und schaltet Sicherungen ein (siehe jeden Anbieter unten) | Ihre Aufgabe |
| Wo anfangen | [Anbieter unten](#provider) | [Schritte für den eigenen Server](#own-server) |

<h2 id="provider">Weg 1: einen Docker-Hosting-Anbieter nutzen</h2>

Diese Anbieter haben bestätigt, dass sie ChurchCRM mit Docker betreiben, und Installationen bei ihnen erscheinen bereits in unseren Installationsberichten. Es sind unabhängige Unternehmen, und das ChurchCRM-Projekt bietet selbst kein Hosting an.

Stellen Sie in der Nähe Ihrer Gemeinde bereit. Eine nahe Region lässt Seiten für Mitarbeitende und Mitglieder schneller laden, daher ist die nächstgelegene Region der beste Startpunkt.

### PikaPods

**[PikaPods](https://www.pikapods.com/apps/churchcrm)** betreibt ChurchCRM für Sie und ist seit Dezember 2026 verfügbar.

- **Regionen:** USA oder Europäische Union.
- Ihre Kopie ist in etwa einer Minute bereit, ohne Einrichtungsassistent und ohne Datenbank-Schritt.
- Updates werden getestet, bevor sie Ihre Kopie erreichen.
- Nächtliche Sicherungen können in einen Speicher gehen, den Ihre Gemeinde kontrolliert, sobald Sie sie einschalten.
- Sie können Ihren eigenen Domainnamen mit kostenlosem Sicherheitszertifikat nutzen.

<div style="border:1px solid rgba(21,25,30,0.15);border-radius:12px;padding:20px 24px;margin:16px 0 8px;max-width:560px">
<p style="margin:0 0 4px"><strong>PikaPods</strong></p>
<p style="margin:0 0 14px">Die beste erste Wahl für Gemeinden in den USA oder Europa, die ChurchCRM sofort nutzen möchten.</p>
<a class="btn-ed" href="https://www.pikapods.com/apps/churchcrm">ChurchCRM bei PikaPods öffnen</a>
</div>

PikaPods gibt einen Teil seiner ChurchCRM-Hosting-Einnahmen an das Projekt weiter, ohne Zusatzkosten für Sie.

### Elestio

**Elestio** hat einen vollständig verwalteten ChurchCRM-Dienst bestätigt, aufgebaut auf unserem Docker-Compose-Produktions-Setup mit MariaDB 11.4. Die ChurchCRM-Seite von Elestio geht bald live, und Installationen über Elestio erscheinen bereits in unseren Berichten.

- **Regionen:** mehr als 100 Regionen bei 11 Cloud-Anbietern, sodass fast überall in der Nähe einer Gemeinde bereitgestellt werden kann.
- Elestio gibt jedem Dienst einen eigenen dedizierten Server und übernimmt die Installation.
- Tägliche Sicherungen mit Wiederherstellung über ein Dashboard, Sicherheitszertifikate und Software-Updates in einem wöchentlichen Zeitfenster Ihrer Wahl.

Sobald die ChurchCRM-Seite von Elestio live ist, wird diese Seite darauf verlinken. Bis dahin können Gemeinden außerhalb der USA und Europas den Weg über den eigenen Server nutzen.

### Welcher Anbieter zuerst?

| Wo Ihre Gemeinde ist | Beginnen Sie mit |
| --- | --- |
| USA | PikaPods, Region USA |
| Europa | PikaPods, Region EU |
| Übrige Welt | Elestio, in der nächstgelegenen Region, sobald die Seite live ist; oder Ihr eigener Server |

Alle Hosting-Möglichkeiten, einschließlich Ein-Klick-Installern und kostenlosem Hosting für gemeinnützige Organisationen, finden Sie auf der **[Hosting-Seite](/de/hosting.html)**.

<h2 id="own-server">Weg 2: auf dem eigenen Server betreiben</h2>

Wenn Ihre Gemeinde jemanden mit technischem Wissen hat oder einfach alles selbst in der Hand behalten möchte, ist das offizielle Docker-Paket ein unterstützter Weg, ChurchCRM für eine echte Gemeinde zu betreiben. Die Schritte in Kürze:

1. **Mieten Sie einen kleinen Server** (oft VPS genannt) bei einem beliebigen Unternehmen, in einer Region nahe Ihrer Gemeinde. Prüfen Sie die [Systemanforderungen](https://docs.churchcrm.io/installation/system-requirements).
2. **Installieren Sie Docker** darauf.
3. **Laden Sie unseren Compose-Stack** aus der Dokumentation und tragen Sie ein paar Einstellungen ein, etwa Ihr Datenbankpasswort.
4. **Starten Sie ihn.** Docker erstellt die Datenbank und startet ChurchCRM.
5. **Sichern Sie ihn ab.** Folgen Sie der Anleitung [Securing Your Installation](https://docs.churchcrm.io/installation/securing-your-installation) und richten Sie dann regelmäßige Sicherungen ein.

Die genauen Befehle und Dateien stehen in der **[Docker-Installationsanleitung](https://docs.churchcrm.io/installation/docker)**, die wir aktuell halten. Sie ist die maßgebliche Quelle für die technischen Schritte.

## Weiterlesen

- **[Docker-Installationsanleitung](https://docs.churchcrm.io/installation/docker)**: Einrichtung und Updates Schritt für Schritt.
- **[Image-Seite auf Docker Hub](https://hub.docker.com/r/churchcrm/crm)**: das offizielle Image `churchcrm/crm`.
- **[Installationsseite](/de/install.html)**: alle Wege, ChurchCRM zu installieren.
- **[Hosting-Seite](/de/hosting.html)**: alle Orte, an denen ChurchCRM laufen kann.
- **[Live-Demo](/de/demo.html)**: ChurchCRM mit Beispieldaten ausprobieren, bevor Sie sich entscheiden.
