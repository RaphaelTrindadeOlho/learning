/**
 * Realiza uma busca binária em uma lista ordenada.
 * @param {Array} list - Lista onde a busca será feita (deve estar ordenada).
 * @param {number|string} target - O elemento que estamos procurando.
 * @returns {number|null} - O índice do elemento ou null se não for encontrado.
 */

const binarySearch = (list, target) => {
  let low = 0;
  let high = list.length - 1; 

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const guess = list[mid];

    if (guess === target) { 
      return mid;
    } else if (guess > target) { 
      high = mid - 1;
    } else {
      low = mid + 1;
    }
  }

  return null;
};

const my_list = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19];

console.log(binarySearch(my_list, 3));  // Esperado: 1 (índice do número 3)
console.log(binarySearch(my_list, -1)); // Esperado: null (não existe na lista)