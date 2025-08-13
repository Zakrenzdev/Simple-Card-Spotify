// DOM Elements
const playBtn = document.getElementById("play-btn");
const playIcon = playBtn.querySelector("i");
const musicAudio = document.getElementById("music-audio");
const lyricsBox = document.getElementById("lyrics-box");
const musicCard = document.getElementById("music-card");
const progressBar = document.getElementById("progress-bar");
const progressContainer = document.getElementById("progress-container");
const currentTimeElement = document.getElementById("current-time");
const durationElement = document.getElementById("duration");
const volumeSlider = document.getElementById("volume-slider");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const switchBtn = document.getElementById("switch-btn");
const songTitle = document.getElementById("song-title");
const songArtist = document.getElementById("song-artist");
const albumArtImg = document.getElementById("album-art-img");

// Player state
let isPlaying = false;
let lyricsInterval;
let currentLyricIndex = -1;
let currentSongIndex = 0;

// Songs data
const songs = [
  {
    title: "Nightcore - Legends Never Die",
    artist: "(Against The Current) - Lyrics",
    audioSrc: "y.mp3",
    icon: "icon1.png",
    lyrics: [
      { time: 11, text: "Legends never die", translation: "Legenda tak pernah mati" },
      { time: 15, text: "When the world is calling you", translation: "Saat dunia memanggilmu" },
      { time: 18, text: "Can you hear them screaming out your name?", translation: "Bisakah kau mendengar mereka meneriakkan namamu?" },
      { time: 24, text: "Legends never die", translation: "Legenda tak pernah mati" },
      { time: 28, text: "They become a part of you", translation: "Mereka menjadi bagian darimu" },
      { time: 31, text: "Every time you bleed for reaching greatness", translation: "Setiap kali kau berkorban demi meraih kejayaan" },
      { time: 36, text: "Relentless, you survive", translation: "Tanpa henti, kau bertahan" },
      { time: 40, text: "They never lose hope when everything's cold", translation: "Mereka tak pernah kehilangan harapan saat segalanya membeku" },
      { time: 43, text: "And the fighting's near", translation: "Dan pertempuran sudah dekat" },
      { time: 47, text: "It's deep in their bones, they'll run into smoke", translation: "Itu tertanam dalam tulang mereka, mereka akan berlari ke dalam asap" },
      { time: 49, text: "When the fire is fierce", translation: "Saat api menyala hebat" },
      { time: 53, text: "Oh, pick yourself up, 'cause", translation: "Oh, bangkitlah, karena" },
      { time: 55, text: "Legends never die", translation: "Legenda tak pernah mati" },
      { time: 59, text: "When the world calls can you", translation: "Saat dunia memanggilmu, bisakah kau" },
      { time: 62, text: "Can you hear them screaming your name?", translation: "Bisakah kau mendengar mereka meneriakkan namamu?" },
      { time: 68, text: "Legends never die", translation: "Legenda tak pernah mati" },
      { time: 72, text: "They become a part of you", translation: "Mereka menjadi bagian darimu" },
      { time: 74, text: "Every time you bleed to reaching greatness", translation: "Setiap kali kau berkorban demi meraih kejayaan" },
      { time: 81, text: "Legends never die", translation: "Legenda tak pernah mati" },
      { time: 84, text: "They're signed up for immortality", translation: "Mereka mendaftar untuk keabadian" },
      { time: 87, text: "But you'll never see the price it takes", translation: "Tapi kau takkan pernah melihat harga yang harus dibayar" },
      { time: 92, text: "Scars are everywhere in their lives", translation: "Luka ada di setiap sisi hidup mereka" },
      { time: 97, text: "When all is lost they'll follow their hearts for revenge", translation: "Saat segalanya hilang, mereka mengikuti hati untuk membalas dendam" },
      { time: 103, text: "But before the start they'll ache to reach for dreams", translation: "Namun sebelum mulai, mereka merindukan untuk meraih mimpi" },
      { time: 110, text: "Oh, Pick yourself up, 'cause", translation: "Oh, bangkitlah, karena" },
      { time: 112, text: "Legends never die", translation: "Legenda tak pernah mati" },
      { time: 116, text: "When the world calls can you", translation: "Saat dunia memanggilmu, bisakah kau" },
      { time: 119, text: "Can you hear them screaming your name?", translation: "Bisakah kau mendengar mereka meneriakkan namamu?" },
      { time: 124, text: "Legends never die", translation: "Legenda tak pernah mati" },
      { time: 128, text: "They become a part of you", translation: "Mereka menjadi bagian darimu" },
      { time: 131, text: "Every time you bleed to reaching greatness", translation: "Setiap kali kau berkorban demi meraih kejayaan" },
      { time: 138, text: "Legends never die", translation: "Legenda tak pernah mati" },
      { time: 141, text: ".....", translation: "....." },
      { time: 142, text: "When the world is calling out your name", translation: "Saat dunia memanggil namamu" },
      { time: 150, text: "Begging you to fight", translation: "Memohon padamu untuk bertarung" },
      { time: 156, text: "Pick yourself up once more", translation: "Bangkitlah sekali lagi" },
      { time: 160, text: "Pick yourself up, 'cause", translation: "Bangkitlah, karena" },
      { time: 163, text: "Legends never die", translation: "Legenda tak pernah mati" },
      { time: 166, text: "When the world is calling you", translation: "Saat dunia memanggilmu" },
      { time: 170, text: "Can you hear them screaming your name?", translation: "Bisakah kau mendengar mereka meneriakkan namamu?" },
      { time: 175, text: "Legends never die", translation: "Legenda tak pernah mati" },
      { time: 179, text: "They become a part of you", translation: "Mereka menjadi bagian darimu" },
      { time: 182, text: "Every time you bleed to reaching greatness", translation: "Setiap kali kau berkorban demi meraih kejayaan" },
      { time: 188, text: "Legends never die", translation: "Legenda tak pernah mati" },
      { time: 190, text: ".....", translation: "....." }
    ]
  },
  {
    title: "Nightcore - Where We Started",
    artist: " (Lost Sky ft. Jex) - Lyrics",
    audioSrc: "z.mp3",
    icon: "icon2.png",
    lyrics: [
      { time: 1, text: "...", translation: "..." },
      { time: 12, text: "Our empty hearts and neon lights", translation: "Hati kita yang kosong dan lampu neon" },
      { time: 15, text: "They're playing with my mind", translation: "Mereka bermain dengan pikiranku" },
      { time: 18, text: "Gotta get out of here tonight", translation: "Harus pergi dari sini malam ini" },
      { time: 21, text: "Oh, I wanna run off and float", translation: "Oh, aku ingin lari dan melayang" },
      { time: 25, text: "And I'll tell myself it's fine to be alone", translation: "Dan aku bilang pada diriku tak apa sendiri" },
      { time: 31, text: "Just to find somewhere that finally feels like home", translation: "Hanya untuk menemukan tempat yang akhirnya terasa seperti rumah" },
      { time: 37, text: "I hate all this overthinking", translation: "Aku benci semua pikiran berlebihan ini" },
      { time: 43, text: "The more I swim, the more I'm sinking", translation: "Semakin aku berenang, semakin aku tenggelam" },
      { time: 45, text: "Take me to a world of silver", translation: "Bawa aku ke dunia perak" },
      { time: 48, text: "No more heartbreaks, tears, painkillers", translation: "Tak ada lagi patah hati, air mata, atau pereda sakit" },
      { time: 51, text: "Take me somewhere unfamiliar", translation: "Bawa aku ke tempat yang asing" },
      { time: 54, text: "Bring me back to where we started out", translation: "Bawa aku kembali ke tempat kita memulai" },
      { time: 62, text: "Get me out of now", translation: "Bawa aku keluar dari saat ini" },
      { time: 67, text: "To where we started out", translation: "Ke tempat kita memulai" },
      { time: 73, text: "Get me out of now", translation: "Bawa aku keluar dari saat ini" },
      { time: 79, text: "To where we started out", translation: "Ke tempat kita memulai" },
      { time: 90, text: "Get me out of now", translation: "Bawa aku keluar dari saat ini" },
      { time: 92, text: "Broken hearts and starting fights", translation: "Hati yang hancur dan memulai pertengkaran" },
      { time: 95, text: "Turning truth to lies", translation: "Mengubah kebenaran menjadi kebohongan" },
      { time: 97, text: "Gotta get out, stop wasting time", translation: "Harus pergi, berhenti membuang waktu" },
      { time: 101, text: "Yeah, I wanna run off and float", translation: "Ya, aku ingin lari dan melayang" },
      { time: 105, text: "And I'll tell myself it's fine to be alone", translation: "Dan aku bilang pada diriku tak apa sendiri" },
      { time: 111, text: "Just to find somewhere that finally feels like home", translation: "Hanya untuk menemukan tempat yang akhirnya terasa seperti rumah" },
      { time: 117, text: "I hate all this overthinking", translation: "Aku benci semua pikiran berlebihan ini" },
      { time: 123, text: "The more I swim, the more I'm sinking", translation: "Semakin aku berenang, semakin aku tenggelam" },
      { time: 126, text: "Take me to a world of silver", translation: "Bawa aku ke dunia perak" },
      { time: 128, text: "No more heartbreaks, tears, painkillers", translation: "Tak ada lagi patah hati, air mata, atau pereda sakit" },
      { time: 132, text: "Take me somewhere unfamiliar", translation: "Bawa aku ke tempat yang asing" },
      { time: 135, text: "Bring me back to where we started out", translation: "Bawa aku kembali ke tempat kita memulai" },
      { time: 141, text: "Get me out of now", translation: "Bawa aku keluar dari saat ini" },
      { time: 147, text: "To where we started out", translation: "Ke tempat kita memulai" },
      { time: 153, text: "Get me out of now", translation: "Bawa aku keluar dari saat ini" },
      { time: 158, text: "To where we started out", translation: "Ke tempat kita memulai" },
      { time: 172, text: "I'm going out", translation: "Aku pergi" },
      { time: 175, text: "Oh no, out", translation: "Oh tidak, pergi" },
      { time: 178, text: "I'm going out", translation: "Aku pergi" }
    ]
  }
];

