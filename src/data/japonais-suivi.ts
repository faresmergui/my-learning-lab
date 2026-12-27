// Japanese progress tracker, shown on /japonais/suivi/.
// Mimir (Fares's learning coach) updates this file after each session, so
// Fares has nothing to enter. Levels go from 0 (not started) to 5 (at ease).
// To log something: tick a "Je sais dire" line (done: 'YYYY-MM-DD'), move a gap
// to `resolved`, add a session or a monthly recording at the top of its list.

export interface Skill { id: string; title: string; level: number; now: string; next: string }
export interface Phrase { jp: string; fr: string; theme: string; done?: string }
export interface Gap { text: string; since: string; resolved?: string }
export interface Session { date: string; kind: string; summary: string }
export interface Recording { month: string; topic: string; note: string }

export const updated = '2026-12-27';

export const goal =
  'Comprendre et parler japonais pour de vrai, au-delà du voyage : suivre une conversation simple et y répondre sans préparer.';

export const routine = {
  daily: ['Bunpo (grammaire)', '10 min d’écoute en japonais simple', '5 min de shadowing à voix haute'],
  weekly: ['Une conversation avec Mimir sur ma vie (travail, sport, week-end, goûts)'],
  monthly: ['1 minute enregistrée de moi en japonais, toujours sur le même sujet'],
};

export const skills: Skill[] = [
  { id: 'ecoute', title: 'Écoute', level: 0, now: 'Pas encore travaillée de façon régulière.',
    next: 'Suivre une vidéo pour débutants de 5 min en comprenant l’idée générale.' },
  { id: 'oral', title: 'Oral', level: 1, now: 'Scène konbini réussie avec appui (14 nov.) ; pas encore de phrases sur soi.',
    next: 'Se présenter en 5 phrases sans support.' },
  { id: 'grammaire', title: 'Grammaire', level: 2, now: 'Particules de base, ます / ません solides (diagnostic du 14 nov.).',
    next: 'Passé négatif ませんでした et comparaison より sans hésiter.' },
  { id: 'vocabulaire', title: 'Vocabulaire', level: 1, now: 'Mots du quotidien et du konbini ; compteurs fragiles.',
    next: '300 mots courants, compteurs ひとつ / ふたつ / みっつ.' },
  { id: 'kanji', title: 'Kanji', level: 1, now: 'Kana acquis, quelques kanji.',
    next: 'Les 100 kanji du N5.' },
];

export const phrases: Phrase[] = [
  { jp: 'すみません', fr: 'Excusez-moi (pour aborder quelqu’un)', theme: 'Base', done: '2026-11-14' },
  { jp: 'カードで おねがいします', fr: 'Par carte, s’il vous plaît', theme: 'Courses', done: '2026-11-14' },
  { jp: 'ふくろは いりません', fr: 'Je n’ai pas besoin de sac', theme: 'Courses', done: '2026-11-14' },
  { jp: 'はじめまして。ファレスです', fr: 'Enchanté, je suis Fares', theme: 'Se présenter' },
  { jp: 'フランスの リヨンに すんでいます', fr: 'J’habite à Lyon, en France', theme: 'Se présenter' },
  { jp: 'エンジニアです', fr: 'Je suis ingénieur', theme: 'Se présenter' },
  { jp: 'バドミントンが すきです', fr: 'J’aime le badminton', theme: 'Parler de soi' },
  { jp: 'しゅうまつに なにを しますか', fr: 'Que faites-vous le week-end ?', theme: 'Discuter' },
  { jp: 'もう いちど おねがいします', fr: 'Encore une fois, s’il vous plaît', theme: 'Survivre' },
  { jp: 'ゆっくり おねがいします', fr: 'Plus lentement, s’il vous plaît', theme: 'Survivre' },
  { jp: 'すこし わかります', fr: 'Je comprends un peu', theme: 'Survivre' },
  { jp: 'これは いくらですか', fr: 'Combien ça coûte ?', theme: 'Courses' },
];

export const gaps: Gap[] = [
  { text: 'Compréhension orale : jamais travaillée en continu', since: '2026-12-27' },
  { text: 'Parler spontanément de soi (présentation, goûts, journée)', since: '2026-12-27' },
  { text: 'いくら (demander un prix)', since: '2026-11-14' },
  { text: 'この / その / あの devant un nom', since: '2026-11-14' },
  { text: 'Compteurs ひとつ, ふたつ, みっつ', since: '2026-11-14' },
  { text: 'Passé négatif ませんでした', since: '2026-11-14' },
  { text: 'Comparaison より', since: '2026-11-14' },
  { text: 'Petit っ à l’oral et à l’écrit (みっつ)', since: '2026-11-14' },
];

export const sessions: Session[] = [
  { date: '2026-12-27', kind: 'Bilan', summary: 'Nouvel objectif : comprendre et parler, pas seulement voyager. Routine refaite, oral et écoute ajoutés à Bunpo.' },
  { date: '2026-11-14', kind: 'Scène', summary: 'Konbini joué et réussi : あたためますか, ふくろ, paiement par carte, directions.' },
  { date: '2026-11-14', kind: 'Diagnostic', summary: 'Environ N5 débutant. Particules et ます solides ; trous notés dans « Ce qu’il vous manque ».' },
];

export const recordings: Recording[] = [];
