const stories = {
  adventure: [
    "🧭🌋🐉⚔️🏆",
    "🚀🌌👽🛸🌍",
    "🏔️🦁🗺️🌊🎖️",
  ],
  romance: [
    "👫🌹🍷🌙💌",
    "☕😊📖🌧️❤️",
    "🎶🕯️💃🌸💍",
  ],
  horror: [
    "🌑🏚️👻🔦😱",
    "🕷️🌫️🪦⛓️😨",
    "🌩️🐺🩸🚪💀",
  ],
  comedy: [
    "🤡🍌😂🪄🎉",
    "🐔🥚🤔💡😆",
    "🦆💼📞😳🎺",
  ],
  scifi: [
    "🤖🌌🔭💫🛸",
    "🧬⚗️🦾🌐🚀",
    "👾🕹️💻🌠🔬",
  ],
};

const storyEl = document.getElementById("story");
const buttons = document.querySelectorAll(".moods button");

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const mood = btn.dataset.mood;
    const options = stories[mood];
    const picked = options[Math.floor(Math.random() * options.length)];
    storyEl.textContent = picked;
  });
});
