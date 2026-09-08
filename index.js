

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