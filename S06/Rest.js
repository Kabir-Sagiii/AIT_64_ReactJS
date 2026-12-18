
//  function restConcept(x="hello",y=true){ //undefined

//     console.log(x,y)

//  }

function restConcept(a,b,...x){ 

    console.log(a,b,x)

 }

//  restConcept() // []

//  restConcept(10) // [10]

 restConcept(99,20,30,40,"hello",true) // 99 , 20, [30,40]