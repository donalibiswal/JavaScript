class Parent{
    hello(){
        console.log("hello");
    }
}
class Child extends Parent{

}
let obj = new Child();
console.log(obj.hello());