//push opoeration -> (add to end)

let foodItems = ["grapes","apple","litchi","banana"];
foodItems.push("chips", "burger", "pizza");
console.log(foodItems);

//pop operation -> (delete from end)

let deletedItem = foodItems.pop();
console.log(foodItems);
console.log("deleted",deletedItem); 

//string operation -> (convert array to string)

console.log(foodItems.toString());
console.log(foodItems);

//concat operation -> (joins multiple arrays)

let marvel_hero = ["thor", "spiderman"," ironman"];
let dcheroes = ["super man", "batman"];

let heroes = marvel_hero.concat(dcheroes);
console.log(heroes);

//unshift -> (add to start)

 marvel_hero.unshift("Antman");
console.log(marvel_hero);

//shift -> (delete from start)

let val = marvel_hero.shift();
console.log("deleted",val);

//slice -> (returns a piece of the array)

console.log(marvel_hero.slice(1,3));

//splice -> (change original array(add in index, how many data remove ,replace))

let arr = [1,2,3,4,5,6];
//add
arr.splice(2,1,101);
//remove
arr.splice(3,1);
//replace
arr.splice(3,1,120)

// arr.splice(3); //if we add one parameter, splice method behaves like slice (delete the all no after 3)
console.log(arr);




//sort in numbers
        let num = [456,78,12,3,11,2,5,9]
        num.sort()
        console.log(num) //output:[11,12,2,3,456,5,78,9]
//to sort number desc order we use compare function
let compare = (a,b) =>{
    return b-a ;
}
num.sort(compare);
console.log(num);
