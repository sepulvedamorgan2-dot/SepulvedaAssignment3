class Song {
    constructor(title, artist, length, albumImg) {
        this.title = title
        this.artist = artist
        this.length = length
        this.albumImg = albumImg
    }
}


const playlistChoice = document.getElementById('playlist')
let playlistOutput = document.getElementById('playlistOutput')
function listCheck() {
    if (playlistChoice.value === 'workout') {
        console.log(1)
        swapPlaylist()
        playlistOutput = document.getElementById('playlistOutput1')


    } else if (playlistChoice.value === 'study') {
        console.log(2)

        swapPlaylist()
        playlistOutput = document.getElementById('playlistOutput2')
    } else if (playlistChoice.value === 'party') {
        console.log(3)

        swapPlaylist()
        playlistOutput = document.getElementById('playlistOutput3')
    } else if (playlistChoice.value === 'driving') {
        console.log(4)

        swapPlaylist()
        playlistOutput = document.getElementById('playlistOutput4')
    }

}
const title = document.getElementById('title')
const artist = document.getElementById('artist')
const slength = document.getElementById('length')
const albumimg = document.getElementById('albumimg')

function test() {
    listCheck();
    if (playlistChoice.value === 'workout') {
        console.log(1)

        listfunction()
    } else if (playlistChoice.value === 'study') {
        console.log(1)
        listfunction();
    }
    else if (playlistChoice.value === 'party') {
        console.log(1)

        listfunction()
        console.log(playlistOutput);
    }
    else if (playlistChoice.value === 'driving') {
        console.log(1)

        listfunction()

        console.log(playlistOutput);
    }
}

function swapPlaylist() {
    if (playlistChoice.value === 'workout') {
        console.log(1)
        document.documentElement.style.setProperty('--color-dark', '#f7f4f2');
        document.documentElement.style.setProperty('--color-light', '#2d2a26');
        document.documentElement.style.setProperty('--color-link', '#e76f51');
        document.documentElement.style.setProperty('--color-accent', '#f4a261');

        playlistOutput = document.getElementById('playlistOutput1').style.display = 'flex'
        playlistOutput = document.getElementById('playlistOutput2').style.display = 'none'
        playlistOutput = document.getElementById('playlistOutput3').style.display = 'none'
        playlistOutput = document.getElementById('playlistOutput4').style.display = 'none'

    } else if (playlistChoice.value === 'study') {
        console.log(2)
        document.documentElement.style.setProperty('--color-dark', '#fdf4f8');   // soft pink background
        document.documentElement.style.setProperty('--color-light', '#2f2430');  // deeper text (more contrast)
        document.documentElement.style.setProperty('--color-link', '#c084b3');   // muted mauve (less neon)
        document.documentElement.style.setProperty('--color-accent', '#f6a6c1'); // warm pink accent   // soft golden yellow
        playlistOutput = document.getElementById('playlistOutput1').style.display = 'none'
        playlistOutput = document.getElementById('playlistOutput2').style.display = 'flex'
        playlistOutput = document.getElementById('playlistOutput3').style.display = 'none'
        playlistOutput = document.getElementById('playlistOutput4').style.display = 'none'

    } else if (playlistChoice.value === 'party') {
        console.log(3)
        document.documentElement.style.setProperty('--color-dark', '#fdf4f8');
        document.documentElement.style.setProperty('--color-light', '#3a2e39');
        document.documentElement.style.setProperty('--color-link', '#d291bc');
        document.documentElement.style.setProperty('--color-accent', '#f7aef8');

        playlistOutput = document.getElementById('playlistOutput1').style.display = 'none'
        playlistOutput = document.getElementById('playlistOutput2').style.display = 'none'
        playlistOutput = document.getElementById('playlistOutput3').style.display = 'flex'
        playlistOutput = document.getElementById('playlistOutput4').style.display = 'none'

    } else if (playlistChoice.value === 'driving') {
        console.log(4)
        document.documentElement.style.setProperty('--color-dark', '#f2f7f9');
        document.documentElement.style.setProperty('--color-light', '#1f2d3a');
        document.documentElement.style.setProperty('--color-link', '#5dade2');
        document.documentElement.style.setProperty('--color-accent', '#a9d6e5');

        playlistOutput = document.getElementById('playlistOutput1').style.display = 'none'
        playlistOutput = document.getElementById('playlistOutput2').style.display = 'none'
        playlistOutput = document.getElementById('playlistOutput3').style.display = 'none'
        playlistOutput = document.getElementById('playlistOutput4').style.display = 'flex'
    }

}

function listfunction() {
    console.log(1)
    const inputtedSong = new Song(title.value, artist.value, slength.value, albumimg.value)
    const eleToAdd = document.createElement('div')
    console.log(inputtedSong);
    eleToAdd.innerHTML = `<div class="songcard">
                            <img src="${albumimg.value}" alt="">
                            <div>
                                <p id="songtitle">${title.value}</p>
                                <p>${artist.value}</p>
                                <em id="length"> ${slength.value}</em>
                            </div>
                            
                        </div>`
    playlistOutput.append(eleToAdd)
    console.log(playlistOutput);
}