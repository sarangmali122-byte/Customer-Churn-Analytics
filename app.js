
const customers = [
    {
        id: "TC1001",
        gender: "Female",
        tenure: 2,
        contract: "Month-to-month",
        charges: 89.5,
        churn: "Yes"
    },
    {
        id: "TC1002",
        gender: "Male",
        tenure: 48,
        contract: "Two year",
        charges: 61.2,
        churn: "No"
    },
    {
        id: "TC1003",
        gender: "Female",
        tenure: 9,
        contract: "Month-to-month",
        charges: 104.2,
        churn: "Yes"
    },
    {
        id: "TC1004",
        gender: "Male",
        tenure: 60,
        contract: "Two year",
        charges: 55.8,
        churn: "No"
    },
    {
        id: "TC1005",
        gender: "Female",
        tenure: 14,
        contract: "One year",
        charges: 95.4,
        churn: "No"
    },
    {
        id: "TC1006",
        gender: "Male",
        tenure: 1,
        contract: "Month-to-month",
        charges: 99.9,
        churn: "Yes"
    }
];

// Calculate customer risk
function checkRisk(customer) {
    if (
        customer.contract === "Month-to-month" &&
        customer.tenure <= 12 &&
        customer.charges >= 80
    ) {
        return "High";
    }

    return "Low";
}

// Display customers in the table
function displayCustomers() {
    const table = document.getElementById("customerTable");

    if (!table) return;

    const searchValue =
        document.getElementById("searchInput").value.toLowerCase();

    const churnValue =
        document.getElementById("churnFilter").value;

    table.innerHTML = "";

    const filteredCustomers = customers.filter(customer => {
        const matchesSearch =
            customer.id.toLowerCase().includes(searchValue);

        const matchesChurn =
            churnValue === "All" ||
            customer.churn === churnValue;

        return matchesSearch && matchesChurn;
    });

    filteredCustomers.forEach(customer => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${customer.id}</td>
            <td>${customer.gender}</td>
            <td>${customer.tenure} months</td>
            <td>${customer.contract}</td>
            <td>$${customer.charges.toFixed(2)}</td>
            <td>${customer.churn}</td>
            <td>${checkRisk(customer)}</td>
        `;

        table.appendChild(row);
    });
}

// Search feature
document
    .getElementById("searchInput")
    ?.addEventListener("input", displayCustomers);

// Churn filter feature
document
    .getElementById("churnFilter")
    ?.addEventListener("change", displayCustomers);

// Display table when page opens
displayCustomers();
