
const getInputReal = document.querySelector('#real')
const getInputDolar = document.querySelector('#dolar')

const getButtonReal = document.querySelector('#toDolar')
const getButtonDolar = document.querySelector('#toReal')

const currency = 5.156
let convertedValue = 0;


getButtonReal.addEventListener('click', function(e){
    e.preventDefault()
    const value = getInputReal.value
    convertedValue = value / currency
    getInputDolar.value = convertedValue

})

getButtonDolar.addEventListener('click', function(e){
    e.preventDefault()
    const value = getInputDolar.value
    convertedValue = value * currency
    getInputReal.value = Math.floor(convertedValue)
})


