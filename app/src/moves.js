import { ref } from 'vue'

// Port of the "Silhouettes" + MOVES system from verticale (1).html (lines 1314-1492).
// Colors are CSS custom properties, so figures stay correct under any theme.
const INK = 'var(--ink)'
const BLUE = 'var(--line)'
const RED = 'var(--sienna)'

function seg(a, b, w, c, o) {
  return `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c || INK}" stroke-width="${w || 5}" stroke-linecap="round"${o ? ` opacity="${o}"` : ''}/>`
}

export function fig(p) {
  let s = `<line x1="4" y1="128" x2="116" y2="128" stroke="${INK}" stroke-width="1.5" opacity=".3"/>`
  if (p.props) s += p.props
  if (p.k2) {
    s += seg(p.hip, p.k2, 4.5, INK, 0.35) + seg(p.k2, p.a2, 4.5, INK, 0.35)
    if (p.t2) s += seg(p.a2, p.t2, 4, INK, 0.35)
  }
  s += seg(p.hip, p.k, 5.5) + seg(p.k, p.a, 5.5)
  if (p.t) s += seg(p.a, p.t, 4.5)
  s += seg(p.n, p.hip, 6)
  if (p.e) s += seg(p.n, p.e, 4.5) + seg(p.e, p.hd, 4.5)
  s += `<circle cx="${p.h[0]}" cy="${p.h[1]}" r="8" fill="${INK}"/>`
  if (p.bar) {
    s +=
      `<line x1="${p.bar[0] - 22}" y1="${p.bar[1]}" x2="${p.bar[0] + 22}" y2="${p.bar[1]}" stroke="${BLUE}" stroke-width="4" stroke-linecap="round"/>` +
      `<rect x="${p.bar[0] - 26}" y="${p.bar[1] - 7}" width="5" height="14" fill="${BLUE}" rx="1"/>` +
      `<rect x="${p.bar[0] + 21}" y="${p.bar[1] - 7}" width="5" height="14" fill="${BLUE}" rx="1"/>`
  }
  if (p.marks) s += p.marks
  return `<svg viewBox="0 0 120 140" role="img" aria-label="silhouette">${s}</svg>`
}

function dot(x, y) {
  return `<circle cx="${x}" cy="${y}" r="4.5" fill="${RED}"/>`
}
function arrow(x1, y1, x2, y2) {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${BLUE}" stroke-width="2.5" stroke-dasharray="4 3"/><circle cx="${x2}" cy="${y2}" r="3" fill="${BLUE}"/>`
}
function bench(x, y, w) {
  return `<rect x="${x}" y="${y}" width="${w}" height="6" fill="${INK}" opacity=".3" rx="1"/>`
}
function wall(x) {
  return `<line x1="${x}" y1="20" x2="${x}" y2="128" stroke="${INK}" stroke-width="3" opacity=".3"/>`
}

// Cross-panel signal: Séance's "Comment faire ?" sets this then navigates to Gestes,
// which opens + scrolls to the matching move on mount (port of the original's openMove(),
// which could reach into the Gestes DOM directly since everything was one page).
export const pendingOpenMove = ref(null)

