
var user = {
    name : "Sameer",

    gender:"female",

    address : {
        city:{
            cityName:"hyd",
            cityCode:1
        },
        state:"TG"
    }
}

var {address:{city:{cityCode,cityName}}} = user

console.log(cityCode)