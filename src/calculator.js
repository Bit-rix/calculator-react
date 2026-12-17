export function add(a, b) {
  return a + b
}

export function subtract(a, b) {
  return a - b
}

export function multiply(a, b) {
  return a * b
}

export function divide(a, b) {
  if (b === 0) {
    throw new Error('Ділення на нуль неможливе')
  }
  return a / b
}

export function power(a, b) {
  return a ** b
}

// Тимчасові функції без тестів, щоб перевірити поріг покриття
export function square(a) {
  return a * a
}

export function cube(a) {
  return a * a * a
}

export function half(a) {
  return a / 2
}

const operations = { add, subtract, multiply, divide, power }

export function calculate(op, a, b) {
  const fn = operations[op]
  if (!fn) {
    throw new Error(`Невідома операція: ${op}`)
  }
  return fn(a, b)
}