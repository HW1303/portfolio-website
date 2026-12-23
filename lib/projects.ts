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
      'Anfragen aus Kontaktformular und E-Mail werden automatisch erfasst und sofort bestätigt. Kein Abtippen, keine Übertragungsfehler, jede offene Anfrage im Blick. So gehen weniger Kunden an die Konkurrenz verloren.',
    tags: ['n8n', 'OpenAI', 'Gmail', 'Google Sheets'],
    lesezeit: 'ca. 3 Min.',
    cardColor: '#d6e6fb',
    // Inhalte der Unterseite stehen in components/case-studies/kundenanfragen.tsx
    sections: [],
  },
  {
    slug: 'monatsreporting-nachkalkulation',
    title: 'Nachkalkulation auf Knopfdruck',
    teaser:
      'Arbeitszeiten, Material und Rechnungen lagen getrennt, eine Nachkalkulation war nicht möglich. Jetzt zeigt ein Dashboard den Deckungsbeitrag pro Auftrag und Monat, aktualisiert in wenigen Minuten statt in stundenlanger Handarbeit.',
    tags: ['Python', 'Power BI', 'Excel'],
    lesezeit: 'ca. 8 Min.',
    cardColor: '#d6e6fb',
    // Inhalte der Unterseite stehen in components/case-studies/monatsreporting.tsx
    sections: [],
  },
  {
    slug: 'n8n-bestell-angebotsabgleich',
    title: 'Abgleich von Kundenbestellungen mit Angeboten',
    teaser:
      'Bestellungen als PDF werden automatisch ausgelesen und mit dem Angebot abgeglichen. Bei Abweichungen entscheidet ein Mitarbeiter, bevor der Auftrag freigegeben wird. Kein Abtippen, weniger Fehler, schnellere Auftragsbestätigung.',
    tags: ['n8n', 'OpenAI', 'PostgreSQL', 'BPMN'],
    lesezeit: 'ca. 15 Min.',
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
