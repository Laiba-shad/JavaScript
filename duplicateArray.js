const num = [1, 2, 3, 2];

// I can optimize the solution using a Set, because a Set only stores unique values.
// I’ll convert the array into a Set and compare its size with the original array length.
// If the sizes are different, it means duplicates exist.”
console.log([...new Set(num)]);

//through loop
//“First, I would use a basic approach where I compare each element with every other element in the array.
// If I find any two elements equal, I can immediately say the array has duplicates.”
function dublicateLoop(num) {
  const first = num[0];
  for (let i = 0; i < num.length; i++) {
    return num[i] === first;
  }
}
const num1 = [1, 2, 3];
console.log("Loop", dublicateLoop(num1));

// “If extra space is not allowed, I can sort the array first.
// After sorting, duplicate values will be adjacent, so I can scan once and compare neighboring elements.
    const arr1 = [1,2,3,4,5]
function areDublicate(arr) {
  const newArray = arr.sort(); // now we have 1223
  const same = newArray[0];
  for (let i = 0; i < newArray.length; i++) {
    if (newArray[i] == same) {
       console.log("found");
    }
  }
  return " function ended"
}
console.log(areDublicate(arr1));
function duplicateCount(arr) {
  let countObj = {};

  for (let i = 0; i < arr.length; i++) {
    let num = arr[i];

    if (countObj[num]) {
      countObj[num]++;
    } else {
      countObj[num] = 1;
    }
  }

  return countObj;
}

console.log(duplicateCount([1, 2, 2, 3, 1, 1]));
const duplicates = num.filter((ele, index, aa) => 
  aa.indexOf(ele) !== index
//ele is curent element 
// indexOf always reurn the element index where it first time occure
//aa is array num array 
)
  console.log('filter array', duplicates)
  const num2 = [1, 2, 2,5,5, 3, 1];

const duplicates2 = num.filter((value, index) => {
  // If the first time this value appears is NOT the current index,
  // it means it’s a duplicate
  return num.indexOf(value) !== index;
});

console.log(duplicates2); // [2, 1]




