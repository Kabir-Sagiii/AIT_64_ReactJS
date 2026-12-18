var obj = {
    id:100,
    name:"ram",
    display : function(x,y){
        console.log("i am a functions",x,y)
        return 100000
    },
    print:()=>{
        console.log("Arrow function inside the object")
    }
}

const v1 =obj.display(10,20)
const v2=obj.display("raj","verma");

console.log(v1,v2)

obj.print()