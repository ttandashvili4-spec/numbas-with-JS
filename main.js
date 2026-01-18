let btn = document.querySelector(".btn");
let num1 = document.querySelector(".num1");
let btn2 = document.querySelector(".btn2");
let num2 = document.querySelector(".num2");

num1 = 1;

num2 = 10;

btn2.textContent = 10;

btn.addEventListener("click", () => {
  btn.textContent = ++num1;
});

btn2.addEventListener("click", () => {
  num2 = num2 * 2;
  btn2.textContent = num2;
});
