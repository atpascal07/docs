---
title: Webhosting einrichten
description: Website, Domain und Datenbank aufeinander abstimmen.
navigation:
  title: Webhosting
---

# Webhosting einrichten

Die Oberfläche kann sich je nach Tarif unterscheiden. Maßgeblich sind die Hinweise in deiner Produktverwaltung.

## Domain zuordnen

Prüfe zuerst, ob deine Domain deinem Webhosting zugeordnet ist. Bei einer extern verwalteten Domain müssen die erforderlichen DNS-Einträge beim zuständigen DNS-Anbieter gesetzt werden. Änderungen können erst nach einer Weile überall sichtbar sein.

[Mehr zu Domains und DNS](/domains)

## Website-Dateien bereitstellen

Lade die Dateien in das für deine Website vorgesehene Verzeichnis hoch. Achte auf die Startdatei deiner Anwendung (zum Beispiel `index.html`) und darauf, dass keine vertraulichen Konfigurationsdateien öffentlich erreichbar sind.

## Datenbank (falls benötigt)

Lege eine Datenbank in der Produktverwaltung an, wenn deine Anwendung eine benötigt. Trage Hostname, Datenbankname, Benutzer und Passwort in die Anwendung ein. Veröffentliche diese Werte nicht und bewahre ein Backup der Datenbank auf.

## HTTPS prüfen

Prüfe, ob ein SSL/TLS-Zertifikat für die Domain aktiv ist und die Website über HTTPS geladen wird. Vermeide gemischte Inhalte, bei denen einzelne Ressourcen noch über unverschlüsseltes HTTP geladen werden.

## Häufige Probleme

- **Platzhalterseite erscheint:** Domain-Zuordnung und Zielverzeichnis prüfen.
- **403-Fehler:** Berechtigungen und Startdatei prüfen.
- **Datenbankfehler:** Zugangsdaten und erlaubten Datenbank-Host kontrollieren.
- **HTTPS-Warnung:** Zertifikatsstatus und Domain-Schreibweise prüfen.

[Weitere Fehlerbehebung](/help/troubleshooting)
