export type ProjectSection = {
  title: string
  text: string
}

export type Project = {
  slug: string
  /** Kurzer Titel für Karte und Unterseite */
  title: string
  /** Ein bis zwei Sätze für die Projektkarte auf der Startseite */
  teaser: string
  tags: string[]
  /** Geschätzte Lesezeit der Projektseite, z. B. 'ca. 8 Min.' */
  lesezeit: string
  /** Fiktive Case Study oder reales Projekt (Anzeige auf der Projektkarte) */
  art: 'fiktiv' | 'real'
  /** Hintergrundfarbe der Fläche unten in der Projektkarte */
  cardColor: string
  /** Inhaltsabschnitte der Projekt-Unterseite, in dieser Reihenfolge */
  sections: ProjectSection[]
}

export const projects: Project[] = [
  {
    slug: 'kundenanfragen-erfassung',
    title: 'Automatisierte Erfassung von Kundenanfragen',
    teaser:
      'Anfragen über Kontaktformular und E-Mail werden automatisch ausgelesen, mit Anfragenummer, Datum und Status in einer zentralen Liste erfasst, und der Kunde erhält eine Eingangsbestätigung.',
    tags: ['n8n', 'OpenAI', 'Gmail', 'Google Sheets'],
    lesezeit: 'ca. 3 Min.',
    art: 'fiktiv',
    cardColor: '#d6e6fb',
    // Inhalte der Unterseite stehen in components/case-studies/kundenanfragen.tsx
    sections: [],
  },
  {
    slug: 'monatsreporting-nachkalkulation',
    title: 'Nachkalkulation auf Knopfdruck',
    teaser:
      'Daten aus Stempeluhr, Einsatzplan, Materialeinkäufen und Rechnungen werden automatisch zusammengeführt und in einem Dashboard ausgewertet: Wie lief der Monat, und welche Aufträge haben sich gelohnt?',
    tags: ['Python', 'Power BI', 'Excel'],
    lesezeit: 'ca. 5 Min.',
    art: 'fiktiv',
    cardColor: '#d6e6fb',
    // Inhalte der Unterseite stehen in components/case-studies/monatsreporting.tsx
    sections: [],
  },
  {
    slug: 'n8n-bestell-angebotsabgleich',
    title: 'Abgleich von Kundenbestellungen mit Angeboten',
    teaser:
      'PDF-Bestellungen werden automatisch erfasst, passenden Angeboten zugeordnet, auf Abweichungen geprüft und je nach Ergebnis automatisiert verarbeitet oder zur Klärung übergeben.',
    tags: ['n8n', 'OpenAI', 'PostgreSQL', 'BPMN'],
    lesezeit: 'ca. 5 Min.',
    art: 'fiktiv',
    cardColor: '#e8f0fb',
    sections: [
      {
        title: 'Ausgangslage',
        text: 'Platzhalter: Welches Problem gab es, wer war betroffen und was hat es gekostet?',
      },
      {
        title: 'Lösung',
        text: 'Platzhalter: Was wurde gebaut und wie funktioniert der Ablauf?',
      },
      {
        title: 'Ergebnis',
        text: 'Platzhalter: Was hat sich verbessert – Zeit, Fehler, Aufwand?',
      },
    ],
  },
]

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug)
}
