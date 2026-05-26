import {test,expect}from '@playwright/test'
import { request } from 'node:http';

test('GET / products',async({request})=>
{
  const apiURL="https://api.practicesoftwaretesting.com"
  const response =await request.get(apiURL + "/products")  ;
  
  expect(response.status()).toBe(200);
  const body =await response.json();
  //console.log(body);// -- to check the body
  expect(body.data.length).toBe(9);
  expect(body.total).toBe(50);

})

test('POST /usere/login', async ({ request }) =>
{
const apiURL="https://api.practicesoftwaretesting.com"
  const response =await request.post(apiURL + "/users/login",{
    data: {
         email: "customer2@practicesoftwaretesting.com",
          password: "welcome01",
      }});

   expect(response.status()).toBe(200);
   const body =await response.json();
  console.log(body);
   expect(body.access_token).toBeTruthy();
    expect(body.token_type).toBe("bearer");
     expect(body.expires_in).toBe(300);
     expect(body).toHaveProperty("access_token");
    expect(body).toHaveProperty("expires_in");

})