import { test, expect } from '@playwright/test';
import { LoginPage } from '../Login/Login'; 



test.describe('Home page no auth', () =>
{
  test.beforeEach(async ({ page }) => 
    {
      const loginPage = new LoginPage(page);
      await loginPage.goto();
    });


 test('visual test',async({page})=>{
     await expect(page).toHaveScreenshot("homepage-noauth.png");
    });


test.skip(' login', async ({ page }) => { //this test skiped why? the auth checking the login
                                          // and re using the section or all other test to log in

    const loginPage = new LoginPage(page);
     await expect(page.getByTestId("nav-sign-in")).toHaveText("Sign in"); 
     await loginPage.login('customer2@practicesoftwaretesting.com','welcome01');
    await loginPage.verifyLoginSuccess();
    await expect(page).toHaveTitle("Overview - Practice Software Testing - Toolshop - v5.0")
    await page.getByTestId("nav-home").click();
  });


test('check the count of item displayed', async ({ page }) =>
  {
  const Griditemcount= page.locator(".col-md-9");
  await expect(Griditemcount.getByRole("link")).toHaveCount(9);
  expect(await Griditemcount.getByRole("link").count()).toBe(9);
  });


test('check for Thor hamer', async ({ page }) => 
  {
  await page.getByTestId("search-query").fill("Thor");
  await page.getByRole('button',{name:'Search'}).click();
  const products = page.getByTestId('product-name');
  await expect(page.getByTestId('product-name').filter({ hasText: 'Thor Hammer' })).toHaveCount(1);
  });
});


  test.describe('Home page with auth', () => 
{
  test.use({storageState:".auth/customer02.json" });//callinmg the session cookies

  test.beforeEach(async ({ page }) => 
    {await page.goto('/');//call env url
      //await page.goto('https://practicesoftwaretesting.com/');

    })


  test('visual test checking',async({page})=>{
    await page.waitForLoadState("networkidle");
     await expect(page).toHaveScreenshot("homepage-auth.png",{
      mask: [page.getByTitle("Practice Software Testing - Toolshop")]
     });
    });


  test('check user signed in auth flow',async({page})=>
    {await expect(page.getByTestId("nav-sign-in")).not.toBeVisible();
    await expect(page.getByTestId('nav-menu')).toContainText('Jack Howe'); 
    })

});
