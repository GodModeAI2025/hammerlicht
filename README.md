# Hammerlicht

[**Spielen**](https://godmodeai2025.github.io/hammerlicht/)

[**Spielszene als GIF** · 3,0 s](bilder/spiel.gif) · [Vorher und nachher](PROMPT.md#bildvergleich) · [Steuerung](PROMPT.md#bedienung) · [Architektur](docs/ARCHITEKTUR.md)

Ein kleiner Tonheld stapft von Kampf zu Kampf. Du wählst nach jedem Sieg eine von drei Karten. Eine Waffe erhöht die Schlagkraft, ein Zauber verstärkt oder schützt den Helden und ein Freund hilft im Kampf.

## Start und Steuerung

„Auf ins Feld“ anklicken oder die Eingabetaste drücken. Für das Spiel genügen die Datei `index.html` und ein Browser mit WebGL 2. Three.js 0.180.0 ist eingebettet. Alleine kannst du auch ohne Netz spielen. Modelle, Texturen und Ton entstehen im Browser.

- Der Held geht, kämpft und sammelt Gold von allein. Nach jedem Sieg auf eine Karte klicken oder tippen. Mit 1, 2 oder 3 wählst du Waffe, Zauber oder Freund.
- Jede fünfte gewonnene Runde führt in die nächste Landschaft. Die Gegner werden stärker. Wer fällt, nimmt das zuletzt gewählte Stück in den nächsten Versuch mit.
- Im Einzelspiel mit P oder Escape pausieren oder weiterspielen.
- Der Lautsprecher schaltet den Ton um.

## Online zu zweit

Beide begleiten denselben Helden. Der Gast wählt das erste Fundstück. Danach löst ihr euch bei jedem Sieg ab. Auf jedem Gerät bleibt ein eigenes Andenken für den Sololauf erhalten.

1. Auf der Startseite „Online zu zweit“ wählen. „Raum erstellen“ anklicken und den Link an eine Person schicken. Den Tab geöffnet lassen.
2. Link auf dem zweiten Gerät öffnen und „Beitreten“ wählen. Sobald beide da sind, startet die erste Person die Runde.
3. Die Online-Anzeige öffnet die gemeinsame Pause. Nach einer kurzen Unterbrechung auf „Fortsetzen“ drücken. Für eine Revanche stimmen beide zu.

Die Leitung berechnet den gemeinsamen Spielstand. Die zweite Seite übermittelt ihre Eingaben. Das Spiel prüft Form, Werte und Rundenkennung der empfangenen Nachrichten. Die Reaktionszeit auf dem zweiten Gerät hängt von der Verbindung ab.

Den Link privat behandeln. Er öffnet den freien Platz. Für den Verbindungsaufbau werden PeerJS Cloud und Google STUN verwendet. Beim direkten Spielen kann die andere Person deine IP-Adresse sehen. Bei gesperrten Verbindungen hilft gegebenenfalls ein eigener TURN-Server. Einstellungen dafür bleiben im Tab. Wird der Tab mit dem Spielstand geschlossen, ist die Runde beendet. [Technik und Datenschutz](docs/ARCHITEKTUR.md)

Der Browser speichert Ton, Rekord und das letzte Fundstück. Einzel- und Teamspiel haben getrennte Andenken. Im Team gilt beim Start das Andenken von Platz eins. Nach der gemeinsamen Niederlage merken sich beide Geräte das letzte Fundstück.

## Bildvergleich

Beim ersten Hammerschlag laufen Flammen über den Boden und alle zwanzig Figuren fliegen gleichzeitig davon. Die Bilder zeigen den Schlag und den wachsenden Ring. Beide Aufnahmen zeigen denselben Spielschritt 101 bei gleicher Eingabe und 1152 × 648 Pixeln.

| Vorher | Nachher |
| --- | --- |
| [![Erste Fassung](bilder/vorher.jpg)](bilder/vorher.jpg) | [![Geprüfte Fassung](bilder/nachher.jpg)](bilder/nachher.jpg) |

### Erster Durchgang

1. Das Gesicht blieb im Schatten der Mütze. Aufgehellte Vorderseiten lassen Augen und Wangen hervortreten.
2. Der Rand des Feldes war in jedem Gebiet gleich. Der Dunst hat die Farbe der jeweiligen Nacht.
3. Das Gras sah nach Papierschnipseln aus. Schmälere Halme lassen mehr Boden frei.
4. Der Feuerring war eine gleichmäßig orange Scheibe. Ein heller Saum und unterschiedlich hohe Flammen geben ihm Tiefe.
5. Im letzten Bild verdeckte ein Gegner den Helden. Der Blick fällt steiler auf den Boden.

### Drei weitere Durchgänge

**Runde 1**

- Die Landschaften unterschieden sich fast nur durch die Farbe. Pilze, Schilf, Kürbisse und Eis markieren den Wechsel.
- Eine Zahl sprang dem Helden vor das Gesicht. Die Trefferwerte meiden die Mitte des Bildes.
- Die Flammen hatten regelmäßig verteilte Spitzen. Die Flammenlinie und die Funken sind jetzt unterschiedlich hoch.

**Runde 2**

- Dem Hammer fehlten Details. Eingelassene Nieten und glühende Enden folgen dem Schwung.
- Die Münzen erschienen als Punkte. Sie kippen beim Einsammeln ihre geprägte Seite zum Betrachter.
- Die Auswahl ließ offen, was nach der Niederlage bleibt. Der Hinweis nennt das aktuelle Andenken.

**Runde 3**

- Die Verbesserungen waren dem Helden kaum anzusehen. Eine Prägung am Hammer und umkreisende Kristalle zeigen Waffe und Zauber.
- Ein Teil der fliegenden Gruppe verdeckte sich gegenseitig. Die Kamera steigt beim Treffer höher.
- Schaden und Gold erschienen auf der Mütze. Der Hinweis zum Gold steht jetzt höher, der Schaden endet vor dem Hammerschlag.

## Prüfung und Grenzen

Der Test zählt zwanzig fliegende Figuren und 20 Gold im ersten Kampf. Mit den Waffen erreicht der Held Kampf elf. Nach der Niederlage erhöht das Andenken die Startstärke von 27 auf 34. Mit anderen Karten führt die zweite Runde bis in die Frostwiese ab Kampf 16. Für die erste Sichtung, die drei Verbesserungsrunden und die Schlusskontrolle entstanden je zwölf Bilder in Chrome, davon jeweils mindestens zwei im beschriebenen Moment. Die Bildfolge lässt sich mit Node.js, Playwright und installiertem Google Chrome erneut erzeugen. Der Test steuert den Animationstakt und verwendet die Eingaben des Spiels.

```sh
npm ci --ignore-scripts
node test.cjs hammerlicht-bilder
```

Bei normalem Browser-Takt ergab die kurze Messung in Chrome auf einem Mac mit M5 Max 60 Bilder pro Sekunde bei 1440 × 810 Renderpixeln. 95 Prozent der Zeitabstände lagen bei höchstens 16,8 ms. Die Leistung auf anderen Geräten kann abweichen. Schmale Bildschirme und Touch wurden in Chrome emuliert. Gras und kleine Steine nutzen Instanzen. Für die Funken werden dieselben Speicherplätze weiterverwendet.

Die vier Landschaften wiederholen sich. Bei einem neuen Versuch bleibt jeweils ein Fundstück. Wer die Website-Daten entfernt, verliert Rekord und Andenken.

## Nachbauen und prüfen

Für die Entwicklung braucht es Node.js, npm und Google Chrome. Firefox und WebKit werden für die zusätzliche Browserprüfung über Playwright installiert.

```sh
npm ci --ignore-scripts
npm run build
npm run check
npm test
npx playwright install firefox webkit
npm run test:browser
npm run test:online
```

Die Browserprüfung startet die Datei und eine lokale Website jeweils in Chrome, Firefox und WebKit. Sie kontrolliert in Chrome zusätzlich ausgewählte Hinweise zur Barrierefreiheit mit axe-core. Die Online-Prüfung benötigt Internet. Zwei getrennte Chrome-Prozesse öffnen einen echten Raum, unterbrechen die Verbindung und prüfen Fortsetzen, Ergebnis, Revanche und Verlassen. Das ist keine Prüfung an zwei physischen Geräten in verschiedenen Netzen.

[Projektauftrag und Erkenntnisse](PROMPT.md) · [Architektur](docs/ARCHITEKTUR.md)
