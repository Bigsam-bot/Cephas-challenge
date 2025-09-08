const bankName = "Simple Bank";

const customers = [
    {id: 1, name: "bob", amount: 100},
    {id: 2, name: "luke", amount: 200},
    {id: 3, name: "charlie", amount: 300},
];

const transactions = [
    {id: 1, customersid: 1, type: "deposit", amount: 300},
    {id: 2, customersid: 2, type: "withdraw", amount: 50},
    {id: 3, customersid: 3, type: "deposit", amount: 100},
];

function greetcustomer(name) {
    return (`Welcome to ${bankName}, ${name}!`);
}

 
function addcustomer(a, b) {
    return a + b 
}

function subcustomer(a,  b) {
    return a - b
}

function listCustomerNames() {
    customers.forEach(customers => {
        console.log(customers.name);
    });
}

// console.log(greetcustomer(bob));
// console.log("Add 2 + 3=", add(2, 3));
// console.log("Sub 5 - 2=", sub(5, 2));
// console.log("Customers:", customers);
// console.log("Transaction:", transaction);

console.log(bankName)
console.log(greetcustomer("bob"))
console.log(customers);
console.log(transactions);
console.log(addcustomer(2,3))
console.log(subcustomer(5,2))

listCustomerNames()
