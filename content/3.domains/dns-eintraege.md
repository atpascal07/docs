---
title: DNS-Einträge verstehen
description: A-, AAAA-, CNAME-, MX- und TXT-Einträge richtig einordnen.
navigation:
  title: DNS-Einträge
---

# DNS-Einträge verstehen

DNS-Einträge verbinden einen Domainnamen mit einem Dienst. Die konkreten Werte müssen aus der YourHoster.at-Produktverwaltung oder vom jeweiligen Dienst stammen.

## Häufige Typen

- **A:** verweist einen Namen auf eine IPv4-Adresse.
- **AAAA:** verweist einen Namen auf eine IPv6-Adresse.
- **CNAME:** verweist einen Namen auf einen anderen Hostnamen. Für die Domainwurzel ist ein CNAME oft nicht zulässig.
- **MX:** legt fest, welche Mailserver E-Mails für die Domain annehmen.
- **TXT:** speichert Textwerte, häufig für Domain-Verifikation oder E-Mail-Richtlinien.

## Eintrag bearbeiten

Prüfe den Namen/Host, Typ, Ziel/Wert und TTL vor dem Speichern. Beim Hostfeld erwartet die DNS-Verwaltung je nach Anbieter den vollständigen Domainnamen oder nur den Teil vor der Domainwurzel. Halte dich an die Beschreibung der jeweiligen Oberfläche.

## Vorhandene Einträge schützen

Ändere nur die Einträge, die für die Einrichtung erforderlich sind. Lösche keine MX- oder TXT-Einträge, bevor du ihre Funktion geprüft hast – dies kann E-Mail-Zustellung oder Domain-Verifikation beeinträchtigen.

DNS-Aktualisierungen können zwischengespeichert werden. Prüfe Änderungen daher nach etwas Zeit erneut und vermeide viele wechselnde Änderungen hintereinander.
