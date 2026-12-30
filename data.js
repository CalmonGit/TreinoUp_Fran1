// =====================================================================
//  TreinoUp Fran · Treino da Fran
//  A = glúteo foco (seg/qui) · B = quadríceps + glúteo (qua/sex) · C = superiores (ter)
//  unit: 'kg' = carga normal | 'bw' = só repetições | 'add' = carga adicional
//  O "note" de cada bloco é a observação da ficha (aparece embaixo do exercício).
// =====================================================================

const EXERCISES = {
  // ---------- A · glúteo foco ----------
  machine_hip_abduction: {
    name: 'Abdução na máquina', en: 'Machine Hip Abduction',
    reps: '8-12', unit: 'kg', muscles: 'Glúteo médio e mínimo',
    cues: ['Sentada com as costas apoiadas e o quadril bem encaixado no banco.', 'Abra as pernas empurrando com a parte de fora dos joelhos.', 'Segure 2 s na abertura máxima.', 'Volte devagar, sem deixar o peso bater.'],
    mistakes: ['Soltar o peso na volta.', 'Amplitude curta.'],
  },
  bulgarian_split_squat: {
    name: 'Agachamento búlgaro', en: 'Bulgarian Split Squat',
    reps: '8-15', perSide: true, unit: 'kg', muscles: 'Glúteos, quadríceps',
    cues: ['Pé de trás apoiado no banco, pé da frente bem à frente (passada ampla).', 'Tronco levemente inclinado à frente para puxar o glúteo.', 'Desça até a coxa da frente ficar quase paralela ao chão.', 'Suba empurrando pelo calcanhar da frente. Aumente o peso ao longo das séries.'],
    mistakes: ['Passada curta, que joga o trabalho para o quadríceps.', 'Joelho da frente caindo para dentro.'],
  },
  db_romanian_deadlift: {
    name: 'Stiff / RDL com halteres', en: 'Dumbbell Romanian Deadlift',
    reps: '8-10', unit: 'kg', muscles: 'Posterior de coxa, glúteos, lombar',
    cues: ['Halteres na frente das coxas, joelhos levemente dobrados.', 'Leve o quadril para trás descendo os halteres rente às pernas.', 'Desça até sentir o posterior bem alongado, coluna reta.', 'Suba empurrando o quadril para a frente.'],
    mistakes: ['Arredondar as costas.', 'Dobrar demais os joelhos (vira agachamento).'],
  },
  cable_glute_kickback: {
    name: 'Extensão de quadril na polia (coice)', en: 'Cable Glute Kickback',
    reps: '10-12', perSide: true, unit: 'kg', muscles: 'Glúteo máximo',
    cues: ['Caneleira presa no tornozelo, mãos apoiadas na máquina.', 'Leve a perna para trás e um pouco para cima, sem arquear a lombar.', 'Movimento lento e controlado nos dois sentidos.'],
    mistakes: ['Jogar a perna com impulso.', 'Arquear a lombar para subir mais.'],
  },
  cable_hip_abduction: {
    name: 'Abdução de quadril na polia', en: 'Cable Hip Abduction',
    reps: '12-15', perSide: true, unit: 'kg', muscles: 'Glúteo médio',
    cues: ['Em pé, de lado para a polia, caneleira na perna de fora.', 'Leve a perna para o lado, sem inclinar o tronco.', 'Aperte o glúteo no ponto mais aberto (contração máxima).'],
    mistakes: ['Inclinar o tronco para ajudar.', 'Girar a ponta do pé para cima.'],
  },
  lying_leg_curl: {
    name: 'Mesa flexora', en: 'Lying Leg Curl',
    reps: '15', unit: 'kg', muscles: 'Posterior de coxa',
    cues: ['Deitada de bruços, joelho logo depois da borda do banco.', 'Quadril colado no banco.', 'Suba e desça devagar.'],
    mistakes: ['Quadril saindo do banco.', 'Descer o peso rápido.'],
  },
  db_step_up: {
    name: 'Step up (subida no banco)', en: 'Dumbbell Step Up',
    reps: '10-12', perSide: true, unit: 'kg', muscles: 'Glúteos, quadríceps',
    cues: ['Pé inteiro no banco, tronco inclinado à frente.', 'Não projete o joelho da frente para a frente dos dedos.', 'Alongue bem a perna de trás e suba com a força da perna de cima.'],
    mistakes: ['Dar impulso com a perna de baixo.', 'Joelho passando muito da ponta do pé.'],
  },

  // ---------- B · quadríceps + glúteo ----------
  smith_squat: {
    name: 'Agachamento no Smith', en: 'Smith Machine Squat',
    reps: '8-10', unit: 'kg', muscles: 'Glúteos, quadríceps, adutores',
    cues: ['Pés um pouco à frente da barra, para puxar o glúteo.', 'Desça com o tronco firme até onde mantiver a coluna reta.', 'Suba empurrando o chão pelos calcanhares.'],
    mistakes: ['Pés embaixo da barra (vira foco de quadríceps).', 'Lombar arredondando no fundo.'],
  },
  horizontal_leg_press: {
    name: 'Leg press horizontal', en: 'Seated Horizontal Leg Press',
    reps: '10-12', unit: 'kg', muscles: 'Quadríceps, glúteos',
    cues: ['Pés baixos na plataforma, para focar no quadríceps.', 'Costas e quadril colados no banco.', 'Empurre sem travar os joelhos no fim.'],
    mistakes: ['Tirar o quadril do banco no fundo.', 'Travar o joelho esticado.'],
  },
  db_lunge: {
    name: 'Afundo com halteres ou barra', en: 'Dumbbell Lunge',
    reps: '8-10', perSide: true, unit: 'kg', muscles: 'Glúteos, quadríceps',
    cues: ['Passada longa para puxar o glúteo; curta para o quadríceps.', 'Desça até o joelho de trás quase encostar no chão.', 'Tronco firme e joelho da frente na direção do pé.'],
    mistakes: ['Joelho da frente caindo para dentro.', 'Perder o equilíbrio por base estreita.'],
  },
  seated_leg_extension: {
    name: 'Cadeira extensora', en: 'Seated Leg Extension',
    reps: '12-15', unit: 'kg', muscles: 'Quadríceps',
    cues: ['Joelho alinhado ao eixo da máquina, costas no encosto.', 'Estenda e faça uma pausa no topo.', 'Desça devagar.'],
    mistakes: ['Chutar o peso.', 'Afastar as costas do encosto.'],
  },
  weighted_glute_bridge: {
    name: 'Elevação pélvica (glute bridge) com carga', en: 'Weighted Glute Bridge',
    reps: '12-15', unit: 'kg', muscles: 'Glúteo máximo, posterior de coxa',
    cues: ['Deitada, joelhos dobrados, carga (barra ou anilha) sobre o quadril.', 'Suba o quadril apertando os glúteos.', 'Segure 2 s no topo, sem arquear a lombar.'],
    mistakes: ['Subir com a lombar em vez do glúteo.', 'Pés longe demais (puxa só o posterior).'],
  },
  standing_calf_raise: {
    name: 'Panturrilha em pé (Smith ou máquina)', en: 'Standing Calf Raise',
    reps: '15-20', unit: 'kg', muscles: 'Panturrilha',
    cues: ['Ponta dos pés num degrau ou anilha.', 'Desça o calcanhar até alongar bem embaixo.', 'Suba na ponta dos pés e aperte 1 s.'],
    mistakes: ['Amplitude curta, quicando.', 'Dobrar os joelhos para ajudar.'],
  },

  // ---------- C · superiores ----------
  close_grip_pulldown: {
    name: 'Puxada com triângulo (pegada neutra)', en: 'Close Grip Lat Pulldown',
    reps: '10-12', unit: 'kg', muscles: 'Dorsais, bíceps, meio das costas',
    cues: ['Triângulo na polia, coxas presas no apoio.', 'Tronco levemente inclinado para trás.', 'Puxe até o alto do peito levando os cotovelos para baixo.', 'Suba devagar até esticar os braços.'],
    mistakes: ['Jogar o tronco para trás para puxar.', 'Encolher os ombros.'],
  },
  machine_row: {
    name: 'Remada na máquina', en: 'Machine Row',
    reps: '10-12', unit: 'kg', muscles: 'Meio das costas, dorsais, bíceps',
    cues: ['Peito apoiado, ombros para trás.', 'Puxe os cotovelos para trás juntando as escápulas.', 'Volte devagar, foco nas costas.'],
    mistakes: ['Puxar com os braços e não com as costas.', 'Encolher os ombros.'],
  },
  machine_shoulder_press: {
    name: 'Desenvolvimento na máquina', en: 'Machine Shoulder Press',
    reps: '10-12', unit: 'kg', muscles: 'Ombros, tríceps',
    cues: ['Costas apoiadas, pegadas na altura dos ombros.', 'Empurre para cima com controle.', 'Desça devagar até a altura do queixo.'],
    mistakes: ['Arquear a lombar.', 'Descer rápido.'],
  },
  db_front_raise: {
    name: 'Elevação frontal com halteres', en: 'Dumbbell Front Raise',
    reps: '12-15', unit: 'kg', muscles: 'Ombro (frente)',
    cues: ['Em pé, halteres na frente das coxas.', 'Suba os braços à frente até a altura dos ombros.', 'Movimento lento na subida e na descida.'],
    mistakes: ['Balançar o tronco.', 'Subir acima da linha dos ombros.'],
  },
  cable_pushdown: {
    name: 'Tríceps na polia (corda ou barra)', en: 'Cable Pushdown',
    reps: '12-15', unit: 'kg', muscles: 'Tríceps',
    cues: ['Cotovelos fixos ao lado do corpo.', 'Estenda os braços até o fim.', 'Volte devagar até ~90°.'],
    mistakes: ['Cotovelos indo para a frente.', 'Usar o peso do corpo.'],
  },
  cable_curl: {
    name: 'Bíceps na polia', en: 'Cable Curl',
    reps: '12-15', unit: 'kg', muscles: 'Bíceps',
    cues: ['Em pé, cotovelos ao lado do corpo.', 'Suba e aperte no alto (pico de contração).', 'Desça devagar.'],
    mistakes: ['Balançar o tronco.', 'Afastar os cotovelos do corpo.'],
  },
  db_hammer_curl: {
    name: 'Rosca martelo com halteres', en: 'Dumbbell Hammer Curl',
    reps: '12-15', unit: 'kg', muscles: 'Braquial, antebraço, bíceps',
    cues: ['Pegada neutra (palmas viradas uma para a outra).', 'Cotovelos colados ao corpo.', 'Suba e desça com controle.'],
    mistakes: ['Balançar o tronco.', 'Girar o punho durante o movimento.'],
  },
};

