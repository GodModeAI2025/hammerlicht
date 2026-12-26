# Projektauftrag für Hammerlicht

## Spielidee und Umsetzung

16. A small hero who never stops

Build me a small 3D browser game where the hero fights alone and I help him.
What I do: he walks and fights by himself. After every fight I pick one of three things: a weapon, a spell or a friend. That is all, and it must be hard to stop.
The view: from above at an angle, a small round light around the hero, the rest is dark.
The moment: his hammer comes down, a circle of fire opens, and twenty little enemies fly away.
The world: a night field with old stones, torches and dead trees. Every five fights the place changes.
The figures: small, thick and funny, like toys made of clay, each with its own way to walk.
The feeling: big numbers jump up, gold falls on the ground and runs to the hero with a small sound.
The goal: how far can he go? When he falls, I keep one thing for the next try.

How to build it:
- Make one page, index.html, in this folder. Use three.js from a CDN. Build every model, picture and sound in code. Nothing to download, nothing to pay for.
- Light comes first, and it fits the weather and the time of day: soft shadows, a real sky that also lights the world, fog that gets thicker far away, film colours and a little glow.
- Nothing may look like clean plastic. Every surface gets small bumps, dirt and a change of colour. No boxes and balls as bodies: round shapes that grow into each other, with joints that move.
- The camera follows softly, gets wider with speed and shakes for a moment on a hit.
- Sound from code: the thing we ride or hold, the wind, every hit.
- It starts with one click and shows the keys for a few seconds. It works with a keyboard and a mouse, and with a finger on a phone.
- 60 pictures a second on a normal laptop. Draw grass, trees and stones as instances, and lower the resolution if it gets slow.
- Now play it yourself. Open it in a hidden Chrome window, press the keys, take 12 screenshots from start to end, two of them exactly in the moment I described, and look at them. Name the three ugliest things and fix them. Do this three times.
- At the end tell me how to start the game and what is still weak.

## Ergänzender Grafikauftrag

17. Make my game look good

Make my browser game look much better. The game is in this folder.
What must stay: how it plays, the keys, the speed, the levels and all rules. Do not make the world bigger and do not add new modes.
First look: start the game, play it and take 12 screenshots. Write down the five things that make it look cheap, the worst first.
Then fix them in this order: light and shadows, the sky and the air far away, the surfaces, the colours of the picture, the camera. Small things like grass, dust and sparks come last.
Show me one picture from before and one from after, from the same place in the game.
If something would make the game slower than 60 pictures a second on a normal laptop, leave it out and tell me.

## Ergänzungen zum Einzelspiel

Veröffentliche das Spiel in einem eigenen öffentlichen Git-Repository mit GitHub Pages. Die gesamte Anwendung öffnet sich direkt als `index.html`. Behalte beim Verbessern der Grafik die ursprünglichen Regeln und Eingaben bei. Ergänze ausdrücklich den Online-Modus für zwei getrennte Geräte per Einladungslink.

Beide begleiten denselben Helden. Der Gast wählt das erste Fundstück. Danach löst ihr euch bei jedem Sieg ab. Auf jedem Gerät bleibt ein eigenes Andenken für den Sololauf erhalten.

Prüfe vor eigener Physik, Gelände, Navigation oder Effekten geeignete Bibliotheken. Bewerte Jolt Physics, Godot, Terrain3D, Godot Voxel, Recast Navigation und Effekseer nach der konkreten Aufgabe und der Browserplattform. Nutze eine festgelegte Three.js-Fassung vom CDN und bette sie beim Bau mit der Lizenz ein. Die Entscheidung und ihre Kosten stehen im [Bauplan](docs/ARCHITEKTUR.md).

## Erkenntnisse aus den Proben

Die Kämpfe folgen einer festen Reihenfolge aus Biss, Hammerschlag und Beute. In `src/beute.js` bestimmt ein einziger Zustand die Treffer, die Flugzeit beginnt mit dem besiegenden Schlag. Three.js stellt die zwanzig Flugbahnen und den Ring dar. Der erste Platz prüft bei einer Kartenwahl die Phase, die Kampfnummer, das Zugrecht und den Platz der Karte. Damit kann eine verspätete Auswahl keinen weiteren Kampf überspringen.

- Das Gesicht blieb im Schatten der Mütze. Aufgehellte Vorderseiten lassen Augen und Wangen hervortreten.
- Der Rand des Feldes war in jedem Gebiet gleich. Der Dunst hat die Farbe der jeweiligen Nacht.
- Das Gras sah nach Papierschnipseln aus. Schmälere Halme lassen mehr Boden frei.
- Der Feuerring war eine gleichmäßig orange Scheibe. Ein heller Saum und unterschiedlich hohe Flammen geben ihm Tiefe.
- Im letzten Bild verdeckte ein Gegner den Helden. Der Blick fällt steiler auf den Boden.

**Sichtung 1**

