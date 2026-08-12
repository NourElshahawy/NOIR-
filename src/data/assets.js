// Central registry of every media asset used across the NOIR experience.
// Swap a path here to change the asset everywhere it's used — nothing
// else in the codebase should hardcode a /media path.

const base = import.meta.env.BASE_URL;
const media = (name) => `${base}media/${name}`.replace(/\/\/media/, "/media");

export const IMAGES = {
  heroPourBeans: media("hero-pour-beans.webp"),
  heroEspressoMachineDark: media("hero-espresso-machine-dark.webp"),
  beansMacroPile: media("beans-macro-pile.webp"),
  beansSingleMacro: media("beans-single-macro.webp"),
  roastFireSparks: media("roast-fire-sparks.webp"),
  roastDrumPour: media("roast-drum-pour.webp"),
  brewEspressoMachine: media("brew-espresso-machine.webp"),
  brewPourVertical: media("brew-pour-vertical.webp"),
};

export const VIDEOS = {
  ambientBeansLoop: media("ambient-beans-loop.webm"),
};
