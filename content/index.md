---
title: Your Hoster Docs
description: Richte deinen Gameserver Schritt für Schritt ein – Anleitungen für Panel, Server und Kundenkonto.
seo:
  title: Your Hoster Docs
  description: Deutsche Kundendokumentation für Gameserver-Hosting bei Your Hoster.
navigation:
  title: Startseite
---

<UPageHero
  headline="Your Hoster Docs"
  title="Richte deinen Server Schritt für Schritt ein."
  description="Finde klare Anleitungen für deinen Gameserver, dein Konto und alle Funktionen im Kundenbereich."
  orientation="vertical"
>
  <template #top>
    <HeroSky />
  </template>
  <template #headline>
    <UBadge color="primary" variant="subtle" icon="i-lucide-sparkles" to="/changelog">Neuigkeiten im Changelog <span class="ml-1">TODO: aktuelle Version ergänzen</span></UBadge>
  </template>
  <template #links>
    <UButton to="/getting-started" size="xl" icon="i-lucide-arrow-right">Jetzt loslegen</UButton>
    <UButton to="/server" size="xl" variant="outline" icon="i-lucide-book-open">Alle Themen ansehen</UButton>
  </template>
</UPageHero>

<UPageSection title="In 4 Schritten startklar" description="Von der Registrierung zum ersten Serverstart.">
  <UPageGrid>
    <UPageCard title="Konto erstellen" description="Lege dein Kundenkonto an und bestätige die erforderlichen Angaben." icon="i-lucide-user-round-plus" to="/getting-started/registrierung" spotlight spotlight-color="primary" />
    <UPageCard title="Paket wählen" description="Wähle das passende Angebot für deinen Gameserver." icon="i-lucide-gamepad-2" to="/getting-started/bestellung" spotlight spotlight-color="secondary" />
    <UPageCard title="Bezahlen" description="Schließe die Bestellung über eine im Panel angebotene Zahlungsart ab." icon="i-lucide-credit-card" to="/abrechnung" spotlight spotlight-color="success" />
    <UPageCard title="Server starten" description="Öffne deinen Server im Panel und starte ihn zum ersten Mal." icon="i-lucide-power" to="/getting-started/erster-start" spotlight spotlight-color="info" />
  </UPageGrid>
</UPageSection>

<UPageSection title="Alle Funktionen im Überblick" description="Direkteinstiege zu den Themen deiner Kundendoku.">
  <UPageGrid>
    <UPageCard title="Server verwalten" description="Konsole, Power, Dateien, Spieler und Einstellungen." icon="i-lucide-server" to="/server" spotlight spotlight-color="primary" />
    <UPageCard title="Backups & Datenbanken" description="Sicherungen und Datenbanken – Verfügbarkeit im Panel zu prüfen." icon="i-lucide-database-backup" to="/server/backups" spotlight spotlight-color="warning" />
    <UPageCard title="Abrechnung" description="Abos, Rechnungen, Guthaben, Gutscheine und Paketwechsel." icon="i-lucide-receipt-text" to="/abrechnung" spotlight spotlight-color="success" />
    <UPageCard title="Konto & Sicherheit" description="Passkeys, 2FA, Discord und Benachrichtigungen." icon="i-lucide-shield-check" to="/konto-sicherheit" spotlight spotlight-color="error" />
    <UPageCard title="Community" description="Öffentliche Serverseite, Serverliste und Ideen." icon="i-lucide-users-round" to="/community" spotlight spotlight-color="secondary" />
    <UPageCard title="Apps" description="PWA, Android und iPhone." icon="i-lucide-smartphone" to="/apps" spotlight spotlight-color="info" />
    <UPageCard title="Discord-Bot" description="Befehle und Funktionen – TODO: Befehle aus dem Panel prüfen." icon="i-lucide-bot" to="/discord-bot" spotlight spotlight-color="warning" />
    <UPageCard title="Kunden-API" description="API-Referenz und curl-Beispiele – TODO: Endpunkte verifizieren." icon="i-lucide-code-xml" to="/api" spotlight spotlight-color="primary" />
    <UPageCard title="Support & FAQ" description="Hilfe finden und häufige Fragen klären." icon="i-lucide-life-buoy" to="/support" spotlight spotlight-color="success" />
  </UPageGrid>
</UPageSection>

<UPageSection title="Häufige Fragen" description="Schnelle Antworten für den Einstieg." orientation="horizontal">
  <UPageGrid class="lg:grid-cols-2">
    <UPageCard title="Wie starte ich meinen Gameserver?" description="Öffne die Serververwaltung und folge der Start-Anleitung. Der exakte Panel-Ablauf ist noch TODO – Panel-Quellen fehlen." icon="i-lucide-circle-help" to="/getting-started/erster-start" variant="outline" />
    <UPageCard title="Wo finde ich meine Rechnung?" description="Der Rechnungsbereich ist als TODO markiert, bis seine Existenz und der Menüpfad im Panel bestätigt sind." icon="i-lucide-file-text" to="/abrechnung/rechnungen" variant="outline" />
    <UPageCard title="Welche Befehle hat der Discord-Bot?" description="Die vollständige Befehlsliste muss aus den Panel-Quellen ermittelt werden." icon="i-lucide-message-circle-question" to="/discord-bot/befehle" variant="outline" />
    <UPageCard title="Wie erreiche ich den Support?" description="Der offizielle Kontaktweg muss anhand der Kundenseite bestätigt werden." icon="i-lucide-life-buoy" to="/support/kontakt" variant="outline" />
  </UPageGrid>
</UPageSection>

<UPageSection title="Noch Fragen? Wir helfen dir." description="Sieh dir die Support-Übersicht an. Den tatsächlichen Kontaktweg ergänzen wir nach Prüfung der Panel-Views." orientation="horizontal">
  <template #links>
    <UButton to="/support/kontakt" size="lg" icon="i-lucide-arrow-up-right">Zum Support</UButton>
    <UButton to="/offene-todos" variant="link">Offene TODOs ansehen</UButton>
  </template>
</UPageSection>
