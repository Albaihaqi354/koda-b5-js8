const movie= {
    id: 1,
    title: "Deadpool",
    image: "Deadpool.jpg",
    genre: [
        "komedi",
        "laga",
        "Super Hero",
        "Roman",
        "Petualangan",
        "Drama"
    ],
    cast: [
        {name: "Ryan Reynold", role: "Deadpool" },
        {name: "Emma corrin", role: "Cassandra Nova" },
        {name: "Matthew", role: "Mr. Paradox" }
    ],

    get infoFilm() {
        return `Judul: ${this.title}, Gambar: ${this.image}, Genre: ${this.genre}`
    },

    get infoCast() {
        return `Pemeran: ${this.cast[0].name}, ${this.cast[1].name}, ${this.cast[2].name}`
    },

    set gantiTitle(titleBaru) {
        this.title = titleBaru
    },

    set gantiImage(imageBaru) {
        this.image = imageBaru
    }
}

console.log(movie.infoFilm)
console.log(movie.infoCast)

movie.gantiTitle = "Deadpool 3"
movie.gantiImage = "Deadpool3.jpg"

console.log(movie.infoFilm)