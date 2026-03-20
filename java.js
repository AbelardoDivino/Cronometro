let inicio = document.getElementById("inicio")
let fim = document.getElementById("fim")
let iniciar = document.getElementById("iniciar")
let mostrarcontador = document.getElementById("mostrarcontador")

let intervalo

console.log("JS carregado")

iniciar.addEventListener("click", () => {

    console.log("clicou")

    if (inicio.value === "" || fim.value === "") {
        alert("Preencha os campos")
        return
    }

    clearInterval(intervalo)

    let valorinicio = Number(inicio.value)
    let valorfim = Number(fim.value)

    let tempo = valorinicio

    intervalo = setInterval(() => {

        console.log("tempo:", tempo)

        mostrarcontador.innerHTML = tempo

        tempo++

        if (tempo > valorfim) {
            clearInterval(intervalo)
        }

    }, 1000)

})