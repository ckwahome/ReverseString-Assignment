// Function to reverse a string
function reverseString(str) {
    // Convert the string to an array of characters
    // Reverse the array
    // Join the array back into a string and return it
    return str.split('').reverse().join('');
}

// Test cases
console.log(reverseString("hello"));   // Expected output: "olleh"
console.log(reverseString("12345"));   // Expected output: "54321"
console.log(reverseString(""));        // Expected output: ""

