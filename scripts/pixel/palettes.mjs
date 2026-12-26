// The three skies of the site. `ground` is the page background of each theme
// (`--dark-background` in Layout.astro): the scenes melt into the page because
// both are the same color. If one changes, change the other and run
// `npm run pixel`.
export const palettes = {
  // Dark theme
  night: {
    sky: ['#070b20', '#0b1238', '#12206a', '#1c3bb0', '#4673ea', '#a6d1e6'],
    moon: ['#8f8b9c', '#c9c2b2', '#f0e6c4', '#fffbe6'],
    far: '#16246e',
    mid: '#0e1646',
    ground: '#080c24',
    rim: '#3d63d8',
    tree: '#0a1030',
    cloak: '#04060f',
    cape: '#7d2534',
    blade: '#6fb4ff',
    halo: 3,
    stars: 1
  },
  // Light theme: two suns over the sand
  dawn: {
    sky: ['#86aea0', '#a5c09c', '#c8cd98', '#e8d692', '#f5dfa2', '#fbeccb'],
    moon: ['#b5452a', '#dc6a38', '#f19550', '#ffc587'],
    far: '#d3a873',
    mid: '#e5c78f',
    ground: '#f9ebc9',
    rim: '#fff3d4',
    tree: '#7a4c4a',
    cloak: '#3a1c33',
    cape: '#8c2f38',
    blade: '#4fae5c',
    stars: 0
  },
  // Dark theme on the nights of src/lib/blood-moon.js
  blood: {
    sky: ['#12070f', '#250b19', '#4d1222', '#8c1f2b', '#cf3d34', '#f58a54'],
    moon: ['#7d1f22', '#b8322b', '#e0573a', '#ff9460'],
    far: '#641b2c',
    mid: '#341020',
    ground: '#14080f',
    rim: '#a8323a',
    tree: '#1d0a15',
    cloak: '#07030a',
    cape: '#5b2136',
    blade: '#ff5148',
    halo: 3,
    stars: 0.5
  }
}
