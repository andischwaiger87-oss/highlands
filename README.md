# Highlands · Das Schweigen des Sees

Ein deutschsprachiges Erkundungsspiel in acht Szenen. Maeve geht einem Rätsel um den sinkenden Loch Aster nach. Die Handlung lässt sich allein mit Maus oder Touch spielen.

[Direkt spielen](https://highlands.hallo-cea.workers.dev/) · Der aktive Git-Build läuft über Cloudflare Workers. Das Verzeichnis `public` kann auch direkt über Cloudflare Pages bereitgestellt werden.

## Beta 0.9.0

Nach dem Film erzählt Maeve bei einem neuen Spiel vom Runenstein. Die Kamera bleibt ruhig. Bei ihrer letzten Zeile schimmern die Spiralen einmal kurz auf, sofern der Stein im Bild ist und reduzierte Bewegung deaktiviert ist. Bei stumm durchgelaufenem Vorspann ermöglicht „Glen Aster betreten“ die Tonwiedergabe. Die Szene lässt sich mit Esc oder „Überspringen“ beenden. Im Hochformat kannst du das Tal durch seitliches Wischen erkunden. Vorhandene Spielstände setzen direkt nach dem Film fort.

Unter „Feedback geben“ im Menü kannst du Fehler melden, Ideen beschreiben oder das Spielerlebnis bewerten. Ort und Version sind freiwillig. „Auf GitHub öffnen“ übergibt den Text an GitHub. Erst mit dem Absenden dort entsteht ein öffentlicher Eintrag. Hänge Bilder auf GitHub von Hand an. Alternativ kannst du den Text kopieren oder, wenn dein Gerät es unterstützt, mit einem selbst ausgewählten Screenshot teilen. Bitte prüfe das Bild auf persönliche Inhalte. Das Spiel hängt keine Spielstände oder Texte aus dem Schreibbuch an.

## Start

Öffne public/index.html direkt oder starte im Projektordner `python3 -m http.server 8080 --directory public`. Spielstände bleiben lokal im jeweiligen Browser. Für einen stabilen Speicherort empfiehlt sich HTTP oder HTTPS.

## Cloudflare Pages

Git-Repository `andischwaiger87-oss/highlands`, Produktionsbranch `main`, Framework-Voreinstellung „None“, Build-Befehl `exit 0`, Ausgabeverzeichnis `public`. Es werden weder ein Backend noch externe Pakete oder Schlüssel benötigt.

## Wetter und Beobachtungen

Eine Spielminute vergeht beim Erkunden in fünf Sekunden. Beim Lesen, im Vorspann und in einem ausgeblendeten Tab ruht die Zeit. Das Wetter wandert mit Maeve durch die acht Orte. Eine Rast am Feuer beginnt einen neuen Morgen. Mit Kopfhörern kannst du am Ufer oder neben dem Wasserfall hören, wie sich die Richtung und die Entfernung verändern.

Wer an einem Ort eine Weile stehen bleibt, kann „Innehalten“ antippen oder I drücken. Verpasste Gelegenheiten kehren wieder. Im Tagebuch stehen unter „Stille Augenblicke“ nur die selbst entdeckten Szenen. Sie sind für beide Enden freiwillig.

Sarah spricht Maeve auf Deutsch. Unter „Maeves Stimme“ kannst du ihre Erzählung von der blauen Tasse hören.

## Steuerung

- Ziele anklicken oder antippen, um hinzulaufen und sie zu untersuchen.
- Über „In den Rucksack legen“ nimmst du einen Fund mit. Wenn du ihn liegen lässt, merkt sich das Tagebuch den Fundort und ein Rucksacksymbol markiert die Stelle. Gelöste Rätsel bleiben gelöst.
- WASD oder Pfeiltasten bewegen Maeve in acht Richtungen. Der Gang hat acht Phasen, beim Drehen sind 16 Blickwinkel möglich. Halte die Umschalttaste zum Beschleunigen. E wählt ein nahes Ziel aus.
- Auf der Karte erscheinen nur Orte, die Maeve in diesem Spiel besucht hat. Wohnstube und Bibliothek teilen sich den Cottage-Marker. Nach dem ersten Besuch der Bibliothek öffnet er die Raumauswahl.
- Tippe auf eine freie Wasserfläche. Folge den Wellen und achte darauf, was nach dem letzten Sprung antwortet. Auch wer sich einer verborgenen Spur nähert und kurz stehen bleibt, kann sie entdecken.
- Wähle an Toren oder Fassungen einen passenden Gegenstand im Rucksack aus. „Holen“ führt zu einem liegen gelassenen Fund. Nach dem Einpacken führt die Rückkehr zum Mechanismus. Bereits gelöste Rätsel bleiben zugänglich.
- Unter „Musik & Effekte“ regelst du Schritte und Interaktionen unabhängig von Musik und Sprache.
- M öffnet die Karte, J das Tagebuch und R den Rucksack. Esc schließt Fenster oder öffnet das Menü.
- Beschriftete goldene Wegweiser führen in andere Bereiche. Im Cottage kannst du mit dem Regler unter dem Fernrohr von der Insel zum Gipfel schwenken.
- Wähle im Cottage „Einrichten“. Tippe eines von 14 Stücken an und ziehe es im Raum an seinen Platz. Die Leiste lässt sich seitlich scrollen. Du kannst Stücke wegstellen, spiegeln und von 60 bis 140 Prozent skalieren. Für Teppich und Sessel gibt es jeweils drei Varianten. „Verwerfen“ stellt den Zustand beim Öffnen wieder her, „Fertig“ oder Esc übernimmt deine Einrichtung.

## Spielstand

Das Spiel sichert Fortschritt, Einrichtung und Rätsel automatisch. Wenn Maeve stehen bleibt, merkt es sich auch ihre Position. Ein Häkchen bestätigt wichtige Speicherungen, im Menü steht die letzte Speicherzeit. Beim Rasten am Kamin wird der nächste Morgen um 08:00 Uhr sofort gespeichert. Du kannst die Animation überspringen.

Der Spielstand liegt nur in diesem Browser auf diesem Gerät. Beim Löschen der Websitedaten geht er verloren. Ist der Browserspeicher gesperrt oder voll, erscheint eine Warnung.

## Umfang und Tests

Die Welt besteht aus acht begehbaren 2,5D-Szenen mit 16 Rätseln, 20 Entdeckungen, zeitweise sichtbaren Spuren und zwei verborgenen Helfern. Am Sternentor kannst du deine Wahl aufschieben. Erst die Bestätigung legt das Ende für diesen Spielstand fest. Der gewählte Epilog lässt sich im Tagebuch erneut lesen. Nach dem Finale bleibt die Welt zugänglich. Die optionale Einrichtung, besuchte Orte, Funde und laufende Rätsel werden im lokalen Browser gespeichert.

Bereits gefundene Bilder bleiben erhalten. Auch wer den See früher schon wiederhergestellt hat, kann der neuen Spur im Tagebuch folgen.

`node test.cjs` prüft Rätsel, Gebietssperren, beide Ausgänge, ältere Spielstände, unterbrochene Eingaben und Gehbereiche mit einem simulierten DOM. Achtung, die Testdatei enthält Spoiler.

## Literatur und Musik

Über das Bücherregal im Cottage oder das Menü gelangst du in Maeves Bibliothek. Sie enthält 30 kurze Originaltexte in fünf Rubriken. Du kannst Lesezeichen setzen, eigene Antworten und Träume aufschreiben und deine Texte als Textdatei herunterladen. Das Schreibbuch und die Leseliste werden unabhängig vom Spielfortschritt lokal im Browser abgelegt.

Die [Spielmusik](SUNO.md) wechselt mit dem Ort und tritt bei Sprachausgabe in den Hintergrund. Im Menü „Musik“ lässt sich die Lautstärke einstellen oder eine lokale Wiedergabeliste laden. Der [Vorspann](KREA.md) spielt beim Laden und lässt sich mit Escape oder „Überspringen“ beenden.

## Maeves Stimme

Im Menü unter „Maeves Stimme“ lassen sich die Lautstärke und die automatische Wiedergabe regeln. Zum Vergleichen kannst du dort eine lokale Sprechprobe zur Musik abspielen. Beim Schließen wird die Datei wieder freigegeben. Über „Maeve hören“ kannst du die Beschreibungen von Tieren, Fundstücken und anderen Entdeckungen immer wieder abspielen. An verschlossenen Wegen, bei Rätseln und aufgedeckten Hinweisen spricht Maeve nur auf Wunsch. Der Hauptschalter für Ton gilt auch für die Stimme. Ohne installierte Aufnahmen funktioniert das Spiel vollständig mit Text.

Die festen Texte stehen in `public/story.js`, `public/threshold.js` sowie in `public/lines.js` und `public/wildlife.js`. Die Erzeugung liest keine persönlichen Texte aus dem Spiel. Sie läuft einmalig außerhalb des Browsers mit ElevenLabs v4. Die Audiodateien werden öffentlich mit dem Spiel ausgeliefert.

1. Hinterlege `ELEVENLABS_API_KEY` als GitHub Actions Secret. Der Schlüssel gehört weder in eine Datei im Repository noch in die Website.
2. `production/request.json` enthält Sarahs Voice-ID. Eine Änderung an dieser Datei auf main startet die Aufnahme. Der Modus `audition` erzeugt eine separate Probe. Im Modus `full` verwendet der Workflow die Probe weiter und spricht alle übrigen Texte mit szenenspezifischen Regieanweisungen ein.
3. Der vollständige Lauf darf bis zu 22.500 neue Zeichen verarbeiten und verbraucht ElevenLabs-Guthaben. Bereits erzeugte Aufnahmen mit identischen Einstellungen werden wiederverwendet. Die alten Teilmodi `sample`, `story` und `interactions` verwenden Multilingual v2 und überschreiben Teile der aktiven Stimme.

Der Workflow speichert MP3s in `public/voice` und aktualisiert nach einem vollständigen Lauf das Verzeichnis `bank.js`. Zum Prüfen ohne Guthabenverbrauch dienen `node production/record.mjs plan` und `node --test production/record.test.mjs`.

## Sicherungen und Erinnerungen

Das Spiel hält auch den vorigen intakten Spielstand im Browser. Bei einem beschädigten Hauptspeicherstand versucht es, diesen Stand zu laden. Über „Spielstand sichern“ im Menü kannst du eine JSON-Datei herunterladen und auf einem anderen Gerät nach Bestätigung laden. Lesezeichen und eigene Texte gehören nicht zu dieser Datei. Im Schreibbuch kannst du alle eigenen Texte als Textdatei herunterladen.

Am Sternentor zeigt „Ein Blick nach Hause“ die eigene Einrichtung. Eine von sechs Erinnerungen richtet sich nach Maeves Erlebnissen, Möbeln und Lesezeichen. Du kannst direkt ins Cottage zurückkehren, ohne eine endgültige Wahl zu treffen.

## Vorspann und neue Funde

Der [Krea-Prompt mit den beiden Originalbildern](KREA.md) enthält auch die Schritte zum Austausch des Vorspanns. Beim Laden kannst du „Ton ein“ oder „Überspringen“ wählen. Escape beendet den Vorspann. Im Menü lässt er sich erneut ansehen.

Bei einem neuen Fund bestätigt eine Animation den Zugang. Der goldene Punkt am Rucksack bleibt bis zum Öffnen sichtbar. Bereits betrachtete Gegenstände werden beim erneuten Besuch nicht ein zweites Mal als Fund gemeldet.

## Freie Sicht und Heimkehr

- Nach sechs Sekunden treten die Symbole zurück. Nähe, Tastaturfokus oder Zeigen mit der Maus bringt sie zurück. Tippe auf das Auge oder drücke H für alle zugänglichen Ziele. Unter „Freie Sicht“ kannst du die Anzeige dauerhaft einschalten. P öffnet den Fotomodus. Ein Tipp oder Esc beendet ihn.
- Bei der ersten Rückkehr an jeden der acht Orte gibt es etwas Neues zu entdecken. Ein Neuladen zählt dafür nicht. Bereits betrachtete Stücke stehen im Tagebuch unter „Bei meiner Rückkehr“.
- Unter „Zeit für mich“ am Cottage-Fenster oder am Kamin kann Maeve Tee aufgießen, lesen, das Fenster öffnen, Kerzen anzünden, die Vase aufstellen und einen Fund auf dem Kaminsims zeigen. Ein ausgestellter Fund ist weiterhin für Rätsel verfügbar. Den Sessel zum Lesen gibt es nach dem ersten Bibliotheksbesuch. Eine Tasse Tee lässt zehn Spielminuten vergehen.
- Zwölf optionale Gedanken mit Sarahs Stimme reagieren auf Maeves Erlebnisse. Nach einem spontanen Gedanken vergehen mindestens fünf aktive Spielminuten in Echtzeit bis zum nächsten. Jeder Gedanke kommt von selbst nur einmal pro Spielstand und bleibt im Tagebuch abspielbar. Unter „Maeves Stimme“ kannst du die Gedanken abschalten.
- Maeve untersucht bodennahe Funde in einer unterbrechbaren Bewegung. Lesen und Teetrinken haben eigene animierte Nahansichten. Bei reduzierter Bewegung bleiben die Nahansichten still.
