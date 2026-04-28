const playerCar = document.getElementById("player-car");

// Current position of the Player car
let currentTop = 5;
let currentLeft = 10;

document.addEventListener("keydown", (event) => {
  console.log(`${event.key} pressed.`);
  switch (event.key) {
    // Basic movements
    case "ArrowUp" || "KeyW":
      //Makes sure the car doesn't doesn't go outside the screen.
      if (currentTop > 1) currentTop -= 2;
      //Updates the cars position.
      playerCar.style.top = `${currentTop}%`;
      //Rotates the car unless it's facing the opposite direction.
      if (playerCar.style.rotate !== "180deg") playerCar.style.rotate = "0deg";
      break;

    case "ArrowRight" || "KeyD":
      if (currentLeft < 95) currentLeft += 2;
      playerCar.style.left = `${currentLeft}%`;
      if (playerCar.style.rotate !== "-90deg") playerCar.style.rotate = "90deg";
      break;

    case "ArrowDown" || "KeyS":
      if (currentTop < 89) currentTop += 2;
      playerCar.style.top = `${currentTop}%`;
      if (playerCar.style.rotate !== "0deg") playerCar.style.rotate = "180deg";
      break;

    case "ArrowLeft" || "KeyA":
      if (currentLeft > 1) currentLeft -= 2;
      playerCar.style.left = `${currentLeft}%`;
      if (playerCar.style.rotate !== "90deg") playerCar.style.rotate = "-90deg";
      break;
  }
  console.log(`Position: Top${currentTop}, Left${currentLeft}`);
});

document.addEventListener("click", (event) => {
  playerCar.style.left = `${event.layerX - 10}px`;
  playerCar.style.top = `${event.layerY - 35}px`;
});
