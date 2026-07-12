<script setup lang="ts">
import { computed, ref, watch } from 'vue'

import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import { useMascot } from '@/composables/useMascot'
import { getCachedMascotGif } from '@/utils/mascot'
import { getMascotTheme } from '@/utils/mascot-theme'

const {
  mascot,
  currentIndex,
  heroMascots,
  selectMascot,
} = useMascot()

const theme = computed(() => getMascotTheme(mascot.value.name))
const name = computed(() => mascot.value.name)

const image = ref('')
const isLoading = ref(true)

function updateMascot() {
  isLoading.value = true
  image.value = getCachedMascotGif(name.value)
}

function handleLoad() {
  isLoading.value = false
}

function handleError() {
  isLoading.value = false
}

watch(name, updateMascot, {
  immediate: true,
})
</script>

<template>
  <section
    class="hero relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/80 px-10 py-14 backdrop-blur-xl"
    :style="{
      '--hero-primary': theme.primary,
      '--hero-secondary': theme.secondary,
    }"
  >
    <!-- Huge Pokeball -->
    <div class="pokeball-bg">
      <div class="outer"></div>
      <div class="middle"></div>
      <div class="center"></div>
    </div>

    <!-- Hex -->
    <div class="hex-grid"></div>

    <!-- Moving scanner -->
    <div class="scanner"></div>

    <!-- Glow -->
    <div class="hero-glow"></div>

    <!-- Scan lines -->
    <div class="scanlines"></div>

    <div
      class="relative z-10 flex flex-col items-center justify-between gap-12 lg:flex-row"
    >
      <!-- Left Side -->
      <div class="max-w-xl">

        <p class="tracking-[0.35em] uppercase text-sm font-mono hero-label">
          National Pokédex Interface
        </p>

        <h1 class="mt-5 text-6xl font-black tracking-tight">
          {{ mascot.title }}
        </h1>

        <p class="mt-4 text-lg text-slate-400 leading-relaxed">
          {{ mascot.subtitle }}
        </p>

        <div class="mt-8 flex flex-wrap gap-3">

          <span
            class="hero-pill hero-main-pill"
          >
            {{ mascot.badge }}
          </span>

          <span
            v-for="item in mascot.stats"
            :key="item"
            class="hero-pill"
          >
            {{ item }}
          </span>

        </div>
        <div class="mt-8 flex items-center gap-3">

          <button
            v-for="(hero, index) in heroMascots"
            :key="hero.name"
            class="cursor-pointer h-3 w-3 rounded-full transition-all duration-300"
            :class="
              currentIndex === index
                ? 'scale-125 bg-white'
                : 'bg-slate-600 hover:bg-slate-400'
            "
            @click="selectMascot(index)"
          />

        </div>

      </div>

      <!-- RIGHT -->
      <div class="hero-stage">

        <div class="hero-aura"></div>

        <div
          class="orbit-ring"
          :class="mascot.aura"
        >
          <span class="node node1"></span>
          <span class="node node2"></span>
          <span class="node node3"></span>
        </div>

        <div class="energy-ring"></div>

        <div class="pedestal"></div>

        <div class="shadow"></div>

        <div class="hologram"></div>

        <LoadingSpinner
          v-if="isLoading"
          class="absolute z-30"
        />

        <div
          v-for="i in 8"
          :key="i"
          class="particle"
          :style="{
            left:`${18+i*8}%`,
            animationDelay:`${i*0.45}s`
          }"
        />
        
        <img
          :src="image"
          :alt="mascot.name"
          class="pixelated hero-image"
          :class="[
            `floating-${mascot.aura}`,
            isLoading && 'opacity-0'
          ]"
          @load="handleLoad"
          @error="handleError"
        />

      </div>

    </div>
  </section>
</template>

<style scoped>
.pixelated {
  image-rendering: pixelated;
}
/* HERO LAYOUT */
.hero {
  position: relative;
}

.hero-glow {
  position: absolute;
  inset: 0;

  background:
    radial-gradient(
      circle at 72% 45%,
      color-mix(in srgb, var(--hero-primary) 20%, transparent),
      transparent 60%
    );

  pointer-events: none;
}

