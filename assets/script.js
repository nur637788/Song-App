const container = document.querySelector(".music_player"),
    musicImg = container.querySelector(".imgBox img"),
    musicName = container.querySelector(".songDetails .name"),
    musicArtist = container.querySelector(".songDetails .artist"),
    mainAudio = container.querySelector("#mainAudio"),
    playPauseBtn = container.querySelector(".play-pause"),
    nextBtn = container.querySelector("#next"),
    prevBtn = container.querySelector("#prev"),
    repeatBtn = container.querySelector("#repeat-plist"),
    progressBar = container.querySelector(".progress-bar"),
    progressArea = container.querySelector(".progressBox"),
    musicList = document.querySelector(".music_list ul");

// index of the current song
let musicIndex = 1;

// load song initially
window.addEventListener("load", () => {
    loadMusic(musicIndex);
    loadMusicList();
});

// load song data
function loadMusic(indexNumb) {
    musicName.innerText = allMusic[indexNumb - 1].name;
    musicArtist.innerText = allMusic[indexNumb - 1].artist;
    musicImg.src = `./assets/images/${allMusic[indexNumb - 1].img}.jpg`;
    mainAudio.src = `./assets/music/${allMusic[indexNumb - 1].src}.mp3`;
}

// play song
function playMusic() {
    container.classList.add("paused");
    playPauseBtn.querySelector("i").innerText = "pause";
    mainAudio.play();
}

// pause song
function pauseMusic() {
    container.classList.remove("paused");
    playPauseBtn.querySelector("i").innerText = "play_arrow";
    mainAudio.pause();
}

// next song
function nextMusic() {
    musicIndex++;
    if (musicIndex > allMusic.length) musicIndex = 1;
    loadMusic(musicIndex);
    playMusic();
}

// previous song
function prevMusic() {
    musicIndex--;
    if (musicIndex < 1) musicIndex = allMusic.length;
    loadMusic(musicIndex);
    playMusic();
}

// play/pause button
playPauseBtn.addEventListener("click", () => {
    const isMusicPaused = container.classList.contains("paused");
    isMusicPaused ? pauseMusic() : playMusic();
});

// next/prev buttons
nextBtn.addEventListener("click", nextMusic);
prevBtn.addEventListener("click", prevMusic);

// update progress bar
mainAudio.addEventListener("timeupdate", (e) => {
    const currentTime = e.target.currentTime;
    const duration = e.target.duration;
    let progressWidth = (currentTime / duration) * 100;
    progressBar.style.width = `${progressWidth}%`;
});

// set song current time by clicking progress bar
progressArea.addEventListener("click", (e) => {
    let progressWidth = progressArea.clientWidth;
    let clickedOffsetX = e.offsetX;
    let songDuration = mainAudio.duration;

    mainAudio.currentTime = (clickedOffsetX / progressWidth) * songDuration;
    playMusic();
});

// when song ends
mainAudio.addEventListener("ended", nextMusic);

// repeat button click
repeatBtn.addEventListener("click", () => {
    let icon = repeatBtn.innerText;

    switch (icon) {
        case "repeat":
            repeatBtn.innerText = "repeat_one";
            repeatBtn.setAttribute("title", "Song Looped");
            break;
        case "repeat_one":
            repeatBtn.innerText = "shuffle";
            repeatBtn.setAttribute("title", "Playback Shuffled");
            break;
        case "shuffle":
            repeatBtn.innerText = "repeat";
            repeatBtn.setAttribute("title", "Playlist Looped");
            break;
    }
});

// load all songs into list
function loadMusicList() {
    allMusic.forEach((song, index) => {
        let li = document.createElement("li");
        li.innerHTML = `
            <div class="row">
                <span>${song.name}</span>
                <p>${song.artist}</p>
            </div>
            <span class="audio-duration">00:00</span>
        `;
        li.addEventListener("click", () => {
            musicIndex = index + 1;
            loadMusic(musicIndex);
            playMusic();
        });
        musicList.appendChild(li);
    });
}
