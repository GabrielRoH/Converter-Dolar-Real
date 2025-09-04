const products = [
    {name: 'Laptop', price: 2500, category: 'eletronic'},
    {name: 'Iphone', price: 4000, category: 'eletronic'},
    {name: 'The Lord of the Rings', price: 40, category: 'Book'},
]


const icmsSP = product => product.price = product.price * 1.12
const icmsRJ = product => product.price = product.price * 1.07
const totalization = (acc, tot) => Math.floor(acc + tot)

function calculateTax(functionTax, products){

    const productWithTax = products.map(functionTax).reduce(totalization)

    return productWithTax
}


console.log(calculateTax(icmsSP, products))
console.log(calculateTax(icmsRJ, products))