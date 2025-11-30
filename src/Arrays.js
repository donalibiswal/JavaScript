//let marks_student1 = 97;
//let marks_student2 = 82;

let marks = [90,98,85,92];
console.log(marks);
console.log(marks.length);


//array indices
console.log(marks[0]);
console.log(marks[100]);

//array update
marks[2] = 89;
console.log(marks);

//for loop
let heroes = ["my father", "ironman" , "hulk" , "spiderman"];
for(let i = 0; i < heroes.length; i++){
    console.log(heroes[i]);
}

//for of loop

let cities = ["delhi", "mumbai", "bangalore","hyderabad"];
for(let city of cities){
    console.log(city);
    console.log(city.toUpperCase());
}


//practice test
let marks_class_12 = [90,98,96,69,false,"not present"]
for(let i = 0; i < marks_class_12.length; i++){
    console.log(marks_class_12[i]);
}