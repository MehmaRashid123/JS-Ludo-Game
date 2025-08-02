let userInput = +prompt("Enter a number between 1 to 6");
let random = Math.ceil(Math.random() * 6);

if (userInput >= 1 && userInput <= 6) {
    if (userInput === random) {
        if (random === 1) {
            console.log("🎉 You win with 1");
        }
        if (random === 2) {
            console.log("🎉 You win with 2");
        }
        if (random === 3) {
            console.log("🎉 You win with 3");
        }
        if (random === 4) {
            console.log("🎉 You win with 4");
        }
        if (random === 5) {
            console.log("🎉 You win with 5");
        }
        if (random === 6) {
            console.log("🎉 You win with 6");
        }
    } else {
        console.log("❌ You lose! Your number: " + userInput + ", Dice: " + random);
    }
} else {
    console.log("⚠️ Invalid number! Please enter a number between 1 and 6.");
}
