<script setup>
import { profile } from '../composables/useProfile'

// Same NOTES object as the original — the season toggle here and "Période" in
// Mon Profil both read/write profile.per, so they stay in sync automatically.
const NOTES = {
  off:
    `<h3>Intersaison</h3><p class="meta">Le plan complet s'applique</p>` +
    `<p>Quatre séances par semaine : deux de force, une de pliométrie, une d'appuis. C'est la période où les gros gains se font, parce que tu peux accepter de la fatigue résiduelle sans que ça coûte un match.</p>` +
    `<p>Place les séances les plus dures en début de semaine, et garde 48 à 72 h entre deux sollicitations de la même qualité.</p>`,
  in:
    `<h3>En saison</h3><p class="meta">Maintenir sans compromettre les matchs</p>` +
    `<p>Deux séances par semaine suffisent à maintenir, à condition de garder l'intensité et de couper le volume. C'est l'inverse de l'intuition : on allège en supprimant des séries, pas en baissant les charges.</p>` +
    `<ul class="tight"><li>Rien de lourd dans les <b>48 h</b> avant un match.</li>` +
    `<li>Pas de pliométrie intense dans les <b>72 h</b> avant un match — le drop jump est le premier à sauter.</li>` +
    `<li>Le lendemain de match : mobilité, isométries légères, rien d'explosif.</li>` +
    `<li>Divise le volume de contacts par deux par rapport au plan : les matchs en fournissent déjà beaucoup.</li>` +
    `<li>Si le calendrier serre, garde le squat lourd en priorité et sacrifie l'accessoire.</li></ul>` +
    `<p>Sur une saison entière, les progressions sont plus lentes. C'est normal et ce n'est pas un échec : l'objectif en saison est de ne rien perdre.</p>`,
}
</script>

<template>
  <div class="toggle">
    <button type="button" :aria-pressed="profile.per === 'off'" @click="profile.per = 'off'">Intersaison</button>
    <button type="button" :aria-pressed="profile.per === 'in'" @click="profile.per = 'in'">En saison</button>
  </div>
  <div class="card" v-html="NOTES[profile.per] || NOTES.off"></div>

  <div class="card">
    <h3>Bloc 1 — Accumulation</h3>
    <p class="meta">Semaines 1 à 4 — construire le socle</p>
    <p>On monte le volume avant l'intensité. L'objectif n'est pas de battre des records mais d'installer la tolérance à la charge : c'est le bloc qui protège les trois mois suivants.</p>
    <table class="grid">
      <thead><tr><th>Sem.</th><th>Squat</th><th>Plyo</th><th>Repère</th></tr></thead>
      <tbody>
        <tr><td>1</td><td>4 × 6 @ 70 %</td><td>40 contacts</td><td>Sauts simples, pas de drop jump</td></tr>
        <tr><td>2</td><td>4 × 6 @ 73 %</td><td>45 contacts</td><td>Bondissements horizontaux ajoutés</td></tr>
        <tr><td>3</td><td>4 × 6 @ 76 %</td><td>50 contacts</td><td>Semaine la plus dure du bloc</td></tr>
        <tr class="deload"><td>4</td><td>3 × 5 @ 70 %</td><td>25 contacts</td><td>Décharge — volume réduit de 40 %</td></tr>
      </tbody>
    </table>
    <h4>Reste du programme</h4>
    <p>Soulevé de terre roumain 3 × 8, split squat bulgare 3 × 8 par jambe, Nordic curl 3 × 4, mollets 4 × 10, isométries 5 × 45 s. Deux séances de force, une de pliométrie, une d'appuis.</p>
  </div>

  <div class="card">
    <h3>Bloc 2 — Intensification</h3>
    <p class="meta">Semaines 5 à 8 — charger lourd, introduire le réactif</p>
    <p>Le volume baisse, l'intensité monte. C'est ici qu'on introduit les drop jumps à ta hauteur optimale et le complex training. Les deux stimulus les plus agressifs du programme arrivent quand ton corps est prêt à les recevoir.</p>
    <table class="grid">
      <thead><tr><th>Sem.</th><th>Squat</th><th>Plyo</th><th>Repère</th></tr></thead>
      <tbody>
        <tr><td>5</td><td>5 × 4 @ 82 %</td><td>55 contacts</td><td>Drop jumps introduits, 3 × 4</td></tr>
        <tr><td>6</td><td>5 × 3 @ 86 %</td><td>60 contacts</td><td>Premier bloc de complex training</td></tr>
        <tr><td>7</td><td>5 × 3 @ 89 %</td><td>65 contacts</td><td>Pic de charge du cycle</td></tr>
        <tr class="deload"><td>8</td><td>3 × 3 @ 75 %</td><td>30 contacts</td><td>Décharge — retest de la détente en fin de semaine</td></tr>
      </tbody>
    </table>
    <h4>Reste du programme</h4>
    <p>Soulevé de terre roumain 4 × 5, split squat bulgare lesté 3 × 6, Nordic curl 4 × 4, hip thrust 4 × 5, isométries maintenues. Le travail excentrique à tempo passe en priorité sur la séance d'appuis.</p>
  </div>

  <div class="card">
    <h3>Bloc 3 — Expression</h3>
    <p class="meta">Semaines 9 à 12 — convertir</p>
    <p>La force est en banque. Ce bloc sert à la rendre disponible dans le dixième de seconde d'un appel. On maintient la charge juste assez pour ne rien perdre, et tout le reste passe sur la vitesse.</p>
    <table class="grid">
      <thead><tr><th>Sem.</th><th>Squat</th><th>Plyo</th><th>Repère</th></tr></thead>
      <tbody>
        <tr><td>9</td><td>3 × 3 @ 85 %</td><td>70 contacts</td><td>Complex training sur les deux séances</td></tr>
        <tr><td>10</td><td>3 × 2 @ 87 %</td><td>75 contacts</td><td>Sauts avec élan, technique d'appel chargée</td></tr>
        <tr><td>11</td><td>3 × 2 @ 87 %</td><td>80 contacts</td><td>Qualité maximale, aucune rep en fatigue</td></tr>
        <tr class="deload"><td>12</td><td>2 × 3 @ 70 %</td><td>20 contacts</td><td>Affûtage puis batterie de tests complète</td></tr>
      </tbody>
    </table>
    <h4>Après le cycle</h4>
    <p>Une à deux semaines allégées, puis on recommence un bloc 1 avec les nouvelles charges. La progression sur la détente se construit sur plusieurs cycles enchaînés, pas sur un seul.</p>
  </div>

  <div class="card">
    <h3>Échauffement</h3>
    <p class="meta">12 à 15 minutes — non négociable avant le lourd et le pliométrique</p>
    <ol class="tight">
      <li><b>Élévation</b> — 3 min de corde à sauter ou vélo, jusqu'à avoir chaud.</li>
      <li><b>Mobilité ciblée</b> — genou au mur pour la cheville, 10 par côté ; position 90/90 pour la hanche, 8 par côté. La cheville est le premier facteur limitant du squat profond.</li>
      <li><b>Activation</b> — pont fessier 10 reps, marche latérale avec élastique 10 pas par côté.</li>
      <li><b>Montée en charge</b> — barre à vide, puis 50 %, 70 %, 85 % de la charge du jour, 3 à 5 reps chacune.</li>
      <li><b>Potentiation</b> — 3 sauts submaximaux juste avant la première série lourde.</li>
    </ol>
  </div>
</template>
