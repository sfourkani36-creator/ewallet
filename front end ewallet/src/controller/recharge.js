const sourceSelect = document.getElementById('sourceCard');
const destSelect = document.getElementById('destCard');
const amountInput = document.getElementById('amount');
const btnRecharge = document.getElementById('btn-recharge');
const messageDiv = document.getElementById('message');
const balanceDisplay = document.getElementById('balance-display');

let currentUser = JSON.parse(sessionStorage.getItem('currentuser'));

if (!currentUser) {
    window.location.href = '/src/view/index.html';
}

if (balanceDisplay) {
    balanceDisplay.textContent = `Solde: ${currentUser.balence || 0} €`;
}

function populateCards() {
    sourceSelect.innerHTML = '';
    destSelect.innerHTML = '';

    if (currentUser.cards && currentUser.cards.length > 0) {
        currentUser.cards.forEach(card => {
            const optionSource = document.createElement('option');
            optionSource.value = card.id;
            optionSource.textContent = `Carte **** ${card.number.slice(-4)} (Solde: ${card.balence})`;
            sourceSelect.appendChild(optionSource);

            const optionDest = document.createElement('option');
            optionDest.value = card.id;
            optionDest.textContent = `Carte **** ${card.number.slice(-4)} (Solde: ${card.balence})`;
            destSelect.appendChild(optionDest);
        });
    } else {
        const opt = document.createElement('option');
        opt.textContent = "Aucune carte disponible";
        sourceSelect.appendChild(opt);
        destSelect.appendChild(opt.cloneNode(true));
    }
}

populateCards();

btnRecharge.addEventListener('click', async () => {
    const amount = parseFloat(amountInput.value);
    const sourceId = sourceSelect.value;
    const destId = destSelect.value;

    if (!amount || amount <= 0) {
        showMessage('Veuillez entrer un montant valide.', 'red');
        return;
    }
    if (sourceId === destId) {
        showMessage('Veuillez choisir deux cartes différentes.', 'red');
        return;
    }

    try {
        const response = await fetch('http://localhost:3000/recharge', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                userId: currentUser.id,
                sourceCardId: Number(sourceId),
                destinationCardId: Number(destId),
                amount: amount
            })
        });

        const data = await response.json();

        if (response.ok) {
            showMessage('Transfert réussi !', 'green');
            currentUser = data.user;
            sessionStorage.setItem('currentuser', JSON.stringify(currentUser));
            populateCards();
            if (balanceDisplay) {
                 balanceDisplay.textContent = `Solde: ${currentUser.balence || 0} €`;
            }
            amountInput.value = '';
        } else {
            showMessage(data.message || 'Erreur lors du transfert', 'red');
        }

    } catch (error) {
        console.error(error);
        showMessage('Erreur de connexion au serveur.', 'red');
    }
});

function showMessage(text, color) {
    messageDiv.textContent = text;
    messageDiv.style.color = color;
}
