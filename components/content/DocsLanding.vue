<template>
  <main class="min-w-0 overflow-x-clip">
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
        <UBadge color="primary" variant="subtle" icon="i-fa6-solid-wand-magic-sparkles" to="/changelog">
          Neuigkeiten im Changelog · TODO: aktuelle Version ergänzen
        </UBadge>
      </template>
      <template #links>
        <HeroActions />
      </template>
    </UPageHero>

    <UPageSection
      title="In 4 Schritten startklar"
      description="Von der Registrierung zum ersten Serverstart."
    >
      <UPageGrid class="md:grid-cols-2 xl:grid-cols-4">
        <UPageCard class="docs-rounded-card" title="Konto erstellen" description="Lege dein Kundenkonto an und bestätige die erforderlichen Angaben." icon="i-fa6-solid-user-plus" to="/getting-started/registrierung" spotlight spotlight-color="primary" :ui="{ leadingIcon: 'text-blue-500' }" />
        <UPageCard class="docs-rounded-card" title="Paket wählen" description="Wähle das passende Angebot für deinen Gameserver." icon="i-fa6-solid-gamepad" to="/getting-started/bestellung" spotlight spotlight-color="secondary" :ui="{ leadingIcon: 'text-violet-500' }" />
        <UPageCard class="docs-rounded-card" title="Bezahlen" description="Schließe die Bestellung über eine im Panel angebotene Zahlungsart ab." icon="i-fa6-solid-credit-card" to="/abrechnung" spotlight spotlight-color="success" :ui="{ leadingIcon: 'text-emerald-500' }" />
        <UPageCard class="docs-rounded-card" title="Server starten" description="Öffne deinen Server im Panel und starte ihn zum ersten Mal." icon="i-fa6-solid-power-off" to="/getting-started/erster-start" spotlight spotlight-color="info" :ui="{ leadingIcon: 'text-amber-500' }" />
      </UPageGrid>
    </UPageSection>

    <UPageSection
      title="Alle Funktionen im Überblick"
      description="Direkteinstiege zu den Themen deiner Kundendoku."
    >
      <UPageGrid>
        <UPageCard class="docs-rounded-card" title="Server verwalten" description="Konsole, Power, Dateien, Spieler und Einstellungen." icon="i-fa6-solid-server" to="/server" spotlight spotlight-color="primary" :ui="{ leadingIcon: 'text-rose-500' }" />
        <UPageCard class="docs-rounded-card" title="Backups & Datenbanken" description="Sicherungen und Datenbanken – Verfügbarkeit im Panel zu prüfen." icon="i-fa6-solid-database" to="/server/backups" spotlight spotlight-color="warning" :ui="{ leadingIcon: 'text-cyan-500' }" />
        <UPageCard class="docs-rounded-card" title="Abrechnung" description="Abos, Rechnungen, Guthaben, Gutscheine und Paketwechsel." icon="i-fa6-solid-receipt" to="/abrechnung" spotlight spotlight-color="success" :ui="{ leadingIcon: 'text-fuchsia-500' }" />
        <UPageCard class="docs-rounded-card" title="Konto & Sicherheit" description="Passkeys, 2FA, Discord und Benachrichtigungen." icon="i-fa6-solid-shield-halved" to="/konto-sicherheit" spotlight spotlight-color="error" :ui="{ leadingIcon: 'text-orange-500' }" />
        <UPageCard class="docs-rounded-card" title="Community" description="Öffentliche Serverseite, Serverliste und Ideen." icon="i-fa6-solid-users" to="/community" spotlight spotlight-color="secondary" :ui="{ leadingIcon: 'text-indigo-500' }" />
        <UPageCard class="docs-rounded-card" title="Apps" description="PWA, Android und iPhone." icon="i-fa6-solid-mobile-screen-button" to="/apps" spotlight spotlight-color="info" :ui="{ leadingIcon: 'text-teal-500' }" />
        <UPageCard class="docs-rounded-card" title="Discord-Bot" description="Befehle und Funktionen – TODO: Befehle aus dem Panel prüfen." icon="i-fa6-solid-robot" to="/discord-bot" spotlight spotlight-color="warning" :ui="{ leadingIcon: 'text-pink-500' }" />
        <UPageCard class="docs-rounded-card" title="Kunden-API" description="API-Referenz und curl-Beispiele – TODO: Endpunkte verifizieren." icon="i-fa6-solid-code" to="/api" spotlight spotlight-color="primary" :ui="{ leadingIcon: 'text-lime-500' }" />
        <UPageCard class="docs-rounded-card" title="Support & FAQ" description="Hilfe finden und häufige Fragen klären." icon="i-fa6-solid-life-ring" to="/support" spotlight spotlight-color="success" :ui="{ leadingIcon: 'text-sky-500' }" />
      </UPageGrid>
    </UPageSection>

    <UPageSection
      title="Häufige Fragen"
      description="Schnelle Antworten für den Einstieg."
      orientation="horizontal"
    >
      <UPageGrid class="md:grid-cols-2">
        <UPageCard class="docs-rounded-card" title="Wie starte ich meinen Gameserver?" description="Öffne die Serververwaltung und folge der Start-Anleitung. Der exakte Panel-Ablauf ist noch TODO – Panel-Quellen fehlen." icon="i-fa6-solid-circle-question" to="/getting-started/erster-start" variant="outline" />
        <UPageCard class="docs-rounded-card" title="Wo finde ich meine Rechnung?" description="Der Rechnungsbereich ist als TODO markiert, bis seine Existenz und der Menüpfad im Panel bestätigt sind." icon="i-fa6-solid-file-lines" to="/abrechnung/rechnungen" variant="outline" />
        <UPageCard class="docs-rounded-card" title="Welche Befehle hat der Discord-Bot?" description="Die vollständige Befehlsliste muss aus den Panel-Quellen ermittelt werden." icon="i-fa6-solid-circle-question" to="/discord-bot/befehle" variant="outline" />
        <UPageCard class="docs-rounded-card" title="Wie erreiche ich den Support?" description="Der offizielle Kontaktweg muss anhand der Kundenseite bestätigt werden." icon="i-fa6-solid-life-ring" to="/support/kontakt" variant="outline" />
      </UPageGrid>
    </UPageSection>

    <UPageSection
      title="Noch Fragen? Wir helfen dir."
      description="Sieh dir die Support-Übersicht an. Den tatsächlichen Kontaktweg ergänzen wir nach Prüfung der Panel-Views."
      orientation="horizontal"
      :links="[
        { label: 'Zum Support', to: '/support/kontakt', icon: 'i-fa6-solid-arrow-up-right-from-square' },
        { label: 'Offene TODOs ansehen', to: '/offene-todos', variant: 'link' }
      ]"
    />
  </main>
</template>
