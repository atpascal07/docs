---
title: Kunden-API
description: API-Tokens erstellen und Server, Abos und Rechnungen abrufen.
navigation:
  title: Kunden-API
  icon: i-fa6-solid-code
---

# Kunden-API

## Token erstellen

Öffne **Konto → API** und erstelle einen Token mit Namen, Berechtigungen und Gültigkeitsdauer. Der Token wird nach dem Erstellen genau einmal vollständig angezeigt – kopiere ihn sicher ab. Das Panel erlaubt bis zu zehn Tokens pro Konto. Du kannst Ablauf nach 30 oder 90 Tagen, einem Jahr oder keinen Ablauf wählen.

Leserechte sind enthalten. Optional kannst du Berechtigungen zum Starten/Stoppen/Neustarten und zum Erstellen von Backups geben. Ein Token kann jederzeit unter **Konto → API** widerrufen werden; damit verlieren ihn nutzende Apps sofort.

## Anfragen

Sende den Token als Bearer-Token im `Authorization`-Header. Das Panel weist auf ein Limit von bis zu 60 Anfragen pro Minute je Token hin.

```sh
curl -H "Authorization: Bearer yh_DEIN_TOKEN" https://yourhoster.at/api/v1/servers
```

Die Basisadresse ist `/api/v1`. Die dokumentierte Oberfläche umfasst `GET /me`, Serverliste und einzelne Server, Serverstatus, Power-Aktionen, Backups, Abos, Rechnungen und Rechnungs-PDFs. Power-Aktionen benötigen die entsprechende Berechtigung; Backup-Erstellung benötigt Backups-Rechte. Ein Server muss deinem Konto gehören oder mit dir geteilt sein.

## Sicherheit

Speichere Tokens in einer geschützten Umgebungsvariable oder einem Secret-Store, nicht im Quellcode oder in öffentlichen Repositories. Widerrufe einen Token sofort, wenn er offengelegt wurde. Die App-Zugangsberechtigung ist separat und wird von der mobilen App verwaltet.
