
var info = {
    name:"raj",
    city:"indore",
    id:101,
    status:true
}


//object destructuring
var {name,id,status,city} = info



 var value =  status;
 console.log(value)


 function f1(){
    console.log(city)
 }

 f1()


 function f2(x){
console.log(x)
 }

 f2(name)