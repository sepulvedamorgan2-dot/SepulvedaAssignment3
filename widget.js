class Song {
    constructor(title, artist, length, albumImg) {
        this.title = title
        this.artist = artist
        this.length = length
        this.albumImg = albumImg
    }
}
const playlistChoice = document.getElementById('playlist')
const playlistOutput = document.getElementById('playlistOutput')
const title = document.getElementById('title')
const artist = document.getElementById('artist')
const slength = document.getElementById('length')
const albumimg = document.getElementById('albumimg')

function test() {
    if (playlistChoice.value === 'workout') {
        console.log(1)
        document.documentElement.style.setProperty('--color-dark', 'red');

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
    }else if (playlistChoice.value === 'study') {
        console.log(1)
        document.documentElement.style.setProperty('--color-dark', 'red');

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
}

function swapPlaylist() {
    if (playlistChoice.value === 'workout') {
        console.log(1)
        document.documentElement.style.setProperty('--color-dark', 'red');
    } else if (playlistChoice.value === 'study') {
        console.log(2)
        document.documentElement.style.setProperty('--color-dark', 'orange');
    } else if (playlistChoice.value === 'party') {
        console.log(3)
        document.documentElement.style.setProperty('--color-dark', 'pink');
    } else if (playlistChoice.value === 'driving') {
        console.log(4)
        document.documentElement.style.setProperty('--color-dark', 'green');
    }

}
