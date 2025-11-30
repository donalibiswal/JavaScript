function loadScript(src){
    var script = document.createElement("script");
    script.src = src;
    script.onload = function(){
        console.log("loaded script with src: " +src)
    }
    document.body.appendChild(script);
}
