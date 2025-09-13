let selectedFruit = "";

function SnackMaker(fruit) {
  selectedFruit = fruit;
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

function SnackMix() {
  let message = document.getElementById("snackMessage");
  let image = document.getElementById("snackImage");

  message.innerHTML = "Your snack is being prepared... ⏳";

  setTimeout(() => {
    message.innerHTML = "Your " + selectedFruit + " snack is ready! 🍽️";

    if (selectedFruit === "strawberry") {
      image.src = "images/strawberry.png";
    } else if (selectedFruit === "coconut") {
      image.src = "images/coconut.png";
    } else if (selectedFruit === "mango") {
      image.src = "images/mango.png";
    } else if (selectedFruit === "kiwi") {
      image.src = "images/kiwi.png";
    }

    image.style.display = "block"; // show the picture
  }, 1500);
}
