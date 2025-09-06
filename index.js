// Get elements
let title = document.getElementById("title");
let amount = document.getElementById("amount");
let type = document.getElementById("type");
let addBtn = document.getElementById("addBtn");
let clearBtn = document.getElementById("clearBtn");
let totalIncome = document.getElementById("totalIncome");
let totalExpense = document.getElementById("totalExpense");
let netBalance = document.getElementById("netBalance");
let list = document.getElementById("transaction-List");

// Variables to store totals
let income = 0;
let expense = 0;

// Add Transaction
addBtn.onclick = function () {
    let t = title.value.trim();
    let a = Number(amount.value);

    if (t === "" || isNaN(a) || a <= 0) {
        alert("Enter a valid title and amount!");
        return;
    }

    // Create list item
    let li = document.createElement("li");
    li.style.borderColor = type.value === "Income" ? "green" : "red";
    li.innerHTML = `${t} - ₹${a} (${type.value})`;

    // Add Delete Button
    let del = document.createElement("button");
    del.innerText = "Delete";
    del.className = "delete-btn";
    del.style.background = type.value === "Income" ? "green" : "red";
    li.appendChild(del);

    // Add to list
    list.appendChild(li);

    // Update totals
    if (type.value === "Income") {
        income += a;
    } else {
        expense += a;
    }

    totalIncome.innerText = income;
    totalExpense.innerText = expense;
    netBalance.innerText = income - expense;

    // Delete functionality
    del.onclick = function () {
        if (type.value === "Income") {
            income -= a;
        } else {
            expense -= a;
        }
        totalIncome.innerText = income;
        totalExpense.innerText = expense;
        netBalance.innerText = income - expense;
        list.removeChild(li);
    };

    // Clear input fields
    title.value = "";
    amount.value = "";
};

// Clear All
clearBtn.onclick = function () {
    list.innerHTML = "";
    income = 0;
    expense = 0;
    totalIncome.innerText = 0;
    totalExpense.innerText = 0;
    netBalance.innerText = 0;
};
