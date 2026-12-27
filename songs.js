fetch("songs.json")
    .then(response => response.json())
    .then(songs => {
        console.log(songs);
    
    
const songList=document.querySelector(".song-list")

let currentAudio = null;
let currentPlayButton = null;
songs.forEach(song=>{const songRow=document.createElement("div");
    songRow.classList.add("song")

    const songName = document.createElement("span");
    songName.textContent = song;

   const audio= document.createElement("audio");
   audio.src="music/" + song;

   const playButton=document.createElement("button");
   playButton.textContent="play";

  playButton.addEventListener("click", () => {

    if (audio.paused) {

        if (currentAudio && currentAudio !== audio) {
            currentAudio.pause();
            currentAudio.currentTime = 0;
            currentPlayButton.textContent="Play";
        }

        currentAudio = audio;
        currentPlayButton=playButton
        audio.play();
        playButton.textContent = "Pause";

    } else {

        audio.pause();
        playButton.textContent = "Play";

    }

});

audio.addEventListener("ended", () => {
    playButton.textContent = "Play";

    if (currentAudio === audio) {
        currentAudio = null;
    }
});
          

    const downloadButton=document.createElement("a");
    downloadButton.textContent="Download";
    downloadButton.href="music/" + song;
    downloadButton.download = song;
    songRow.appendChild(songName);
    songRow.appendChild(playButton);
    songRow.appendChild(downloadButton);
    songList.appendChild(songRow);
            });
        });
