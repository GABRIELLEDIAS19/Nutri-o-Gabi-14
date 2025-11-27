var tituloPagina = document.getElementById('titulo-pagina');
tituloPagina.textContent = "Dias Nutrição";

var pacientes = document.querySelectorAll(".paciente");
console.log(pacientes);

for (var contador = 0 ; contador <= 4 ; contador++) {
   var tdPeso = pacientes[contador].querySelector(".info-peso");
   var peso = tdPeso.textContent;
   

   var tdAltura = pacientes[contador].querySelector(".info-altura");
   var altura = tdAltura.textContent;
   

   var tdGordura = pacientes[contador].querySelector(".info-gordura");
   var gordura = tdGordura.textContent;


   var tdImc = pacientes[contador].querySelector(".info-imc");
   var imc = tdImc.textContent;

   var pesoEhValido = true;
   var alturaEhValida = true;

   if (peso < 0) {
      tdPeso.textContent = "Peso inválido";
   
   }
   if (altura < 0) {
      tdAltura.textContent = "Altura inválida";
   }
}

function calculaImc(peso, altura){
   var imc = 0;
   imc = peso / (altura * altura);
   return imc.toFixed(2);
}

//var nome = document.getElementById('nome');
//nome.textContent = "Joana";

//var peso = document.getElementById('peso');
//peso.textContent = "50";

//var altura = document.getElementById('altura');
//altura.textContent = "1.60";

//var gordura = document.getElementById('gordura');
//gordura.textContent = "20"

//var celulaPeso = document.getElementById('peso');
//var peso = celulaPeso.textContent;

//var celulaAltura = document.getElementById('altura');
//var altura = celulaAltura.textContent;

//var celulaGordura = document.getElementById('gordura');  
//var gordura = celulaGordura.textContent;  

//if (peso > 0 ) {
 // peso.textContent = "Peso inválido";
//}

//if (altura > 0 ) {
   //altura.textContent = "Altura inválida";
//}

//if (gordura > 0 ) {
   //gordura.textContent = "Gordura inválida";
//}

