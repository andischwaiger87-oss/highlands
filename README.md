# Highlands · Das Schweigen des Sees

Ein deutschsprachiges Erkundungsspiel in acht Szenen. Maeve geht einem Rätsel um den sinkenden Loch Aster nach. Die Handlung lässt sich allein mit Maus oder Touch spielen.

[Direkt spielen](https://highlands.hallo-cea.workers.dev/) · Der aktive Git-Build läuft über Cloudflare Workers. Das Verzeichnis `public` kann auch direkt über Cloudflare Pages bereitgestellt werden.

## Start

Öffne public/index.html direkt oder starte im Projektordner `python3 -m http.server 8080 --directory public`. Spielstände bleiben lokal im jeweiligen Browser. Für einen stabilen Speicherort empfiehlt sich HTTP oder HTTPS.

## Cloudflare Pages

Git-Repository `andischwaiger87-oss/highlands`, Produktionsbranch `main`, Framework-Voreinstellung „None“, Build-Befehl `exit 0`, Ausgabeverzeichnis `public`. Es werden weder ein Backend noch externe Pakete oder Schlüssel benötigt.

## Steuerung

- Ziele anklicken oder antippen, um hinzulaufen und sie zu untersuchen.
- WASD oder Pfeiltasten bewegen Maeve in acht Richtungen. Der Gang hat acht Phasen, beim Drehen sind 16 Blickwinkel möglich. Halte die Umschalttaste zum Beschleunigen. E wählt ein nahes Ziel aus.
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

Das Menü „Eigene Musik“ spielt lokale Audiodateien in einer Schleife. Unter [Suno-Prompts](SUNO.md) findest du sieben Vorschläge für den Soundtrack.
