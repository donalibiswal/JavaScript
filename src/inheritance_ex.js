class Person{
    constructor(){
        console.log("enter parent constructor");
        this.species = "homo sapiens";
    }
    eat(){
        console.log("eat");
    }
    // sleep(){
    //     console.log("sleep");
    // }
    // work(){
    //     console.log("do nothing");
    // }
}

class Engineer extends Person{
    constructor(branch){
        console.log("enter child constructor");
        super();        //to invoke the parent class constructor
        this.branch = branch;
        console.log("exit child constructor");
    }
    work(){
        console.log("solve problems,build something");
    }
}
// class Doctor extends Person{
//     work(){
//         console.log("treat patients")
//     }
// }
let obj = new Engineer("chemical engineer");