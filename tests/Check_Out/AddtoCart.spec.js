  import { test,expect } from '@playwright/test'
  
  test.describe('Task Add to Cart', () => 
{
  test.use({storageState:".auth/customer02.json" });

    test.beforeEach( async({page})=>{
    await page.goto('https://practicesoftwaretesting.com/');
    });


  test('add To Cart',async({page,headless})=>
  {
     //await page.getByLabel('Hammer').check();
    await page.getByTestId("search-query").fill("Thor");

    await page.getByTestId("search-submit").click();
    const products = page.getByTestId('product-name');
    await expect(page.getByTestId('product-name').filter({ hasText: 'Thor Hammer' })).toHaveCount(1);
    await page.getByText('Thor Hammer').click();

   

    const addToCartBtn = page.getByTestId('add-to-cart');

    await expect(addToCartBtn).toBeVisible();
    await expect(addToCartBtn).toBeEnabled();

    await addToCartBtn.click();

    await page.getByTestId("nav-cart").click();
    const procd1=await page.getByTestId("proceed-1");
    await expect(procd1).toBeVisible();
    await expect(procd1).toBeEnabled();
    await procd1.click();

    const procd2=page.getByTestId("proceed-2");
    await expect(procd2).toBeVisible();
    await expect(procd2).toBeEnabled();
    await procd2.click();

    const country = page.getByTestId('country');
    await country.selectOption({ value: 'IN' });
    await expect(country).toHaveValue('IN');
    await page.getByTestId("postal_code").fill("685606");
    await page.getByTestId("house_number").fill("458");
    await page.getByTestId("street").fill("idukki");
    await page.getByTestId("city").fill("cheruthoni");
    await page.getByTestId("state").fill("kerala");
    
   
    const procd3=page.getByTestId("proceed-3");
    await expect(procd3).toBeVisible();
    await expect(procd3).toBeEnabled();
    await procd3.click();

    const payment_Method = page.getByTestId('payment-method');
    await payment_Method.selectOption({ value: 'buy-now-pay-later' });
    const EMI = page.getByTestId('monthly_installments');
     //await expect(page).toHaveScreenshot("payment.png");
    await EMI.selectOption({ value: '6' });
    await page.getByTestId("finish").click();
  console.log("headless:"+headless);

    headless
     ? await test.step("visual test", async () => {
      await expect(page).toHaveScreenshot("payment.png");
       })
     :console.log("Running in HeadedMode So no Screenshot");

    
    await page.getByText(" Confirm ").click();
    await page.close();




    })


  test('Api check get product', async ( { request } ) =>{
  
    const apiURL='https://api.practicesoftwaretesting.com';
    const getProduct_response= await request.get(apiURL+'/products/search?q=thor');

    expect (getProduct_response.status()).toBe(200);

    const product_body=await getProduct_response.json();
    const product_id= product_body.data[0].id;
    console.log( "product_id :"+product_id);

    //item call
    const response= await request.get(apiURL+'/products/'+product_id);
    expect(response.status()).toBe(200);
    const body =await response.json();
    await expect(body.in_stock).toBe(true);

  });  

});