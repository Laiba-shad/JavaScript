const arr = [1, 2, 3, 4, 5, 2, 4, 5];
arr.pop();
arr.pop();
console.log("2 elements will be pop", arr);
arr.push(10);
console.log("push in ", arr);

console.log(
  arr.filter((item) => {
    return item > 3
  })
);


