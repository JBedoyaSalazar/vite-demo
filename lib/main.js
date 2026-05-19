/**
 * Sums any number of arguments using reduce.
 * @param {...number} args - The numbers to sum.
 * @returns {number} The sum of all arguments.
 */
export function sum(...args) {
  return args.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
}
