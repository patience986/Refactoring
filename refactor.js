/**
 * Lab 1 - JavaScript Version (Completed)
 */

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
 * Question 1
 */
async function question1() {
    console.log('\n*** Question 1 ***');

    const name = await askQuestion('Please enter your name: ');
    const statement = `Hello, ${name}! Welcome to the program.`;
    console.log(statement);
}

/**
 * Question 2
 */
async function question2() {
    console.log('\n*** Question 2 ***');

    const length = parseFloat(await askQuestion('Enter length: '));
    const width = parseFloat(await askQuestion('Enter width: '));

    const area = length * width;
    console.log(`The area of the object is ${area} square units.`);
}

/**
 * Question 3
 */
async function question3() {
    console.log('\n*** Question 3 ***');

    function rectangleArea(length, width) {
        if (length <= 0 || width <= 0) {
            console.log('Invalid input! Only positive numbers allowed.');
            return null;
        }
        return length * width;
    }

    const rect1 = rectangleArea(13, 17);
    const rect2 = rectangleArea(25, 19);

    console.log(`Rectangle 1 Area: ${rect1}`);
    console.log(`Rectangle 2 Area: ${rect2}`);
}

/**
 * Question 4
 */
async function question4() {
    console.log('\n*** Question 4 ***');

    function triangleArea(base, height) {
        return 0.5 * base * height;
    }

    const triangle1 = triangleArea(5, 9);
    const triangle2 = triangleArea(11, 15);

    console.log(`Triangle 1 Area: ${triangle1}`);
    console.log(`Triangle 2 Area: ${triangle2}`);

    if (triangle1 > triangle2) {
        console.log('Triangle 1 covers more area.');
    } else if (triangle2 > triangle1) {
        console.log('Triangle 2 covers more area.');
    } else {
        console.log('Both triangles have equal area.');
    }
}

/**
 * Question 5
 */
async function question5() {
    console.log('\n*** Question 5 ***');

    const pi = Math.PI;

    const radius1 = 8;
    const radius2 = 13;

    const area1 = pi * (radius1 ** 2);
    const area2 = pi * (radius2 ** 2);

    const percentage = (area1 / area2) * 100;

    console.log(`Circle 1 Area: ${area1.toFixed(2)}`);
    console.log(`Circle 2 Area: ${area2.toFixed(2)}`);
    console.log(`Circle 1 occupies ${percentage.toFixed(2)}% of Circle 2.`);
}

// Main function
async function main() {
    console.log('Lab 1 - JavaScript Version\n');
    
    await question1();
    await question2();
    await question3();
    await question4();
    await question5();
    
    rl.close();
}

// Run the program
main();