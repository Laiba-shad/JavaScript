// const maxArr = [2, 4, 6, 8];
// let firstmax = [0];
// function secondMax(max) {
//   for (let i = 1; i < max.length; i++) {
//     if (firstmax < max[i]) {
//       firstmax = max[i];
//     }
//       max.splice(max[i])
//     for (let i = 0; i < max.length; i++) {
//       if(firstmax < max[i]){
//         firstmax = max[i]
//       }
//     }
//   }
//   return firstmax;
// }
// console.log(secondMax(maxArr));

const secMax = (aa) => {
  initialMax = Math.max(...aa);
  console.log(initialMax);
 let index = aa.indexOf(initialMax);
  aa.splice(index, 1);
  let sec = Math.max(...aa)
  return (sec);
};
console.log(secMax(maxArr));