// Vídeo padrão: só do Jeremy Ethier, e só os de técnica do próprio exercício (ou variação próxima, com nota).
// Se a Fran colar outro link no app, o dela vale no lugar deste.
const VIDEOS = {
  smith_squat: 'gcNh17Ckjgg', machine_shoulder_press: 'QAQ64hK4Xxs', cable_pushdown: '3jxrjl4B8-U',
  cable_curl: 'jjnJHhzZUUM', db_hammer_curl: 'jjnJHhzZUUM',
};
// Sem vídeo do Jeremy: Leandro Twin; sem dele, professores de biomecânica.
const RESERVA = {
  machine_hip_abduction: 'e2gmqTG1OgQ', bulgarian_split_squat: 'IGf9fR4Y7Iw', db_romanian_deadlift: 'u1E3_u2gJYE',
  cable_glute_kickback: 'JdHbXlggr6Q', lying_leg_curl: '2-ULaRrQa7c', horizontal_leg_press: 'nY8UsiAqwds',
  db_lunge: 'Umzor-_g-tQ', seated_leg_extension: 'el3oHblB5DM', weighted_glute_bridge: 'ptK0azwOXwM',
  standing_calf_raise: '824pMjvGXgc', close_grip_pulldown: 'pJM_rHhluK8', machine_row: 'QyvIEdEHzHc',
  db_front_raise: 'NxSuojHZa8k', cable_hip_abduction: 'k2iqam5frAc', db_step_up: 'dfrIi2nYNy4',
};
const RESERVA_AUTOR = {
  bulgarian_split_squat: 'Leandro Twin · ele mostra com barra; com halteres a técnica é a mesma',
  db_romanian_deadlift: 'Leandro Twin · ele mostra com barra; com halteres a técnica é a mesma',
  weighted_glute_bridge: 'Leandro Twin · ele mostra com as costas no banco (hip thrust); no chão a técnica é a mesma',
  close_grip_pulldown: 'Leandro Twin · ele mostra com a barra; com o triângulo a técnica é a mesma',
  cable_hip_abduction: 'João Franken, professor de biomecânica',
  db_step_up: 'André Albuquerque, professor de biomecânica · dicas para puxar o glúteo na subida no banco',
};
Object.entries(RESERVA).forEach(([id, v]) => { EXERCISES[id].yt = 'https://www.youtube.com/watch?v=' + v; EXERCISES[id].ytAutor = RESERVA_AUTOR[id] || 'Leandro Twin'; });
const VIDEO_NOTA = {
  smith_squat: 'técnica do agachamento (ele mostra com barra livre; no Smith, pés um pouco à frente)',
  machine_shoulder_press: 'erros do desenvolvimento (ele mostra com barra; os cuidados valem para a máquina)',
  cable_pushdown: 'erros no treino de tríceps', cable_curl: 'erros da rosca bíceps', db_hammer_curl: 'erros da rosca bíceps (valem para a martelo)',
};
Object.entries(VIDEOS).forEach(([id, v]) => { EXERCISES[id].yt = 'https://www.youtube.com/watch?v=' + v; EXERCISES[id].ytAutor = 'Jeremy Ethier, em inglês' + (VIDEO_NOTA[id] ? ' · ' + VIDEO_NOTA[id] : ''); });

