// empty array say truthy value
// type coersion happening loose comparison change the type true will become 1 and [] will become ""
if ([] == true) {
  console.log("truthy in case of array");
} else {
  console.log("false in array");
}
let obj = {
  a: {
    b: undefined,
  },
};
console.log(obj.a?.b?.c?.d ?? "laiba");

var abc = 25;
// do u know why if is going to run??? bcz f function is empty and function is a obj in js so empty obj is truthy so condition true and going to run inside part 
if (function f() {}) {
  abc = abc + typeof f;
}
console.log(abc);
//infine currying 
function b() {
   let count = 0
    return function a() {
        count ++;
        console.log("curing",count)
    }

}
console.log(b())