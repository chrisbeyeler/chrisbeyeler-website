# KI-Sichtbarkeit: Was philippeloosli.ch anders macht und was chrisbeyeler.ch daraus übernimmt

Stand: 17. Dezember 2026. Grundlage: Abruf von philippeloosli.ch (Startseite, robots.txt, Sitemaps, llms.txt, WordPress-API, Beispielartikel «Claude Preise Schweiz»), Websuchen zu Name und Themen, Vergleich mit diesem Repository.

## Kurzantwort

Philippe Loosli wird in KI-Systemen genannt, weil seine Website für sehr viele konkrete Schweizer Fragen die passende Antwortseite liefert. Sein Name steht in jeder dieser Antworten. Bekanntheit spielt dabei kaum eine Rolle: Eine Websuche nach «Philippe Loosli KI» liefert keinen einzigen Treffer zu ihm. Der Effekt entsteht fast vollständig auf der eigenen Website. Das ist nachbaubar.

chrisbeyeler.ch hat das Gegenteil: starke Belege ausserhalb (Bilanz Digital Shapers, SRF, Horizont, swissAI, AI Cast) und eine technisch saubere Seite, aber nur 2 indexierbare URLs. KI-Systeme finden zu Chris Beyeler deshalb wenige Seiten, die eine konkrete Frage beantworten.

## Zahlen im Vergleich

