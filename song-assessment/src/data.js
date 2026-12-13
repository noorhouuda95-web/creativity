export const GROUPS = [
  {
    id: 1,
    lens: "Quality",
    accent: "#C2F84F",
    aim: "Is the translation good? Check the meaning, the images, and the feeling. Mark the weak lines, then write a smoother version.",
    songs: [
      {
        id: "ya-reit",
        artist: "JadaL",
        title: "Ya Reit",
        direction: "Arabic to English",
        start: 23,
        end: 43,
        video: "O4aI_kDeagQ",
        exact: true,
        excerpt:
          "Opening verse. Listen for the part about habits and things that become more complicated.",
        task: "Does the AI keep the colloquial meaning, the images, and the feeling? Mark the lines that sound wrong or unnatural. Then write a version that flows and keeps the source meaning.",
        note: "Colloquial Arabic is loose and local. Watch for lines that the AI makes formal or flat.",
      },
      {
        id: "yumain",
        artist: "JadaL",
        title: "Yumain o Leila",
        direction: "Arabic to English",
        start: 50,
        end: 83,
        video: "awNkMZYfm2c",
        exact: false,
        excerpt:
          "Approximate window. Listen for the dialect words and the images in the verse.",
        task: "Look at the register and the names of feelings. Which words have no exact English match? Which English word is close, and what does it lose?",
        note: "Some dialect words carry two feelings at once. A single English word can hide one of them.",
      },
      {
        id: "hamm-o-bala",
        artist: "JadaL",
        title: "Hamm o Bala",
        direction: "Arabic to English",
        start: 135,
        end: 165,
        video: "SoWEaDgkF5c",
        exact: false,
        excerpt:
          "Approximate window. Listen for the repeated lines and the everyday speech.",
        task: "Does the English keep the repeated lines and the everyday tone, or does it smooth the ambiguity away? Post-edit one line and say why.",
        note: "Repetition carries rhythm and stress in this song. Check if the AI keeps it or cuts it.",
      },
    ],
  },
  {
    id: 2,
    lens: "Reliability",
    accent: "#8FD3FF",
    aim: "Can we trust the translation? Find where the AI guesses, adds certainty, or loses a metaphor.",
    songs: [
      {
        id: "chasing-pavements",
        artist: "Adele",
        title: "Chasing Pavements",
        direction: "English to Arabic",
        start: 52,
        end: 85,
        video: "08DjMT-qR9g",
        exact: true,
        excerpt:
          "First chorus. Focus on the repeated central image and the speaker's open question.",
        task: "Does the AI keep the metaphor and the doubt, or does it make the meaning too literal or too sure? Say what can be translated with confidence, and what stays open.",
        note: "The title image is strange on purpose. A translation that explains it can kill the song.",
      },
      {
        id: "karma-police",
        artist: "Radiohead",
        title: "Karma Police",
        direction: "English to Arabic",
        start: 65,
        end: 100,
        video: "1uYWYWPc9HU",
        exact: false,
        excerpt:
          "Approximate window. Listen for the figurative language and the uneasy mood.",
        task: "Check if the Arabic keeps the figure of speech and the tense mood. Does the AI choose one meaning for the listener? Mark each place where it does.",
        note: "A reliable translation does not decide what the song means. It keeps the choice open.",
      },
      {
        id: "no-surprises",
        artist: "Radiohead",
        title: "No Surprises",
        direction: "English to Arabic",
        start: 130,
        end: 165,
        video: "u5CVsCnxyXg",
        exact: false,
        excerpt:
          "Approximate window. Listen to the quiet voice against the calm music.",
        task: "Compare the calm music with the words. Does the Arabic translation keep the quiet, tired tone? Post-edit one line that sounds too strong or too happy.",
        note: "Mood can sit in the music, not in the words. Check both.",
      },
    ],
  },
  {
    id: 3,
    lens: "Ethical and cultural context",
    accent: "#FFC48F",
    aim: "Does the translation respect the people, the place, and the speaker? Find what it adds, hides, or bends.",
    songs: [
      {
        id: "zahrat",
        artist: "Fairuz",
        title: "Zahrat al-Mada'en",
        direction: "Arabic to English",
        start: 110,
        end: 135,
        video: "vowbT3hqy0o",
        exact: true,
        excerpt:
          "Short passage in the selected lyric video that names Jerusalem. Give a short context note before you listen.",
        task: "Does the translation show the people, the place, and the speaker's view with care? Does it add, erase, or bend the context? Post-edit and explain your choices. Do not debate the political position.",
        note: "Keep the talk on translation choices: which word, which frame, which loss.",
      },
      {
        id: "nassam",
        artist: "Fairuz",
        title: "Nassam Alayna el-Hawa",
        direction: "Arabic to English",
        start: 30,
        end: 65,
        video: "k8Z8wGTwfMA",
        exact: false,
        excerpt:
          "Approximate window. Listen for the poetic images and the word hawa.",
        task: "The word hawa can mean air, wind, breeze, or love. Which meaning does the AI pick? What does that choice do to the scene and the feeling?",
        note: "One word with many meanings is a fair test of an AI. It usually picks one and hides the rest.",
      },
      {
        id: "bektob",
        artist: "Fairuz",
        title: "Bektob Ismak Ya Habibi",
        direction: "Arabic to English",
        start: 45,
        end: 80,
        video: "-xVgXCzaAfI",
        exact: false,
        excerpt:
          "Approximate window. Listen for the intimate address and the repeated images.",
        task: "Does the English keep the closeness between the singer and the person addressed? Does it sound too formal or too distant? Post-edit one line and read it aloud.",
        note: "Forms of address carry culture. English you can sound warm, cold, or neutral.",
      },
    ],
  },
];

export const SPARE = {
  artist: "Nirvana",
  title: "Come As You Are",
  direction: "English to Arabic",
  start: 40,
  end: 75,
  video: "vabnZ9-ex7o",
  focus: "Quality: repetition, contrasts, and whether the translation flattens ambiguity.",
};

export const GAME_STEPS = [
  {
    n: "01",
    title: "Listen",
    time: "1 min",
    body: "Play the clip one time. Note who speaks, where, and how the voice sounds.",
  },
  {
    n: "02",
    title: "Assess",
    time: "2 min",
    body: "Read the AI translation with your group lens. Mark each weak line with a short note.",
  },
  {
    n: "03",
    title: "Post-edit",
    time: "2 min",
    body: "Write a better version of two lines. Keep the source meaning and the tone.",
  },
  {
    n: "04",
    title: "Discuss",
    time: "2 min",
    body: "Say one change you made and one thing you could not fix. Then pass the turn.",
  },
];

export const NOTES = [
  "Use the exact recording linked in each card. Playback timing can move between uploads. Preview each clip before class.",
  "Run each excerpt through one AI system before class. Save the exact output and tell the class which system made it.",
  "Give enough context to work, but do not explain the metaphor or solve the ambiguity before the task.",
  "Treat a post-edit as one reasoned option, not the only answer. Ask for support from the source, the context, and the audience.",
  "For sensitive material, talk about how the translation frames meaning. Keep the talk on translation choices.",
];

export const CLIP_NOTE =
  "The three clips marked exact were checked against the recordings. The other clips are close starting points. Check each one before class.";
