<template>
  <div class="hero-sky" aria-hidden="true">
    <div class="hero-sky__orb hero-sky__orb--one" />
    <div class="hero-sky__orb hero-sky__orb--two" />
    <div class="hero-sky__grid" />
  </div>
</template>

<style scoped>
.hero-sky {
  position: absolute;
  inset: -2rem -5vw auto;
  z-index: -1;
  height: min(34rem, 78vw);
  overflow: hidden;
  pointer-events: none;
  mask-image: linear-gradient(to bottom, black 0%, transparent 88%);
}
.hero-sky__orb {
  position: absolute;
  border-radius: 9999px;
  filter: blur(70px);
  opacity: .24;
  animation: sky-drift 13s ease-in-out infinite alternate;
}
.hero-sky__orb--one {
  width: min(38rem, 75vw);
  height: min(24rem, 55vw);
  top: 1rem;
  left: 12%;
  background: radial-gradient(ellipse, #2453ff 0%, #6d91ff 42%, transparent 72%);
}
.hero-sky__orb--two {
  width: min(30rem, 65vw);
  height: min(18rem, 45vw);
  top: 5rem;
  right: 10%;
  background: radial-gradient(ellipse, #7c5cff 0%, #a5b9ff 42%, transparent 72%);
  animation-delay: -6s;
}
.hero-sky__grid {
  position: absolute;
  inset: 0;
  opacity: .16;
  background-image: linear-gradient(to right, var(--ui-border) 1px, transparent 1px), linear-gradient(to bottom, var(--ui-border) 1px, transparent 1px);
  background-size: 42px 42px;
  mask-image: radial-gradient(ellipse at center, black, transparent 72%);
}
.dark .hero-sky__orb { opacity: .32; }
@keyframes sky-drift {
  from { transform: translate3d(-2%, 0, 0) scale(.96); }
  to { transform: translate3d(3%, 12px, 0) scale(1.06); }
}
@media (prefers-reduced-motion: reduce) {
  .hero-sky__orb { animation: none; }
}
</style>
