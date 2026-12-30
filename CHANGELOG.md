# Änderungsprotokoll

## [2.5.13] - 2026-12-30

- Der Knopf „Jetzt aktualisieren“ bringt das Update jetzt sicher zu Ende, auch wenn automatische Updates aus sind (Baukasten 1.37.1).

## [2.5.12] - 2026-12-30

- Baukasten 1.37.0: Updates kommen jetzt direkt von theme.michael-gahn.de. Automatische Updates sind aus, bis du sie mit deinem Konto einschaltest. Von Hand aktualisieren geht immer ohne Konto.

## [2.5.11] - 2026-12-26

- Baukasten 1.34.0: Updates tragen jetzt ein digitales Wasserzeichen, damit Originaldateien erkennbar bleiben. Dein Plugin läuft wie bisher ohne Konto weiter.

## [2.5.10] - 2026-12-24

- Baukasten 1.33.0: Die freiwillige Integritätsmeldung sendet nur noch einen Gesamt-Wert der Programmdateien (keine Dateinamen). Neu: Hinweise zu Lizenz und Diensten (MGD-HINWEISE.md). Dein Plugin läuft wie bisher ohne Konto weiter.

## [2.5.9] - 2026-12-16

- Neu: Einmal am Tag wird geprüft, ob die Dateien des Plugins noch dem Original entsprechen. Weicht etwas ab, bekommst du einen Hinweis im Admin und eine E-Mail. Es wird nichts abgeschaltet. Baukasten 1.32.0.

## [2.5.8] - 2026-12-13

- Neuer Baukasten 1.25.0: Wenn der Lizenzserver mal nicht erreichbar ist, bleibt Pro jetzt 7 Tage lang an (vorher 2 Tage). Danach läuft das Plugin mit den Free-Funktionen weiter.
- Klarere Hinweise im Lizenzmenü, zum Beispiel bei zu vielen Domains.

## [2.5.7] - 2026-12-13

- Neues Design für MGD Tools: übersichtliche Lizenz-Karte mit Dein Stand, Free-Lizenz einklappbar. Baukasten 1.24.0. Dein Shop (das, was Kunden sehen) ändert sich nicht.

## [2.5.6] - 2026-12-12

- Gemeinsamer MGD-Baukasten 1.23.0: kleine Verbesserungen bei der Konto-Verbindung und bei Link-Farben im Admin. Dein Shop (das, was Kunden sehen) ändert sich nicht.

## [2.5.5] - 2026-12-03

- Farben nur noch in Schwarz, Weiß und Rot.

## [2.5.4] - 2026-12-03

- Ruhigeres MGD-Design ohne KI-Look, eigene Primärfarbe auf Knöpfen und Links hell und dunkel lesbar (Baukasten 1.21.9).

## [2.5.3] - 2026-12-03

- Dunkel-Modus: Fokusrahmen im Katalog gut sichtbar (Baukasten 1.21.6).

## [2.5.2] - 2026-12-03

- Dunkel-Modus: Knöpfe auch unter der Maus gut lesbar (Baukasten 1.21.4).

## [2.5.1] - 2026-12-03

- Dunkel-Modus: alle Knöpfe und Schilder gut lesbar, Umschalter größer (Baukasten 1.21.2).

## [2.5.0] - 2026-12-03

- Einheitliches MGD-Design mit Hell/Dunkel und Umschalter, Konto-Karte ganz oben (Baukasten 1.21.1).

## [2.4.0] - 2026-12-02

- Neue Karte Konto: Shop mit dem Kundenkonto auf theme.michael-gahn.de verbinden (Baukasten 1.20.0).

## [2.2.0] - 2026-11-28

- Baukasten 1.17.0: Anmeldung auch bei Update und Aktivieren, Farbwähler-Verbesserungen.

## [2.1.4] - 2026-11-26

- MGD Tools: Plugins an- und abschalten, Lizenz je Plugin.

## [2.1.1] - 2026-11-25

- Aktueller Baukasten, einheitliche Version.

## 0.2.0 – 2026-11-24

- Neue Seite **Einstellungen → Erweiterungen → MGD AI Kennzeichnung** mit
  Info, Updates, Weitere Plugins und dem Schalter „Installation melden“ aus
  dem gemeinsamen MGD-Plugin-Baukasten.
- Updates kommen jetzt von theme.michael-gahn.de. Der Knopf „Jetzt
  aktualisieren“ lädt das ZIP aus dem GitHub-Release, prüft Größe, Prüfsumme
  und Inhalt und spielt es erst dann ein. Es gibt kein automatisches Update.
- Beim Deinstallieren meldet sich das Plugin bei theme.michael-gahn.de ab.
- Der alte stündliche GitHub-Updater und seine Einstellung sind abgeschaltet.
- Kennzeichnungen, Bilder und Designwerte bleiben unverändert.
- Keine neue Datenbankmigration.

## 0.1.7 – 2026-10-23

