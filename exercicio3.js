let peso = 52;
let altura = 1.60;
let IMC = peso/(altura*altura);

if (IMC >=18,5){
    console.log(`Seu IMC é ${IMC.toFixed(2)}, você esta abaixo do peso`);
}

else if (IMC >=18,6 && IMC <=24,9){
    console.log(`Seu IMC é ${IMC.toFixed(2)}, você está no peso ideal (parabéns)`);
}

else if (IMC >=25,0 && IMC <=29,9){
    console.log(`Seu IMC é ${IMC.toFixed(2)}, você esta levemente acima do peso`);
}

else if (IMC >=30,0 && IMC <=34,9){
    console.log(`Seu IMC é ${IMC.toFixed(2)}, você esta com obesidade grau 1`);
}

else if (IMC >=35,0 && IMC <=39,9){
    console.log(`Seu IMC é ${IMC.toFixed(2)}, você esta com obesidade grau 2 (severa)`);
}

else if (IMC >=40){
    console.log(`Seu IMC é ${IMC.toFixed(2)}, você esta com obesidade grau 3 (morbita)`)
}