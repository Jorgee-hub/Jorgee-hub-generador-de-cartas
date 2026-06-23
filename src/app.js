const suit = ["♠", "♥", "♦", "♣"];
const number = [
  "A",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10",
  "J",
  "Q",
  "K",
];
const cardNumber = document.querySelector("#cardNumber");
const suitUp = document.querySelector("#suitUp");
const suitDown = document.querySelector("#suitDown");
const btn = document.querySelector("button");
const heightInput = document.querySelector("#height");
const widthInput = document.querySelector("#width");
const card = document.querySelector("#card");

const generateRandomArr = (arr) => {
  let i = Math.floor(Math.random() * arr.length);
  return arr[i];
};

const generateCard = () => {
const randomSuit = generateRandomArr(suit);
  const randomNumber = generateRandomArr(number);
  suitUp.innerText = randomSuit;
  cardNumber.innerText = randomNumber;
  suitDown.innerText = randomSuit;
  suitUp.style.color =
    randomSuit === "♥" || randomSuit === "♦" ? "red" : "black";
  suitDown.style.color =
    randomSuit === "♥" || randomSuit === "♦" ? "red" : "black";
  cardNumber.style.color =
    randomSuit === "♥" || randomSuit === "♦" ? "red" : "black";
}
generateCard();
btn.addEventListener("click", generateCard);
setInterval(generateCard, 10000);

heightInput.addEventListener("input", function(){
    card.style.height = heightInput.value + "px";
})
widthInput.addEventListener("input", function(){
    card.style.width = widthInput.value + "px";
})