// Utility functions
function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

function updateProgress() {
  const { currentTime, duration } = musicAudio;
  const progressPercent = (currentTime / duration) * 100;
  progressBar.style.width = `${progressPercent}%`;
  currentTimeElement.textContent = formatTime(currentTime);
}

function setProgress(e) {
  const width = this.clientWidth;
  const clickX = e.offsetX;
  const duration = musicAudio.duration;
  musicAudio.currentTime = (clickX / width) * duration;
}

function updateDuration() {
  durationElement.textContent = formatTime(musicAudio.duration);
}

function startLyrics() {
  clearInterval(lyricsInterval);
  const currentLyrics = songs[currentSongIndex].lyrics;

  lyricsInterval = setInterval(() => {  
    const currentTime = Math.floor(musicAudio.currentTime);  
    let latestIndex = -1;  
      
    for (let i = 0; i < currentLyrics.length; i++) {  
      if (currentLyrics[i].time <= currentTime) {  
        latestIndex = i;  
      } else {  
        break;  
      }  
    }  
      
    if (latestIndex !== -1 && latestIndex !== currentLyricIndex) {  
      currentLyricIndex = latestIndex;  
      lyricsBox.innerHTML = `  
        <div class="lyrics-line">  
          <span class="original">${currentLyrics[latestIndex].text}</span>  
          <span class="translation">${currentLyrics[latestIndex].translation}</span>  
        </div>  
      `;  
    }  
  }, 200);
}

