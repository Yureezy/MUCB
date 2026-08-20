<script setup>
import { ref, watch } from 'vue'

// Pure calculator, not persisted — matches the original (no store()/profileKey() here).
const sj = ref(40)
const cmj = ref(45)
const cmja = ref(52)
const djh = ref(38)
const djt = ref(220)

function fr(n, d) {
  return n.toFixed(d).replace('.', ',')
}

const eurVal = ref('')
const eurPct = ref(2)
const eurHtml = ref('')
const eurWarn = ref(false)
const rsiVal = ref('')
const rsiPct = ref(2)
const rsiHtml = ref('')
const rsiWarn = ref(false)
const armVal = ref('')
const armPct = ref(2)
const armHtml = ref('')
const armWarn = ref(false)

function update() {
  const sjv = parseFloat(sj.value) || 0
  const cmjv = parseFloat(cmj.value) || 0
  const cmjav = parseFloat(cmja.value) || 0
  const djhv = parseFloat(djh.value) || 0
  const djtv = parseFloat(djt.value) || 0

  // ratio élastique = CMJ / SJ
  if (sjv > 0 && cmjv > 0) {
    const eur = cmjv / sjv
    eurVal.value = fr(eur, 2)
    eurPct.value = Math.max(2, Math.min(100, ((eur - 1) / 0.25) * 100))
    if (eur < 1.05) {
      eurWarn.value = true
      eurHtml.value = `<b>Élasticité sous-exploitée.</b> Tu produis de la force mais tu ne récupères presque rien du contre-mouvement. Priorité au travail pliométrique et aux rebonds, pas à la charge.`
    } else if (eur <= 1.15) {
      eurWarn.value = false
      eurHtml.value = `<b>Dans la norme.</b> Ton cycle étirement-détente lent fonctionne correctement. Le verrou est ailleurs : regarde la force relative et la réactivité.`
    } else {
      eurWarn.value = false
      eurHtml.value = `<b>Très élastique.</b> Tu tires beaucoup du contre-mouvement, ce qui masque souvent un moteur perfectible. Charge la force maximale, tu as de la marge à convertir.`
    }
  }

  // RSI = hauteur (m) / temps de contact (s)
  if (djhv > 0 && djtv > 0) {
    const rsi = djhv / 100 / (djtv / 1000)
    rsiVal.value = fr(rsi, 2)
    rsiPct.value = Math.max(2, Math.min(100, (rsi / 3.5) * 100))
    if (djtv > 250) {
      rsiWarn.value = true
      rsiHtml.value = `<b>Contact trop long (${Math.round(djtv)} ms).</b> Au-delà de 250 ms tu n'es plus dans le cycle rapide : cette boîte est trop haute pour toi aujourd'hui. Redescends jusqu'à repasser sous ce seuil.`
    } else if (rsi < 1.5) {
      rsiWarn.value = true
      rsiHtml.value = `<b>Réactivité à construire.</b> En dessous de 1,5, les drop jumps hauts sont contre-productifs. Reconstruis avec des rebonds courts, des sauts à la corde et des boîtes basses avant de charger le réactif.`
    } else if (rsi < 2.5) {
      rsiWarn.value = false
      rsiHtml.value = `<b>Correct.</b> Zone intermédiaire. Le travail réactif est productif pour toi : c'est là qu'il y a des centimètres à prendre.`
    } else {
      rsiWarn.value = false
      rsiHtml.value = `<b>Excellent.</b> Au-dessus de 2,5, ta réactivité n'est plus le facteur limitant. Cherche ailleurs — force maximale ou technique d'appel.`
    }
  }

  // apport des bras
  if (cmjv > 0 && cmjav > 0) {
    const gain = ((cmjav - cmjv) / cmjv) * 100
    armVal.value = Math.round(gain) + ' %'
    armPct.value = Math.max(2, Math.min(100, (gain / 20) * 100))
    if (gain < 8) {
      armWarn.value = true
      armHtml.value = `<b>Bras sous-utilisés.</b> Un balancier bien coordonné apporte typiquement autour de 10 %. Sous 8 %, il y a des centimètres gratuits à récupérer en technique, sans aucun travail physique supplémentaire.`
    } else if (gain <= 16) {
      armWarn.value = false
      armHtml.value = `<b>Coordination correcte.</b> Ton balancier fait son travail. Continue à l'entretenir sur les sauts avec élan.`
    } else {
      armWarn.value = false
      armHtml.value = `<b>Excellent balancier.</b> Tu exploites très bien tes bras. Attention à ne pas compenser un déficit de jambes par la technique — croise avec ta force relative.`
    }
  }
}
update()
watch([sj, cmj, cmja, djh, djt], update)
</script>

