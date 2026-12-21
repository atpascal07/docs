---
title: Android
description: Android-App und Anmeldung mit deinem Your Hoster-Konto.
navigation:
  title: Android
  icon: i-fa6-solid-mobile-screen-button
---

# Android

## Verfügbarkeit

Das Panel enthält eine offizielle Android-App-Anbindung unter `/api/v1/app`. Die mitgelieferte APK ist eine Flutter-App. Das Panel-README bestätigt Anmeldung mit E-Mail, Passwort und gegebenenfalls 2FA; dabei erhält die App einen eigenen API-Zugang. Dieser Zugang wird im Konto angezeigt und kann dort widerrufen werden. Die konkrete APK-Version und der offizielle Download-Link sind in den geprüften Dateien nicht zuverlässig dokumentiert – verwende daher nur den Download-Link, den Your Hoster selbst bereitstellt.

## Anmeldung und Zugriff

1. Installiere die APK ausschließlich aus einer offiziellen Your-Hoster-Quelle.
2. Melde dich mit der E-Mail-Adresse und dem Passwort deines Panel-Kontos an. Falls 2FA aktiviert ist, gib auch den angeforderten Code ein.
3. Die App verwendet einen eigenen Zugang. Du kannst ihn im Panel unter **Konto → API** kontrollieren und widerrufen. Nach dem Widerruf funktioniert diese App-Anmeldung nicht mehr, bis sie erneut eingerichtet wird.

Die App-Anbindung unterstützt Push-Mitteilungen, sofern sie für das Konto/Gerät aktiviert und serverseitig eingerichtet sind. Die Dokumentation des Panels nennt Firebase als Voraussetzung für Android-Push. Ob Push auf deinem Gerät aktiv ist, prüfe in **Benachrichtigungen → Push auf diesem Gerät**.

## Sicherheit

Teile weder Passwort noch 2FA-Code oder App-Zugang. Installationsdateien aus nicht verifizierten Quellen können verändert sein. Bei Anmeldeproblemen prüfe zunächst, ob dein Konto im Web-Panel funktioniert und ob der App-Zugang nicht widerrufen wurde; bei weiterem Fehler wende dich an den Support.
