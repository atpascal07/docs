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
    <HeroActions />
  </template>
</UPageHero>

<UPageSection title="In 4 Schritten startklar" description="Von der Registrierung zum ersten Serverstart.">
  <UPageGrid>
    <UPageCard title="Konto erstellen" description="Lege dein Kundenkonto an und bestätige die erforderlichen Angaben." icon="i-lucide-user-round-plus" to="/getting-started/registrierung" spotlight spotlight-color="primary" :ui="{ leadingIcon: 'text-blue-500' }" />
    <UPageCard title="Paket wählen" description="Wähle das passende Angebot für deinen Gameserver." icon="i-lucide-gamepad-2" to="/getting-started/bestellung" spotlight spotlight-color="secondary" :ui="{ leadingIcon: 'text-violet-500' }" />
    <UPageCard title="Bezahlen" description="Schließe die Bestellung über eine im Panel angebotene Zahlungsart ab." icon="i-lucide-credit-card" to="/abrechnung" spotlight spotlight-color="success" :ui="{ leadingIcon: 'text-emerald-500' }" />
    <UPageCard title="Server starten" description="Öffne deinen Server im Panel und starte ihn zum ersten Mal." icon="i-lucide-power" to="/getting-started/erster-start" spotlight spotlight-color="info" :ui="{ leadingIcon: 'text-amber-500' }" />
  </UPageGrid>
</UPageSection>

<UPageSection title="Alle Funktionen im Überblick" description="Direkteinstiege zu den Themen deiner Kundendoku.">
  <UPageGrid>
    <UPageCard title="Server verwalten" description="Konsole, Power, Dateien, Spieler und Einstellungen." icon="i-lucide-server" to="/server" spotlight spotlight-color="primary" :ui="{ leadingIcon: 'text-rose-500' }" />
    <UPageCard title="Backups & Datenbanken" description="Sicherungen und Datenbanken – Verfügbarkeit im Panel zu prüfen." icon="i-lucide-database-backup" to="/server/backups" spotlight spotlight-color="warning" :ui="{ leadingIcon: 'text-cyan-500' }" />
    <UPageCard title="Abrechnung" description="Abos, Rechnungen, Guthaben, Gutscheine und Paketwechsel." icon="i-lucide-receipt-text" to="/abrechnung" spotlight spotlight-color="success" :ui="{ leadingIcon: 'text-fuchsia-500' }" />
    <UPageCard title="Konto & Sicherheit" description="Passkeys, 2FA, Discord und Benachrichtigungen." icon="i-lucide-shield-check" to="/konto-sicherheit" spotlight spotlight-color="error" :ui="{ leadingIcon: 'text-orange-500' }" />
    <UPageCard title="Community" description="Öffentliche Serverseite, Serverliste und Ideen." icon="i-lucide-users-round" to="/community" spotlight spotlight-color="secondary" :ui="{ leadingIcon: 'text-indigo-500' }" />
    <UPageCard title="Apps" description="PWA, Android und iPhone." icon="i-lucide-smartphone" to="/apps" spotlight spotlight-color="info" :ui="{ leadingIcon: 'text-teal-500' }" />
    <UPageCard title="Discord-Bot" description="Befehle und Funktionen – TODO: Befehle aus dem Panel prüfen." icon="i-lucide-bot" to="/discord-bot" spotlight spotlight-color="warning" :ui="{ leadingIcon: 'text-pink-500' }" />
    <UPageCard title="Kunden-API" description="API-Referenz und curl-Beispiele – TODO: Endpunkte verifizieren." icon="i-lucide-code-xml" to="/api" spotlight spotlight-color="primary" :ui="{ leadingIcon: 'text-lime-500' }" />
    <UPageCard title="Support & FAQ" description="Hilfe finden und häufige Fragen klären." icon="i-lucide-life-buoy" to="/support" spotlight spotlight-color="success" :ui="{ leadingIcon: 'text-sky-500' }" />
  </UPageGrid>
</UPageSection>

<UPageSection title="Häufige Fragen" description="Schnelle Antworten für den Einstieg." orientation="horizontal">
  <UPageGrid class="lg:grid-cols-2">
    <UPageCard title="Wie starte ich meinen Gameserver?" description="Öffne die Serververwaltung und folge der Start-Anleitung. Der exakte Panel-Ablauf ist noch TODO – Panel-Quellen fehlen." icon="i-lucide-circle-help" to="/getting-started/erster-start" variant="outline" :ui="{ leadingIcon: 'text-purple-500' }" />
    <UPageCard title="Wo finde ich meine Rechnung?" description="Der Rechnungsbereich ist als TODO markiert, bis seine Existenz und der Menüpfad im Panel bestätigt sind." icon="i-lucide-file-text" to="/abrechnung/rechnungen" variant="outline" :ui="{ leadingIcon: 'text-red-500' }" />
    <UPageCard title="Welche Befehle hat der Discord-Bot?" description="Die vollständige Befehlsliste muss aus den Panel-Quellen ermittelt werden." icon="i-lucide-message-circle-question" to="/discord-bot/befehle" variant="outline" :ui="{ leadingIcon: 'text-green-500' }" />
    <UPageCard title="Wie erreiche ich den Support?" description="Der offizielle Kontaktweg muss anhand der Kundenseite bestätigt werden." icon="i-lucide-life-buoy" to="/support/kontakt" variant="outline" :ui="{ leadingIcon: 'text-yellow-500' }" />
  </UPageGrid>
</UPageSection>

<UPageSection title="Noch Fragen? Wir helfen dir." description="Sieh dir die Support-Übersicht an. Den tatsächlichen Kontaktweg ergänzen wir nach Prüfung der Panel-Views." orientation="horizontal">
  <template #links>
    <UButton to="/support/kontakt" size="lg" icon="i-lucide-arrow-up-right">Zum Support</UButton>
    <UButton to="/offene-todos" variant="link">Offene TODOs ansehen</UButton>
  </template>
</UPageSection>
