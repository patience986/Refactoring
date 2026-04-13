// Importing readline for user input
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Helper function to get user input
function askQuestion(query) {
    return new Promise(resolve => rl.question(query, resolve));
}

/** 
 * Question 1: Solve for x in the logic box below: (6x/5) + 3 = 21.
*/
function question1() {
    console.log('\n*** Question 1 ***');

    // Solve: (6x/5) + 3 = 21
    // (6x/5) = 18
    // 6x = 90
    // x = 15
    const x = 15;

    console.log(`x = ${x}`);
}

/** 
 * Question 2: f(x) = x^2 - 3x - 18
*/
async function question2() {
    console.log('\n*** Question 2 ***');

    const x = Number(await askQuestion('Enter a value for x: '));
    const result = (x * x) - (3 * x) - 18;

    console.log(`f(${x}) = ${result}`);
}

/** 
 * Question 3: Function to return factors of a number
*/
function getFactors(num) {
    let factors = [];

    for (let i = 1; i <= num; i++) {
        if (num % i === 0) {
            factors.push(i);
        }
    }

    return factors;
}

async function question3() {
    console.log('\n*** Question 3 ***');

    const num = Number(await askQuestion('Enter a number: '));
    const factors = getFactors(num);

    console.log(`Factors of ${num}: ${factors.join(', ')}`);
}

/** 
 * Question 4: Find prime numbers in a range
*/
function isPrime(num) {
    if (num <= 1) return false;

    const factors = getFactors(num);
    return factors.length === 2;
}

async function question4() {
    console.log('\n*** Question 4 ***');

    let low = Number(await askQuestion('Enter lowest number: '));
    let high = Number(await askQuestion('Enter highest number: '));

    // Validate range
    if (low > high) {
        console.log('Lowest number cannot be greater than highest. Swapping values...');
        [low, high] = [high, low];
    }

    let primes = [];

    for (let i = low; i <= high; i++) {
        if (isPrime(i)) {
            primes.push(i);
        }
    }

    console.log(`Prime numbers between ${low} and ${high}: ${primes.join(', ')}`);
    return primes;
}

/** 
 * Question 5: Statistics on prime numbers
*/
async function question5(primeNumz) {
    console.log('\n*** Question 5 ***');

    if (!primeNumz || primeNumz.length === 0) {
        console.log('No prime numbers to analyze.');
        return;
    }

    const count = primeNumz.length;

    const sum = primeNumz.reduce((acc, num) => acc + num, 0);

    const product = primeNumz.reduce((acc, num) => acc * num, 1);

    const mean = sum / count;

    console.log(`Count: ${count}`);
    console.log(`Sum: ${sum}`);
    console.log(`Product: ${product}`);
    console.log(`Mean: ${mean}`);
}

// Main function to run all questions
async function main() {
    console.log('Lab 4 - JavaScript Version\n');
    
    question1();
    await question2();
    await question3();
    const primeNumz = await question4();
    await question5(primeNumz);
    
    rl.close();
}

main();