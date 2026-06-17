const formulario = document.getElementById("formulario")

const lista = document.getElementById("lista")

const installBtn = document.getElementById("installBtn")

let entradas = JSON.parse(

localStorage.getItem("diario")

) || []

function salvar(){

localStorage.setItem(

"diario",

JSON.stringify(entradas)

)

}

function renderizar(){

lista.innerHTML = ""

if(entradas.length === 0){

lista.innerHTML =

"<p>Nenhuma atividade cadastrada.</p>"

return

}

entradas.forEach(item=>{

const card = document.createElement("div")

card.className = "card"

card.innerHTML = `

<h3>${item.titulo}</h3>

<p>${item.descricao}</p>

<small>${item.data}</small>

<button
class="excluir"
onclick="removerEntrada(${item.id})"
>

Excluir

</button>

`

lista.appendChild(card)

})

}

formulario.addEventListener(

"submit",

(e)=>{

e.preventDefault()

const titulo =

document.getElementById("titulo")

const descricao =

document.getElementById("descricao")

const data =

document.getElementById("data")

const novaEntrada = {

id:Date.now(),

titulo:titulo.value,

descricao:descricao.value,

data:data.value

}

entradas.unshift(novaEntrada)

salvar()

renderizar()

formulario.reset()

}

)

function removerEntrada(id){

entradas = entradas.filter(

item=>item.id !== id

)

salvar()

renderizar()

}

renderizar()

if("serviceWorker" in navigator){

window.addEventListener(

"load",

()=>{

navigator.serviceWorker.register(

"./service-worker.js"

)

}

)

}

let deferredPrompt

window.addEventListener(

"beforeinstallprompt",

(e)=>{

e.preventDefault()

deferredPrompt = e

installBtn.style.display = "block"

}

)

installBtn.addEventListener(

"click",

async()=>{

if(!deferredPrompt){

return

}

deferredPrompt.prompt()

await deferredPrompt.userChoice

installBtn.style.display = "none"

}

)