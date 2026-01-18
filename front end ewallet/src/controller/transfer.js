const destNameInput = document.getElementById('destName');
const destAccountInput = document.getElementById('destAccount');
const amountInput = document.getElementById('amount');
const btnConfirm = document.getElementById('btn-confirm');
const messageDiv = document.getElementById('message');
const balanceDisplay = document.getElementById('balance-display');

let currentUser = JSON.parse(sessionStorage.getItem('currentuser'));
if (!currentUser) window.location.href = '/src/view/index.html';

if (balanceDisplay) {
    balanceDisplay.textContent = `Solde: ${currentUser.balence || 0} €`;
}

btnConfirm.addEventListener('click', async () => {
    const name = destNameInput.value;
    const cardId = parseInt(destAccountInput.value);
    const amount = parseFloat(amountInput.value);

    if (!name || !cardId || !amount || amount <= 0) {
        showMessage('Veuillez remplir tous les champs correctement.', 'red');
        return;
    }

    try {
        const response = await fetch('http://localhost:3000/transferer', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                senderId: currentUser.id,
                receiverName: name,
                receiverCardId: cardId,
                amount: amount
            })
        });

        const data = await response.json();

        if (response.ok) {
            showMessage('Virement effectué avec succès !', 'green');
            currentUser = data.sender;
            sessionStorage.setItem('currentuser', JSON.stringify(currentUser));
            if (balanceDisplay) {
                 balanceDisplay.textContent = `Solde: ${currentUser.balence || 0} €`;
            }
            destNameInput.value = '';
            destAccountInput.value = '';
            amountInput.value = '';
        } else {
            showMessage(data.message || 'Erreur lors du virement.', 'red');
        }

    } catch (error) {
        console.error(error);
        showMessage('Erreur de connexion.', 'red');
    }
});

function showMessage(text, color) {
    messageDiv.textContent = text;
    messageDiv.style.color = color;
}
