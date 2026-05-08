const username = localStorage.getItem("username");

document.getElementById("greeting").textContent =
`Welcome ${username}!`;

function rollDice() {

    const numDice = document.getElementById('dice').value;
    const diceresult = document.getElementById('diceresult');
    const diceimages = document.getElementById('diceimages');

    const values = [];
    const images = [];

    for (let i = 0; i < numDice; i++) {

        const value = Math.floor(Math.random() * 6) + 1;

        values.push(value);

        images.push(`<img src="pic/${value}.png" alt="Dice ${value}">`);
    }

    diceresult.textContent =
    `You rolled: ${values.join(', ')}`;

    diceimages.innerHTML = images.join('');
}