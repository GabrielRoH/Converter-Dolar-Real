// Calcular a quantidade produzada de papel - Já existente na lógica

// Constantes e ajustes

/* 100 * 60 - 6000  -> 0,0006 | O valor de 60 se da pela conversão de min para hora, essa conversão serve para podermos atingir a unidade final Toneladas/hora, ou seja,
a vazão que é capitade em l/min é multiplicada por 60 para virar l/h, e como 1l = 1kg, se dividirmos o resultado da multiplicação pr 1000, chegamos no valor em t/h,
e o 100 pela necessidade de transformar o valor da consistência em %, já que recebemos o valor sem ponto flutuante. ex 405 = 4,05% de consistência. */
const factor_calc_logic = 0.0006
const adjust = 0.01
const offset = 0.001

// Tela Superior
const ft405_pos = 1300 // Vazão em l/min
const ct403 = 405 // concistencia - Que dever ser transformada em 4%, ou seja precisamos dividir o valor lido por 10000 -> (405 / 100 - 4,05% - 0,0045 
// ou 405/(100*100) -> 405/10000 = 0,0045 )

// Tela Inferior
const ft404_pos = 3878 // Vazão em litros por minuto
const ct402 = 446 // Concistencia da massa

const screen_upper_production = (ft405_pos * ct403 * factor_calc_logic * adjust) + offset
const screen_lower_production = (ft404_pos * ct402 * factor_calc_logic * adjust) + offset

console.log(`Calculo da produção tela Superior: ${screen_upper_production}`)
console.log(`Calculo da produção tela inferior: ${screen_lower_production}`)


// Calculo que a produção  60 * Formato(2.5) * gramatura setpoint(Atual) * velocidade(m/min) / 1000

const factor_calc_production = 60
const format = 2.5
const grammage = 120
const machine_speed = 734

const production_calc = (factor_calc_production * format * grammage * machine_speed) / 1000

const production_converted_to_ton = production_calc / 1000


console.log(`Calculo da produção total da máquina: ${production_converted_to_ton}`)
console.log(`Calculo da produção total da máquina soma inf + sup: ${screen_upper_production + screen_lower_production}`)


// Calcular a quantidade produzada de papel - Eu e Malaca fizemos 

// Inicialmente pegaremos a vazão de massa em l/min e conveteremos em l/h

const ft405_pos_literForHours = ft405_pos * 60
const ft404_pos_literForHours = ft404_pos * 60

const calculate_production_screen_upper = (ft405_pos_literForHours * (ct403 / 10000) - 100) / 1000
console.log(`Calculo da produção tela Superior nosso calculo: ${calculate_production_screen_upper}`)

const calculate_production_screen_lower = (ft404_pos_literForHours * (ct402 / 10000) - 100) / 1000
console.log(`Calculo da produção tela inferior nosso calculo: ${calculate_production_screen_lower}`)

console.log(`Calculo nosso da produção total da máquina soma inf + sup: ${calculate_production_screen_upper + calculate_production_screen_lower}`)




