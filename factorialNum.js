let factorial = 5;
let num = 1;
if (factorial < 0) {
  console.log("factorial is not possible");
} else {
  for (let i = 1; i <= factorial; i++) {
    num = num * i;
  }
    console.log(num);

}
// if(factorial === 0){
//     return 1
// }
// else {
//    let result = factorial * factorial - 1
//    console.log(factorial)
//    return result
// }
