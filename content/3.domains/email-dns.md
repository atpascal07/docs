---
title: DNS für E-Mail

description: Mail-DNS vor Änderungen schützen und Zustellung überprüfen.
navigation:
  title: E-Mail-DNS
---

# DNS für E-Mail

Wenn du E-Mail für eine Domain nutzt, können Änderungen an Nameservern oder DNS-Einträgen den Empfang oder Versand unterbrechen. Prüfe zuerst, welcher Anbieter deine Maildienste betreibt.

## Wichtige Eintragstypen

- **MX** bestimmt, welche Server eingehende E-Mails annehmen.
- **SPF** ist ein TXT-Eintrag, der erlaubte Versandserver beschreibt.
- **DKIM** verwendet einen TXT- oder CNAME-Eintrag für eine kryptografische Signatur.
- **DMARC** ist ein TXT-Eintrag mit Richtlinien für die Behandlung nicht authentifizierter Nachrichten.

Die genauen Werte stellt dein Mailanbieter bereit. Kopiere sie exakt und veröffentliche keine privaten Schlüssel.

## Vor DNS-Änderungen

1. Sichere die bestehenden MX- und TXT-Einträge.
2. Kläre, ob Mail beim Domain-, Hosting- oder einem separaten Anbieter liegt.
3. Ändere nur die notwendigen Einträge und prüfe anschließend Empfang und Versand.
4. Entferne alte Einträge erst, wenn sicher ist, dass sie nicht mehr benötigt werden.

Wenn E-Mail ausfällt, prüfe zuerst die MX-Einträge und kontaktiere den zuständigen Mailanbieter mit der Fehlermeldung und dem Zeitpunkt des Problems.
