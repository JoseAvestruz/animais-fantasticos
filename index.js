

window.onload = function () {
    SomarImagens()
}

function SomarImagens() {
    let imagens = document.querySelectorAll('img')
    let soma = 0;
    imagens.forEach((imags) => {
        soma = soma + imags.offsetWidth


    })
    console.log(soma)
}

const links = document.querySelectorAll('a')

links.forEach((link) => {
    const linkHeght = link.offsetWidth
    const linkWitdh = link.offsetHeight
    if (linkHeght >= 48 && linkWitdh >= 48) {
        console.log(`O ${link} Tem Acessibildades Recomandadas pelo google`)
    } else {
        console.log(`O ${link} Nao tem Acessibilidade reccomendada pelo Google Mel`)
    }
})

const navegador = window.matchMedia('(max-width:700px)').matches;

if (navegador) {
    const menu = document.querySelector('.menu')
    menu.classList.add('menu-mobile')
}

//Eventos
const AnimaisLista = document.querySelector('.animais-lista')


function callbackAnimais(event) {
    console.log(event.target)
}
AnimaisLista.addEventListener('click', callbackAnimais)

const linkExterno = document.querySelector('a[href^="http"]')
function handleExterno(event) {
    event.preventDefault()
    console.log(event)
}
linkExterno.addEventListener('click', handleExterno)

//dicas de exemplo 
function handleKeyboard(event) {
 /*

    if (event.key === 'f') {


        document.body.classList.toggle('fullscreen')
        console.log('cliado com sucesso')

    } else if (event.key === 'a') {
        document.body.classList.toggle('azul')
        console.log('azul')
    }
       */

    //eventos com Swich porque com o if else else if fica um codigo muito sujos
      switch(event.key){

        case 'a':
            document.body.classList.toggle('first')
            window.alert('Classe Alterada')
            break;

            case 'b':
                document.body.classList.toggle('segund')
                window.alert('Segunda Classe Alterada')
                break;

                case 'c':
                    document.body.classList.toggle('thierd')
                    window.alert('Terceira Classe Alterada com sucesso')
                    console.log('Terceira Classe Alterada com sucesso')
                    break;

                    case 'z':
                        document.body.classList.toggle('zz')
                        window.alert('Classe Alterada com sucess')
                        console.log('Classe Alterada com sucess')
                        breakz

                default:
                    window.alert('Function Not Found !');
                    console.log("Function Not Found !");

      }
     


}

window.addEventListener('keydown', handleKeyboard)
