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
        document.documentElement.style.setProperty('--color-dark', 'red');
        playlistOutput = document.getElementById('playlistOutput1')


    } else if (playlistChoice.value === 'study') {
        console.log(2)
        document.documentElement.style.setProperty('--color-dark', 'orange');
        playlistOutput = document.getElementById('playlistOutput2')
    } else if (playlistChoice.value === 'party') {
        console.log(3)
        document.documentElement.style.setProperty('--color-dark', 'pink');
        playlistOutput = document.getElementById('playlistOutput3')
    } else if (playlistChoice.value === 'driving') {
        console.log(4)
        document.documentElement.style.setProperty('--color-dark', 'green');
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
        document.documentElement.style.setProperty('--color-dark', 'red');
        listfunction()
    } else if (playlistChoice.value === 'study') {
        console.log(1)
        listfunction();
    }
    else if (playlistChoice.value === 'party') {
        console.log(1)
        document.documentElement.style.setProperty('--color-dark', 'red');
        listfunction()
        console.log(playlistOutput);
    }
    else if (playlistChoice.value === 'driving') {
        console.log(1)
        document.documentElement.style.setProperty('--color-dark', 'red');
        listfunction()

        console.log(playlistOutput);
    }
}

function swapPlaylist() {
    if (playlistChoice.value === 'workout') {
        console.log(1)
        document.documentElement.style.setProperty('--color-dark', 'red');
        playlistOutput = document.getElementById('playlistOutput1').style.display = 'block'
        playlistOutput = document.getElementById('playlistOutput2').style.display = 'none'
        playlistOutput = document.getElementById('playlistOutput3').style.display = 'none'
        playlistOutput = document.getElementById('playlistOutput4').style.display = 'none'
    } else if (playlistChoice.value === 'study') {
        console.log(2)
        document.documentElement.style.setProperty('--color-dark', 'orange');
        playlistOutput = document.getElementById('playlistOutput1').style.display = 'none'
        playlistOutput = document.getElementById('playlistOutput2').style.display = 'block'
        playlistOutput = document.getElementById('playlistOutput3').style.display = 'none'
        playlistOutput = document.getElementById('playlistOutput4').style.display = 'none'
    } else if (playlistChoice.value === 'party') {
        console.log(3)
        document.documentElement.style.setProperty('--color-dark', 'pink');
        playlistOutput = document.getElementById('playlistOutput1').style.display = 'none'
        playlistOutput = document.getElementById('playlistOutput2').style.display = 'none'
        playlistOutput = document.getElementById('playlistOutput3').style.display = 'block'
        playlistOutput = document.getElementById('playlistOutput4').style.display = 'none'
    } else if (playlistChoice.value === 'driving') {
        console.log(4)
        document.documentElement.style.setProperty('--color-dark', 'green');
        playlistOutput = document.getElementById('playlistOutput1').style.display = 'none'
        playlistOutput = document.getElementById('playlistOutput2').style.display = 'none'
        playlistOutput = document.getElementById('playlistOutput3').style.display = 'none'
        playlistOutput = document.getElementById('playlistOutput4').style.display = 'block'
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
                                <p>${title.value}</p>
                                <p>${artist.value}</p>
                                <p>${slength.value}</p>
                            </div>
                            
                        </div>`
    playlistOutput.append(eleToAdd)
    console.log(playlistOutput);
}