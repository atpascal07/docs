---
title: HTTPS & SSL/TLS
description: Verschlüsselte Verbindungen für deine Website prüfen.
navigation:
  title: HTTPS & SSL
---

# HTTPS & SSL/TLS

Ein SSL/TLS-Zertifikat ermöglicht verschlüsselte HTTPS-Verbindungen. Verfügbarkeit, Ausstellung und automatische Verlängerung hängen vom Produkt ab; prüfe den Zertifikatsstatus in deiner Verwaltung.

## Vor dem Aktivieren

- Stelle sicher, dass die Domain auf das richtige Hosting-Ziel zeigt.
- Prüfe, ob alle benötigten Domain-Varianten (mit und ohne `www`) abgedeckt sind.
- Warte bei neuen DNS-Einträgen, bis sie wirksam sind.

## Nach dem Aktivieren testen

1. Rufe die Website mit `https://` auf.
2. Prüfe, ob Browser eine sichere Verbindung melden.
3. Kontrolliere, ob interne Links und Ressourcen ebenfalls HTTPS verwenden.
4. Teste Weiterleitungen von HTTP auf HTTPS und beide Domain-Varianten.

Bei Zertifikatsfehlern kontrolliere zunächst Domain-Schreibweise, DNS-Ziel und Zertifikatsstatus. Veröffentliche keine privaten Schlüssel oder Zugangsdaten.
