# Highlands · Das Schweigen des Sees

Ein deutschsprachiges Erkundungsspiel in sieben Szenen. Maeve geht einem Rätsel um den sinkenden Loch Aster nach. Die Handlung lässt sich allein mit Maus oder Touch spielen.

## Start

Öffne public/index.html direkt oder starte im Projektordner `python3 -m http.server 8080 --directory public`. Spielstände bleiben lokal im jeweiligen Browser. Für einen stabilen Speicherort empfiehlt sich HTTP oder HTTPS.

## Cloudflare Pages

Git-Repository `andischwaiger87-oss/highlands`, Produktionsbranch `main`, Framework-Voreinstellung „None“, Build-Befehl `exit 0`, Ausgabeverzeichnis `public`. Es werden weder ein Backend noch externe Pakete oder Schlüssel benötigt.

## Steuerung

- Ziele anklicken oder antippen, um hinzulaufen und sie zu untersuchen.
- WASD oder Pfeiltasten bewegen Maeve. E wählt ein nahes Ziel aus.
- M öffnet die Karte, J das Tagebuch und R den Rucksack. Esc schließt Fenster oder öffnet das Menü.
- Im Cottage kannst du Möbel auswählen und verschieben. Fortschritt und Einrichtung werden automatisch gespeichert.
