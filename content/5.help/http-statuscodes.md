---
title: HTTP-Fehlercodes verstehen
description: Erste Hinweise zu 403-, 404-, 500- und 503-Fehlern.
navigation:
  title: HTTP-Fehlercodes
---

# HTTP-Fehlercodes verstehen

Ein Fehlercode grenzt die Ursache ein, ist aber allein keine vollständige Diagnose. Prüfe zusätzlich Produktstatus, Änderungen und Server- oder Anwendungslogs, sofern sie verfügbar sind.

## 403 – Zugriff verweigert

Der Server hat die Anfrage verstanden, verweigert aber den Zugriff. Prüfe Dateiberechtigungen, Zugriffsschutz, Regeln in Konfigurationsdateien und ob eine Startdatei vorhanden ist. Setze Berechtigungen nicht pauschal auf unsichere Werte.

## 404 – Seite nicht gefunden

Die angeforderte Datei oder Route wurde nicht gefunden. Prüfe URL, Groß-/Kleinschreibung, Zielverzeichnis und Routing-Regeln deiner Anwendung.

## 500 – Interner Serverfehler

Die Anwendung oder Serverkonfiguration ist fehlgeschlagen. Prüfe Logs auf den Zeitpunkt des Fehlers, letzte Änderungen, Laufzeitversion und Datenbankverbindung. Zeige Besuchern keine sensiblen Debug-Details.

## 502 oder 503 – Dienst vorübergehend nicht verfügbar

Ein benötigter Dienst antwortet nicht oder ist überlastet. Prüfe Status, Ressourcenverbrauch und abhängige Dienste. Warte kurz und kontaktiere den Support, wenn der Fehler anhält.

## Support vorbereiten

Notiere die genaue URL (ohne vertrauliche Parameter), Uhrzeit, Fehlercode, betroffene Änderungen und relevante Log-Auszüge. Entferne Passwörter, Tokens und personenbezogene Daten aus Logs.
