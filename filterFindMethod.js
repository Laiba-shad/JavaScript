const person = [
    {name: "k", age: 23},
    {name: "kk", age: 20},
    {name: "k", age: 50},
    {name: "k", age: 50},
]
const filtered = person.filter((ele, index) => {

 return  ele.age > 25
})
console.log("By Filtered",filtered)
const findItem = person.find((item) => {
    return item.age < 50
})
//here we will get only one obj as find only give first obj of match condition 
console.log("By Find ",findItem)