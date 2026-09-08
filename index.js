

window.onload = function(){
    SomarImagens()
}

function SomarImagens() {
    let imagens = document.querySelectorAll('img')
    let soma = 0;
imagens.forEach((imags)=>{
        soma = soma + imags.offsetWidth
       
    
})
     console.log(soma)
}

const links = document.querySelectorAll('a')

links.forEach((link)=>{
    const linkHeght = link.offsetWidth
    const linkWitdh = link.offsetHeight
    if(linkHeght >= 48 && linkWitdh >=48 ){
        console.log(`O ${link} Tem Acessibildades Recomandadas pelo google`)
    } else {
        console.log(`O ${link} Nao tem Acessibilidade reccomendada pelo Google Mel`)
    }
})

const navegador = window.matchMedia('(max-width:700px)').matches;

if(navegador) {
    const menu = document.querySelector('.menu')
    menu.classList.add('menu-mobile')
}

//Eventos