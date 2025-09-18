
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login'
import testData from '../test-data.json'

test('login with valid user', async ({ page }) => {
  const Login =new LoginPage(page)
  await Login.gotoLoginPage()
  await Login.login(testData.validuser.username, testData.validuser.password)
  await expect(Login.product_store_link).toBeVisible();

});

test('login with invalid user', async({page})=>{
  const Login=new LoginPage(page)
  await Login.gotoLoginPage()
  await Login.login(testData.invaliduser.username,testData.invaliduser.password)
  await expect(Login.product_store_link).toBeVisible();

  
})