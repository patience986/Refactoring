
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

    const mass = parseFloat(await askQuestion('Please Enter the mass of the object: '));
    const acceleration = parseFloat(await askQuestion('Please enter the acceleration of the object: '));
    
    const force = mass * acceleration; // F = m * a
    console.log(`Force = ${force} Newtons`);
}

/**
 * Question 2
 */
function accelerationFunc(v1, v2, t1, t2) {
    const vChange = v2 - v1;
    const tChange = t2 - t1;
    return vChange / tChange;
}

function question2() {
    console.log('\n*** Question 2 ***');

    const v1 = 10;
    const v2 = 30;
    const t1 = 2;
    const t2 = 6;

    const answer = accelerationFunc(v1, v2, t1, t2);
    console.log(`The object is accelerating at a rate of ${answer} m/s².`);
}

/**
 * Question 3
 */
async function question3() {
    console.log('\n*** Question 3 ***');

    class Sphere {
        constructor(radius) {
            this.radius = radius;
        }

        // encapsulated function
        getVolume() {
            return (4/3) * Math.PI * Math.pow(this.radius, 3);
        }
    }

    const sphere = new Sphere(5);
    console.log(`Sphere Volume: ${sphere.getVolume().toFixed(2)}`);
}

/**
 * Question 4
 */
async function question4() {
    console.log('\n*** Question 4 ***');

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

        getVolume() {
            return Math.PI * Math.pow(this.radius, 2) * this.length;
        }
    }

    const cylinder = new Cylinder(5, 10);
    console.log(`Cylinder Volume: ${cylinder.getVolume().toFixed(2)}`);
}

/**
 * Question 5
 */
async function question5() {
    console.log('\n*** Question 5 ***');

    class Sphere {
        constructor(radius) {
            this.radius = radius;
        }

        getVolume() {
            return (4/3) * Math.PI * Math.pow(this.radius, 3);
        }
    }

    class Cylinder {
        constructor(radius, length) {
            this.radius = radius;
            this.length = length;
        }

        getVolume() {
            return Math.PI * Math.pow(this.radius, 2) * this.length;
        }
    }

    function spheresInCylinder(sphere, cylinder) {
        if (sphere.radius > cylinder.radius) {
            console.log("Sphere cannot fit inside the cylinder.");
            return 0;
        }

        const count = cylinder.getVolume() / sphere.getVolume();
        return Math.floor(count);
    }

    const sphere = new Sphere(2);
    const cylinder = new Cylinder(5, 20);

    const result = spheresInCylinder(sphere, cylinder);
    console.log(`Number of spheres that fit: ${result}`);
}

// Main function
async function main() {
    console.log('Lab 2 - JavaScript Version\n');
    
    await question1();
    question2();
    await question3();
    await question4();
    await question5();
    
    rl.close();
}

// Run the program
main();