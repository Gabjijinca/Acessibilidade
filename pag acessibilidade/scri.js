const ops = document.querySelector(".blackw");


ops.addEventListener('click',()=>
    document.body.classList.toggle('alto-contraste')
)


const sla = document.querySelector('.pretoeb')

sla.addEventListener('click',()=> document.body.classList.toggle('preto-e-branco'))



const tudo = document.querySelector('body')
var aumentaTexto = document.querySelector('.aumenta')
var diminuiTexto = document.querySelector('.diminui')


var fontSize  = 100;
var qntAumentarDiminuir = 10;



aumentaTexto.addEventListener('click',  aumenta = (event) =>{
    fontSize+= qntAumentarDiminuir;
    tudo.style.fontSize = fontSize + '%';
})

diminuiTexto.addEventListener('click', diminui = (event) =>{
    fontSize -= qntAumentarDiminuir;
    tudo.style.fontSize = fontSize + '%'
})