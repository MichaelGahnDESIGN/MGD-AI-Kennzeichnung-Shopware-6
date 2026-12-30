# Datenschutz: MGD AI Kennzeichnung (Shopware 6)

**Entwurf, bitte anwaltlich prüfen lassen.** Grundlage ist nur der Programmcode. Was auf den Gegenstellen (Servern) passiert, wurde nicht geprüft.

## Kurz gesagt

- Besucher- und Kundendaten werden laut Code nicht an andere Stellen gesendet. Es gehen auch keine Bilder an einen KI-Dienst.
- Automatische Updates sind **ab Werk aus**. Erst wenn du sie einschaltest, meldet sich das Plugin bei theme.michael-gahn.de.

## Welche Daten werden gespeichert?

| Daten | Wo |
|---|---|
| Kennzeichnung je Bild (Status, Position, Farbschema) | Zusatzfelder an den Medien in Shopware |
| Einstellungen | Shopware-Konfiguration |
| Sicherung der Einstellungen für eine Neuinstallation | Tabelle `mgd_ai_image_labels_config_backup` |
| Zufällige Installations-ID, Schlüssel, Zwischenspeicher | Shopware-Konfiguration |
| Bilder für die Liste „Weitere Plugins“ | Ordner `var/mgd-kit` |

## Was passiert beim Deinstallieren?

- Der Eintrag auf der Plattform wird gelöscht (wenn sie erreichbar ist).
- Mit „Daten behalten“ bleiben Zusatzfelder und Einstellungen.
- Ohne „Daten behalten“ entfernt das Plugin seine Felddefinitionen, Einstellungen und die Sicherungstabelle. Einzelne Feldwerte können technisch an Medien zurückbleiben. Ein vorbereiteter Text zur KI-Philosophie wird nicht automatisch gelöscht.

Ausführlicher zur Speicherung: [Dokumentation/Datenschutz-und-Sicherheit.md](Dokumentation/Datenschutz-und-Sicherheit.md). Dort fehlen die Verbindungen nach außen, hier stehen sie.

## Was geht wohin?

Alle Verbindungen in dieser Tabelle startet der Server deines Shops. Die Gegenstelle sieht dabei technisch bedingt die IP-Adresse des Servers und eine Programmkennung.

| Zweck und Zeitpunkt | Ziel-Adresse | Gesendete Angaben |
|---|---|---|
| Automatische Updates, nur wenn du sie einschaltest: beim Einschalten, Installieren, Aktivieren, Aktualisieren, dann höchstens 1x am Tag | `https://theme.michael-gahn.de/api/v1/updates/mgd-ai-kennzeichnung-shopware.json` | Installations-ID, Shopsystem, Shop-Domain, Plugin-Version, später zusätzlich der vergebene Schlüssel |
| Abmelden: Schalter aus oder Deinstallation | `https://theme.michael-gahn.de/api/v1/installs` | Produktname, Installations-ID, Schlüssel |
| Klick auf „Jetzt prüfen“ (geht auch mit ausgeschaltetem Schalter) | `https://theme.michael-gahn.de/plugin-updates/mgd-ai-kennzeichnung-shopware.json` | keine Shopdaten |
| Zweiter Update-Weg: auf Klick oder bei eingeschalteter Automatik | `https://api.github.com/repos/…/releases/latest` und Download von GitHub | keine Shopdaten |
| Liste „Weitere Plugins“ samt Bildern | `https://theme.michael-gahn.de/api/v1/recommendations/shopware6.json` | keine Shopdaten |
| Konto verbinden: Statusabfrage, Verbinden und Trennen | `https://theme.michael-gahn.de/api/connect/…` | Produktname, Installations-ID, Schlüssel. Beim Verbinden ruft die Plattform zur Bestätigung deinen Shop auf. |

- Lizenzprüfung: in diesem Plugin ausgeschaltet.
- Eine Feedback-Funktion wurde im Code nicht gefunden.

**Abschalten:** In der Verwaltung des Plugins den Schalter „Automatische Updates“ ausschalten.

## Cookies und Browser-Speicher

- Shop-Besucher: Im Plugin-Code wurden keine Cookies und kein Browser-Speicher gefunden.

## Textbaustein für die Datenschutzerklärung

> **Kennzeichnung von KI-Bildern**
> Verantwortlich ist [Name und Anschrift]. Wir nutzen in unserem Shop die Erweiterung „MGD AI Kennzeichnung“, um Bilder als KI-erzeugt zu kennzeichnen. Die Kennzeichnung läuft auf unserem eigenen Shop. Dabei werden keine zusätzlichen Daten von Ihnen an den Anbieter der Erweiterung übermittelt, und die Erweiterung setzt keine eigenen Cookies.

Für dein Verzeichnis der Verarbeitungen: die Verbindungen oben eintragen. Rechtsgrundlage anwaltlich prüfen lassen.

## Nicht geprüft

- Speicherdauer, Protokolle und Empfänger auf theme.michael-gahn.de und GitHub.
- Ob die Update-Automatik ab Werk aus ist.
