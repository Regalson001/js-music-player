const playlistSongs = document.getElementById("playlist-songs");
const playButton = document.getElementById("play");
const pauseButton = document.getElementById("pause");
const nextButton = document.getElementById("next");
const previousButton = document.getElementById("previous");
const shuffleButton = document.getElementById("shuffle");
const playingSong = document.getElementById("player-song-title");
const songArtist = document.getElementById("player-song-artist");

const allSongs = [
  {
    id: 0,
    title: "Scratching The Surface",
    artist: "Quincy Larson",
    duration: "4:25",
    src: "https://cdn.freecodecamp.org/curriculum/js-music-player/scratching-the-surface.mp3",
  },
  {
    id: 1,
    title: "Can't Stay Down",
    artist: "Quincy Larson",
    duration: "4:15",
    src: "https://cdn.freecodecamp.org/curriculum/js-music-player/cant-stay-down.mp3",
  },
  {
    id: 2,
    title: "Still Learning",
    artist: "Quincy Larson",
    duration: "3:51",
    src: "https://cdn.freecodecamp.org/curriculum/js-music-player/still-learning.mp3",
  },
];

const audio = new Audio();

let userData = {
  songs: [...allSongs],
  currentSong: null,
  songCurrentTime: 0,
};

const getCurrentSongIndex = () =>
  userData.songs.indexOf(userData.currentSong);

const getNextSong = () => {
  const currentIndex = getCurrentSongIndex();
  return userData.songs[currentIndex + 1];
};

const getPreviousSong = () => {
  const currentIndex = getCurrentSongIndex();
  return userData.songs[currentIndex - 1];
};

const highlightCurrentSong = () => {
  const previousSongElement = document.querySelector(
    '.playlist-song[aria-current="true"]'
  );

  if (previousSongElement) {
    previousSongElement.removeAttribute("aria-current");
  }

  const songToHighlight = document.getElementById(
    `song-${userData.currentSong?.id}`
  );

  if (songToHighlight) {
    songToHighlight.setAttribute("aria-current", "true");
  }
};

const setPlayerDisplay = () => {
  playingSong.textContent = userData?.currentSong?.title || "";
  songArtist.textContent = userData?.currentSong?.artist || "";
};

const setPlayButtonAccessibleText = () => {
  const song = userData?.currentSong;

  playButton.setAttribute(
    "aria-label",
    song ? `Play ${song.title}` : "Play"
  );
};

const playSong = (id, start = true) => {
  const song = userData.songs.find((track) => track.id === id);
  if (!song) return;

  audio.src = song.src;
  audio.title = song.title;

  if (userData.currentSong === null || start) {
    audio.currentTime = 0;
  } else {
    audio.currentTime = userData.songCurrentTime;
  }

  userData.currentSong = song;
  playButton.classList.add("playing");

  setPlayerDisplay();
  highlightCurrentSong();
  setPlayButtonAccessibleText();
  audio.play();
};

const pauseSong = () => {
  userData.songCurrentTime = audio.currentTime;
  playButton.classList.remove("playing");
  audio.pause();
};

const playNextSong = () => {
  if (userData.currentSong === null) {
    playSong(userData.songs[0].id);
  } else {
    const nextSong = getNextSong();

    if (nextSong) {
      playSong(nextSong.id);
    } else {
      userData.currentSong = null;
      userData.songCurrentTime = 0;
      pauseSong();
      setPlayerDisplay();
      highlightCurrentSong();
      setPlayButtonAccessibleText();
    }
  }
};

const playPreviousSong = () => {
  if (userData.currentSong === null) {
    return;
  }

  const previousSong = getPreviousSong();

  if (previousSong) {
    playSong(previousSong.id);
  } else {
    playSong(userData.songs[0].id);
  }
};

const shuffle = () => {
  userData.songs.sort(() => Math.random() - 0.5);
  userData.currentSong = null;
  userData.songCurrentTime = 0;
  renderSongs(userData.songs);
  pauseSong();
  setPlayerDisplay();
  highlightCurrentSong();
  setPlayButtonAccessibleText();
};

const deleteSong = (id) => {
  if (userData?.currentSong?.id === id) {
    userData.currentSong = null;
    userData.songCurrentTime = 0;
    pauseSong();
    setPlayerDisplay();
    highlightCurrentSong();
    setPlayButtonAccessibleText();
  }

  userData.songs = userData.songs.filter((song) => song.id !== id);
  renderSongs(userData.songs);
};

const renderSongs = (array) => {
  const songsHTML = array
    .map((song) => {
      return `
      <li id="song-${song.id}" class="playlist-song">
        <button type="button" class="playlist-song-info" onclick="playSong(${song.id})">
          <span class="playlist-song-title">${song.title}</span>
          <span class="playlist-song-artist">${song.artist}</span>
          <span class="playlist-song-duration">${song.duration}</span>
        </button>
        <button
          type="button"
          class="playlist-song-delete"
          aria-label="Delete ${song.title}"
          onclick="deleteSong(${song.id})"
        >
          Remove
        </button>
      </li>
      `;
    })
    .join("");

  playlistSongs.innerHTML = songsHTML;
};

playButton.addEventListener("click", () => {
  if (userData.currentSong === null) {
    playSong(userData.songs[0].id);
  } else {
    playSong(userData.currentSong.id, false);
  }
});

pauseButton.addEventListener("click", pauseSong);
nextButton.addEventListener("click", playNextSong);
previousButton.addEventListener("click", playPreviousSong);
shuffleButton.addEventListener("click", shuffle);
audio.addEventListener("ended", playNextSong);

renderSongs(userData.songs);
setPlayButtonAccessibleText();
