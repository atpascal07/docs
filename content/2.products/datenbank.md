---
title: Datenbank einrichten
description: Datenbank-Zugangsdaten korrekt und sicher in deiner Anwendung hinterlegen.
navigation:
  title: Datenbank
---

# Datenbank einrichten

Nicht jede Website benötigt eine Datenbank. Prüfe zuerst die Anforderungen deiner Anwendung und ob dein Tarif Datenbanken enthält.

## Datenbank anlegen

Nutze die Produktverwaltung, um eine Datenbank und einen eigenen Benutzer anzulegen, sofern diese Funktion verfügbar ist. Verwende ein starkes, einzigartiges Passwort und gewähre nur die Rechte, die die Anwendung benötigt.

## Anwendung verbinden

Die Anwendung benötigt üblicherweise Datenbank-Host, Datenbankname, Benutzername und Passwort. Verwende exakt die Werte aus der Produktverwaltung. Der Host ist nicht zwingend `localhost` – maßgeblich ist die angezeigte Konfiguration.

Bewahre Zugangsdaten in einer geschützten Konfigurationsdatei oder Umgebungsvariablen auf. Lade diese Datei nicht in ein öffentliches Repository und gib sie nicht im Browser aus.

## Verbindung testen

- Prüfe Host, Port und Schreibweise der Zugangsdaten.
- Achte auf Sonderzeichen im Passwort und auf korrektes Escaping.
- Prüfe, ob die Verbindung von deinem Hosting aus erlaubt ist.
- Lies die genaue Fehlermeldung, ohne Zugangsdaten zu veröffentlichen.

## Datenbank sichern

Exportiere vor Änderungen oder Updates eine Sicherung. Bei einer Wiederherstellung müssen Datenbank und passende Dateiversion zusammenpassen.
