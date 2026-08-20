<script setup>
import { corpsHeadText, corpsGainText, corpsProtText } from '../composables/useProfile'
</script>

<template>
  <div class="card">
    <h3>Faut-il prendre du poids</h3>
    <p class="meta">{{ corpsHeadText }}</p>
    <p>Tu es léger pour ta taille, et la tentation est de vouloir « prendre de la masse ». La bonne question n'est pas là. Ce qui détermine ta détente, c'est le rapport entre la force que tu produis et le poids que tu dois accélérer. Prendre 5 kg n'aide que si ta force monte plus vite que ces 5 kg. Sinon tu viens de t'ajouter du lest.</p>
    <p>Les jumpers d'élite ne sont pas légers, ils sont massifs — mais leur rapport force/poids est exceptionnel. C'est le rapport qui est la cible, pas la balance dans un sens ou dans l'autre.</p>
    <h4>La règle de décision</h4>
    <ul class="tight">
      <li>Si ton ratio squat/poids est <b>sous 1,3</b> : prends du poids, mais lentement, en surveillant que le ratio monte quand même.</li>
      <li>Si ton ratio est <b>au-dessus de 1,5</b> : la prise de masse peut aider à franchir un plafond de force, mais ce n'est plus prioritaire.</li>
      <li>Dans tous les cas : si après six semaines ton ratio a baissé, la prise de poids était trop rapide. Tu stabilises.</li>
    </ul>
    <h4>Le rythme qui marche</h4>
    <ul class="tight">
      <li><b>0,25 à 0,5 % du poids de corps par semaine</b> au maximum, <span>{{ corpsGainText }}</span>. Plus vite, c'est surtout du gras.</li>
      <li><b>1,6 à 2,2 g de protéines par kilo</b>, <span>{{ corpsProtText }}</span>. C'est le levier le plus fiable.</li>
      <li>Surplus calorique modéré, de l'ordre de 200 à 300 kcal par jour. Un gros surplus n'accélère pas le muscle, il accélère le reste.</li>
      <li>Pèse-toi dans les mêmes conditions et regarde la moyenne sur la semaine, jamais un chiffre isolé.</li>
    </ul>
    <p style="margin-top: 12px">Et retest ton ratio toutes les quatre semaines. C'est lui l'arbitre, pas le miroir.</p>
  </div>
  <div class="card">
    <h3>Récupération</h3>
    <p class="meta">Le facteur que personne ne programme</p>
    <ul class="tight">
      <li><b>Sommeil</b> — c'est le levier de récupération le plus puissant et le moins cher. En dessous de sept heures régulières, une partie de ton programme est gaspillée.</li>
      <li><b>48 à 72 h</b> entre deux séances qui sollicitent la même qualité. Deux séances de pliométrie lourde à un jour d'intervalle, c'est une blessure programmée.</li>
      <li><b>Signaux de surcharge</b> — détente en baisse au test du jour, temps de contact qui s'allonge, sommeil dégradé, motivation en berne. Deux signaux ensemble : tu allèges une semaine.</li>
      <li>Un test de saut rapide en début de séance est un bon indicateur de fraîcheur nerveuse : si tu es à plus de 10 % sous ta référence, la séance lourde du jour n'aura pas le rendement prévu.</li>
    </ul>
  </div>
</template>
