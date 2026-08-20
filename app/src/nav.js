export const NAV = [
  { id: 'home', label: 'Accueil' },
  {
    id: 'phys',
    label: 'Physique',
    children: [
      { id: 'moi', label: 'Mon profil' },
      { id: 'profil', label: 'Force-vitesse' },
      { id: 'plan', label: 'Plan 12 semaines' },
      { id: 'seance', label: 'Séance du jour' },
      { id: 'gestes', label: 'Gestes expliqués' },
      { id: 'chrono', label: 'Chrono' },
      { id: 'appuis', label: 'Appuis' },
    ],
  },
  {
    id: 'bask',
    label: 'Basket',
    children: [
      { id: 'tir', label: 'Le tir' },
      { id: 'dribble', label: 'Le dribble' },
      { id: 'passe', label: 'La passe' },
      { id: 'ecrans', label: 'Les écrans' },
      { id: 'defense', label: 'La défense' },
      { id: 'rebond', label: 'Le rebond' },
    ],
  },
  {
    id: 'sante',
    label: 'Santé',
    children: [
      { id: 'corps', label: 'Corps & récupération' },
      { id: 'genou', label: 'Genou' },
      { id: 'tests', label: 'Tests' },
    ],
  },
  { id: 'debut', label: 'Débuter' },
]

export const FLAT_TABS = NAV.flatMap((entry) => (entry.children ? entry.children : [entry]))

export function labelFor(id) {
  const tab = FLAT_TABS.find((t) => t.id === id)
  return tab ? tab.label : id
}
