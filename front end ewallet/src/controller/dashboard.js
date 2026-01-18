const user = JSON.parse(sessionStorage.getItem("currentuser"));

if (!user) {
    window.location.href = "/src/view/index.html";
}

const welcomeMessage = document.getElementById("welcome_message");
if (welcomeMessage) welcomeMessage.textContent = "Bonjour " + user.name;

const balance = document.getElementById("balance");
if (balance) balance.textContent = (user.balence || 0) + " €";

const tbody = document.getElementById("recents");
const choix = document.getElementById("choix");

function renderTransactions(transactions) {
    tbody.innerHTML = "";

    transactions.forEach(t => {
        const row = document.createElement("tr");
        const date = new Date(t.date).toLocaleDateString();

        row.innerHTML = `
            <td>${date}</td>
            <td>${t.name}</td>
            <td style="color: ${t.type === '+' ? 'green' : 'red'}">${t.type}</td>
            <td>${t.amount} €</td>
        `;
        tbody.appendChild(row);
    });

    if (transactions.length === 0) {
        tbody.innerHTML = "<tr><td colspan='4'>Aucune transaction</td></tr>";
    }
}

if (user.transactions) {
    renderTransactions(user.transactions);
}

if (choix) {
    choix.addEventListener("change", () => {
        const value = choix.value;
        let filtered = user.transactions || [];

        if (value === "entrés") {
            filtered = filtered.filter(t => t.type === "+");
        } else if (value === "sorties") {
            filtered = filtered.filter(t => t.type === "-");
        }

        renderTransactions(filtered);
    });
}

const btnLogout = document.getElementById("logout");
if (btnLogout) {
    btnLogout.onclick = function() {
        sessionStorage.clear();
        window.location.href = "/src/view/index.html";
    }
}
