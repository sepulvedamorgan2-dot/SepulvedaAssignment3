class Song{
    constructor(title, artist, length, albumImg){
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

function test(){
    const inputtedSong = new Song(title, artist, slength, albumimg)
    const eleToAdd = document.createElement('div')
    console.log(inputtedSong);
    eleToAdd.innerHTML = `test`




    
    playlistOutput.append(eleToAdd)
}