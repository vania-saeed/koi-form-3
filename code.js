let selectedFruit="";

function SnackMaker(fruit) {
  selectedFruit=fruit;
  let message = document.getElementById("snackMessage");

  if (fruit === "strawberry") {
    message.innerHTML = "Your fruit is Strawberry 🍓";
  } else if (fruit === "coconut") {
    message.innerHTML = "Your fruit is Coconut 🥥";
  } else if (fruit === "mango") {
    message.innerHTML = "Your fruit is Mango 🥭";
  } else if (fruit === "kiwi") {
    message.innerHTML = "Your fruit is Kiwi 🥝";
  }
}
function SnackMix () {
        let message=document.getElementById("snackMessage");
        let image =document.getElementById("snackImage");

    message.innerHTML="being prepared";
setTimeout(() => {
    message.innerHTML="your" +selectedFruit+ "snack";
if (selectedFruit==="strawberry"){
    image.src="";
}else if (selectedFruit==="coconut"){
    image.src="";
}else if (selectedFruit==="mango"){
    image.src="";
}else if (selectedFruit==="kiwi"){
    image.src="";
}
image.style.display="block";
},1500);
}

