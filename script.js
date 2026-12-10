let display = document.getElementById("result");

function showNumber(num) {
    display.value += num;
}
function calculate() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}
function showClear() {
    display.value = "";
}
function backspace(){
    if (display.value.length > 0) {
        display.value = display.value.slice(0, -1);
    }
}



function showOperator(operator)
{  if(display.value.length > 0 && !isNaN(display.value[display.value.length - 1]))
      {
    display.value += operator;
}   }