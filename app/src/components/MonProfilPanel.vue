<script setup>
import {
  profile,
  saved,
  ratio,
  ratioText,
  fillPct,
  targetText,
  phaseHtml,
  objSq15,
  objSq20,
  objProt,
  objGain,
  objCont,
  objReach,
  reachSrc,
  objAtt,
  objRim,
  objDunk,
  dunkTxtHtml,
} from '../composables/useProfile'
</script>

<template>
  <div class="card">
    <h3>Mes mesures</h3>
    <p class="meta">Saisi une fois, conservé sur cet appareil</p>
    <div class="fields">
      <div class="field">
        <label for="pname">Prénom</label>
        <input id="pname" v-model="profile.pname" type="text" placeholder="—" style="font-size: 16px" />
      </div>
      <div class="field">
        <label for="ph">Taille (cm)</label>
        <input id="ph" v-model="profile.ph" type="number" inputmode="decimal" placeholder="188" min="120" max="240" />
      </div>
    </div>
    <div class="fields">
      <div class="field">
        <label for="bw">Poids (kg)</label>
        <input id="bw" v-model="profile.bw" type="number" inputmode="decimal" placeholder="75" min="30" max="200" />
      </div>
      <div class="field">
        <label for="sq">Squat 1RM (kg)</label>
        <input id="sq" v-model="profile.sq" type="number" inputmode="decimal" placeholder="80" min="0" max="400" />
      </div>
    </div>
    <div class="fields">
      <div class="field">
        <label for="reach">Allonge debout (cm)</label>
        <input id="reach" v-model="profile.reach" type="number" inputmode="decimal" placeholder="estimée" min="150" max="300" />
      </div>
      <div class="field">
        <label for="vert">Détente avec élan (cm)</label>
        <input id="vert" v-model="profile.vert" type="number" inputmode="decimal" placeholder="60" min="10" max="130" />
      </div>
    </div>
    <p style="font-size: 12.5px; color: var(--ink-soft); margin: 0 0 14px">
      Allonge debout : bras levé, pieds au sol, du sol au bout des doigts. Laisse vide et elle sera estimée à partir
      de ta taille — mais mesure-la, l'estimation se trompe facilement de plusieurs centimètres.
    </p>
    <div class="fields">
      <div class="field">
        <label for="lvl">Niveau</label>
        <select id="lvl" v-model="profile.lvl">
          <option value="deb">Débutant en musculation</option>
          <option value="int">Confirmé</option>
          <option value="adv">Compétiteur / semi-pro</option>
        </select>
      </div>
    </div>
    <div class="fields">
      <div class="field">
        <label for="per">Période</label>
        <select id="per" v-model="profile.per">
          <option value="off">Intersaison</option>
          <option value="in">En saison</option>
        </select>
      </div>
    </div>
    <div class="saved" :data-on="saved ? '' : null">Enregistré</div>
  </div>

  <div class="hero">
    <h2>Ta force relative</h2>
    <p class="why">C'est le rapport squat / poids de corps qui prédit la détente, pas la charge brute.</p>
    <div class="scale">
      <div class="scale-track"><div class="scale-fill" :style="{ width: fillPct + '%' }"></div></div>
      <div class="scale-goal" style="left: 66.7%"><span>objectif 1,5×</span></div>
      <div class="ticks"><span>0,5×</span><span>1,0×</span><span>1,5×</span><span>2,0×</span></div>
    </div>
    <div class="verdict">
      <div class="ratio-big"><span>{{ ratioText }}</span>× <small>{{ targetText }}</small></div>
      <p v-html="phaseHtml"></p>
    </div>
  </div>

  <div class="card">
    <h3>Tes objectifs chiffrés</h3>
    <p class="meta">Recalculés à partir de tes mesures</p>
    <div class="out"><span class="k">Squat cible <i>1,5 × ton poids — le seuil où la force cesse d'être le frein principal</i></span><span class="v">{{ objSq15 }}</span></div>
    <div class="out"><span class="k">Squat élite <i>2 × ton poids — territoire des très bons sauteurs</i></span><span class="v">{{ objSq20 }}</span></div>
    <div class="out"><span class="k">Protéines par jour <i>1,6 à 2,2 g par kilo de poids de corps</i></span><span class="v">{{ objProt }}</span></div>
    <div class="out"><span class="k">Prise de poids max <i>0,25 à 0,5 % du poids par semaine, si tu cherches à en prendre</i></span><span class="v">{{ objGain }}</span></div>
    <div class="out"><span class="k">Contacts par séance <i>volume de sauts adapté à ton niveau et à ta période</i></span><span class="v">{{ objCont }}</span></div>
  </div>

  <div class="card">
    <h3>L'écart avec le cercle</h3>
    <p class="meta">Ce qu'il te manque pour dunker</p>
    <p v-html="dunkTxtHtml"></p>
    <div class="out"><span class="k">Allonge debout <i>{{ reachSrc }}</i></span><span class="v">{{ objReach }}</span></div>
    <div class="out"><span class="k">Hauteur atteinte en saut <i>allonge + détente avec élan</i></span><span class="v">{{ objAtt }}</span></div>
    <div class="out"><span class="k">Toucher le cercle <i>le cercle est à 305 cm</i></span><span class="v">{{ objRim }}</span></div>
    <div class="out"><span class="k">Dunk à une main <i>il faut environ 15 cm au-dessus du cercle pour passer le ballon</i></span><span class="v">{{ objDunk }}</span></div>
  </div>
</template>
