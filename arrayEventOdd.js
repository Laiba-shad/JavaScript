const array = [1, 2, 3, 4, 5, 6, 7, 8];
const isEven = array.filter((item) => {
  return item % 2 === 0;
});

console.log(isEven);
const isOdd = array.filter((item) => {
  return item % 2 !== 0;
});
console.log(isOdd)

for (let i = 0; i < array.length; i++) {
if (array[i] % 2 === 0) {
    console.log(array[i])
}    
}
    const evenArray = []
 array.forEach((item) => {
   if (item % 2 === 0) {
    evenArray.push(item)
   } 

})
console.log("By forEach Method",evenArray)