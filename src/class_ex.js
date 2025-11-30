class ToyotaCar {
    constructor(brand,mileage){          //constructor
        console.log("creating new object");
        this.brand = brand;
        this.mileage = mileage;
    }

    start(){
        console.log("start");
    }
    stop(){
        console.log("stop");
    }
    // setBrand(brand){
    //     this.brand = brand;
    // }
}

let fortuner = new ToyotaCar("fortuner",10);
console.log(fortuner);
// fortuner.setBrand("fortuner");
let lexus = new ToyotaCar("lexus",12);
console.log(lexus);
// lexus.setBrand("lexus");