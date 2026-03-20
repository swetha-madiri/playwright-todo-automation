import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://todomvc.com/examples/react/dist/');

  await expect(page.getByRole('heading', { name: 'todos' })).toBeVisible();
  await page.getByTestId('text-input').click();
  await page.getByTestId('text-input').fill('Break');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('Work');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('Lunch');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('Work');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('Break');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('Leave from Office');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('Go to Market');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('Prepare dinner');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('Sleep');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('todo-item-toggle').nth(1).check();
  await page.getByTestId('todo-item-toggle').nth(2).check();
  await page.getByRole('listitem').filter({ hasText: 'Lunch' }).getByTestId('todo-item-toggle').check();
  await page.getByTestId('todo-item-toggle').nth(4).check();
  await page.getByTestId('todo-item-toggle').nth(5).check();
  await page.getByRole('link', { name: 'Active' }).click();
  await page.getByRole('link', { name: 'Completed' }).click();
  await page.getByRole('button', { name: 'Clear completed' }).click();
  await page.getByTestId('footer-navigation').click();
  await page.getByRole('link', { name: 'Active' }).click();
//   await expect(page.getByText('Leave from Office')).toBeVisible();

  await expect(page.getByTestId('header').getByRole('heading')).toContainText('todos');
});