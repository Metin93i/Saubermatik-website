# Wettbewerbs- & Gap-Analyse (SEO / Conversion, 2026)

> **Veraltet seit 2026-12-23.** Dieses Dokument beschreibt die frühere Website. Den heutigen Stand zeigen `docs/architecture.md` und `docs/AUDIT-WEBSEITE.md`.

Stand: strategische Einordnung für die Saubermatik-Webplattform. Keine Live-Crawler-Daten – **qualitative Muster** aus typischen SERPs zu *Fensterreinigung Stuttgart* und *Gebäudereinigung Zollernalb*.

## Typische Konkurrenz (Stuttgart / Reinigung lokal)

| Muster | Beobachtung | Risiko für Nutzer |
|--------|-------------|-------------------|
| **Thin-Landingpages** | 300–600 Wörter, generische Claims, wenig Geo-Detail | Geringe Differenzierung, hohe Bounce-Rate |
| **Fehlende technische Tiefe** | Kein FAQ-Schema, wenig strukturierte Daten | Verpasste PAA-/Rich-Result-Chancen |
| **Statische Kontaktwege** | Nur Telefon oder generisches Formular | Bruch zwischen Informations- und Transaktionsphase |
| **Mobile UX** | Teilweise schwere Bilder, wenig CLS-Disziplin | Schlechtere Core Web Vitals |
| **Kein „Proof Layer“** | Kaum nachprüfbare Standards, wenig EEAT-Content | Schwächere Domain-Autorität über Zeit |

## Unsere Gap-Strategie

1. **Entity-Density & Hyper-Local Hubs**  
   Spezialseiten wie **`/standorte/stuttgart`** injizieren Stadtteile, Verkehrsachsen und Nutzerfragen als **semantische Blöcke** – nicht nur „Stuttgart“ im Titel.

2. **EEAT-Silo (`/expertise`)**  
   Sichtbarer **Beweis-Layer** für Sicherheit, Zertifizierungspfad und Software-Monitoring – verknüpft mit QM und Leistungen.

3. **Tech-SEO Pro**  
   - Global: erweitertes **`Service`**-Markup im `OfferCatalog`, **GeoCircle**-Radien für Metropol-Cluster (Stuttgart, Reutlingen, Tübingen) plus City-`areaServed`.  
   - Pro Leistung: **`FAQPage`** JSON-LD (`LeistungFaqJsonLd`) für PAA-orientierte Fragen.

4. **Interaktiver Funnel (Conversion-Vorteil)**  
   Micro-Commitments (Leistung → Fläche → Timing → Kontakt) senken kognitive Hürden vs. lange Freitext-Formulare der Konkurrenz. **Höhere Abschlusswahrscheinlichkeit** bei gleichem Traffic – vorausgesetzt, Geschwindigkeit (LCP/CLS) und Vertrauen (EEAT) stimmen.

## Risiken & Integrität

- Keine **keyword stuffing**-Übertreibung: Entity-Injektion dient **Relevanz & Nutzerfragen**, nicht Dichte um jeden Preis.
- Rechtlich saubere Formulierungen (keine unbelegten Superlative).
- **Stuttgart-Seite** ergänzt die 16er-`standorte/[city]`-Matrix bewusst als **Editorial Hub**, nicht als Dublette aller Leistungen.

## Nächste Schritte (optional)

- Messbare SERP-Tracking-Tabelle (GSC + Rank-Tracker).
- Branchen-FAQs pro Vertical (Arztpraxis, WEG, Retail).
- `sitemap.xml` mit Priorität für Hub-Seiten.
