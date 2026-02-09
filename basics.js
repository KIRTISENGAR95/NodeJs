var a=10;
let b=20;
const c=30;

b=100;
a=200
console.log(a+b+c);     //330

if(a==200){
    console.log("this is if condition");
}else{
    console.log("this is else condition");
}

function fruit(item){
    console.log("i like "+item);
}
console.log("mango");

// for(var a=0;a<=10;a++){
//     console.log(a);
// }

var a=0;
while(a<=10){
    a++;
    console.log(a);
}

var users=["anil","sidhu","kirti","sengar"];
for(var i=0;i<users.length;i++){
    console.log(users[i]);
}