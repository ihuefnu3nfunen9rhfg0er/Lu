let musicaActiva = false;

function reproducirMusica(){

if(!musicaActiva){

document.getElementById("musica").src =
"https://www.youtube.com/embed/n7B6s9h6G9E?autoplay=1&loop=1&playlist=n7B6s9h6G9E";

musicaActiva = true;

}

}





const cartas = {

1:{
imagen:"foto1.jpg",
texto:"Bueno, creo que te lo llegue a decir muchas veces y la verdad es que tus ojos son hermosos, y no lo digo de forma normal, solo que nunca habia visto unos ojos tan llenos de alegria y curiosidad , se que aveces estas mal porque se nota cuando me hablas y asi , pero me refiero a que tus ojos reflejan una paz que la verdad nunca habia visto antes y eso es un motivo por el cual te quiero Ricitos"
},

2:{
imagen:"foto2.jpg",
texto:"Aqui es donde siempre intente hacer cualquier tonteria por hacerte reir o sonreir , porque tu sonrisa es una de las mas hermosas y con tu ojos, son lo que cualquier persona quisiera para ser feliz , entonces , creo que es motivo suficiente para querer hacerte feliz con cualquier bobada o detalle, porque esa sonrisa es una que refleja tanta felicidad que yo encantado de verla siempre"
},

3:{
imagen:"foto3.jpg",
texto:"Cuando me mandaste tu foto de pequeña la verdad es que si se me paso por la mente como es que una niña desde pequeña puede seguir siendo tan bonita , por algo te decia que eres una niña pequeña porque cuando de verdad sonries porque estas feliz sigues teniendo esa luz que no sabia que una persona puede trasmitir con una sonrisa y cuando sonries asi es hermoso y si soy el motuivo de eso , se sinete como si hubiera ganado ya todo en la vida"
},

4:{
imagen:"foto4.jpg",
texto:"Tal vez y estoy seguro que me mandaste mejor foto con tus rizos definidos pero en esta foto  siento que se ve  hermoso porque supongo que no te los definiste ese dia o tal vez si pero mucho mucho antes pero yo creo que sera un dia , la razon por la que me gusta es porque eres tu , naturalmente , sin nada mas que decir simplemente tu , por eso me reia cuando decias algo tonto y asi por esa eres tu , realmente tu y cuando eres asi soy muy feliz porque yo tambien puedo ser yo mismo contigo , simplemente bonito"
},

5:{
imagen:"foto5.jpg",
texto:"Me gusta esta foto porque no se , se que yo te pedia antes fotos asi y un dia me lo mandaste sin mas y se ve natural y lo que sale de una persona sin pedirselo es bonito , y si viene espcialmente de ti lo hace tan especial, por eso es que me gusta esta foto pero detras de esta foto, esta el motivo numero 5, y es que no hay motivo 5 , simplemente , quiero conocert mas porque cada vez que te conozco mas encuentro mas motivos para seguir conociendote y queriendote un poco mas, porque yo se que eres una persona buena solo necesitas ser tu misma"
}

};


function abrirCarta(numero){

const sobres=document.querySelectorAll(".sobre");

sobres[numero-1].classList.add("abierto");

document.getElementById("imagenCarta").src=cartas[numero].imagen;
document.getElementById("textoCarta").innerText=cartas[numero].texto;

setTimeout(()=>{
document.getElementById("carta").style.display="block";
},500);





}


function cerrarCarta(){

document.getElementById("carta").style.display="none";

}


/* BOTON NO QUE SE ESCAPA */

const botonNo = document.getElementById("no");

botonNo.addEventListener("mouseover",moverBoton);
botonNo.addEventListener("touchstart",moverBoton);

function moverBoton(){

const x = Math.random()*300-150;
const y = Math.random()*300-150;

botonNo.style.transform=`translate(${x}px,${y}px)`;

}


/* LLUVIA DE CORAZONES */

function lluviaCorazones(){

setInterval(()=>{

const corazon = document.createElement("div");

corazon.classList.add("corazon");

corazon.innerHTML="💖";

corazon.style.left=Math.random()*100+"vw";

corazon.style.fontSize=(Math.random()*20+20)+"px";

document.body.appendChild(corazon);

setTimeout(()=>{
corazon.remove();
},4000);

},200);

function abrirCarta(numero){

iniciarMusica();

document.getElementById("imagenCarta").src = cartas[numero].imagen;
document.getElementById("textoCarta").innerText = cartas[numero].texto;

document.getElementById("carta").style.display="block";

}

}