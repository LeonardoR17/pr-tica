const display = document.getElementById('display-message');
const valor = document.getElementById('valor');

const saldoBtn = document.getElementById('saldo');
const depositarBtn = document.getElementById('depositar');
const sacarBtn = document.getElementById('sacar');
const encerrarBtn = document.getElementById('encerrar');

const arr = []



function mostrarSaldo() {
    saldoBtn.addEventListener('click', () => {
        const soma = arr.reduce((total, item) => total + item, 0);
    display.textContent = "Seu saldo é de: R$ " + soma.toFixed(2);
    console.log("Ver Saldo Deu Certo")
})
}


function depositar() { 
    depositarBtn.addEventListener('click', () => {
    const numero = parseFloat(valor.value);

    if(!isNaN(numero)){
        arr.push(numero);
        const soma = arr.reduce((total, item) => total + item, 0);
        display.textContent = "Depositou: R$ " + soma.toFixed(2);
        valor.value = ''
        console.log("Depositar Deu Certo")
    }else{
        display.textContent = "Digite um valor válido"
    }
});
}




function sacar(){
    sacarBtn.addEventListener('click', () => {
        const numero = parseFloat(valor.value);
        const saldo = arr.reduce((total, item) => total + item, 0);


    if(!isNaN(numero) && numero > 0 && numero <= saldo){
        arr.push(-numero);
        display.textContent = "Sacou: R$ " + numero.toFixed(2);
        valor.value = ''
        console.log("Sacar Deu Certo")
    }else{
        display.textContent = "Saque inválido ou saldo insuficiente."
    }
    })
}


function encerrarSistema(){
    encerrarBtn.addEventListener('click', () => {
        arr.length = 0
        display.textContent = "Bem Vindo!"
    })
}

mostrarSaldo()
depositar() 
sacar()
encerrarSistema()