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

/** Question 1 */
async function question1() {
    console.log('\n*** Question 1 ***');

    function rectangleArea(length, width) {
        if (length <= 0 || width <= 0) {
            return "Invalid dimensions";
        }
        return length * width;
    }

    console.log("Rectangle 1 Area:", rectangleArea(13, 17));
    console.log("Rectangle 2 Area:", rectangleArea(25, 19));
}

/** Question 2 */
function question2() {
    console.log('\n*** Question 2 ***');

    function triangleArea(base, height) {
        return 0.5 * base * height;
    }

    const t1 = triangleArea(5, 9);
    const t2 = triangleArea(11, 15);

    console.log("Triangle 1 Area:", t1);
    console.log("Triangle 2 Area:", t2);

    console.log("Larger Triangle:", t1 > t2 ? "Triangle 1" : "Triangle 2");
}

/** Question 3 */
function question3() {
    console.log('\n*** Question 3 ***');

    function circleArea(radius) {
        return Math.PI * radius ** 2;
    }

    const c1 = circleArea(8);
    const c2 = circleArea(13);

    const percentage = (c1 / c2) * 100;

    console.log(`Circle 1 takes ${percentage.toFixed(2)}% of Circle 2`);
}

/** Question 4 */
async function question4() {
    console.log('\n*** Question 4 ***');

    class Sphere {
        constructor(radius) {
            this.radius = radius;
        }

        volume() {
            return (4 / 3) * Math.PI * this.radius ** 3;
        }
    }

    const sphere = new Sphere(5);
    console.log("Sphere Volume:", sphere.volume().toFixed(2));
}

/** Question 5 */
async function question5() {
    console.log('\n*** Question 5 ***');

    class Sphere {
        constructor(radius) {
            this.radius = radius;
        }
    }

    class Cylinder extends Sphere {
        constructor(radius, length) {
            super(radius);
            this.length = length;
        }

        volume() {
            return Math.PI * this.radius ** 2 * this.length;
        }
    }

    const cylinder = new Cylinder(5, 10);
    console.log("Cylinder Volume:", cylinder.volume().toFixed(2));
}

/** Question 6 */
async function question6() {
    console.log('\n*** Question 6 ***');

    function sphereVolume(r) {
        return (4 / 3) * Math.PI * r ** 3;
    }

    function cylinderVolume(r, h) {
        return Math.PI * r ** 2 * h;
    }

    const sphereR = 3;
    const cylinderR = 5;
    const cylinderH = 10;

    if (sphereR > cylinderR) {
        console.log("Sphere cannot fit inside cylinder");
        return;
    }

    const count = Math.floor(
        cylinderVolume(cylinderR, cylinderH) / sphereVolume(sphereR)
    );

    console.log("Number of spheres that fit:", count);
}

/** Question 7 */
const colours = ['red', 'blue', 'green'];
const vehicles = ['car', 'bicycle', 'tractor'];
const adjectives = ['fast', 'slow', 'cool'];

function question7() {
    console.log('\n*** Question 7 ***');

    for (let i = 0; i < colours.length; i++) {
        console.log(`The ${adjectives[i]} ${colours[i]} ${vehicles[i]} moves quickly.`);
    }
}

/** Question 8 */
function question8(salaries) {
    console.log('\n*** Question 8 ***');

    salaries.forEach(salary => {
        let taxRate;

        if (salary >= 600000) taxRate = 0.43;
        else if (salary >= 400000) taxRate = 0.33;
        else if (salary >= 200000) taxRate = 0.23;
        else taxRate = 0.13;

        const tax = salary * taxRate;
        const net = salary - tax;

        console.log(`Salary: ${salary}, Tax: ${tax.toFixed(2)}, Net Pay: ${net.toFixed(2)}`);
    });
}

/** Question 9 */
async function question9() {
    console.log('\n*** Question 9 ***');

    const score = parseInt(await askQuestion("Enter student score: "));

    let grade;

    if (score >= 90) grade = "A";
    else if (score >= 80) grade = "B";
    else if (score >= 70) grade = "C";
    else if (score >= 60) grade = "D";
    else grade = "F";

    console.log(`Grade: ${grade}`);
}

/** Question 10 */
async function question10() {
    console.log('\n*** Question 10 ***');

    const num = parseInt(await askQuestion("Enter a number: "));

    let factors = [];

    for (let i = 1; i <= num; i++) {
        if (num % i === 0) factors.push(i);
    }

    console.log("Factors:", factors.join(", "));
}

/** Question 11 */
async function question11() {
    console.log('\n*** Question 11 ***');

    const low = parseInt(await askQuestion("Enter lowest number: "));
    const high = parseInt(await askQuestion("Enter highest number: "));

    if (low > high) {
        console.log("Invalid range");
        return [];
    }

    function isPrime(n) {
        if (n <= 1) return false;
        for (let i = 2; i <= Math.sqrt(n); i++) {
            if (n % i === 0) return false;
        }
        return true;
    }

    let primes = [];

    for (let i = low; i <= high; i++) {
        if (isPrime(i)) primes.push(i);
    }

    console.log("Prime numbers:", primes);
    return primes;
}

/** Question 12 */
function question12(data) {
    console.log('\n*** Question 12 ***');

    if (!data || data.length === 0) {
        console.log("No data provided");
        return;
    }

    const count = data.length;
    const sum = data.reduce((a, b) => a + b, 0);
    const product = data.reduce((a, b) => a * b, 1);
    const mean = sum / count;

    console.log(`Count: ${count}`);
    console.log(`Sum: ${sum}`);
    console.log(`Product: ${product}`);
    console.log(`Mean: ${mean.toFixed(2)}`);
}

// Main function
async function main() {
    console.log('Lab 5 - JavaScript Version\n');
    
    await question1();
    question2();
    question3();
    await question4();
    await question5();
    await question6();
    question7();
    question8([998755, 588311, 399200, 187760]);
    await question9();
    await question10();
    const primeNumz = await question11();
    question12(primeNumz);
    rl.close();
}

main();