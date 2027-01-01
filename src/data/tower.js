// The room of each area of skills.js in the Skills section, in the order of the
// page: what he does at work goes first. Each one is drawn, once for both
// styles, in scripts/pixel/tower.mjs: after changing one, `npm run pixel`.
export const ROOMS = [
  'channels',
  'stores',
  'providers',
  'pods',
  'security',
  'aiAgents',
  'aiCoding',
  'frontEnd',
  'backEnd',
  'databases',
  'infrastructure',
  'else'
]

// Of one room, in drawn pixels. Its things are on the right: the name of the
// area goes over the wall. In the pixel style they move, in so many frames
export const ROOM = { width: 120, height: 36, frames: 4 }

// The scenes at the top of the section, which tell what their card says: the
// places a message goes through, the code reviewer, the pods and the workshop
// where the agents build. They are wide,
// and the middle is what a phone shows. Drawn in scripts/pixel/stage.mjs
export const STAGES = ['trip', 'review', 'pods', 'coding']
export const STAGE = { width: 200, height: 46, frames: 4 }
