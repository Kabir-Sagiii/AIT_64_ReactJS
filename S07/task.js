
var data = [99,function(a,b){
    var x = a;
    var y = b;

   var result =  x + y

   console.log(result)
}]


 var [value,addFn] = data


    // data[1](10,20)

    // data[1]("raj","sharma")

    // data[1](100,200)

    addFn(40,50)
    addFn("Aditya","Sharma")
    addFn(100,300)

   