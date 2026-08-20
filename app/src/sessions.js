// Port of SESSIONS from verticale (1).html (lines 1796-1823).
export const SESSIONS = [
  {
    key: 'fa',
    name: 'Force A',
    tag: 'jambes lourd',
    note: 'Le socle. Charges lourdes, séries courtes, repos longs. Adapte le schéma de séries selon le bloc en cours.',
    ex: [
      { n: 'Squat arrière', d: 'selon bloc', s: 5, note: '4×6 en accumulation, 5×3 en intensification, 3×2 en expression.', m: 'squat' },
      { n: 'Soulevé de terre roumain', d: '3-4 × 5-8', s: 4, note: 'Charnière de hanche, genoux bloqués, dos plat.', m: 'rdl' },
      { n: 'Split squat bulgare', d: '3 × 6-8 / jambe', s: 3, note: 'Commence par le côté faible.', m: 'bulgare' },
      { n: 'Mollets debout', d: '4 × 8-10', s: 4, note: 'Tempo lent, amplitude complète.', m: 'mollets' },
      { n: 'Wall sit isométrique', d: '5 × 45 s', s: 5, note: 'Prévention tendon rotulien.', m: 'espagnol' },
    ],
  },
  {
    key: 'fb',
    name: 'Force B',
    tag: 'excentrique',
    note: 'Séance orientée freinage. Celle qui rend les appuis vifs, pas celle qui fait sauter plus haut.',
    ex: [
      { n: 'Squat tempo 4-0-1', d: '4 × 5', s: 4, note: 'Quatre secondes à la descente, charge allégée.', m: 'squat' },
      { n: 'Nordic curl', d: '4 × 4', s: 4, note: 'Freine le plus bas possible.', m: 'nordic' },
      { n: 'Hip thrust', d: '4 × 5', s: 4, note: 'Ligne genoux-épaules en haut, une seconde de serrage.', m: 'hipthrust' },
      { n: 'Arrêt sur deux appuis', d: '6 reps', s: 6, note: 'Angle selon le bloc : 45°, puis 90°, puis réactif.' },
      { n: '505 chronométré', d: '4 / côté', s: 4, note: 'Note aussi ton 15 m pour calculer le déficit.' },
    ],
  },
  {
    key: 'pa',
    name: 'Plyo',
    tag: 'verticale',
    note: 'Compte tes contacts. Qualité avant quantité : dès que la hauteur baisse, la série est finie.',
    ex: [
      { n: 'Squat jump', d: '4 × 5', s: 4, note: 'Départ arrêté, sans lest.', m: 'cmj' },
      { n: 'Saut avec contre-mouvement', d: '4 × 5', s: 4, note: 'Effort maximal, bras engagés.', m: 'cmj' },
      { n: 'Drop jump', d: '4 × 4', s: 4, note: 'À ta hauteur optimale. Bloc 2 et 3 uniquement.', m: 'drop' },
      { n: "Technique d'appel", d: '10 min', s: 2, note: 'Panier bas puis remontée progressive.', m: 'appel' },
    ],
  },
  {
    key: 'pb',
    name: 'Complex',
    tag: 'lourd + explosif',
    note: 'Alternance charge lourde / mouvement explosif. Les 3 min entre les deux ne sont pas négociables.',
    ex: [
      { n: 'Squat lourd 3 reps → 5 sauts', d: '4 blocs', s: 4, note: '3 min entre charge et sauts, 3 min avant le bloc suivant.', m: 'squat' },
      { n: 'Hip thrust → sauts', d: '3 blocs', s: 3, note: 'Même logique : force puis expression.', m: 'hipthrust' },
      { n: 'Sauts à une jambe', d: '3 × 4 / jambe', s: 3, note: 'La plupart des appels au basket sont unipodaux.', m: 'appel' },
      { n: 'Squat espagnol isométrique', d: '5 × 45 s', s: 5, note: 'Fin de séance, entretien du tendon.', m: 'espagnol' },
    ],
  },
]