.hero-label {
  color: var(--hero-primary);
}

   /* POKEBALL */
.pokeball-bg {
  position: absolute;

  left: -230px;
  top: 50%;

  width: 720px;
  height: 720px;

  transform: translateY(-50%);

  opacity: .03;
}

.pokeball-bg .outer {
  position: absolute;
  inset: 0;

  border-radius: 999px;
  border: 14px solid white;
}

.pokeball-bg .middle {
  position: absolute;

  top: 50%;
  left: 0;

  width: 100%;
  height: 14px;

  transform: translateY(-50%);

  background: white;
}

.pokeball-bg .center {
  position: absolute;

  left: 50%;
  top: 50%;

  width: 110px;
  height: 110px;

  transform: translate(-50%, -50%);

  border-radius: 999px;
  border: 10px solid white;
}

   /* BUTTONS */
.hero-pill {

  padding: .6rem 1rem;

  border-radius: 999px;

  border: 1px solid
    color-mix(in srgb,var(--hero-primary) 20%,transparent);

  background:
    color-mix(in srgb,var(--hero-primary) 8%,transparent);

  backdrop-filter: blur(10px);

  font-size: .85rem;
}

.hero-main-pill{

  font-weight:700;

  border-color:
    color-mix(in srgb,var(--hero-primary) 40%,transparent);

  background:
    color-mix(in srgb,var(--hero-primary) 16%,transparent);
}

   /* HERO STAGE */
.hero-stage{

  position:relative;

  width:360px;
  height:360px;

  display:flex;
  align-items:center;
  justify-content:center;

}

.hero-image{

  position:relative;
  z-index:20;

  max-height:250px;

  transform:scale(1.55);

  transition:
    transform .35s,
    opacity .35s;

}

.hero-stage:hover .hero-image{

  transform:
    scale(1.65)
    translateY(-8px);

}

.hero-aura{

  position:absolute;

  width:300px;
  height:300px;

  border-radius:999px;

  background:
    radial-gradient(
      circle,
      color-mix(in srgb,var(--hero-primary) 25%,transparent),
      transparent 70%
    );

  filter:blur(80px);

}

   /* ENERGY */
.energy-ring{

  position:absolute;

  bottom:46px;

  width:220px;
  height:26px;

  border-radius:999px;

  border:1px solid
    color-mix(in srgb,var(--hero-primary) 45%,transparent);

  background:
    color-mix(in srgb,var(--hero-primary) 10%,transparent);

  filter:blur(2px);

}

.pedestal{

  position:absolute;

  bottom:26px;

  width:180px;
  height:12px;

  border-radius:999px;

  background:
    var(--hero-primary);

  filter:blur(8px);

  animation:pulseGlow 3s ease-in-out infinite;

}

.shadow{

  position:absolute;

  bottom:34px;

  width:145px;
  height:18px;

  border-radius:999px;

  background:black;

  opacity:.45;

  filter:blur(12px);

}

.hologram{

  position:absolute;

  z-index:15;

  width:170px;
  height:250px;

  border-radius:999px;

  background:
    linear-gradient(
      to bottom,
      transparent,
      color-mix(in srgb,var(--hero-primary) 10%,transparent),
      transparent
    );

  mix-blend-mode:screen;

  animation:hologram 2.6s ease-in-out infinite;

}

   /* FLOATING ANIMATIONS */
.floating-dragon {
  animation: dragonFloat 4.5s ease-in-out infinite;
}

.floating-steel {
  animation: steelFloat 3.2s ease-in-out infinite;
}

.floating-nature {
  animation: natureFloat 5s ease-in-out infinite;
}

@keyframes dragonFloat {
  0%,
  100% {
    transform:
      translateY(0)
      rotate(-2deg)
      scale(1.55);
  }

  50% {
    transform:
      translateY(-20px)
      rotate(2deg)
      scale(1.62);
  }
}

@keyframes steelFloat {
  0%,
  100% {
    transform:
      translateY(0)
      scale(1.55);
  }

  50% {
    transform:
      translateY(-10px)
      scale(1.57);
  }
}

