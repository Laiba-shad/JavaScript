const array = [1,3,4,5,3,4,5,5,6]
let sorted = array.sort() 
function isSorted(arr) {
if (arr === sorted) {
    return true
}
return false
}
console.log(isSorted(array))