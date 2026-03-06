import { test, expect } from '@playwright/test';

test.describe.serial('Performing GET operation', ()=>{
    let userId: any;
    let baseURL = 'https://gorest.co.in/public/v2';

    test('GET API Tests', async({request})=>{
        const responseData = await request.get(`${baseURL}/users/`);

        const responseJson = await responseData.json();
        userId = responseJson[0].id;
        console.log("User ID is: "+userId);
    })

    test('GET single user API test', async({request})=>{
        const responseData = await request.get(`${baseURL}/users/${userId}`);
        console.log(await responseData.json())
    })
})
