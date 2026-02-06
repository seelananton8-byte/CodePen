// Create Map//
const a = [1, 2, 3, 4, 4, 5];
const map = new Map();
a.forEach((n) => {
    map.set(n, (map.get(n) || 0) + 1);
});
console.log(map);

//Loopting Method//
const b = [1, 2, 3, 4, 4, 5];
b.forEach((value) => {
    console.log(value);
})
//Create Set//
const arr = [1, 2, 2, 3, 4, 5, 5,6];
const uniqueSet = new Set(arr);
console.log(uniqueSet);
// //
const d = [1,2,2,3,4];
for(let v of d.values()) {
    console.log(v);
}
//Create filter//
const num = [1,2,3,4,5];
const even = num.filter((n) => {
    return n % 2 ===0;
});
console.log(even);
//checked//
const users = [
    {name: "A", checked: true},
    {name: "B", checked: false},
    {name: "C", checked: true},
];
const checkedUsers = users.filter((user) => {
    return user.checked;
});
console.log(checkedUsers);
//Create Reduce//
const e = [2,4,5,6,7];
const sum = e.reduce((acc, curr) => {
    return acc + curr;
});
console.log(sum);
//Max//
const f = [20, 34, 100, 400, 18, 254];
const max = f.reduce((a, c) => {
    return Math.max(a, c);
});
console.log(max);
//map function//
const g = [1, 2, 3, 4, 5, 6];
const double = g.map((n) => {
    return n * 2;
})
console.log(double);
//map with index//
const h = [10, 20, 30];
const result = h.map((value, index) => {
    return index + " : "+ value
});
console.log(result);
//Create sort//
const i = [1, 10, 2, 20, 100, 3];
const assn = i.sort((a, b) => {
    return a - b;
});
console.log(assn);
//clone//
const orginal = [1, 2, 3, 4, 8];
const clone = [...orginal];
console.log(orginal);
