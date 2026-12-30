// Gerado por gera_corpo.py: regiões de cada músculo sobre img/body-*.svg (250×650, figura feminina).
const mirrorSh = s => `${s}<g transform="translate(250,0) scale(-1,1)">${s}</g>`;
const BODY_REG = {
  front: [
    ['upperback', mirrorSh('<path d="M114,86 L100,98 L84,104 Q104,104 122,104 Z"/>')],
    ['shoulders', mirrorSh('<path d="M83,103 Q68,105 62,124 Q60,144 65,158 Q76,148 81,130 Q85,115 83,103 Z"/>')],
    ['chest', mirrorSh('<path d="M122,108 L88,110 Q77,122 80,144 Q96,158 122,154 Z"/>')],
    ['biceps', mirrorSh('<path d="M62,164 Q54,188 58,216 Q67,222 73,214 Q78,190 76,166 Z"/>')],
    ['abs', '<path d="M108,164 L142,164 L141,276 Q125,292 109,276 Z"/>' + mirrorSh('<path d="M88,170 Q93,210 103,240 Q98,262 94,276 L106,276 L106,166 Z"/>')],
    ['quads', mirrorSh('<path d="M84,306 Q72,352 80,428 Q94,444 110,436 Q120,382 118,330 L106,312 Z"/>')],
    ['calves', mirrorSh('<ellipse cx="92" cy="514" rx="12" ry="44"/>')],
  ],
  back: [
    ['upperback', '<path d="M125,80 L156,100 L140,166 L125,212 L110,166 L94,100 Z"/>'],
    ['shoulders', mirrorSh('<path d="M83,103 Q68,105 62,124 Q60,144 65,158 Q76,148 81,130 Q85,115 83,103 Z"/>')],
    ['lats', mirrorSh('<path d="M89,138 Q84,186 103,236 L116,230 L116,188 L102,150 Z"/>')],
    ['triceps', mirrorSh('<path d="M62,164 Q53,188 57,216 Q67,224 75,214 Q79,190 77,164 Z"/>')],
    ['lowerback', '<rect x="111" y="212" width="28" height="48" rx="11"/>'],
    ['glutes', mirrorSh('<ellipse cx="102" cy="298" rx="27" ry="32"/>')],
    ['hamstrings', mirrorSh('<path d="M84,332 Q74,388 84,440 L118,440 Q124,388 122,332 Z"/>')],
    ['calves', mirrorSh('<ellipse cx="94" cy="504" rx="16" ry="46"/>')],
  ],
};
const BODY_BOX = {front: {upperback: [84, 86, 166, 104], shoulders: [60, 103, 190, 158], chest: [77, 108, 173, 158], biceps: [54, 164, 196, 222], abs: [84, 164, 166, 292], quads: [72, 306, 178, 444], calves: [80, 470, 170, 558]}, back: {upperback: [94, 80, 156, 212], shoulders: [60, 103, 190, 158], lats: [84, 138, 166, 236], triceps: [53, 164, 197, 224], lowerback: [111, 212, 139, 260], glutes: [75, 266, 175, 330], hamstrings: [74, 332, 176, 440], calves: [78, 458, 172, 550]}};
