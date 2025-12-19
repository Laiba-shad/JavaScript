const arr2 = [1, 2, 3, 5, 12, 4, 1, 3, 2, 456, 34, 45];
function isMax(num) {
  let maxNum = num[0];
  for (let i = 1; i < num.length; i++) {
    if (maxNum < num[i]) {
      maxNum = num[i];
    }
  }
  return maxNum;
}
console.log(isMax(arr2));
console.log(Math.max(...arr2));
const arr3 = [1, 2, 3, 5, 12, 4, 1, 3, 2, 456, 34, 45];
function isMin(num) {
  let maxNum = num[0];
  for (let i = 1; i < num.length; i++) {
    if (maxNum > num[i]) {
      maxNum = num[i];
    }
  }
  return maxNum;
}
console.log(isMin(arr3));
console.log(Math.min(...arr3));


export default max