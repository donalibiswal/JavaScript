function api(){
    return new Promise((resolve, reject) => {
        setTimeout(() =>{
            console.log("weather data");
            resolve(200);
        },2000);
    });
}
async function getWeatherData(){
    await api(1);
    await api(2);
    await api(3);
}

