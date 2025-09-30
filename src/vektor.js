// vektor.js

/**
 * @class Vektor
 * @description A class to represent and operate on a Vektor (array of numbers).
 */
class Vektor extends Array {
    /**
     * Creates an instance of a Vektor.
     * @param {...number} items - The initial items for the Vektor.
     */
    constructor(...items) {
        // Validate that all items are numbers
        if (items.some(item => typeof item !== 'number')) {
            throw new TypeError('Vektor can only contain numbers.');
        }
        super(...items);
    }

    /**
     * Creates a new Vektor instance filled with a specific value.
     * @static
     * @param {number} size - The desired size of the Vektor. Must be a non-negative integer.
     * @param {number} [value=0] - The value to fill the Vektor with.
     * @returns {Vektor} A new Vektor instance.
     */
    static filled(size, value = 0) {
        const intSize = Math.floor(size);
        if (intSize < 0 || intSize !== size) {
            throw new Error('Vektor size must be a non-negative integer.');
        }
        return new Vektor(...Array(intSize).fill(value));
    }

    /**
     * Creates a new Vektor instance with a specified size, filled with zeros.
     * @static
     * @param {number} size - The desired size of the Vektor.
     * @returns {Vektor} A new Vektor instance filled with zeros.
     */
    static zeros(size) {
        return Vektor.filled(size, 0);
    }

    /**
     * Creates a new Vektor instance with a specified size, filled with ones.
     * @static
     * @param {number} size - The desired size of the Vektor.
     * @returns {Vektor} A new Vektor instance filled with ones.
     */
    static ones(size) {
        return Vektor.filled(size, 1);
    }

    /**
     * Creates a new Vektor of a given size with random values within a specified range.
     * @static
     * @param {number} size - The desired size of the Vektor.
     * @param {number} [min=0] - The minimum value for the random numbers.
     * @param {number} [max=1] - The maximum value for the random numbers.
     * @returns {Vektor} A new Vektor instance with random values.
     */
    static random(size, min = 0, max = 1) {
        const intSize = Math.floor(size);
        if (intSize < 0 || intSize !== size) {
            throw new Error('Vektor size must be a non-negative integer.');
        }
        const generator = () => Math.random() * (max - min) + min;
        return new Vektor(...Array.from({ length: intSize }, generator));
    }

    /**
     * Prints the Vektor to the console with custom formatting.
     * @param {object} [options] - Formatting options.
     * @param {string} [options.startChar='['] - The starting character.
     * @param {string} [options.endChar=']'] - The ending character.
     * @param {string} [options.separator=', '] - The separator between elements.
     */
    print({ startChar = '[', endChar = ']', separator = ', ' } = {}) {
        console.log(`${startChar}${this.join(separator)}${endChar}`);
    }
    
    /**
     * Converts the Vektor to a JSON string.
     * This method is called automatically by JSON.stringify().
     * @returns {string} The JSON string representation of the Vektor.
     */
    toJSON() {
        return [...this];
    }

    validateLength(vektor) {
        if(this.length !== vektor.length) {
            throw new Error('Vektor must be of the same length');
            return false;
        }
        return true;
    }

    add(otherVektor){
        if(validateLength(otherVektor)){
            const resultVektor = this.map((value, index) => value + otherVektor[index]);
            return new Vektor(...resultVektor);
        }
        return null;
    }
}

module.exports = { Vektor };

// --- Example Usage ---
// const myVektor = Vektor.zeros(5);
// myVektor.print(); // Output: [0, 0, 0, 0, 0]

// const randomVek = Vektor.random(3, 10, 20);
// randomVek.print({ startChar: '(', endChar: ')' }); // Example Output: (15.23, 11.89, 19.01)

// const customVek = new Vektor(1, 2, 3, 4);
// console.log(JSON.stringify(customVek)); // Output: [1,2,3,4]