const PROGRAM = {
  A: {
    title: 'Treino A', subtitle: 'Glúteo foco',
    blocks: [
      { ex: 'machine_hip_abduction', sets: 3, rest: 90, note: 'Segurar 2 s na amplitude máxima', prev: [] },
      { ex: 'bulgarian_split_squat', sets: 4, rest: 70, note: 'Passada ampla para ativar glúteo, aumentando o peso · descanso 60–75 s', prev: [] },
      { ex: 'db_romanian_deadlift', sets: 3, rest: 70, note: 'Alongar bem o posterior · descanso 60–75 s', prev: [] },
      { ex: 'cable_glute_kickback', sets: 3, rest: 60, note: 'Movimento lento e controlado', prev: [] },
      { ex: 'cable_hip_abduction', sets: 3, rest: 60, note: 'Contração máxima', prev: [] },
      { ex: 'lying_leg_curl', sets: 2, rest: 60, note: 'Lento', prev: [] },
      { ex: 'db_step_up', sets: 2, rest: 60, note: 'Não projetar o joelho para a frente, alongar bem a perna de trás, inclinar o tronco', prev: [] },
    ],
  },
  B: {
    title: 'Treino B', subtitle: 'Quadríceps + glúteo',
    blocks: [
      { ex: 'smith_squat', sets: 4, rest: 90, note: 'Pés à frente para ativar os glúteos', prev: [] },
      { ex: 'horizontal_leg_press', sets: 4, rest: 80, note: 'Pés baixos para foco em quadríceps · descanso 75–90 s', prev: [] },
      { ex: 'db_lunge', sets: 3, rest: 70, note: 'Passada longa (glúteo), curta (quadríceps) · descanso 60–75 s', prev: [] },
      { ex: 'seated_leg_extension', sets: 3, rest: 60, note: 'Pausa no topo', prev: [] },
      { ex: 'weighted_glute_bridge', sets: 3, rest: 60, note: 'Segurar 2 s no topo', prev: [] },
      { ex: 'standing_calf_raise', sets: 3, rest: 40, note: 'Alongar embaixo · descanso 30–45 s', prev: [] },
    ],
  },
  C: {
    title: 'Treino C', subtitle: 'Superiores',
    blocks: [
      { ex: 'close_grip_pulldown', sets: 4, rest: 70, note: '3 a 4 séries · tronco levemente inclinado · descanso 60–75 s', prev: [] },
      { ex: 'machine_row', sets: 4, rest: 70, note: '3 a 4 séries · ombros para trás, foco nas costas · descanso 60–75 s', prev: [] },
      { ex: 'machine_shoulder_press', sets: 3, rest: 60, note: 'Controle no movimento', prev: [] },
      { ex: 'db_front_raise', sets: 3, rest: 45, note: 'Movimento lento', prev: [] },
      { ex: 'cable_pushdown', sets: 3, rest: 50, note: 'Cotovelos fixos · descanso 45–60 s', prev: [] },
      { ex: 'cable_curl', sets: 3, rest: 50, note: 'Pico de contração · descanso 45–60 s', prev: [] },
      { ex: 'db_hammer_curl', sets: 3, rest: 50, note: 'Antebraços e braquial · descanso 45–60 s', prev: [] },
    ],
  },
};

