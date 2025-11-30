// const getPromise = ()=>{
//     return new Promise((resolve,reject) => {
//         console.log("I am a promise");
//         resolve("success");
//     });
// };

// let promise = getPromise();
// promise.then((res) => {
//     console.log("promise fulfilled", res);
// });

// promise.catch((err) => {
//     console.log("rejected",err);
// });

function asyncFunc(){
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            console.log("some data1");
            resolve("success");
        }, 4000);
    });
}
console.log("fetching data1....");
let p1 = asyncFunc();
p1.then((res) => {
    console.log(res);
});

//promise chain
function getData(dataId){
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            console.log("data",dataId);
            resolve("success");
        }, 4000);
    });
}

getData(1)
    .then((res) => {
        return getData(2);
    })
    .then((res) => {
        return getData(3);
    })
    .then((res) => {
        console.log(res);
    });

















