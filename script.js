class Expense {
    constructor(name, amount) {
        this.name = name;
        this.amount = Number(amount);
    }
}

expenses = [];

const expenseName = document.getElementById("expenseName");
const expenseAmount = document.getElementById("expenseAmount");
const expenseContainer = document.getElementById("expenseContainer");
const monthlyIncome = document.getElementById("monthlyIncome");

document.getElementById("addInButton").addEventListener("click", () => {
    const inTotal = monthlyIncome.value;
});

document.getElementById("addExpButton").addEventListener("click", () => {

    const expense = new Expense(expenseName.value, expenseAmount.value);

    expenses.push(expense);

    if (!expense.name){
       alert("Please enter a name for the expense.");
       return;
    }
    else if (!expense.amount){
        alert("Please enter an amount for the expense.");
        return;
    }

   let listExpenses = "";

    for (let i = 0; i < expenses.length; i++) {
        listExpenses += `<li>${expenses[i].name} - $${expenses[i].amount.toFixed(2)}</li>`;
    }

    listExpenses +=`</ul>`;
    expenseContainer.innerHTML = listExpenses;

    expenseName.value = '';
    expenseAmount.value = '';

});


document.getElementById("calculateBud").addEventListener("click", () => {
    const totalHeading = document.getElementById("totalHeading");
    totalHeading.textContent = "Your Budget";

    const inTotal = Number(monthlyIncome.value);
    const expenseTotal = Number(expenses.reduce((sum, expense) => sum + expense.amount, 0));
    const total = Number(inTotal - expenseTotal);
    
    const displayTotal = document.getElementById("displayTotal");


    displayTotal.innerHTML = `
        <p> Monthly Income: $${inTotal.toFixed(2)} </p>
        <p> Total Expenses: $${expenseTotal.toFixed(2)} </p>
        <p> Remaining Income: $${total.toFixed(2)} </p>
    `;

    const determineBud = document.getElementById("determineBud");

    window.speechSynthesis.cancel();
    
    if (inTotal > expenseTotal){
        determineBud.textContent = "You are within Budget!";
        const within = new SpeechSynthesisUtterance("You are within Budget!");
        within.lang = "en-US";
        window.speechSynthesis.speak(within);
    }
    else if (inTotal < expenseTotal) {
        determineBud.textContent = "You are over Budget!";
        const over = new SpeechSynthesisUtterance("You are over Budget!");
        over.lang = "en-US";
        window.speechSynthesis.speak(over);
    }
    else if (inTotal == expenseTotal) {
        determineBud.textContent = "You have no remaining income.";
        const none = new SpeechSynthesisUtterance("You have no remaining income.");
        none.lang = "en-US";
        window.speechSynthesis.speak(none);
    }


});


