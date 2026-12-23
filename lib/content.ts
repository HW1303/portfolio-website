// Alle Texte der Startseite – hier zentral anpassen.
// Startseite und alle Design-Entwürfe lesen ihre Inhalte aus dieser Datei.

export const hero = {
  kicker: 'BWL-Student · Universität Bayreuth · Prozesse, Daten & Automatisierung',
  titel: 'Hauke Werner',
  untertitel:
    'Abläufe im Unternehmen mit Daten und Automatisierung vereinfachen, gezeigt an eigenen Projekten.',
  buttonProjekte: 'Projekte ansehen',
  linkUeberMich: 'Über mich ›',
  scrollHinweis: 'Zu den Projekten',
  // nur noch von den alten Entwurfsseiten genutzt
  buttonLebenslauf: 'Lebenslauf herunterladen',
  linkProjekte: 'Projekte ansehen ›',
}

export const ueberMichHeading = { title: 'Über mich.', muted: 'Was mich antreibt.' }

export const ueberMich = [
  'Ich studiere BWL mit Schwerpunkt Wirtschaftsinformatik an der Universität Bayreuth und beschäftige mich nebenbei damit, wie Unternehmen mit ihren Daten und Abläufen arbeiten und wo dabei im Alltag unnötig Zeit verloren geht.',
  'Mich reizt der Schritt vom Problem zur Lösung: einen Ablauf verstehen, die Daten dahinter zusammenführen, das Wiederkehrende automatisieren und am Ende bewerten, was es dem Unternehmen wirklich bringt.',
]

/** Nur noch von den alten Entwurfsseiten genutzt */
export const verfuegbarkeit = [
  { wert: '15 h', label: 'pro Woche im Semester' },
  { wert: '30 h', label: 'pro Woche in der vorlesungsfreien Zeit' },
  { wert: 'Ab sofort', label: 'verfügbar' },
]

export const projekteHeading = {
  title: 'Projekte.',
  muted: 'Fiktive Case Studies aus dem Mittelstand.',
}

export const arbeitsbereicheHeading = {
  title: 'Wie ich arbeite.',
  muted: 'Vom Problem bis zur wirtschaftlichen Bewertung.',
}

export const arbeitsbereiche = [
  {
    nummer: '01',
    titel: 'Analyse',
    text: 'Den Ablauf verstehen: Wer macht was, wo entstehen Aufwand, Fehler und Wartezeiten?',
    tags: ['Prozessanalyse', 'Ist-Zustand'],
  },
  {
    nummer: '02',
    titel: 'Modellierung',
    text: 'Prozess und Daten strukturiert abbilden und festlegen, wie die Lösung aussehen soll.',
    tags: ['BPMN', 'Datenmodell'],
  },
  {
    nummer: '03',
    titel: 'Umsetzung',
    text: 'Die Lösung bauen, mit realistischen Daten testen und schrittweise verbessern.',
    tags: ['Python', 'SQL', 'n8n', 'Power BI'],
  },
  {
    nummer: '04',
    titel: 'Wirtschaftliche Bewertung',
    text: 'Aufwand und Nutzen nachvollziehbar gegenüberstellen, mit offen gelegten Annahmen.',
    tags: ['Aufwand & Nutzen', 'Annahmen'],
  },
]

export const kontakt = {
  titel: 'Kontakt.',
  untertitel: 'Ich freue mich auf Ihre Nachricht.',
  email: 'kontakt@hauke-werner.de',
  telefonAnzeige: '+49 179 4178724',
  telefonLink: 'tel:+491794178724',
}
