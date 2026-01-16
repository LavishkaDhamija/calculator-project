function getStrings() {
    const str1 = document.getElementById('string1').value;
    const str2 = document.getElementById('string2').value;
    return { str1, str2 };
}

function displayResult(label, value) {
    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = `
        <div class="result-item">
            <div class="result-label">${label}</div>
            <div class="result-value">${value}</div>
        </div>
    `;
}

function concatenateStrings() {
    const { str1, str2 } = getStrings();
    if (!str1) {
        displayResult('Error', '<span class="error">Please enter at least String 1</span>');
        return;
    }
    const result = str1 + str2;
    displayResult('Concatenated String', result);
}

function removeSpaces() {
    const { str1 } = getStrings();
    if (!str1) {
        displayResult('Error', '<span class="error">Please enter String 1</span>');
        return;
    }
    const result = str1.replace(/\s+/g, '');
    displayResult('String without Spaces', result);
}

function reverseString() {
    const { str1 } = getStrings();
    if (!str1) {
        displayResult('Error', '<span class="error">Please enter String 1</span>');
        return;
    }
    const result = str1.split('').reverse().join('');
    displayResult('Reversed String', result);
}

function getLength() {
    const { str1 } = getStrings();
    if (!str1) {
        displayResult('Error', '<span class="error">Please enter String 1</span>');
        return;
    }
    displayResult('String Length', str1.length + ' characters');
}

function toUpperCase() {
    const { str1 } = getStrings();
    if (!str1) {
        displayResult('Error', '<span class="error">Please enter String 1</span>');
        return;
    }
    displayResult('Uppercase', str1.toUpperCase());
}

function toLowerCase() {
    const { str1 } = getStrings();
    if (!str1) {
        displayResult('Error', '<span class="error">Please enter String 1</span>');
        return;
    }
    displayResult('Lowercase', str1.toLowerCase());
}

function checkPalindrome() {
    const { str1 } = getStrings();
    if (!str1) {
        displayResult('Error', '<span class="error">Please enter String 1</span>');
        return;
    }
    const cleaned = str1.toLowerCase().replace(/[^a-z0-9]/g, '');
    const reversed = cleaned.split('').reverse().join('');
    const isPalindrome = cleaned === reversed;
    displayResult(
        'Palindrome Check',
        isPalindrome 
            ? '<span class="success">✓ Yes, it\'s a palindrome!</span>' 
            : '<span class="error">✗ No, it\'s not a palindrome</span>'
    );
}

function wordCount() {
    const { str1 } = getStrings();
    if (!str1) {
        displayResult('Error', '<span class="error">Please enter String 1</span>');
        return;
    }
    const words = str1.trim().split(/\s+/).filter(word => word.length > 0);
    displayResult('Word Count', words.length + ' words');
}

function removeVowels() {
    const { str1 } = getStrings();
    if (!str1) {
        displayResult('Error', '<span class="error">Please enter String 1</span>');
        return;
    }
    const result = str1.replace(/[aeiouAEIOU]/g, '');
    displayResult('String without Vowels', result);
}

function toCamelCase() {
    const { str1 } = getStrings();
    if (!str1) {
        displayResult('Error', '<span class="error">Please enter String 1</span>');
        return;
    }
    const result = str1
        .toLowerCase()
        .replace(/[^a-zA-Z0-9]+(.)/g, (match, chr) => chr.toUpperCase());
    displayResult('Camel Case', result);
}

function splitString() {
    const { str1 } = getStrings();
    if (!str1) {
        displayResult('Error', '<span class="error">Please enter String 1</span>');
        return;
    }
    const words = str1.split(' ');
    const result = words.map((word, index) => `${index + 1}. ${word}`).join('<br>');
    displayResult('Split by Space', result);
}

function capitalizeFirst() {
    const { str1 } = getStrings();
    if (!str1) {
        displayResult('Error', '<span class="error">Please enter String 1</span>');
        return;
    }
    const result = str1.charAt(0).toUpperCase() + str1.slice(1);
    displayResult('Capitalize First Letter', result);
}

function toggleCase() {
    const { str1 } = getStrings();
    if (!str1) {
        displayResult('Error', '<span class="error">Please enter String 1</span>');
        return;
    }
    const result = str1
        .split('')
        .map(char => char === char.toUpperCase() ? char.toLowerCase() : char.toUpperCase())
        .join('');
    displayResult('Toggle Case', result);
}

function countVowels() {
    const { str1 } = getStrings();
    if (!str1) {
        displayResult('Error', '<span class="error">Please enter String 1</span>');
        return;
    }
    const vowels = str1.match(/[aeiouAEIOU]/g);
    const count = vowels ? vowels.length : 0;
    displayResult('Vowel Count', count + ' vowels');
}

function countConsonants() {
    const { str1 } = getStrings();
    if (!str1) {
        displayResult('Error', '<span class="error">Please enter String 1</span>');
        return;
    }
    const consonants = str1.match(/[bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ]/g);
    const count = consonants ? consonants.length : 0;
    displayResult('Consonant Count', count + ' consonants');
}

function replaceSpaces() {
    const { str1 } = getStrings();
    if (!str1) {
        displayResult('Error', '<span class="error">Please enter String 1</span>');
        return;
    }
    const result = str1.replace(/\s+/g, '-');
    displayResult('Replace Spaces with -', result);
}

function clearAll() {
    document.getElementById('string1').value = '';
    document.getElementById('string2').value = '';
    document.getElementById('result').innerHTML = '<p class="placeholder">Results will appear here...</p>';
}