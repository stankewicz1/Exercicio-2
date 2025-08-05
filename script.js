 let numeroSecreto = Math.floor( Math.random() * 10) + 1;
console.log(numeroSecreto);

            function checkGuess() {
     
    let palpite = document.getElementById("visao").value ;
    
    let mensagem = document.getElementById("msg");
    

    if(palpite == numeroSecreto) {
    alert("Voce acertou ");
    
}
    else if(palpite > numeroSecreto) {
    alert("Um pouco menos")
 }
  else if (palpite< numeroSecreto){
    alert("Um pouco mais")
 }
 else{
    alert("Digite um numero valido")
 }
} 