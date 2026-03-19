let buttons = document.querySelectorAll("input[type='button']");
let display = document.querySelector("input[name='display']");

buttons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    let btnValue = btn.value;

    if (btnValue === "AC") {
      display.value = "";
    } else if (btnValue === "DE") {
      display.value = display.value.slice(0, -1);
    } else if (btnValue === "=") {
      display.value = eval(display.value);
    } else {
      display.value += btnValue;
    }
  });
});
