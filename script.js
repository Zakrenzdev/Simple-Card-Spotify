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

let isPlaying = false;
let lyricsInterval;
let currentLyricIndex = -1;

const lyrics = [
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
];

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
    lyricsInterval = setInterval(() => {
        const currentTime = Math.floor(musicAudio.currentTime);
        let latestIndex = -1;
        for (let i = 0; i < lyrics.length; i++) {
            if (lyrics[i].time <= currentTime) latestIndex = i;
            else break;
        }
        if (latestIndex !== -1 && latestIndex !== currentLyricIndex) {
            currentLyricIndex = latestIndex;
            lyricsBox.innerHTML = `
                <div style="font-size: 1.2em; font-weight: bold;">${lyrics[latestIndex].text}</div>
                <div style="font-size: 0.9em; opacity: 0.7;">${lyrics[latestIndex].translation}</div>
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
    lyricsBox.textContent = "";
});
progressContainer.addEventListener("click", setProgress);
volumeSlider.addEventListener("input", setVolume);
musicAudio.volume = volumeSlider.value;

const backwardBtn = document.querySelector(".controls .control-btn:nth-child(1)");
const forwardBtn = document.querySelector(".controls .control-btn:nth-child(3)");
function rewind() {
    musicAudio.currentTime = Math.max(0, musicAudio.currentTime - 5);
}

function forward() {
    musicAudio.currentTime = Math.min(musicAudio.duration, musicAudio.currentTime + 5);
}

backwardBtn.addEventListener("click", rewind);
forwardBtn.addEventListener("click", forward);