console.log("Welcome to Spotify");


// ======================================
// INITIAL VARIABLES
// ======================================

let songIndex = 0;

let audioElement = new Audio();

let masterPlay = document.getElementById("masterPlay");
let myProgressBar = document.getElementById("myProgressBar");
let gif = document.getElementById("gif");
let masterSongName = document.getElementById("masterSongName");

let songItems = Array.from(
    document.getElementsByClassName("songItem")
);


// ======================================
// SONG LIST
// ======================================

let songs = [

    {
        songName: "Warriyo - Mortals [NCS Release]",
        filePath: "songs/1.mp3",
        coverPath: "covers/1.jpg"
    },

    {
        songName: "Cielo - Huma-Huma",
        filePath: "songs/2.mp3",
        coverPath: "covers/2.jpg"
    },

    {
        songName: "DEAF KEV - Invincible [NCS Release]",
        filePath: "songs/3.mp3",
        coverPath: "covers/3.jpg"
    },

    {
        songName: "Different Heaven & EH!DE - My Heart",
        filePath: "songs/4.mp3",
        coverPath: "covers/4.jpg"
    },

    {
        songName: "Janji - Heroes Tonight",
        filePath: "songs/5.mp3",
        coverPath: "covers/5.jpg"
    },

    {
        songName: "Rabba - Salam-e-Ishq",
        filePath: "songs/6.mp3",
        coverPath: "covers/6.jpg"
    },

    {
        songName: "Sakhiyaan",
        filePath: "songs/7.mp3",
        coverPath: "covers/7.jpg"
    },

    {
        songName: "Bhula Dena",
        filePath: "songs/8.mp3",
        coverPath: "covers/8.jpg"
    },

    {
        songName: "Tumhari Kasam",
        filePath: "songs/9.mp3",
        coverPath: "covers/9.jpg"
    },

    {
        songName: "Na Jaana",
        filePath: "songs/10.mp3",
        coverPath: "covers/10.jpg"
    }

];


// ======================================
// LOAD SONGS INTO HTML
// ======================================

songItems.forEach((element, i) => {

    let image = element.getElementsByTagName("img")[0];

    let name = element.getElementsByClassName("songName")[0];

    image.src = songs[i].coverPath;

    name.innerText = songs[i].songName;

});


// ======================================
// LOAD FIRST SONG
// ======================================

audioElement.src = songs[0].filePath;


// ======================================
// PLAY / PAUSE MASTER BUTTON
// ======================================

masterPlay.addEventListener("click", () => {

    if (audioElement.paused) {

        audioElement.play();

        masterPlay.classList.remove("fa-circle-play");
        masterPlay.classList.add("fa-circle-pause");

        gif.style.opacity = 1;

    } else {

        audioElement.pause();

        masterPlay.classList.remove("fa-circle-pause");
        masterPlay.classList.add("fa-circle-play");

        gif.style.opacity = 0;
    }

});


// ======================================
// UPDATE PROGRESS BAR
// ======================================

audioElement.addEventListener("timeupdate", () => {

    if (!isNaN(audioElement.duration) && audioElement.duration > 0) {

        let progress =
            parseInt(
                (audioElement.currentTime / audioElement.duration) * 100
            );

        myProgressBar.value = progress;
    }

});


// ======================================
// SEEK SONG
// ======================================

myProgressBar.addEventListener("input", () => {

    if (!isNaN(audioElement.duration)) {

        audioElement.currentTime =
            (myProgressBar.value * audioElement.duration) / 100;
    }

});


// ======================================
// RESET ALL SONG PLAY BUTTONS
// ======================================

function makeAllPlays() {

    let playButtons =
        Array.from(
            document.getElementsByClassName("songItemPlay")
        );

    playButtons.forEach((element) => {

        element.classList.remove("fa-circle-pause");

        element.classList.add("fa-circle-play");

    });

}


// ======================================
// LOAD AND PLAY SONG
// ======================================

function playSong(index) {

    songIndex = index;

    audioElement.src = songs[songIndex].filePath;

    masterSongName.innerText =
        songs[songIndex].songName;

    audioElement.currentTime = 0;

    audioElement.play();

    myProgressBar.value = 0;

    masterPlay.classList.remove("fa-circle-play");

    masterPlay.classList.add("fa-circle-pause");

    gif.style.opacity = 1;

    makeAllPlays();

    let buttons =
        Array.from(
            document.getElementsByClassName("songItemPlay")
        );

    buttons[songIndex].classList.remove("fa-circle-play");

    buttons[songIndex].classList.add("fa-circle-pause");

}


// ======================================
// SONG LIST PLAY BUTTONS
// ======================================

let songPlayButtons =
    Array.from(
        document.getElementsByClassName("songItemPlay")
    );


songPlayButtons.forEach((element) => {

    element.addEventListener("click", (e) => {

        let index =
            parseInt(e.currentTarget.id);

        playSong(index);

    });

});


// ======================================
// NEXT BUTTON
// ======================================

document.getElementById("next").addEventListener("click", () => {

    songIndex++;

    if (songIndex >= songs.length) {

        songIndex = 0;
    }

    playSong(songIndex);

});


// ======================================
// PREVIOUS BUTTON
// ======================================

document.getElementById("previous").addEventListener("click", () => {

    songIndex--;

    if (songIndex < 0) {

        songIndex = songs.length - 1;
    }

    playSong(songIndex);

});


// ======================================
// AUTOMATICALLY PLAY NEXT SONG
// ======================================

audioElement.addEventListener("ended", () => {

    songIndex++;

    if (songIndex >= songs.length) {

        songIndex = 0;
    }

    playSong(songIndex);

});