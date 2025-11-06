// Fonction de tri fusion (Merge Sort) - Version récursive

// Fonction auxiliaire pour fusionner deux tableaux triés
function merge(left, right) {
  const result = [];
  let leftIndex = 0;
  let rightIndex = 0;
  
  // Comparer les éléments des deux tableaux et les ajouter dans l'ordre
  while (leftIndex < left.length && rightIndex < right.length) {
    if (left[leftIndex] < right[rightIndex]) {
      result.push(left[leftIndex]);
      leftIndex++;
    } else {
      result.push(right[rightIndex]);
      rightIndex++;
    }
  }
  
  // Ajouter les éléments restants (s'il y en a)
  return result.concat(left.slice(leftIndex)).concat(right.slice(rightIndex));
}

// Fonction principale de tri fusion
function mergeSort(array) {
  // Cas de base : un tableau vide ou avec un seul élément est déjà trié
  if (array.length <= 1) {
    return array;
  }
  
  // Diviser le tableau en deux moitiés
  const middle = Math.floor(array.length / 2);
  const left = array.slice(0, middle);
  const right = array.slice(middle);
  
  // Appel récursif : trier chaque moitié puis les fusionner
  return merge(mergeSort(left), mergeSort(right));
}

// Tests
console.log("=== Tests de mergeSort ===\n");

console.log("mergeSort([]):", mergeSort([]));
console.log("mergeSort([73]):", mergeSort([73]));
console.log("mergeSort([1, 2, 3, 4, 5]):", mergeSort([1, 2, 3, 4, 5]));
console.log("mergeSort([3, 2, 1, 13, 8, 5, 0, 1]):", mergeSort([3, 2, 1, 13, 8, 5, 0, 1]));
console.log("mergeSort([105, 79, 100, 110]):", mergeSort([105, 79, 100, 110]));

// Tests supplémentaires
console.log("\n=== Tests supplémentaires ===\n");
console.log("mergeSort([5, 4, 3, 2, 1]):", mergeSort([5, 4, 3, 2, 1]));
console.log("mergeSort([10, -5, 0, 3, -1]):", mergeSort([10, -5, 0, 3, -1]));
console.log("mergeSort([7, 7, 7, 7]):", mergeSort([7, 7, 7, 7]));

const obj =  {
    a: {
        b: {
            c: 42
        }
    }
};

function get(obj, key) {
    
}

get(obj, 'a.b.c'); // 42
get(obj, 'a.b'); // { c: 42 }