const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");
const modeToggle = document.getElementById("modeToggle");
const modeLabel = document.getElementById("modeLabel");

let scientificMode = true;
let angleMode = "DEG";

const angleToggle = document.getElementById("angleToggle");

angleToggle.addEventListener("click", () => {
    angleMode = angleMode === "DEG" ? "RAD" : "DEG";
    angleToggle.innerText = angleMode;
});

// Switch between Basic and Scientific modes
modeToggle.addEventListener("click", () => {
    scientificMode = !scientificMode;

    modeLabel.innerText = scientificMode
        ? "Scientific Mode"
        : "Basic Mode";

    modeToggle.innerText = scientificMode
        ? "Switch to Basic Mode"
        : "Switch to Scientific Mode";

    document.querySelectorAll(".scientific").forEach(button => {
        button.style.display = scientificMode ? "block" : "none";
    });
});

// Calculator button functionality
buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.innerText;

        if (value === "C") {
            display.value = "";
        }
        else if (value === "DEL") {
            display.value = display.value.slice(0, -1);
        }
        else if (value === "=") {
            calculate();
        }
      else if (["sin", "cos", "tan", "√", "log", "ln"].includes(value)) {
    display.value += value + "(";
}
else if (value === "x²") {
    display.value = "(" + display.value + ")^2";
}
        else if (value === "π") {
            display.value += Math.PI;
        }
        else {
            display.value += value;
        }
    });
});

// Scientific calculations
function scientificCalculation(operation) {
    const number = Number(display.value);

    if (display.value.trim() === "" || !Number.isFinite(number)) {
        display.value = "Error";
        return;
    }

    let result;

    switch (operation) {
        case "sin":
            result = Math.sin(number * Math.PI / 180);
            break;

        case "cos":
            result = Math.cos(number * Math.PI / 180);
            break;

        case "tan":
            result = Math.tan(number * Math.PI / 180);
            break;

        case "√":
            result = Math.sqrt(number);
            break;

        case "log":
            result = Math.log10(number);
            break;

        case "ln":
            result = Math.log(number);
            break;

        case "x²":
            result = number * number;
            break;
    }

    display.value = Number.isFinite(result)
        ? Number(result.toFixed(10)).toString()
        : "Error";
}

// Basic arithmetic calculations
function calculate() {
    try {
        let expression = display.value;

        expression = expression
         .replace(/sin\(/g, "SIN(")
.replace(/cos\(/g, "COS(")
.replace(/tan\(/g, "TAN(")
.replace(/log\(/g, "Math.log10(")
.replace(/ln\(/g, "Math.log(")
.replace(/√\(/g, "Math.sqrt(")
.replace(/\^/g, "**");

      expression = expression.replace(
    /\b(SIN|COS|TAN)\(([^()]*)\)/g,
    (_, fn, number) => {
        const angle = angleMode === "DEG"
            ? `((${number}) * Math.PI / 180)`
            : `(${number})`;

        const mathFunction = {
            SIN: "sin",
            COS: "cos",
            TAN: "tan"
        }[fn];

        return `Math.${mathFunction}(${angle})`;
    }
);

        if (!/^[0-9+\-*/%.()\sA-Za-z]+$/.test(expression)) {
            throw new Error("Invalid expression");
        }

        const result = Function('"use strict"; return (' + expression + ')')();
        
        display.value = Number.isFinite(result)
            ? Number(result.toFixed(10)).toString()
            : "Error";
    } catch {
        display.value = "Error";
    }
}