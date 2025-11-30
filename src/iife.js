function getData(){
    
}
(async function (){
    console.log("getting data");
    await getData(1);
    console.log("getting data2");
    await getData(2);
})();