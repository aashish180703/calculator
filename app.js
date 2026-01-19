let input = document.querySelector("input");
let buttons = document.querySelectorAll("button");
let string = "";
let arr = Array.from(buttons);
arr.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    console.log(e);
    if (e.target.innerText == "=") {
      string = eval(string);
      input.value = string;
    } else if (e.target.innerText == "AC") {
      string = "";
      input.value = string;
    } else if (e.target.innerText == "Del") {
      string = string.substring(0, string.length - 1);
      input.value = string;
    } else {
      string += e.target.innerText;
      input.value = string;
    }
  });
});
