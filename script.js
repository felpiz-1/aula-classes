const elemento = {
 button : document.querySelector("button"),
 body : document.querySelector("body"),
 h1 : document.querySelector("h1"),
};

elemento.button.addEventListener('click', ()=>{
    elemento.body.classList.toggle("body-dark");
    elemento.button.classList.toggle("button-dark")

    if(elemento.body.classList.contains('body-dark')){
        elemento.h1.innerText = "Modo Escuro Ativado"
        elemento.button.innerText = "Light Mode"
    }else{
        elemento.h1.innerText = "Modo Escuro Desativado"
        elemento.button.innerText = "Dark Mode"
    }
});


// button.addEventListener('click', () => {
//     body.classList.toggle("body-dark");

    // button.classList.toggle("bot");
    // div.classList.toggle('ocultar-elemento');

    // if(div.classList.contains('ocultar-elemento')){
    //     alert("Elemento ocultado")
    // }
// })