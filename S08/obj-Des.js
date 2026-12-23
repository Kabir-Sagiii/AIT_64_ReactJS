
var user = {
    name : {
        firstName:"Zoya",
        lastName:"Khan"
    },

    gender:"female",

    address : {
        city:"hyd",
        state:"TG"
    }
}

var {name : {firstName,lastName},gender,address:{city,state}} = user

console.log(lastName,city)