<template>
  <div class="card">
    <h3>Où est ton verrou</h3>
    <p class="meta">Profil force-vitesse</p>
    <p>Deux athlètes avec la même détente peuvent avoir besoin de l'inverse l'un de l'autre. Ces trois mesures te disent laquelle de tes qualités bloque : la force pure, l'élasticité lente, ou la réactivité rapide.</p>
    <p>Il te faut une appli de mesure de saut ou une caméra à 240 images par seconde — ton téléphone en ralenti fait l'affaire.</p>
    <div class="fields">
      <div class="field">
        <label for="sj">Squat jump</label>
        <input id="sj" v-model="sj" type="number" inputmode="decimal" min="5" max="120" />
      </div>
      <div class="field">
        <label for="cmj">CMJ</label>
        <input id="cmj" v-model="cmj" type="number" inputmode="decimal" min="5" max="120" />
      </div>
    </div>
    <div class="fields">
      <div class="field">
        <label for="cmja">CMJ bras libres</label>
        <input id="cmja" v-model="cmja" type="number" inputmode="decimal" min="5" max="130" />
      </div>
      <div class="field">
        <label for="djh">Drop jump (cm)</label>
        <input id="djh" v-model="djh" type="number" inputmode="decimal" min="5" max="120" />
      </div>
      <div class="field">
        <label for="djt">Contact (ms)</label>
        <input id="djt" v-model="djt" type="number" inputmode="numeric" min="80" max="600" />
      </div>
    </div>

    <div class="diag" :class="{ warn: eurWarn }">
      <div class="diag-head"><span class="diag-name">Ratio élastique</span><span class="diag-val">{{ eurVal }}</span></div>
      <div class="diag-bar"><i :style="{ width: eurPct + '%' }"></i></div>
      <div class="diag-zones"><span>1,00</span><span>1,10</span><span>1,25</span></div>
      <p v-html="eurHtml"></p>
    </div>

    <div class="diag" :class="{ warn: rsiWarn }">
      <div class="diag-head"><span class="diag-name">Indice de réactivité</span><span class="diag-val">{{ rsiVal }}</span></div>
      <div class="diag-bar"><i :style="{ width: rsiPct + '%' }"></i></div>
      <div class="diag-zones"><span>0,5</span><span>1,5</span><span>2,5</span><span>3,5</span></div>
      <p v-html="rsiHtml"></p>
    </div>

    <div class="diag" :class="{ warn: armWarn }">
      <div class="diag-head"><span class="diag-name">Apport des bras</span><span class="diag-val">{{ armVal }}</span></div>
      <div class="diag-bar"><i :style="{ width: armPct + '%' }"></i></div>
      <div class="diag-zones"><span>0 %</span><span>10 %</span><span>20 %</span></div>
      <p v-html="armHtml"></p>
    </div>
  </div>

  <div class="card">
    <h3>Trouver ta hauteur de boîte</h3>
    <p class="meta">Profilage drop jump — à faire une fois</p>
    <p>La hauteur optimale de drop jump n'est pas une valeur standard, c'est une valeur personnelle. Elle se trouve en testant, et elle change quand tu progresses.</p>
    <ol class="tight">
      <li>Filme-toi de profil en ralenti. Teste 20, 30, 40, 50 et 60 cm, deux essais chacun, récupération complète.</li>
      <li>Pour chaque essai, compte les images où tes pieds touchent le sol. Divise par 240 : c'est ton temps de contact en secondes.</li>
      <li>Calcule l'indice pour chaque hauteur avec le champ ci-dessus : hauteur de saut divisée par temps de contact.</li>
      <li>Ta hauteur optimale est celle où l'indice est le plus élevé — pas la plus haute que tu supportes.</li>
    </ol>
    <p style="margin-top: 12px">Deux signaux d'arrêt : si l'indice baisse quand tu montes la boîte, ou si le temps de contact dépasse 250 millisecondes, tu es au-dessus de tes capacités réactives. Redescends.</p>
  </div>

  <div class="card">
    <h3>Lire les trois mesures ensemble</h3>
    <p class="meta">Ce que ça change dans la programmation</p>
    <p>Ces qualités sont largement indépendantes : un athlète fort n'est pas forcément réactif, et un athlète réactif n'est pas forcément puissant. C'est précisément pour ça que le test a un intérêt.</p>
    <ul class="tight">
      <li><b>Force relative basse + ratio élastique haut</b> : ton élasticité compense un moteur faible. Charge le squat, tu as le plus à gagner là.</li>
      <li><b>Force relative haute + ratio élastique bas</b> : tu produis de la force mais tu ne sais pas l'exploiter vite. Priorité au travail réactif et au complex training.</li>
      <li><b>Réactivité basse</b> : quelle que soit ta force, les drop jumps hauts sont contre-productifs. Reconstruis d'abord avec des rebonds courts et des boîtes basses.</li>
      <li><b>Tout est correct mais la détente stagne</b> : regarde la technique d'appel et l'apport des bras, pas la salle.</li>
    </ul>
  </div>
</template>
