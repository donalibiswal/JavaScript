// let promise = new Promise((resolve,reject) => {
//     console.log("promise");
//     // resolve("123");
//     reject("some error");
// });

function getData(dataId, getNextdata){
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            console.log("data",dataId);
            resolve("success");
            if(getNextdata){
                getNextdata();
            }
        }, 5000);
    });
}