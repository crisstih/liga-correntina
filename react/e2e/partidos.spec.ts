import { expect, test } from '@playwright/test'

test('HU-1: el hincha ve cada partido en una tarjeta y sabe quién ganó', async ({ page }) => {
  await page.goto('/')

  const tarjeta = page.getByRole('article', { name: 'Camba Cuá FC vs River Plate' })

  await expect(page.getByRole('list', { name: 'Partidos' }).getByRole('article')).toHaveCount(12)
  await expect(tarjeta).toContainText('2 - 1')
  await expect(tarjeta).toContainText('Ganó Camba Cuá FC')
})
