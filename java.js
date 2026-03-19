let inicio = document.getElementById("inicio")
let fim = document.getElementById("fim")
let iniciar = document.getElementById("iniciar")
let mostrarcontador = document.getElementById("mostrarcontador")

let intervalo 

// inicio.value
// fim.value

let contar 




iniciar.addEventListener("click",()=>{

    let valorinicio = Number(inicio.value)
    let valorfim = Number(fim.value)

    if (inicio.value === "" && fim.value === "") {
        alert("vazio adicione valores")
    }
    else{
        alert("contar")
    }

    let atual = setInterval(()=>{
        mostrarcontador.innerHTML = atual

        if (atual >= valorfim) {
            clearInterval(intervalo)
        }
        atual++

    },1000)

    // contar = setTimeout(inicio - fim)

    // mostrarcontador = contar
    // mostrarcontador.innerHTML = contar

})


