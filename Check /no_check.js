function getUserInput(question, callback) {
    if (typeof prompt === 'function') {
        callback(prompt(question));
        return;
    }
    const readline = require('readline');
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    rl.question(question, answer => { rl.close(); callback(answer); });
}

getUserInput("Enter a number: ", (userInput) => {
    const trimmed = (userInput || "").trim();
    if (trimmed === "") {
        console.log("No input provided. Please enter a number.");
        return;
    }

    const number = Number(trimmed);

    if (!Number.isFinite(number)) {
        console.log("Invalid input. Please enter a valid number.");
        return;
    }

    if (!Number.isInteger(number)) {
        console.log("Input is not an integer. Parity check requires an integer.");
        return;
    }

    if (number % 2 === 0) {
        console.log(number + " is an even number.");
    } else {
        console.log(number + " is an odd number.");
    }
});