// Cada dia da semana tem o seu treino (o app mostra o treino do dia).
let ROT = ['A', 'B', 'C'], EXTRA = null; // o editor de treinos pode mudar

// Semana: 0=dom ... 6=sáb. Seg e qui = A, ter = C, qua e sex = B.
const DEFAULT_SCHEDULE = { 1: 'A', 2: 'C', 3: 'B', 4: 'A', 5: 'B' };

// Sem cartão de cuidados nesta série.
const CUIDADOS = { regra: '', evitar: [], alerta: '' };

// =====================================================================
//  Músculos trabalhados por exercício (1 = principal, 0.5 = auxiliar)
// =====================================================================
const MUSCLES = {
  chest: 'Peito', shoulders: 'Ombros', biceps: 'Bíceps', triceps: 'Tríceps', abs: 'Abdômen (core)',
  lats: 'Dorsais', upperback: 'Trapézio / meio das costas', lowerback: 'Lombar',
  glutes: 'Glúteos', quads: 'Quadríceps', hamstrings: 'Posterior de coxa', calves: 'Panturrilha',
};
const MG = {
  machine_hip_abduction: { glutes: 1 },
  bulgarian_split_squat: { glutes: 1, quads: 1 },
  db_romanian_deadlift: { hamstrings: 1, glutes: 1, lowerback: .5 },
  cable_glute_kickback: { glutes: 1, hamstrings: .5 },
  cable_hip_abduction: { glutes: 1 },
  lying_leg_curl: { hamstrings: 1 },
  db_step_up: { glutes: 1, quads: 1 },
  smith_squat: { glutes: 1, quads: 1 },
  horizontal_leg_press: { quads: 1, glutes: .5 },
  db_lunge: { glutes: 1, quads: 1 },
  seated_leg_extension: { quads: 1 },
  weighted_glute_bridge: { glutes: 1, hamstrings: .5 },
  standing_calf_raise: { calves: 1 },
  close_grip_pulldown: { lats: 1, biceps: .5, upperback: .5 },
  machine_row: { upperback: 1, lats: .5, biceps: .5 },
  machine_shoulder_press: { shoulders: 1, triceps: .5 },
  db_front_raise: { shoulders: 1 },
  cable_pushdown: { triceps: 1 },
  cable_curl: { biceps: 1 },
  db_hammer_curl: { biceps: 1 },
};
