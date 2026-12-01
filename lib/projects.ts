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
  /** Hintergrundfarbe der Fläche unten in der Projektkarte */
  cardColor: string
  /** Inhaltsabschnitte der Projekt-Unterseite, in dieser Reihenfolge */
  sections: ProjectSection[]
}

export const projects: Project[] = [
  {
    slug: 'n8n-bestell-angebotsabgleich',
    title: 'Automatisierter B2B-Auftragseingang',
    teaser:
      'Vom PDF-Anhang zum geprüften Auftrag: Ich habe einen manuellen B2B-Auftragseingang analysiert, modelliert und als MVP automatisiert – inklusive Abweichungsprüfung und Human-in-the-Loop.',
    tags: ['Prozessautomatisierung', 'BPMN', 'n8n', 'PostgreSQL', 'OpenAI'],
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
  {
    slug: 'projekt-2',
    title: 'Projekt 2',
    teaser: 'Platzhalter: Kurzbeschreibung des zweiten Projekts in ein bis zwei Sätzen.',
    tags: ['Tag 1', 'Tag 2'],
    cardColor: '#fbefe6',
    sections: [
      { title: 'Ausgangslage', text: 'Platzhalter.' },
      { title: 'Lösung', text: 'Platzhalter.' },
      { title: 'Ergebnis', text: 'Platzhalter.' },
    ],
  },
  {
    slug: 'projekt-3',
    title: 'Projekt 3',
    teaser: 'Platzhalter: Kurzbeschreibung des dritten Projekts in ein bis zwei Sätzen.',
    tags: ['Tag 1', 'Tag 2'],
    cardColor: '#e9f5ea',
    sections: [
      { title: 'Ausgangslage', text: 'Platzhalter.' },
      { title: 'Lösung', text: 'Platzhalter.' },
      { title: 'Ergebnis', text: 'Platzhalter.' },
    ],
  },
]

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug)
}
