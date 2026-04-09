let salário1 = 2000;
let salário2 = 1000;
let bônus1 =  salário1*0.05;
let bônus2 = salário2*0.10;
let salário10 = salário2+bônus2;
let salário5 = salário1+bônus1;

if(salário1>=2000){
    console.log(`O salário total é ${salário5}, somando com seu bônus`);
}
else{
    console.log(`O salário total é ${salário10}, somando com seu bônus`);
}