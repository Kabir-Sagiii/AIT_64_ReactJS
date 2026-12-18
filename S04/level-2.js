
var user = {
    id : 103,
    name:"aditya",
    address :{
        city :{
            cityName:"pune"
        }
    }
}

console.log(user.address.city.cityName)

user.address.city.pincode = 999999

user.address.state = "MH"

console.log(user)