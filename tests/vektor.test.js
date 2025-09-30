const { Vektor } = require('../src/vektor');

describe('Vektor Class', () => {
    describe('Constructor', () => {
        test('should create a Vektor with given numbers', () => {
            const v = new Vektor(1, 2, 3);
            expect([...v]).toEqual([1, 2, 3]);
        });

        test('should throw TypeError for non-number elements', () => {
            expect(() => new Vektor(1, '2', 3)).toThrow(TypeError);
            expect(() => new Vektor(1, null, 3)).toThrow(TypeError);
        });
    });

    describe('Static Methods', () => {
        describe('filled()', () => {
            test('should create a Vektor of given size filled with value', () => {
                const v = Vektor.filled(3, 5);
                expect([...v]).toEqual([5, 5, 5]);
            });

            test('should default to zeros if no value provided', () => {
                const v = Vektor.filled(2);
                expect([...v]).toEqual([0, 0]);
            });

            test('should throw error for negative size', () => {
                expect(() => Vektor.filled(-1)).toThrow(Error);
            });

            test('should throw error for non-integer size', () => {
                expect(() => Vektor.filled(3.5)).toThrow(Error);
            });
        });

        describe('zeros()', () => {
            test('should create a Vektor filled with zeros', () => {
                const v = Vektor.zeros(3);
                expect([...v]).toEqual([0, 0, 0]);
            });

            test('should throw error for invalid size', () => {
                expect(() => Vektor.zeros(-1)).toThrow(Error);
            });
        });

        describe('ones()', () => {
            test('should create a Vektor filled with ones', () => {
                const v = Vektor.ones(3);
                expect([...v]).toEqual([1, 1, 1]);
            });

            test('should throw error for invalid size', () => {
                expect(() => Vektor.ones(-1)).toThrow(Error);
            });
        });

        describe('random()', () => {
            test('should create a Vektor of given size with random values', () => {
                const size = 5;
                const v = Vektor.random(size, 0, 10);
                expect(v.length).toBe(size);
                v.forEach(value => {
                    expect(value).toBeGreaterThanOrEqual(0);
                    expect(value).toBeLessThanOrEqual(10);
                });
            });

            test('should use default range [0,1] when no range specified', () => {
                const v = Vektor.random(3);
                v.forEach(value => {
                    expect(value).toBeGreaterThanOrEqual(0);
                    expect(value).toBeLessThanOrEqual(1);
                });
            });

            test('should throw error for invalid size', () => {
                expect(() => Vektor.random(-1)).toThrow(Error);
                expect(() => Vektor.random(2.5)).toThrow(Error);
            });
        });
    });

    describe('Instance Methods', () => {
        describe('print()', () => {
            let consoleSpy;

            beforeEach(() => {
                consoleSpy = jest.spyOn(console, 'log').mockImplementation();
            });

            afterEach(() => {
                consoleSpy.mockRestore();
            });

            test('should print with default formatting', () => {
                const v = new Vektor(1, 2, 3);
                v.print();
                expect(consoleSpy).toHaveBeenCalledWith('[1, 2, 3]');
            });

            test('should print with custom formatting', () => {
                const v = new Vektor(1, 2, 3);
                v.print({ startChar: '(', endChar: ')', separator: '; ' });
                expect(consoleSpy).toHaveBeenCalledWith('(1; 2; 3)');
            });
        });

        describe('toJSON()', () => {
            test('should correctly serialize to JSON', () => {
                const v = new Vektor(1, 2, 3);
                expect(JSON.stringify(v)).toBe('[1,2,3]');
            });
        });
    });

    describe('Array Inheritance', () => {
        test('should maintain array functionality', () => {
            const v = new Vektor(1, 2, 3);
            expect(v.map(x => x * 2)).toEqual([2, 4, 6]);
            expect(v.filter(x => x > 1)).toEqual([2, 3]);
            expect(v.reduce((acc, x) => acc + x, 0)).toBe(6);
        });
    });

    describe('add()', () => {
        test('should add two Vektors of the same length', () => {
            const v1 = new Vektor(1, 2, 3);
            const v2 = new Vektor(4, 5, 6);
            const result = v1.add(v2);
            expect([...result]).toEqual([5, 7, 9]);
        });

        test('should throw error when adding Vektors of different lengths', () => {
            const v1 = new Vektor(1, 2);
            const v2 = new Vektor(3, 4, 5);
            expect(() => v1.add(v2)).toThrow(Error);
        });
    });
}); 