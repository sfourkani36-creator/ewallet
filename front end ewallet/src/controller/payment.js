const serviceSelect = document.getElementById('service');
const refInput = document.getElementById('ref');
const amountInput = document.getElementById('amount');
const btnPay = document.getElementById('btn-pay');
const messageDiv = document.getElementById('message');
const balanceDisplay = document.getElementById('balance-display');

let currentUser = JSON.parse(sessionStorage.getItem('currentuser'));
if (!currentUser) window.location.href = '/src/view/index.html';

if (balanceDisplay) {
    balanceDisplay.textContent = `Solde: ${currentUser.balence || 0} €`;
}

btnPay.addEventListener('click', async () => {
    const service = serviceSelect.value;
    const ref = refInput.value;
    const amount = parseFloat(amountInput.value);

    if (!ref || !amount || amount <= 0) {
        showMessage('Veuillez remplir les champs correctement.', 'red');
        return;
    }

    const fullCode = `${service} - ${ref}`;

    try {
        const response = await fetch('http://localhost:3000/payer', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                userId: currentUser.id,
                factureCode: fullCode,
                amount: amount
            })
        });

        const data = await response.json();

        if (response.ok) {
            showMessage('Paiement effectué avec succès !', 'green');
            currentUser = data.user;
            sessionStorage.setItem('currentuser', JSON.stringify(currentUser));
            if (balanceDisplay) {
                 balanceDisplay.textContent = `Solde: ${currentUser.balence || 0} €`;
            }
            refInput.value = '';
            amountInput.value = '';
        } else {
            showMessage(data.message || 'Erreur lors du paiement.', 'red');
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
