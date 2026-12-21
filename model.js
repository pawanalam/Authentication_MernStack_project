let users = [
    { name: "pawan Alam" },
    { name: "Rahul Sharma" },
    { name: "Amit Kumar" }
];
console.log(users[0].name);

let search = "pawan";
// let search = "alam";
// let search = "a";

let result = users.filter((item) => {
    return item.name.toLocaleLowerCase().includes(search.toLocaleLowerCase())
});

console.log(result);