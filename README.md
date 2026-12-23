# Tick-Tack-BOOM! – Web-App für den Unterricht

Kooperatives Bomben-Entschärfungsspiel für zwei Kinder (7–9 Jahre). Ein Kind spielt auf dem Tablet, das andere liest das Experten-Buch.

## Inhalt dieses Ordners

| Datei | Zweck |
|---|---|
| index.html | Das Spiel |
| Experten-Buch.pdf | Anleitung zum Ausdrucken (auch im Spiel verlinkt) |
| manifest.webmanifest, Icons | Damit man das Spiel wie eine App auf den Homescreen legen kann |
| theme.css | Look „Agenten-Zentrale“ |
| sw.js | Offline-Speicher: nach dem ersten Öffnen läuft das Spiel ohne Internet |
| fonts/ | Schriften lokal, darum keine Verbindung zu Google |
| render.yaml | Einstellungen für Render |

Das Spiel sammelt keine Daten, braucht kein Login und lädt nichts von fremden Servern.

## Auf Render veröffentlichen (gratis)

1. Auf github.com ein neues Repository anlegen (z. B. `tick-tack-boom`) und alle Dateien dieses Ordners hochladen (Add file → Upload files).
2. Auf render.com mit dem GitHub-Konto anmelden.
3. **New → Static Site** wählen und das Repository auswählen.
4. Einstellungen:
   - Build Command: `echo ok`
   - Publish Directory: `.`
5. **Create Static Site** klicken. Nach ca. 1 Minute gibt es eine Adresse wie `https://tick-tack-boom.onrender.com`.

(Alternativ: New → Blueprint wählen, dann liest Render die Datei `render.yaml` selbst.)

## Auf dem Tablet als App installieren

- **iPad:** Adresse in Safari öffnen → Teilen-Symbol → „Zum Home-Bildschirm“.
- **Android / Chromebook:** Adresse in Chrome öffnen → Menü ⋮ → „App installieren“ oder „Zum Startbildschirm hinzufügen“.

Danach startet das Spiel im Vollbild. Einmal mit Internet öffnen, dann geht es auch offline.

## Neue Version einspielen

Geänderte Dateien auf GitHub hochladen. Render veröffentlicht sie automatisch.
Damit die Tablets die neue Version holen, in `sw.js` die Versionsnummer erhöhen (`tick-tack-boom-v3` → `v4`).