function togglePlay() {
  if (isPlaying) {
    musicAudio.pause();
    playIcon.classList.replace("fa-pause", "fa-play");
    musicCard.classList.remove("playing");
    clearInterval(lyricsInterval);
  } else {
    musicAudio.play();
    playIcon.classList.replace("fa-play", "fa-pause");
    musicCard.classList.add("playing");
    startLyrics();
  }
  isPlaying = !isPlaying;
}

function setVolume() {
  musicAudio.volume = this.value;
}

function switchSong() {
  // Fade out animation
  musicCard.classList.add('fade-out');
  songTitle.classList.add('fade-out');

  setTimeout(() => {  
    // Change song  
    currentSongIndex = (currentSongIndex + 1) % songs.length;  
    const song = songs[currentSongIndex];  
      
    // Update player  
    musicAudio.src = song.audioSrc;  
    songTitle.textContent = song.title;  
    songArtist.textContent = song.artist;  
    albumArtImg.src = song.icon;
    albumArtImg.alt = `${song.title} Icon`;
      
    // Reset player state  
    progressBar.style.width = '0%';  
    currentTimeElement.textContent = '0:00';  
    currentLyricIndex = -1;  
    lyricsBox.innerHTML = `  
      <div class="lyrics-line">  
        <span class="original">Lirik akan muncul ketika kamu memulai musik</span>  
        <span class="translation">(Terjemahan lirik akan muncul disini)</span>  
      </div>  
    `;  
      
    // If was playing, continue playing new song  
    if (isPlaying) {  
      musicAudio.play()  
        .then(() => {  
          startLyrics();  
        })  
        .catch(error => {  
          console.error("Playback failed:", error);  
        });  
    }  
      
    // Fade in animation  
    musicCard.classList.remove('fade-out');  
    musicCard.classList.add('fade-in');  
    songTitle.classList.remove('fade-out');  
    songTitle.classList.add('fade-in');  
      
    // Remove animation classes after animation completes  
    setTimeout(() => {  
      musicCard.classList.remove('fade-in');  
      songTitle.classList.remove('fade-in');  
    }, 500);  
  }, 300);
}

function rewind() {
  musicAudio.currentTime = Math.max(0, musicAudio.currentTime - 5);
}

function forward() {
  musicAudio.currentTime = Math.min(musicAudio.duration, musicAudio.currentTime + 5);
}

// Event listeners
playBtn.addEventListener("click", togglePlay);
musicAudio.addEventListener("timeupdate", updateProgress);
musicAudio.addEventListener("loadedmetadata", updateDuration);
musicAudio.addEventListener("ended", () => {
  isPlaying = false;
  playIcon.classList.replace("fa-pause", "fa-play");
  musicCard.classList.remove("playing");
  progressBar.style.width = '0%';
  currentTimeElement.textContent = '0:00';
  clearInterval(lyricsInterval);
  lyricsBox.innerHTML = `<div class="lyrics-line"><span class="original">Musik telah selesai</span><span class="translation">(The music has ended)</span></div>`;
});
progressContainer.addEventListener("click", setProgress);
volumeSlider.addEventListener("input", setVolume);
prevBtn.addEventListener("click", rewind);
nextBtn.addEventListener("click", forward);
switchBtn.addEventListener("click", switchSong);

// Initialize player
musicAudio.volume = volumeSlider.value;
albumArtImg.src = songs[currentSongIndex].icon;
albumArtImg.alt = `${songs[currentSongIndex].title} Icon`;