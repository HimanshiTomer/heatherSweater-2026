
export const FRIEND = "Asviya Noor Plaza ";
export const FROM = "peace out, yours truly, Himanshiii";
export const SPOTIFY_TRACK_ID = "4xqrdfXkTW4T0RauPLv3WA";

export const HERO = {
  play: "press play first, this one’s for you ♪",
  kicker: "a little story, and a gift",
  title: "Something soft is on its way to you",
  hint: "scroll slowly, there’s a thread to follow",
};

export const EMAIL = {
  subject: "Emergency!!!!!",
  messages: [
    {
      from: "Asfia Noor",
      to: "me",
      hue: 330,
      link: "https://youtu.be/qMHkWgOE6X8",
      attachment: "Conan Gray - Best Friend",
      body: "I don’t care what you’re doing right now,, LISTEN TO THIS ASAP.\nistg don’t talk to me until and unless you’ve listened to this.\n\npeace out\nyours truly\ndum dum~",
    },
    {
      from: "Himanshi Tomer",
      to: "Asfia",
      hue: 205,
      dots: true,
      body: "You fucking scared me!\nUpar se notification the bitxh didn’t show more than emergency..\nHeard the song btw.\nYou’re a fucking idiot.\n✨\nBitxh.",
    },
    {
      from: "Asfia Noor",
      to: "me",
      hue: 330,
      dots: true,
      body: "Hehehe\nI can’t help lol🤩",
    },
  ],
};

export const CHAPTERS = [
  { label: "Chapter one", lines: ["You texted me on every platform I had that allowed texting.", "I was scared out of my mind.", "Then, you told me to go check my email."] },
  { label: "Chapter two", lines: ["All the subject line said was “Emergency!!!!!”.", "Inside was a song by someone called Conan Gray, whom I’d never heard of.", "It was called “Best Friend”."] },
  { label: "Chapter three", lines: ["It was SO silly.", "You were 17, and I was 16 (ya' old).", "I called you 'dum dum', and you proudly claimed it as yours."] },
  { label: "Chapter four", lines: ["So here’s to the heart attack email.", "And here’s something warm for you, dum dum."] },
];

export const LETTER = ["I can’t be there to hand you a cup of coffee (hot chocolate?), so I’m sending something warm instead. You once scared me half to death with one email, and it somehow became one of my favourite stories. Consider this my very late reply to “Emergency!!!!!”. Wear it on the bad days and the good ones. Whenever you pull it on, remember I’m on your side, however many miles are between us."];


const found = import.meta.glob("../assets/photos/*.{jpg,jpeg,png,webp}", {
  eager: true,
  query: "?url",
  import: "default",
});
export const PHOTOS = Object.keys(found).sort().map((k) => found[k]);
