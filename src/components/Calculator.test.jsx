import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Calculator from './Calculator.jsx'

async function fill(a, b, op = 'add') {
  const user = userEvent.setup()
  render(<Calculator />)
  if (a) await user.type(screen.getByLabelText('Перше число'), a)
  await user.selectOptions(screen.getByLabelText('Операція'), op)
  if (b) await user.type(screen.getByLabelText('Друге число'), b)
  await user.click(screen.getByRole('button', { name: 'Обчислити' }))
}



describe('<Calculator />', () => {
  it('показує форму з полями і кнопкою', () => {
    render(<Calculator />)
    expect(screen.getByLabelText('Перше число')).toBeInTheDocument()
    expect(screen.getByLabelText('Друге число')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Обчислити' })).toBeInTheDocument()
  })

  it('обчислює суму', async () => {
    await fill('2', '3')
    expect(screen.getByRole('status')).toHaveTextContent('Результат: 5')
  })

  it('множить після вибору операції', async () => {
    await fill('4', '5', 'multiply')
    expect(screen.getByRole('status')).toHaveTextContent('Результат: 20')
  })

  it('показує помилку при діленні на нуль', async () => {
    await fill('1', '0', 'divide')
    expect(screen.getByRole('alert')).toHaveTextContent('нуль')
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('просить ввести обидва числа', async () => {
    await fill('7', '')
    expect(screen.getByRole('alert')).toHaveTextContent('Введіть обидва числа')
  })

  
})

it('обчислює степінь', async () => {
  await fill('2', '3', 'power')
  expect(screen.getByRole('status')).toHaveTextContent('Результат: 8')
})