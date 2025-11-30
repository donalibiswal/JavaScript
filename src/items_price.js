//for a given array with prices of 5 items -> [250,678,584,890] all items have an offer of 10% OFF on them.
//change the array to store final price after applying offer

let items = [250,678,584,890];

for(let i = 0; i < items.length; i++){
    let offer = items[i] / 10 ; 
    items[i] -= offer;
}
console.log(items);