export const MOVES = [
  {
    id: 'rdl',
    name: 'Soulevé de terre roumain',
    tag: 'ischio-jambiers, fessiers',
    intro:
      "Piège du nom : ce n'est pas un soulevé de terre classique. Le classique part du sol et ressemble à un squat. Le romain part debout et ne descend qu'à mi-tibia. Surtout, les genoux ne bougent quasiment pas — ce sont les hanches qui reculent. C'est une charnière, pas une flexion.",
    frames: [
      { label: 'Départ', p: { h: [54, 24], n: [54, 36], hip: [54, 72], k: [54, 98], a: [54, 124], t: [64, 126], e: [58, 54], hd: [60, 76], bar: [60, 78] } },
      { label: 'Bas', p: { h: [80, 44], n: [70, 52], hip: [38, 70], k: [46, 98], a: [44, 124], t: [54, 126], e: [70, 74], hd: [70, 96], bar: [70, 98], marks: arrow(34, 66, 20, 66) } },
    ],
    steps: [
      'Debout, barre contre le haut des cuisses, mains un peu plus larges que les épaules.',
      'Fléchis très légèrement les genoux — et bloque-les là pour toute la série.',
      "Pousse les fesses loin vers l'arrière, comme pour fermer une portière de voiture avec. Le buste descend en conséquence.",
      'La barre glisse en contact avec la jambe pendant toute la descente.',
      "Tu t'arrêtes quand le dos ne peut plus rester plat — souvent mi-tibia. Étirement franc à l'arrière des cuisses.",
      'Remonte en serrant les fessiers et en poussant les hanches vers l\'avant.',
    ],
    cues: [
      'Le dos forme une ligne droite des épaules aux hanches du début à la fin.',
      "Ce sont les ischios qui freinent, pas le bas du dos. Si tu ne les sens pas, tu plies les genoux.",
      "Plus les hanches partent en arrière, plus le mouvement est juste.",
    ],
    errors: [
      'Plier les genoux et transformer le mouvement en squat.',
      "Laisser la barre s'éloigner des jambes — le bas du dos prend tout.",
      "Arrondir le dos pour aller chercher le sol. L'amplitude se mérite.",
    ],
    start: "Manche à balai vertical le long du dos, trois contacts maintenus : crâne, haut du dos, sacrum. Un contact qui se perd = dos arrondi.",
  },
  {
    id: 'squat',
    name: 'Squat arrière',
    tag: "quadriceps, fessiers — l'exercice central",
    intro: "L'exercice qui pèse le plus lourd dans ta progression de détente, via le rapport force/poids.",
    frames: [
      { label: 'Départ', p: { h: [54, 24], n: [54, 36], hip: [54, 72], k: [54, 98], a: [54, 124], t: [64, 126], e: [46, 46], hd: [42, 38], bar: [54, 38] } },
      {
        label: 'Bas',
        p: {
          h: [58, 46], n: [54, 56], hip: [38, 88], k: [62, 100], a: [52, 124], t: [64, 126], e: [46, 66], hd: [42, 58], bar: [54, 58],
          marks: `<line x1="38" y1="88" x2="62" y2="88" stroke="${BLUE}" stroke-width="2" stroke-dasharray="3 3"/>`,
        },
      },
    ],
    steps: [
      'Barre sur les trapèzes, jamais sur les vertèbres cervicales.',
      'Pieds largeur d\'épaules, pointes légèrement ouvertes.',
      'Inspire, gonfle le ventre, serre les abdos comme avant un coup.',
      'Descends hanches vers l\'arrière et vers le bas, genoux dans la ligne des pieds.',
      'Au moins jusqu\'aux cuisses parallèles au sol.',
      'Remonte en poussant le sol, sans que les fesses partent en premier.',
    ],
    cues: [
      'Genoux poussés vers l\'extérieur pendant toute la descente.',
      'Poids réparti sur tout le pied, talon compris.',
      'Nuque dans l\'alignement du dos.',
    ],
    errors: [
      'Talons qui décollent — mobilité de cheville. Chaussures à talon rigide ou cale.',
      'Genoux qui rentrent à la remontée.',
      'Dos qui s\'arrondit en bas : tu dépasses ta mobilité.',
    ],
    start: 'Si tu reprends après une coupure, deux séances à 60 % pour réinstaller le geste avant de charger.',
  },
  {
    id: 'bulgare',
    name: 'Split squat bulgare',
    tag: 'unilatéral — quadriceps, fessiers',
    intro: "Fente avec pied arrière surélevé. Au basket la plupart des appuis se font sur une jambe : l'unilatéral n'est pas un accessoire.",
    frames: [
      { label: 'Départ', p: { h: [52, 26], n: [52, 38], hip: [52, 74], k: [50, 100], a: [48, 124], t: [58, 126], k2: [70, 92], a2: [86, 104], e: [56, 56], hd: [58, 76], props: bench(78, 104, 34) } },
      {
        label: 'Bas',
        p: {
          h: [52, 38], n: [52, 50], hip: [52, 86], k: [52, 108], a: [48, 124], t: [58, 126], k2: [76, 104], a2: [88, 104], e: [56, 68], hd: [58, 88], props: bench(78, 104, 34),
          marks: `<line x1="52" y1="86" x2="52" y2="108" stroke="${BLUE}" stroke-width="2" stroke-dasharray="3 3"/>`,
        },
      },
    ],
    steps: [
      'Dos à un banc, dessus du pied arrière posé dessus.',
      'Pied avant assez loin pour que le tibia reste presque vertical en bas.',
      "Descends verticalement : le genou arrière plonge, il ne part pas vers l'avant.",
      'Cuisse avant parallèle au sol, puis remontée par le talon avant.',
    ],
    cues: [
      'Buste légèrement penché en avant : normal, et ça soulage le genou.',
      "Tout le travail sur la jambe avant, l'arrière ne sert qu'à l'équilibre.",
      'Commence par ton côté faible, même nombre de reps des deux côtés.',
    ],
    errors: [
      'Pied avant trop près du banc : le genou dépasse loin, le tendon rotulien prend tout.',
      'Pousser sur la jambe arrière pour remonter.',
      'Bascule latérale du buste : bassin instable, allège.',
    ],
    start: "Charge en haltères plutôt qu'à la barre : l'équilibre est meilleur et le gainage travaille.",
  },
  {
    id: 'nordic',
    name: 'Nordic curl',
    tag: 'ischio-jambiers excentriques — le freinage',
    intro: "À genoux, chevilles bloquées, tu tombes vers l'avant le plus lentement possible. L'exercice le plus direct pour la capacité de freinage, celle qui te rend vif en changement de direction.",
    frames: [
      { label: 'Départ', p: { h: [54, 30], n: [54, 42], hip: [54, 78], k: [54, 104], a: [74, 116], t: [84, 118], e: [46, 58], hd: [42, 70], props: `<rect x="70" y="108" width="26" height="7" fill="${INK}" opacity=".3" rx="2"/>` } },
      { label: 'Descente', p: { h: [26, 58], n: [36, 62], hip: [58, 80], k: [56, 104], a: [76, 116], t: [86, 118], e: [30, 76], hd: [26, 88], props: `<rect x="72" y="108" width="26" height="7" fill="${INK}" opacity=".3" rx="2"/>`, marks: arrow(30, 50, 14, 50) } },
    ],
    steps: [
      'À genoux, chevilles bloquées par un partenaire ou sous une barre lestée.',
      'Corps aligné des genoux aux épaules, fessiers serrés.',
      "Descends vers l'avant le plus lentement possible en résistant.",
      'Amortis avec les mains en fin de course et repousse-toi pour revenir.',
    ],
    cues: [
      "L'objectif est de gagner des degrés de contrôle chaque semaine, pas des répétitions.",
      'Hanches ouvertes, aucune pliure au bassin.',
      'Quatre répétitions propres valent mieux que dix approximatives.',
    ],
    errors: ['Plier aux hanches pour tricher.', 'Se laisser tomber au lieu de freiner.', 'En faire trop d\'un coup : les courbatures d\'ischios sont mémorables.'],
    start: 'Élastique accroché en hauteur pour assister, ou banc placé devant pour réduire l\'amplitude.',
  },
  {
    id: 'espagnol',
    name: 'Squat espagnol & wall sit',
    tag: 'isométrie — santé du tendon',
    intro: 'Deux positions tenues. Assurance contre la tendinopathie rotulienne, et souvent antalgiques quand la douleur est déjà là.',
    frames: [
      { label: 'Wall sit', p: { h: [46, 44], n: [46, 56], hip: [46, 86], k: [76, 86], a: [76, 124], t: [86, 126], e: [54, 70], hd: [64, 80], props: wall(34) } },
      {
        label: 'Squat espagnol',
        p: {
          h: [54, 40], n: [54, 52], hip: [52, 84], k: [56, 104], a: [54, 124], t: [64, 126], e: [62, 66], hd: [70, 76],
          props: `<line x1="56" y1="104" x2="104" y2="104" stroke="${RED}" stroke-width="3"/><line x1="102" y1="94" x2="102" y2="114" stroke="${INK}" stroke-width="3" opacity=".3"/>`,
        },
      },
    ],
    steps: [
      'Wall sit : dos au mur, glisse jusqu\'aux cuisses parallèles, genoux à 90°.',
      'Squat espagnol : gros élastique derrière les genoux, accroché à un point fixe bas. Il te tire en arrière, ce qui garde les tibias verticaux et le buste droit.',
      'Dans les deux cas : 5 × 45 s, 1 à 2 min de récupération.',
    ],
    cues: [
      'Contracte volontairement les cuisses au lieu de subir la position.',
      "Le squat espagnol charge le tendon en épargnant l'articulation : à privilégier si tu as mal.",
      'En fin de séance de force, ou en séance autonome les jours de repos.',
    ],
    errors: ['Descendre trop bas et ne tenir que 15 s.', 'Retenir sa respiration.'],
    start: 'Si 45 s sont hors de portée, commence à 25 et ajoute 5 s par semaine.',
  },
  {
    id: 'hipthrust',
    name: 'Hip thrust',
    tag: 'fessiers — extension de hanche',
    intro: "Épaules sur un banc, barre sur les hanches, tu montes le bassin. L'exercice qui charge le plus directement les fessiers, moteurs de l'extension de hanche à l'appel.",
    frames: [
      { label: 'Bas', p: { h: [34, 62], n: [42, 66], hip: [68, 92], k: [86, 80], a: [86, 118], t: [96, 120], e: [44, 80], hd: [56, 86], props: bench(20, 68, 32), bar: [68, 86] } },
      {
        label: 'Haut',
        p: {
          h: [32, 60], n: [42, 66], hip: [70, 72], k: [88, 78], a: [88, 118], t: [98, 120], e: [46, 76], hd: [58, 74], props: bench(20, 68, 32), bar: [70, 66],
          marks: `<line x1="42" y1="66" x2="70" y2="72" stroke="${BLUE}" stroke-width="2" stroke-dasharray="3 3"/>`,
        },
      },
    ],
    steps: [
      'Haut du dos contre le bord du banc, barre sur le pli des hanches avec une mousse.',
      'Pieds à plat, tibias verticaux quand tu es en haut.',
      'Monte jusqu\'à la ligne genoux-épaules.',
      'Serre une seconde en haut, redescends sans poser complètement.',
    ],
    cues: [
      "Menton légèrement rentré, côtes basses : c'est la hanche qui monte, pas le dos qui se cambre.",
      'Si tu sens le bas du dos plutôt que les fessiers, tu montes trop haut.',
    ],
    errors: ['Hyperextension lombaire en haut.', 'Pieds trop loin : les ischios prennent le relais.'],
    start: 'La progression en charge est rapide sur cet exercice, ne traîne pas sur les charges légères.',
  },
  {
    id: 'mollets',
    name: 'Mollets debout, genou tendu',
    tag: "triceps sural, tendon d'Achille",
    intro: "Souvent négligé alors que le complexe mollet-Achille restitue une part importante de l'énergie élastique à l'impulsion. Genou tendu, on cible le gastrocnémien, celui qui travaille dans le saut.",
    frames: [
      { label: 'Bas', p: { h: [54, 24], n: [54, 36], hip: [54, 72], k: [54, 98], a: [54, 120], t: [66, 126], e: [60, 54], hd: [62, 74], props: `<rect x="40" y="120" width="34" height="8" fill="${INK}" opacity=".25" rx="1"/>`, marks: dot(54, 124) } },
      { label: 'Haut', p: { h: [54, 14], n: [54, 26], hip: [54, 62], k: [54, 88], a: [54, 110], t: [66, 122], e: [60, 44], hd: [62, 64], props: `<rect x="40" y="120" width="34" height="8" fill="${INK}" opacity=".25" rx="1"/>`, marks: arrow(78, 110, 78, 92) } },
    ],
    steps: [
      'Pointes sur une marche, talons dans le vide.',
      "Descends le talon lentement jusqu'à l'étirement complet.",
      "Monte le plus haut possible, temps d'arrêt en haut.",
      'Tempo lent : la descente compte autant que la montée.',
    ],
    cues: ['Jambe tendue, sinon tu changes de muscle cible.', 'Le gain vient surtout du bas de la descente.'],
    errors: ['Rebondir en bas.', 'Amplitude tronquée.'],
    start: 'Sur une jambe au poids de corps, c\'est déjà exigeant. Haltère quand 4 × 10 passent facilement.',
  },
  {
    id: 'cmj',
    name: 'Squat jump & saut avec contre-mouvement',
    tag: 'pliométrie verticale',
    intro:
      "Deux sauts qui se ressemblent mais ne mesurent pas la même chose. Le squat jump part d'une position basse tenue : il isole la force concentrique pure. Le contre-mouvement enchaîne sans pause et exploite l'élasticité. L'écart entre les deux est un diagnostic — voir l'onglet Profil.",
    frames: [
      { label: 'Armé', p: { h: [56, 48], n: [54, 58], hip: [40, 86], k: [62, 100], a: [52, 124], t: [64, 126], e: [42, 74], hd: [30, 84] } },
      { label: 'Extension', p: { h: [54, 18], n: [54, 30], hip: [54, 66], k: [54, 94], a: [54, 116], t: [64, 124], e: [52, 12], hd: [52, -2], marks: arrow(80, 80, 80, 40) } },
    ],
    steps: [
      'Squat jump : descends à mi-hauteur, tiens 2 s immobile, explose sans te réarmer.',
      'Contre-mouvement : depuis debout, descente rapide et remontée immédiate, aucune pause en bas.',
      "Bras engagés : ils descendent avec toi et se projettent vers le haut à l'impulsion.",
      "Réception souple, genoux qui absorbent, dans l'axe des pieds.",
    ],
    cues: [
      "Effort maximal à chaque rep. Ce n'est pas du cardio.",
      "Dès que la hauteur baisse, la série est finie même s'il reste des reps au programme.",
      'Sans lest : aucun bénéfice démontré à ajouter du poids sur les sauts pliométriques.',
    ],
    errors: ['Enchaîner sans récupération et transformer la séance en conditionnement.', 'Réception raide, jambes tendues.'],
    start: '45 à 60 s entre les séries. La fatigue à éviter est nerveuse, pas métabolique.',
  },
  {
    id: 'drop',
    name: 'Drop jump',
    tag: 'force réactive — temps de contact',
    intro:
      "Tu descends d'une boîte, tu touches, tu ressautes immédiatement. Ce qui compte n'est pas la hauteur de la boîte mais la brièveté du contact. En dessous de 250 ms on est dans le cycle étirement-détente rapide ; au-dessus, l'exercice n'entraîne plus la qualité visée.",
    frames: [
      {
        label: 'Chute',
        p: {
          h: [54, 30], n: [54, 42], hip: [54, 74], k: [54, 98], a: [54, 118], t: [64, 120], e: [48, 60], hd: [44, 78],
          props: `<rect x="26" y="120" width="30" height="8" fill="${INK}" opacity=".25" rx="1"/><line x1="88" y1="46" x2="88" y2="78" stroke="${BLUE}" stroke-width="2.5" stroke-dasharray="4 3"/><polygon points="88,84 83,74 93,74" fill="${BLUE}"/>`,
        },
      },
      {
        label: 'Rebond',
        p: {
          h: [54, 22], n: [54, 34], hip: [54, 68], k: [54, 94], a: [54, 114], t: [64, 122], e: [52, 16], hd: [52, 2],
          marks: `<text x="14" y="24" font-family="ui-monospace,Menlo,monospace" font-size="11" font-weight="700" fill="${BLUE}">&lt; 250 ms</text>`,
        },
      },
    ],
    steps: [
      'Pars de ta hauteur optimale, déterminée par le profilage (onglet Profil).',
      'Ne saute pas de la boîte : avance le pied et laisse-toi tomber.',
      'Réception sur l\'avant du pied, et tu ressautes le plus vite possible.',
      '4 × 4, récupération complète, en début de séance.',
    ],
    cues: [
      "Si tu t'écrases en bas, la boîte est trop haute. Descends-la.",
      'Boîte plus basse avec contact court vaut infiniment mieux que l\'inverse.',
      'Ta hauteur optimale évolue : reprofile à chaque fin de cycle.',
    ],
    errors: ["Choisir la boîte à l'ego.", "Faire des drop jumps avec un genou douloureux : c'est l'exercice qui charge le plus le tendon."],
    start: 'À introduire seulement au bloc 2, après quatre semaines de sauts simples.',
  },
  {
    id: 'appel',
    name: 'Appel une jambe ou deux jambes',
    tag: 'technique de saut',
    intro: "L'appel à une jambe se prend en pleine course et donne plus de hauteur et de fluidité ; l'appel à deux jambes est plus stable et plus puissant. La plupart des joueurs sont nettement meilleurs dans l'un des deux.",
    frames: [
      { label: 'Une jambe', p: { h: [50, 22], n: [50, 34], hip: [52, 70], k: [46, 96], a: [42, 122], t: [32, 124], k2: [76, 84], a2: [92, 96], e: [48, 14], hd: [46, 0] } },
      { label: 'Deux jambes', p: { h: [54, 26], n: [54, 38], hip: [52, 74], k: [58, 98], a: [52, 122], t: [62, 124], k2: [60, 98], a2: [54, 122], e: [46, 20], hd: [42, 6] } },
    ],
    steps: [
      "Une jambe : avant-dernier appui long qui freine et convertit la vitesse, dernier appui rapide, genou libre projeté vers le haut.",
      'Deux jambes : les deux pieds arrivent quasi simultanément, buste plus redressé, bras armés en arrière puis lancés.',
      "L'avant-dernier appui fonctionne comme un demi-drop jump : c'est là que se joue la conversion.",
    ],
    cues: [
      'Travaille sur un panier réglé bas puis remonte progressivement.',
      'Deux séances par semaine, 48 à 72 h d\'écart.',
      'Filme-toi de profil. Tu verras des choses que tu ne sens pas.',
    ],
    errors: [
      'Trop d\'élan : au-delà d\'une certaine vitesse tu ne la convertis plus vers le haut.',
      "Négliger l'appel sur lequel tu es moins à l'aise alors qu'en match les deux servent.",
    ],
    start: 'Le dunk sollicite fortement chevilles et genoux à la réception. Échauffement long, progression par étapes.',
  },
]
