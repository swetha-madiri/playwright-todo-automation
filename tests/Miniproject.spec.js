import { test, expect } from '@playwright/test';
import { TodoPage } from '../pages/todoPage';

test.describe('Todo App with POM', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://todomvc.com/examples/react/dist/');
  });

  test('Add task', async ({ page }) => {

    const todo = new TodoPage(page);

    await todo.addTask('Study Playwright');

    await expect(page.getByText('Study Playwright')).toBeVisible();
  });

  test('Complete task', async ({ page }) => {

    const todo = new TodoPage(page);

    await todo.addTask('Exercise');

    const checkbox = todo.getTaskCheckbox('Exercise');

    await checkbox.check();

    await expect(checkbox).toBeChecked();
  });

  test('Delete task', async ({ page }) => {

    const todo = new TodoPage(page);
    await todo.addTask('Exercise');
    await todo.addTask('Study Playwright');

    //addTask()
    // getTaskCheckbox()
    // clearCompleted() 
    const exerciseCheckbox = todo.getTaskCheckbox('Exercise');
    await exerciseCheckbox.check();     
    await todo.clearCompleted();

    await expect(page.getByText('Exercise')).toHaveCount(0);
    await expect(page.getByText('Study Playwright')).toBeVisible();

  }); 

})