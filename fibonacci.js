// Fibonacci - Version itérative
function fibs(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  
  const result = [0, 1];
  
  for (let i = 2; i < n; i++) {
    result.push(result[i - 1] + result[i - 2]);
  }
  
  return result;
}

// Fibonacci - Version récursive
function fibsRec(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  if (n === 2) return [0, 1];
  
  const prevArray = fibsRec(n - 1);
  const nextValue = prevArray[prevArray.length - 1] + prevArray[prevArray.length - 2];
  
  return [...prevArray, nextValue];
}

// Tests
console.log("=== Tests de la version itérative (fibs) ===");
console.log("fibs(1):", fibs(1));
console.log("fibs(2):", fibs(2));
console.log("fibs(8):", fibs(8));
console.log("fibs(10):", fibs(10));
console.log("fibs(15):", fibs(15));

console.log("\n=== Tests de la version récursive (fibsRec) ===");
console.log("fibsRec(1):", fibsRec(1));
console.log("fibsRec(2):", fibsRec(2));
console.log("fibsRec(8):", fibsRec(8));
console.log("fibsRec(10):", fibsRec(10));
console.log("fibsRec(15):", fibsRec(15));
