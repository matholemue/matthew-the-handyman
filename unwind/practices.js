// Individual timers use seconds. A routine sets its own duration for each step.
const exercises = {
  straw: {
    name: 'Straw breathing', category: 'Breathing', seconds: 120,
    keywords: 'pursed lips breath exhale',
    cues: [
      'Let your shoulders sink a little. Take a small, easy breath in through your nose.',
      'Shape your lips as if sipping from a straw. Let the air trickle out without pushing.',
      'Soften your mouth for the next inhale. Repeat at whatever pace feels natural.'
    ]
  },
  taps: {
    name: 'Alternating taps', category: 'Relaxation', seconds: 120,
    keywords: 'gentle tapping butterfly hug arms',
    cues: [
      'Fold your arms loosely, resting each hand on the opposite upper arm.',
      'Give one arm a featherlight tap, then the other. Find a slow, even rhythm.',
      'Feel each hand land and lift. Let both hands rest whenever you like.'
    ]
  },
  shoulders: {
    name: 'Shoulder rolls', category: 'Movement', seconds: 60,
    keywords: 'upper back seated standing circles',
    cues: [
      'Let your arms hang loosely and give your shoulders room to move.',
      'Float both shoulders up a little, guide them back, then let them drop.',
      'After a few circles, roll the other way. Keep the motion small and easy.'
    ]
  },
  count: {
    name: 'Breath counting', category: 'Breathing', seconds: 180,
    keywords: 'counting breaths attention',
    cues: [
      'Notice a breath as it comes and goes. Leave the pace just as it is.',
      'Silently count “one” as you breathe in and “two” as you breathe out.',
      'Count the next breath as three and four. Begin again at one whenever you lose your place.'
    ]
  },
  belly: {
    name: 'Belly breathing', category: 'Breathing', seconds: 180,
    keywords: 'diaphragmatic diaphragm abdomen stomach breath',
    cues: [
      'Rest a palm on your belly, just below your ribs. Let your other hand settle on your chest.',
      'As you breathe in, notice your lower hand rise a little. No need to take a big breath.',
      'Feel your hand settle as air leaves. Follow that small movement for a few more breaths.'
    ]
  },
  muscles: {
    name: 'Progressive muscle relaxation', category: 'Relaxation', seconds: 300,
    keywords: 'pmr tense release body scan',
    cues: [
      'Curl your toes just a little, then let them go. Notice the pause after you release.',
      'Try that light squeeze and release in your legs, hips, hands and shoulders, one area at a time.',
      'Keep breathing as you go. Skip tender areas and finish by softening your face.'
    ]
  },
  neck: {
    name: 'Gentle neck movement', category: 'Movement', seconds: 120,
    keywords: 'neck turns head seated nod',
    cues: [
      'Sit with your feet supported. Find a comfortable spot to look at straight ahead.',
      'Slowly turn your face a little to the left. Come back to center, then turn right.',
      'Face forward and try a tiny nod. Let your head settle above your shoulders.'
    ]
  },
  imagery: {
    name: 'Guided imagery', category: 'Relaxation', seconds: 300,
    keywords: 'visualization meditation imagine',
    cues: [
      'Picture a quiet place you like. It might be a spot by the water or a familiar room.',
      'Imagine the light there. What can you hear nearby? How does the air feel on your skin?',
      'Stay with one pleasant detail. When you’re ready, notice the surface supporting you here.'
    ]
  },
  massage: {
    name: 'Self-massage', category: 'Relaxation', seconds: 300,
    keywords: 'self massage hands forearm',
    cues: [
      'Rest one forearm on your lap, palm up. Let your fingers uncurl.',
      'With the other thumb, trace small, light circles over the soft part of your palm.',
      'Pause or shift to gentle strokes along your forearm. Change hands when you’re ready.'
    ]
  },
  tilt: {
    name: 'Side neck stretch', category: 'Movement', seconds: 120,
    keywords: 'ear tilt seated',
    cues: [
      'Sit tall with both hands resting on your legs. Keep your gaze level.',
      'Let one ear drift a little toward that shoulder. Keep both shoulders low and leave your hands at rest.',
      'Take an easy breath, return to the middle and explore the other side.'
    ]
  },
  jaw: {
    name: 'Jaw relaxation', category: 'Relaxation', seconds: 90,
    keywords: 'face mouth unclench',
    cues: [
      'Let your tongue rest and leave a little space between your teeth.',
      'Allow your mouth to open a touch. If it feels easy, glide your chin slightly left and right.',
      'Come back to the center. Keep your teeth apart as you take a few ordinary breaths.'
    ]
  },
  triceps: {
    name: 'Triceps stretch', category: 'Movement', seconds: 120,
    keywords: 'upper arms tricep elbow',
    cues: [
      'Lift one arm as far as feels easy. Bend the elbow so your fingers point down behind you.',
      'Cradle that elbow with your free hand if you like. Let the arm rest there without pulling.',
      'Unbend your elbow, lower the arm slowly and try the other side.'
    ]
  },
  child: {
    name: 'Child’s pose', category: 'Movement', seconds: 120,
    keywords: 'childs pose kneeling floor yoga',
    cues: [
      'Begin on hands and knees. Leave enough room between your knees for your belly.',
      'Ease your hips toward your heels and walk your hands forward. Rest your head on a cushion if you like.',
      'Let your back widen with each breath. Use your hands to guide yourself up slowly.'
    ]
  },
  bend: {
    name: 'Seated forward bend', category: 'Movement', seconds: 120,
    keywords: 'sitting fold legs hamstrings',
    cues: [
      'Sit with your legs in front of you. Soften your knees or slip a cushion underneath them.',
      'Tip forward a little from the hips. Let your hands land on your legs or the floor.',
      'Stay where breathing feels easy. Press your palms down gently to help you sit up again.'
    ]
  },
  roll: {
    name: 'Standing roll-down', category: 'Movement', seconds: 120,
    keywords: 'roll down rolling down spine forward fold',
    cues: [
      'Stand with your feet comfortably apart, knees loose and weight even.',
      'Dip your chin and let your upper back round gradually. Let your arms hang. A small curl is enough.',
      'Pause, then unroll slowly, bringing your head up last. Rest upright between rounds.'
    ]
  },
  cat: {
    name: 'Cat–cow', category: 'Movement', seconds: 180,
    keywords: 'cat cow spine floor yoga stretch back',
    cues: [
      'Start on all fours, hands below shoulders and knees below hips. Look toward the floor.',
      'Breathe out and let your back round toward the ceiling. As you breathe in, ease your chest forward into a slight arch.',
      'Move slowly between the two shapes. Return to a level back whenever you need a break.'
    ]
  }
};

const routines = [
  {name: 'Bedtime', scene: 'bedtime', steps: [['straw', 60], ['taps', 60], ['muscles', 120], ['count', 60]]},
  {name: 'Seated reset', scene: 'seated', steps: [['belly', 60], ['shoulders', 60], ['neck', 60], ['imagery', 120]]},
  {name: 'Quick reset', scene: 'quick', steps: [['shoulders', 60], ['count', 60]]}
];
