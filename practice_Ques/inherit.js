let DATA = "secret information";

class User{
    constructor(name,email){
        this.name = name;
        this.email = email;
    }
    viewData(){
        console.log("data = ", DATA);
    }
}
class Admin extends User{
    constructor(name,email){
        super(name,email);
    }
    editData(){
        DATA = "some new value";
    }
}
let stu1 = new User("dona","dona@gmail.com");

let admin1 = new Admin("admin","admin@gmail.com");