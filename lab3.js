// Importing readline for user input
const readline = require ('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Helper function to get user input
function askQuestion(query) {
    return new Promise(resolve => rl.question(query, resolve));
}

/**
 * Question 1
 */
function question1() {
    console.log('\n*** Question 1 ***');

    for (let i = 0; i < 10; i++) {
        console.log(i);
    }
}

/**
 * Question 2
 */
function question2() {
    console.log('\n*** Question 2 ***');

    const names = ['Declan', 'Trevor', 'James', 'William', 'Peter', 'Malcom', 'Henry'];

    for (let i = 0; i < names.length; i++) {
        console.log(`The name to be displayed is: ${names[i]}`);
    }
}

/**
 * Question 3
 */
const colours = ['red', 'blue', 'green'];
const vehicles = ['car', 'bicycle', 'tractor'];
const adjectives = ['fast', 'slow', 'cool'];

function question3() {
    console.log('\n*** Question 3 ***');

    for (let i = 0; i < colours.length; i++) {
        console.log(`The ${adjectives[i]} ${colours[i]} ${vehicles[i]}`);
    }
}

/**
 * Question 4
 */
function question4() {
    console.log('\n*** Question 4 ***');

    const salaries = [150000, 250000, 450000, 650000];

    salaries.forEach(salary => {
        let taxRate;

        if (salary >= 600000) {
            taxRate = 0.43;
        } else if (salary >= 400000) {
            taxRate = 0.33;
        } else if (salary >= 200000) {
            taxRate = 0.23;
        } else {
            taxRate = 0.13;
        }

        const tax = salary * taxRate;
        const netPay = salary - tax;

        console.log(`Salary: ${salary}, Tax: ${tax}, Net Pay: ${netPay}`);
    });
}

/**
 * Question 5
 */
async function question5() {
    console.log('\n*** Question 5 ***');

    const input = await askQuestion('Enter student score: ');
    const score = Number(input);

    let grade;

    if (score >= 90) {
        grade = 'A';
    } else if (score >= 80) {
        grade = 'B';
    } else if (score >= 70) {
        grade = 'C';
    } else if (score >= 60) {
        grade = 'D';
    } else {
        grade = 'F';
    }

    console.log(`Score: ${score}, Grade: ${grade}`);
}

// Main function
async function main() {
    console.log('Lab 3 - JavaScript Version\n');
    
    question1();
    question2();
    question3();
    question4();
    await question5();
    
    rl.close();
}

// Run program
main();