- Die Landschaften unterschieden sich fast nur durch die Farbe. Pilze, Schilf, Kürbisse und Eis markieren den Wechsel.
- Eine Zahl sprang dem Helden vor das Gesicht. Die Trefferwerte meiden die Mitte des Bildes.
- Die Flammen hatten regelmäßig verteilte Spitzen. Die Flammenlinie und die Funken sind jetzt unterschiedlich hoch.

**Sichtung 2**

- Dem Hammer fehlten Details. Eingelassene Nieten und glühende Enden folgen dem Schwung.
- Die Münzen erschienen als Punkte. Sie kippen beim Einsammeln ihre geprägte Seite zum Betrachter.
- Die Auswahl ließ offen, was nach der Niederlage bleibt. Der Hinweis nennt das aktuelle Andenken.

**Sichtung 3**

- Die Verbesserungen waren dem Helden kaum anzusehen. Eine Prägung am Hammer und umkreisende Kristalle zeigen Waffe und Zauber.
- Ein Teil der fliegenden Gruppe verdeckte sich gegenseitig. Die Kamera steigt beim Treffer höher.
- Schaden und Gold erschienen auf der Mütze. Der Hinweis zum Gold steht jetzt höher, der Schaden endet vor dem Hammerschlag.

## Erneute Abnahme

Der Test zählt zwanzig fliegende Figuren und 20 Gold im ersten Kampf. Mit den Waffen erreicht der Held Kampf elf. Nach der Niederlage erhöht das Andenken die Startstärke von 27 auf 34. Mit anderen Karten führt die zweite Runde bis in die Frostwiese ab Kampf 16. Beim ersten Hammerschlag laufen Flammen über den Boden und alle zwanzig Figuren fliegen gleichzeitig davon. Die Bilder zeigen den Schlag und den wachsenden Ring. Prüfe den Vergleich bei identischer Eingabefolge. Miss die Bildrate mit laufender Uhr. Prüfe Start und Steuerung bei 320 Pixeln Breite, Hoch- und Querformat. Spiele zu zweit bis zur Wertung, trenne den Datenkanal und prüfe Wiederaufnahme und Revanche. Protokolliere, was wirklich auf Geräten und was in Browserprozessen geprüft wurde.

Die vier Landschaften wiederholen sich. Bei einem neuen Versuch bleibt jeweils ein Fundstück. Wer die Website-Daten entfernt, verliert Rekord und Andenken.

## Grafik und Steuerung · 26. Dezember 2026

Begleite den Tonhelden durch die Kämpfe. Entscheide nach jedem Sieg zwischen Waffe, Zauber und Freund. Erhalte Regeln, Spielstände und vorhandene Spielarten. Nutze die bestehende Darstellung und Eingabesteuerung. Zeige die nächste Aktion vor dem Auslösen und gib nach der Eingabe eine sichtbare Rückmeldung. Bewahre das Solospiel ohne Netz und den zweiten Platz per Einladungslink.

### Bedienung

1 – Waffe · 2 – Zauber · 3 – Freund · Klick – Karte auswählen

Der Held kämpft selbst. Tippe nach jedem Sieg auf eine der drei Karten.

### Was sich im Spiel gezeigt hat

Ein Knopf zum Angriff wäre irreführend, weil der Held selbst kämpft. Die Anleitung verlegt die Entscheidung auf den Moment der Kartenwahl.

Ein warmer Lichtkegel hebt die Tonfiguren vom Hintergrund ab. Weniger Nebel lässt die äußeren Gegner am Rand des Feuerrings erkennbar.

### Wiederholbare Prüfung

Prüfe das Querformat auch mit eingeblendeter Safari-Leiste. Bei 852 × 283 Pixeln bleiben links und rechts je 59 Pixel und unten 20 Pixel für den Geräterand frei. Kontrolliere die Bildschirme in beiden Drehrichtungen.

Drehe das Gerät nach dem Start. Prüfe, dass der Spielhinweis und im Duell die Anzeige für den zweiten Platz die Steuerung frei lassen. Wenn nach dem Kampf die drei Karten erscheinen, bleiben in niedrigen Fenstern auch die letzte Karte und der Knopf für die gemeinsame Pause getrennt.

Den ersten Kampf abwarten, eine Karte per Taste wählen und bei der nächsten Auswahl tippen. Jede Wahl darf genau einen Kampf auslösen.

Mit eingerichteter Testumgebung laufen `npm test`, `npm run test:browser`, `npm run test:online`. Für die letzte Prüfung brauchen die beiden Browser eine Netzverbindung. Die [Architektur](docs/ARCHITEKTUR.md) nennt die verwendeten Bausteine und die Grenzen der Prüfung.

### Bildvergleich

Bild 5 von 12, Spielschritt 101 im selben Ablauf. [Spielszene als GIF ansehen](bilder/spiel.gif).

| Vorher | Nachher |
| --- | --- |
| ![Hammerlicht vor der Änderung](bilder/steuerung-vorher.jpg) | ![Hammerlicht nach der Änderung](bilder/steuerung-nachher.jpg) |