- Administration vollständig frisch gebaut; Bulk-Bearbeitung ist jetzt auch im ausgelieferten JavaScript enthalten.
- Fertige Administration für Shopware 6.6/6.7 und Storefront-CSS im Upload-ZIP.
- Quell- und Asset-Prüfsummen verhindern Releases mit veralteten Oberflächendateien.
- CI baut isoliert neu und prüft das tatsächlich ausgelieferte JavaScript.
- Upload und GitHub-Updates benötigen keinen manuellen Administration-/Theme-Build.


## 0.1.6 – 2026-10-22

- Sammelbearbeitung der KI-Kennzeichnung direkt in der Medien-Mehrfachauswahl.
- Status, Position und Darstellung einzeln ändern oder unverändert lassen.
- Nur Bilder werden verarbeitet; andere Zusatzfelder bleiben erhalten.
- Medienrechte, aktive Sprache, Fortschritt und Teilergebnisse werden berücksichtigt.
- Keine Datenbankmigration und keine neuen externen Dienste.

## 0.1.5 – 2026-10-22

- Plugin-Icon lokal eingebunden und im Release-Paket enthalten.
- Darstellung in der Erweiterungsverwaltung ergänzt beziehungsweise verbessert.
- Keine Änderung an Fachlogik, Einstellungen oder Datenbank.

Alle wesentlichen Änderungen dieses Projekts werden hier dokumentiert. Das Format orientiert sich an „Keep a Changelog“; Versionen folgen der semantischen Versionierung.

## [0.1.4] – 2026-09-30

### Behoben

- Der GitHub-Sofortcheck und die stündliche Prüfung erkennen nun den tatsächlichen Plugin-Hauptordner. Version 0.1.3 verglich irrtümlich den Unterordner `src/` mit `custom/plugins/MGDAIImageLabels` und brach daher stets mit 503 ab.
- Ein Regressionstest deckt den Installationspfad und einen fremden Projektpfad ab.

### Updatehinweis

- Installationen von 0.1.3 müssen **einmalig manuell** auf 0.1.4 aktualisiert werden, da der defekte Updater in 0.1.3 das korrigierte Release selbst nicht vorbereiten kann. Vorher Datenbank und Plugin-Dateien sichern.

## [0.1.3] – 2026-09-29

### Hinzugefügt

- Optionaler stündlicher GitHub-Release-Check für ZIP-Installationen. Eine neuere Version wird nach SHA-256-, Pfad-, Identitäts- und Abhängigkeitsprüfung mit privater Rückfallsicherung für Shopwares nativen Plugin-Updatevorgang vorbereitet.
- Geschützter Admin-API-Sofortcheck für Administratoren mit Konfigurationsrecht.

### Sicherheit und Betrieb

- Automatische Prüfung bleibt standardmäßig ausgeschaltet. Es findet keine automatische Ausführung des Shopware-Plugin-Updates statt.
- Der Umstieg von 0.1.2 auf 0.1.3 erfolgt einmalig per ZIP oder CLI. Erst danach kann das Plugin GitHub-Releases selbst erkennen.

## [0.1.2] – 2026-08-14

### Behoben

- Gekennzeichnete Hauptbilder behalten in Shopwares Produktgalerie ihre vollständige Größe sowie Zoom- und Sliderfunktion.

### Geändert

- Deutsches und englisches Frontend verwenden für den Deepfake-Status einheitlich `AI DEEPFAKE`.

## [0.1.1] – 2026-08-11

### Korrigiert

- Die in Shopware 6.6.10.22 und 6.7.13.0 identisch erzeugten Administration-Assets sind nun im Installations-ZIP enthalten. Eine normale Plugin-Installation benötigt dadurch keinen eigenen Administration-Build auf dem Zielserver.
- Die SQLite-Plattformerkennung ist mit Doctrine DBAL 3 und 4 kompatibel.

## [0.1.0] – 2026-08-11

### Hinzugefügt

- Shopware-6-Plugin-Grundgerüst für Shopware 6.6.10 und 6.7 mit PHP 8.2 oder neuer
- geschlossene Medienfelder für KI-Status, Labelposition und Erscheinungsbild
- deutsche und englische Storefront-Texte mit automatischer Verkaufskanal-Sprache und manueller Überschreibung
- barrierearme Kennzeichnung in Shopware-Thumbnails und lokaler Vorschau in der Medienverwaltung
- Erlebniswelten-Element für gekennzeichnete Hintergrundbilder mit sicherer Konfiguration
- manuell vorbereitbares, unveröffentlichtes Erlebniswelten-Layout zur KI-Philosophie
- datensparsamer Installations-, Update- und Deinstallationsablauf
- deutsche Betriebs-, Sicherheits-, Architektur- und Theme-Dokumentation sowie englische Kurzanleitung
- reproduzierbarer, positiv gelisteter Release-Build
- sicherer Erhalt globaler und verkaufskanalspezifischer Plugin-Einstellungen bei Deinstallation mit Datenerhalt und anschließender Reinstallation

### Geprüft

- Reale isolierte Matrix mit Shopware 6.6.10.22 und 6.7.13.0: Installation, Aktivierung, Administration- und Storefront-Build, Datenbankintegration, Storefront und Administration sowie Deinstallation mit und ohne Datenerhalt.
