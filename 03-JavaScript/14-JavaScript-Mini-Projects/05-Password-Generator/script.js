const passwordInput = document.getElementById("password");
const lengthInput = document.getElementById("length");

const uppercaseCheckbox = document.getElementById("uppercase");
const lowercaseCheckbox = document.getElementById("lowercase");
const numbersCheckbox = document.getElementById("numbers");
const symbolsCheckbox = document.getElementById("symbols");

const generateButton = document.getElementById("generate-btn");
const copyButton = document.getElementById("copy-btn");

const errorMessage = document.getElementById("error-message");
const copyMessage = document.getElementById("copy-message");

const characterSets = {
    uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lowercase: "abcdefghijklmnopqrstuvwxyz",
    numbers: "0123456789",
    symbols: "!@#$%^&*()_+-=[]{}?"
};

// Generate an unbiased secure random integer.
function secureRandomIndex(max) {
    const range = 0x100000000;
    const limit = range - (range % max);

    const randomValues = new Uint32Array(1);

    do {
        crypto.getRandomValues(randomValues);
    } while (randomValues[0] >= limit);

    return randomValues[0] % max;
}

// Select a random character from a string.
function randomCharacter(characters) {
    const index = secureRandomIndex(characters.length);

    return characters[index];
}

// Shuffle password characters using secure randomness.
function shufflePassword(passwordCharacters) {
    for (let i = passwordCharacters.length - 1; i > 0; i--) {
        const randomIndex = secureRandomIndex(i + 1);

        [passwordCharacters[i], passwordCharacters[randomIndex]] =
            [passwordCharacters[randomIndex], passwordCharacters[i]];
    }

    return passwordCharacters.join("");
}

function generatePassword() {
    errorMessage.textContent = "";
    copyMessage.textContent = "";

    const length = Number(lengthInput.value);

    if (
        !Number.isInteger(length) ||
        length < 4 ||
        length > 64
    ) {
        errorMessage.textContent =
            "Password length must be between 4 and 64.";

        passwordInput.value = "";
        return;
    }

    const selectedSets = [];

    if (uppercaseCheckbox.checked) {
        selectedSets.push(characterSets.uppercase);
    }

    if (lowercaseCheckbox.checked) {
        selectedSets.push(characterSets.lowercase);
    }

    if (numbersCheckbox.checked) {
        selectedSets.push(characterSets.numbers);
    }

    if (symbolsCheckbox.checked) {
        selectedSets.push(characterSets.symbols);
    }

    if (selectedSets.length === 0) {
        errorMessage.textContent =
            "Please select at least one character option.";

        passwordInput.value = "";
        return;
    }

    if (length < selectedSets.length) {
        errorMessage.textContent =
            `Choose at least ${selectedSets.length} characters for your selected options.`;

        passwordInput.value = "";
        return;
    }

    const allCharacters = selectedSets.join("");

    const passwordCharacters = [];

    // Guarantee at least one character from each selected set.
    selectedSets.forEach(set => {
        passwordCharacters.push(randomCharacter(set));
    });

    // Fill the remaining password length.
    while (passwordCharacters.length < length) {
        passwordCharacters.push(randomCharacter(allCharacters));
    }

    // Randomize character positions.
    const password = shufflePassword(passwordCharacters);

    passwordInput.value = password;
}

async function copyPassword() {
    copyMessage.textContent = "";

    if (!passwordInput.value) {
        copyMessage.textContent = "Generate a password first.";
        return;
    }

    try {
        await navigator.clipboard.writeText(passwordInput.value);

        copyMessage.textContent = "Password copied successfully!";
    } catch {
        copyMessage.textContent =
            "Copy failed. Please copy the password manually.";
    }
}

generateButton.addEventListener("click", generatePassword);

copyButton.addEventListener("click", copyPassword);

// Generate a password when the page loads.
generatePassword();