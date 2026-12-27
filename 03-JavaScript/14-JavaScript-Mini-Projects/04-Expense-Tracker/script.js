const form = document.getElementById("transaction-form");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");

const balanceDisplay = document.getElementById("balance");
const incomeDisplay = document.getElementById("income");
const expensesDisplay = document.getElementById("expenses");

const transactionList = document.getElementById("transaction-list");
const emptyMessage = document.getElementById("empty-message");

let transactions = [];

try {
    const savedTransactions = JSON.parse(
        localStorage.getItem("expenseTrackerTransactions") || "[]"
    );

    if (Array.isArray(savedTransactions)) {
        transactions = savedTransactions.filter(transaction =>
            transaction &&
            typeof transaction.id === "string" &&
            typeof transaction.description === "string" &&
            Number.isFinite(transaction.amount) &&
            transaction.amount > 0 &&
            ["income", "expense"].includes(transaction.type)
        );
    }
} catch {
    transactions = [];
}

function saveTransactions() {
    localStorage.setItem(
        "expenseTrackerTransactions",
        JSON.stringify(transactions)
    );
}

function formatCurrency(amount) {
    return `$${amount.toFixed(2)}`;
}

function updateSummary() {
    const income = transactions
        .filter(transaction => transaction.type === "income")
        .reduce((total, transaction) => total + transaction.amount, 0);

    const expenses = transactions
        .filter(transaction => transaction.type === "expense")
        .reduce((total, transaction) => total + transaction.amount, 0);

    const balance = income - expenses;

    balanceDisplay.textContent = formatCurrency(balance);
    incomeDisplay.textContent = formatCurrency(income);
    expensesDisplay.textContent = formatCurrency(expenses);
}

function renderTransactions() {
    transactionList.replaceChildren();

    emptyMessage.hidden = transactions.length > 0;

    transactions.forEach(transaction => {
        const item = document.createElement("li");
        item.classList.add("transaction", transaction.type);

        const info = document.createElement("div");
        info.classList.add("transaction-info");

        const description = document.createElement("strong");
        description.textContent = transaction.description;

        const type = document.createElement("span");
        type.textContent =
            transaction.type === "income" ? "Income" : "Expense";

        info.append(description, type);

        const right = document.createElement("div");
        right.classList.add("transaction-right");

        const amount = document.createElement("span");
        amount.classList.add("transaction-amount");

        const sign = transaction.type === "income" ? "+" : "-";
        amount.textContent =
            `${sign}${formatCurrency(transaction.amount)}`;

        const deleteButton = document.createElement("button");
        deleteButton.classList.add("delete-btn");
        deleteButton.textContent = "Delete";
        deleteButton.dataset.id = transaction.id;
        deleteButton.setAttribute(
            "aria-label",
            `Delete ${transaction.description}`
        );

        right.append(amount, deleteButton);
        item.append(info, right);

        transactionList.appendChild(item);
    });

    updateSummary();
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;

    if (!description || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid description and amount.");
        return;
    }

    const transaction = {
        id: crypto.randomUUID(),
        description,
        amount,
        type
    };

    transactions.unshift(transaction);

    saveTransactions();
    renderTransactions();

    form.reset();
    descriptionInput.focus();
});

transactionList.addEventListener("click", function(event) {
    const deleteButton = event.target.closest(".delete-btn");

    if (!deleteButton) return;

    const transactionId = deleteButton.dataset.id;

    transactions = transactions.filter(
        transaction => transaction.id !== transactionId
    );

    saveTransactions();
    renderTransactions();
});

renderTransactions();