@keyframes natureFloat {
  0%,
  100% {
    transform:
      translateY(0)
      rotate(-3deg)
      scale(1.55);
  }

  25% {
    transform:
      translateY(-12px)
      rotate(2deg)
      scale(1.57);
  }

  75% {
    transform:
      translateY(-8px)
      rotate(-2deg)
      scale(1.58);
  }
}

   /* ORBIT */
.orbit-ring {
  position:absolute;
  width:240px;
  height:240px;
  border-radius:999px;
  animation:rotateRing 16s linear infinite;
  border-top:2px solid var(--hero-primary);
  border-bottom:2px solid var(--hero-secondary);

}

.node{

  position:absolute;

  width:8px;
  height:8px;

  border-radius:999px;

  background:var(--hero-primary);

  box-shadow:
    0 0 14px var(--hero-primary);

}

.node1{
  left:50%;
  top:-4px;
}

.node2{
  bottom:-4px;
  left:25%;
}

.node3{
  right:-4px;
  top:42%;
}

@keyframes rotateRing{

  from{
    transform:rotate(0deg);
  }

  to{
    transform:rotate(360deg);
  }

}

   /* PARTICLES */
.particle{

  position:absolute;

  bottom:56px;

  width:5px;
  height:5px;

  border-radius:999px;

  background:var(--hero-primary);

  opacity:.5;

  filter:blur(.2px);

  box-shadow:
    0 0 12px var(--hero-primary);

  animation:particleFloat 4s linear infinite;

}

@keyframes particleFloat{

  from{

    transform:
      translateY(0)
      scale(.6);

    opacity:0;

  }

  15%{

    opacity:.7;

  }

  80%{

    opacity:.35;

  }

  to{

    transform:
      translateY(-130px)
      scale(1.25);

    opacity:0;

  }

}
   /* PULSE */
@keyframes pulseGlow{

  0%,
  100%{

    opacity:.35;

    transform:
      scaleX(1);

  }

  50%{

    opacity:.85;

    transform:
      scaleX(1.15);

  }

}


   /* HOLOGRAM */
@keyframes hologram{

  0%,
  100%{

    opacity:.15;

    transform:
      scale(.97);

  }

  50%{

    opacity:.45;

    transform:
      scale(1.05);

  }

}

   /* SCANNER */
.scanner{

  position:absolute;
  inset:0;

  overflow:hidden;

  pointer-events:none;

}

.scanner::after{

  content:"";

  position:absolute;

  top:-20%;
  bottom:-20%;

  width:120px;

  background:
    linear-gradient(
      to right,
      transparent,
      color-mix(in srgb,var(--hero-primary) 20%,transparent),
      transparent
    );

  animation:scannerMove 8s linear infinite;

}

@keyframes scannerMove{

  from{
    transform:translateX(-300px);
  }

  to{
    transform:translateX(calc(100vw));
  }

}

   /* SCANLINES */
.scanlines{

  position:absolute;
  inset:0;

  opacity:.18;

  pointer-events:none;

  background-image:
    repeating-linear-gradient(
      to bottom,
      transparent 0,
      transparent 3px,
      rgba(255,255,255,.03) 4px
    );

  animation:scan 8s linear infinite;

}

@keyframes scan{

  from{
    background-position-y:0;
  }

  to{
    background-position-y:120px;
  }

}

   /* HEX GRID */
.hex-grid{

  position:absolute;
  inset:0;

  opacity:.04;

  pointer-events:none;

  background-image:
    linear-gradient(
      30deg,
      transparent 24%,
      rgba(255,255,255,.15) 25%,
      rgba(255,255,255,.15) 26%,
      transparent 27%,
      transparent 74%,
      rgba(255,255,255,.15) 75%,
      rgba(255,255,255,.15) 76%,
      transparent 77%
    );

  background-size:48px 28px;

}


@media (max-width:1024px){

  .hero-stage{

    width:300px;
    height:300px;

  }

  .hero-image{

    max-height:210px;

  }

}

@media (max-width:768px){

  .hero{

    padding:2rem;

  }

  .hero-stage{

    width:260px;
    height:260px;

  }

  .hero-image{

    max-height:180px;

  }

}
</style>