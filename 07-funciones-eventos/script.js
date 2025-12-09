alert("si esta conectado");

const declarada = document.getElementById('declarada');

declarada.addEventListener('click',funcionDeclarada);
function funcionDeclarada (){
    console.log("hiciste click yea")
}


const anomina = document.getElementById('anonima');
anomina.addEventListener('click', function() {
    console.log("hicisteclick anonimo")
});

const flecha = document.getElementById('flecha');
flecha.addEventListener('click', () => {
    console.log("Flechaaa")
});