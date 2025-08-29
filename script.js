
var contador = document.getElementById("count");
var decrementar = document.getElementById("decrement");
var resetar = document.getElementById("reset");
var incrementar = document.getElementById("increment");

var number = 0;

contador.innerText = number;

decrementar.addEventListener("click", function(){
    number--
    contador.innerText = number
    if(number < 0 ){
    document.getElementById("count").style.color = "red"
    contador.innerText = number
} 
else if(number === 0){
    document.getElementById("count").style.color = "white"
}
});

incrementar.addEventListener("click", function(){
    number++
    contador.innerText = number
    if( number > 0){
    document.getElementById("count").style.color = "green"
    contador.innerText = number
} else if(number === 0){
    document.getElementById("count").style.color = "white"
}


});

resetar.addEventListener("click", function(){
    number = 0
    contador.innerText = number
    document.getElementById("count").style.color = "white"

});







