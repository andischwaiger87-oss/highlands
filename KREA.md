# Highlands · Das Schweigen des Sees

## Vorspann für HappyWan

Wähle in [Krea](https://www.krea.ai/app) HappyWan und die Generierung mit Bildreferenzen. Empfohlen sind 15 Sekunden, 16∶9, 1080p und Ton. Lade beide Originalbilder in dieser Reihenfolge als Referenzen hoch. Die erste Ansicht bestimmt die Landschaft, die zweite die Architektur und das Schlussbild.

1. [Seeufer mit Inselruine, Bergen und Abendlicht](https://highlands.hallo-cea.workers.dev/public/img/shore.webp)
2. [Glen Aster mit Maeves Cottage und dem Pfad am See](https://highlands.hallo-cea.workers.dev/public/img/glen.webp)

## Prompt zum Kopieren

```text
Create a 15-second cinematic opening for a quiet Scottish Highlands exploration game. Widescreen 16:9. Reference image 1 (shore) defines the loch, mountain silhouettes, scale and light. Reference image 2 (glen) is the exact architectural reference for the whitewashed stone cottage, slate roof, chimney, garden wall, heather and winding path. Keep both shots in the same late-summer golden hour. Natural live-action detail, luminous sky, deep peat greens, lilac heather, warm amber windows. The emotional arc is from boundless freedom to the feeling of coming home.

0–6 s. Open just above the rippling water of Loch Aster. A wide 28 mm lens glides slowly forward and rises above a low bank of mist. The dark shoulder of a mountain passes the edge of frame, revealing a long silver reach of water and sunlit ridges beyond. Distant birds turn together. Let the landscape breathe.

6–12 s. Cut on a soft gust of wind to the same light sweeping across purple heather. Track gently along the hillside at walking height. Nearby flowers move past the lens in soft focus. The cottage from reference 2 emerges beyond the dry stone wall, on the left third. The open valley and loch fill the right side. Fine woodsmoke curls sideways in the breeze. One warm window catches the light.

12–15 s. Ease almost to stillness on a wide view of the cottage and the lake, matching reference 2. A last ripple of wind travels through the grass. Hold the final composition for two seconds. End in full light, ready to enter the game.

Original instrumental score, softly melodic, about 72 BPM, G major with a gentle Celtic inflection. A close felt piano plays a simple rising G–B motif. A wire-strung harp answers it as the house comes into view. Warm sustained cello underneath. Allow the last note to decay naturally into wind, water against stones and a distant curlew. Intimate, spacious sound. No vocals or narration.

Keep the camera stable and the motion physically natural. No fast drone moves, time lapse, image morphing or abrupt exposure changes. No people, fantasy creatures, supernatural lights, spacecraft, modern infrastructure, text, titles, logos or interface elements.
```

## Einbindung

Der integrierte Vorspann zeigt bei jedem Laden die beiden Landschaften mit animiertem Wasser, Dunst und Rauch. „Ton ein“ aktiviert eine kurze Melodie. Das Menü enthält „Intro ansehen“. Überspringen funktioniert per Schaltfläche oder Escape.

Für den fertigen Film empfiehlt sich MP4 mit H.264, AAC und Fast Start. Lege ihn als `public/intro.mp4` ab und setze in `public/opening.js` die Konstante `introFilm` auf `'intro.mp4'`. Auf einem Smartphone bleibt das gesamte Bild sichtbar. Bei einem Ladefehler springt die Landschaftssequenz ein.
