//how to find summ of all element
const array = [1, 2, 3, 4, 4, 5, 8];
const sumOfAll = array.reduce((item, prevItem) => {
   return item + prevItem 
});
console.log(sumOfAll)
function sumOfNum(arr) {
    sum = 0
    for (let i = 0; i < arr.length-1; i++) {
    sum += arr[i] + arr[i+ 1]
    }
    return sum
}
console.log(sumOfNum(array))

  const result = array.flatMap(item => [item, item * 2]);
console.log(result)