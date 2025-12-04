// Birinci tapsiriq

let numeral = prompt("Dörd rəqəmli ədəd daxil edin.");
let a=Number(numeral[0]);
let b=Number(numeral[1]);
let c=Number(numeral[2]);
let d=Number(numeral[3]);
let numeral1=a+b+c+d;
console.log(numeral1);



// ikinci tapsiriq 

let name = prompt("ad ve soyadini yaz");
 console.log("Salam," + " " +  name.split(" ")[0] + "!");



//  Üçüncü tapşırıq

let date=prompt("Yaşınız neçədir?");
if(date<18){
    console.log("İcazə verilmədi");
}else{
    console.log("İcazə verildi");
}