console.log(10=="10");
console.log(10===10);
console.log(20!=20);
console.log(20>40);
console.log(30<60);
console.log(80>=40);
console.log(100<=200);

let age=50;
let hasID=false;

console.log(age<=100 && hasID===false);
console.log(age<=20 || hasID===false);
console.log(!hasID);

let age1=6;

if(age1>=18){
	console.log("you are an adult")
}
console.log("this always run")

let age2=16;

if(age2>=18){
	console.log("adult");
}else{
	console.log("not an adult")
}


let marks=75;

if(marks>=90){
	console.log("GRADE A");
}else if(marks>=70){
	console.log("GRADE B");
}else {
	console.log("fail");
}