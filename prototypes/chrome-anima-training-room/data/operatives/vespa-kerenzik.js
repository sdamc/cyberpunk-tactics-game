// PROTOTYPE - NOT FOR PRODUCTION
// An operative written as a file. Only what differs from a blank build has to be here:
// stats and skills are merged key by key, everything else falls back to the default.
// See data/library.js for the format.
//
// "Vespa Kerenzik - a Netrunner out of the Fornaci stacks. Wired for the deck rather than
//  the firefight: high INT and TECH, light armour, a pistol she would rather not draw."
GAME_LIBRARY.operative({
  name: 'Vespa Kerenzik',
  role: 'Netrunner',
  roleRank: 4,
  chassis: 'maltine',
  stats: { INT: 8, REF: 6, DEX: 6, TECH: 8, COOL: 5, WILL: 6, LUCK: 6, MOVE: 6, BODY: 4, EMP: 6 },
  skills: {
    'Electronics/Security Tech': 6,
    'Cryptography': 5,
    'Library Search': 5,
    'Perception': 5,
    'Conceal/Reveal Object': 4,
    'Stealth': 4,
    'Handgun': 3,
    'Basic Tech': 4,
  },
  weapon: 'Medium Pistol',
  sidearm: 'Fists',
  armor: 'Light Armorjack',
  armorHead: 'Light Armorjack',
  chrome: {
    neural: ['Neural Link', 'Interface Plugs'],
    eye1: ['Cybereye', 'Image Enhance'],
    fashion: ['Biomonitor', 'Light Tattoo'],
  },
});