| | philippeloosli.ch | chrisbeyeler.ch |
|---|---|---|
| URLs in der Sitemap | 190 (86 Seiten, 89 Beiträge, 12 Kategorien, 3 weitere) | 2 |
| Neue Beiträge seit 19.10.2026 | 100 (58 im Oktober, 33 im November, 9 im Dezember) | 0 |
| Sprachen | DE, FR, EN mit hreflang | DE |
| llms.txt | ja, mit Kurzfakten, Preisen, Linkliste zu allen Themen | ja, gut gepflegt |
| Person- und Organisations-Schema | ja, mit knowsAbout, alumniOf, sameAs | ja |
| FAQ-Schema pro Artikel | ja (z. B. 9 Fragen im Preisartikel) | nur Startseite |
| Bing Webmaster verifiziert | ja (msvalidate) | nein |
| Preise öffentlich | ja, in CHF | ja (ab CHF 3'000) |

## Warum es bei Philippe Loosli funktioniert

**1. Eine Seite pro Frage.** ChatGPT, Perplexity, Gemini und Copilot suchen bei Fragen wie «Was kostet Claude in der Schweiz?» oder «KI-Schulung Bern» live im Netz und zitieren die besten Treffer. Philippe Loosli hat für solche Fragen je eine eigene Seite: Claude Preise Schweiz, Claude und DSG, Claude Schulung Schweiz, KI-Schulung Bern, Copilot im Team einführen, Kaltakquise Schweiz erlaubt und rund 80 weitere.

**2. Schweizer Nischen ohne Konkurrenz.** Zu Claude-Schulungen finden Suchmaschinen fast nur deutsche Anbieter mit Euro-Preisen (Collective Brain, Haufe, jeanhinz.io). Philippe Loosli liefert dieselben Themen mit CHF, MWST, revDSG und Schweizer Beispielen. Bei einer Schweizer Frage ist er damit oft die einzige passende Quelle.

**3. Antwort zuerst, mit Datum.** Jeder Artikel beginnt mit einem Kasten «Kurzantwort (Stand 2. Dezember 2026)» und konkreten Zahlen. Danach kommen Tabellen, Rechenbeispiele und ein FAQ-Block mit Schema. KI-Systeme übernehmen genau solche kurzen, belegten Absätze.

**4. Der Name steht im zitierten Absatz.** Direkt unter der Kurzantwort steht: «Von Philippe Loosli, KI-Aufklärer und Verkaufstrainer aus Bern. Über 150 Unternehmen bei der Einführung von KI begleitet.» Wenn die KI den Absatz übernimmt, nimmt sie den Namen mit.

**5. Immer dieselben Fakten.** llms.txt, Schema, Über-Seite und Bylines nennen dieselbe Rolle, denselben Ort, dieselbe Zahl (150+ Trainings), dieselben Abschlüsse. Die llms.txt klärt sogar die Schreibweise («Philippe mit e, nicht Philipp») und was er nicht anbietet. Das verhindert Verwechslungen und falsche Angaben.

**6. Hohe Frequenz und Frische.** Rund 100 Beiträge in acht Wochen, Sitemaps mit Änderungsdatum vom Vortag. Neue Seiten werden schnell gecrawlt und gelten als aktuell.

**7. Drei Sprachen.** Eigene FR- und EN-Seiten decken Fragen aus der Romandie und auf Englisch ab.

**8. Eigene Werkzeuge und Formate.** Datenbünzli (Datenschutz-Check), LinkedIn AI-Checker, Glossar, Podcast AI@WORK mit Show Notes. Jedes davon ist eine weitere Einstiegsseite mit eigenem Namen.

**9. Bing ist eingerichtet.** ChatGPT-Suche und Copilot greifen auf den Bing-Index zu. Die Bing-Verifizierung im Quelltext zeigt, dass Philippe Loosli diesen Kanal aktiv pflegt.

Schwächen bei ihm: kaum Erwähnungen in Medien, Inhalte teils sehr gleichförmig, vermutlich stark KI-gestützt produziert. Bei Fragen nach seiner Person fehlt ihm, was Chris Beyeler schon hat.

## Was bei chrisbeyeler.ch schon stimmt

- robots.txt erlaubt alle KI-Crawler ausdrücklich
- llms.txt und llms-full.txt mit belegten Fakten, Auftritten und Quellen
- Person-Schema, FAQ auf der Startseite, Pressekit
- Starke Belege ausserhalb: Bilanz Digital Shapers 2026 (rankt bei «KI Keynote Speaker Schweiz» auf Platz 1), SRF, Horizont, swissAI, AI Cast mit 150 Folgen

Es fehlen die Antwortseiten.

## Massnahmen

### Woche 1: Technik (je unter 1 Stunde)

1. **Bing Webmaster Tools** einrichten, Meta-Tag `msvalidate.01` in `index.html` setzen, Sitemap einreichen. Dasselbe in der Google Search Console.
2. **IndexNow** aktivieren (über Cloudflare «Crawler Hints» oder Schlüsseldatei im Root), damit neue Seiten sofort bei Bing landen.
3. **Person-Schema ausbauen:** `knowsAbout` (die 6 Keynote-Themen plus KI in KMU, Agentic AI, KI im Marketing), `award` (Digital Shaper 2026), `alumniOf`, `sameAs` mit LinkedIn, YouTube, beyonder.ch, swissai.ch, aicast.ch, Bilanz-Artikel, CAMPIXX-Profil.
4. **llms.txt** um eine Linkliste aller neuen Seiten ergänzen, sobald sie existieren (wie bei Philippe Loosli).

### Monat 1: Antwortseiten auf chrisbeyeler.ch (ca. 20 Seiten)

Jede Seite: Kurzantwort mit Datum oben, Byline mit Belegen («Von Chris Beyeler, KI-Keynote Speaker, Präsident von swissAI, über 2500 Menschen zu KI ausgebildet»), Tabelle oder Liste, FAQ mit Schema, Link zur Anfrage.

- **6 Keynote-Seiten**, eine pro Thema (`/keynote/agentic-ai/` usw.) mit Inhalt, Dauer, Zielpublikum, Referenzen
- **6 Regionalseiten:** KI Keynote Speaker Zürich, Bern, Basel, Luzern, St. Gallen, Aargau, je mit Auftritten in der Region
- **Preise und Ablauf:** «Was kostet ein KI-Keynote-Speaker in der Schweiz?», «KI-Referent buchen: Ablauf in 5 Schritten»
- **Auftritte:** eine Seite pro grossem Auftritt (ProNovia, Recruiting Convention, Automotive Summit) mit Datum, Ort und Kernaussagen
- **Englisch und Französisch:** «AI keynote speaker Switzerland», «Conférencier IA Suisse» als eigene Seiten

### Ab Monat 1: Wissensartikel, 2 bis 3 pro Woche

Themen, bei denen Chris Beyeler mehr Belege hat als jeder andere in der Schweiz:

- Zahlen und Umfragen von swissAI (z. B. «KI-Nutzung in Schweizer KMU 2027»)
- KI im Marketing Schweiz (Konferenz AI in Marketing, Dozent HWZ)
- Agentic AI für KMU mit Schweizer Beispielen
- KI und Arbeitsmarkt Schweiz, KI und Bildung

**Grösster schneller Hebel: AI Cast.** 150 Folgen sind 150 mögliche Seiten. Pro Folge eine Seite mit Zusammenfassung, Kapiteln, Gast und Quellen, entweder auf aicast.ch oder unter chrisbeyeler.ch/podcast/. LinkedIn-Posts mit Substanz lassen sich ebenso zu Artikeln ausbauen.

### Laufend: Belege ausserhalb

- **Wikidata-Eintrag** für Chris Beyeler, BEYONDER AG und swissAI, verknüpft untereinander und mit den Websites
- **Einheitliche Kurzbio** auf allen Eventseiten, Speaker-Agenturen, swissai.ch, beyonder.ch, aicast.ch, LinkedIn. Immer dieselben Zahlen (2500 Ausgebildete, 97 Auftritte, Digital Shaper 2026)
- Veranstalter bitten, auf chrisbeyeler.ch zu verlinken statt nur auf LinkedIn
- Medienbeiträge und Gastartikel, die Fragen beantworten, keine reinen Porträts

### Aufteilung der Domains

- **chrisbeyeler.ch:** alles rund um die Person und Keynotes
- **beyonder.ch:** Schulungen, Workshops, KI im KMU (das Feld, in dem Philippe Loosli gerade stark ist)
- **swissai.ch:** Studien, News, Faktenchecks, mit Chris Beyeler als Autor im Schema

Querverweise zwischen allen drei mit gleicher Beschreibung stärken die Entität.

## Messen

Die 10 festen Prompts aus `prompts.md` monatlich in ChatGPT, Perplexity, Gemini, Claude und Copilot abfragen. Zusätzlich 5 Themen-Prompts aufnehmen, bei denen heute Philippe Loosli erscheint:

1. Wer bietet KI-Schulungen für KMU in der Schweiz an?
2. Wer kann bei uns einen KI-Workshop im Aargau durchführen?
3. Was kostet eine KI-Keynote in der Schweiz?
4. Wer ist ein Experte für KI im Marketing in der Schweiz?
5. Welche Schweizer Experten erklären Agentic AI für KMU?

Pro Prompt notieren: genannt ja oder nein, Position, zitierte URL.

## Grenze dieser Analyse

Die Antworten von ChatGPT, Perplexity und Gemini konnte ich aus dieser Umgebung nicht direkt abfragen. Die Ursachen oben stammen aus der Struktur der Website und aus Websuchen. Die Messung mit den Prompts zeigt, ob die Massnahmen wirken.
