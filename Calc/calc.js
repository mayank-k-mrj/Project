let display = document.querySelector('.display');
let button = document.querySelector('.buttons');
let btns = button.querySelectorAll('div');
let btn3 = button.querySelector('.bt3');
let btn4 = button.querySelector('.bt4');
let btn8 = button.querySelector('.bt8');
let btn12 = button.querySelector('.bt12');
let btn16 = button.querySelector('.bt16');
let btn_vals = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '/', '*', '+', '-', '%', '.'];
let sch_key = "Sch";
let type = "t1";
//Here I am taking inner htmls from all the numeric and symbol buttons.
for (let i = 0; i < btns.length; i++) {
    btns[i].addEventListener("click", function () {
        if (btns[i].textContent === "Sch") {
            switch_sym(this.textContent);
            handleinput(this.textContent);
        }
        else {
            handleinput(this.textContent);
        }
    });
}
//Here I am making a switch fuction to switch between symbols.
function switch_sym(val) {
    if (type === "t1") {
        type = "t2";
        btn3.textContent = "x²";
        btn4.textContent = "x³";
        btn8.textContent = "xⁿ";
        btn12.textContent = "√";
        btn16.textContent = "∛";
    }
    else {
        type = "t1"
        btn3.textContent = "%";
        btn4.textContent = "/";
        btn8.textContent = "*";
        btn12.textContent = "-";
        btn16.textContent = "+";
    }
}
//Here I am making a function to respond on keys.
document.addEventListener("keydown", function (e) {
    let key = e.key;
    if (btn_vals.includes(key)) {
        handleinput(key);
    }
    else if (key === "Backspace") {
        display.textContent = display.textContent.slice(0, -1);
    }
    else if (key === "Enter") {
        display.textContent = eval(display.textContent);
    }
    else if (key.toLowerCase() === "c") {
        display.textContent = '';
    }
    else if (key.toLowerCase() === "s") {
        display.textContent = '';
        switch_sym();
    }
});
//Here I am making a funciton to handle the inputs which are given by the user to solvw the problem.
function handleinput(val) {
    if (btn_vals.includes(val)) {
        display.textContent += val;
    }
    else if (val === "AC") {
        display.textContent = '';
    }
    else if (val === "Del") {
        display.textContent = display.textContent.slice(0, -1);
    }
    else if (val === "=") {
        display.textContent = eval(display.textContent);
    }
    else if (val === "x²") {
        display.textContent += "**2";
    }
    else if (val === "x³") {
        display.textContent += "**3";
    }
    else if (val === "xⁿ") {
        display.textContent += "**";
    }
    else if (val === "√") {
        display.textContent += "**(1/2)";
    }
    else if (val === "∛") {
        display.textContent += "**(1/3)";
    }
    else if(val === "Sch"){
        display.textContent = '';
    }
    else {
        display.textContent = "Error";
    }
};