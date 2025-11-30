let employee = {
    calcTax(){
        console.log("tax rate is 10%");
    },
};

const donali = {
    name : "Dona",
    salary : 40000
}
const Sonali = {
    name : "Sonali",
    salary : 50000
}
const Rohan = {
    name : "Rohan",
    salary : 90000
}

donali.__proto__ = employee;
Sonali.__proto__ = employee;
