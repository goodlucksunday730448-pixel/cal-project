const display = document.getElementById("display")
const buttons = document.querySelectorAll(".btn")
const clearBtn = document.getElementById("clear")
const equalBtn = document.getElementById("equals")

let currentInput = ""
buttons.forEach(button => {
    button.addEventListener("click", () =>{
        const value = button.getAttribute("data-value")
        if (value){
            currentInput += value
            display.value = currentInput
        }
    })
})

clearBtn.addEventListener("click", () =>{
    currentInput = ""
    display.value = ""
})

equalBtn.addEventListener("click", () =>{
try {
    display.value = eval(currentInput)
    currentInput = display.value
}
catch (error){
    display.value = "error"
    currentInput = ""
}
})