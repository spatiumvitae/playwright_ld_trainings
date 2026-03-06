import {test, expect} from '@playwright/test'


test('Testing the first API request', async({request})=>{
    const responseData = await request.get('https://gorest.co.in/public/v2/users');
    expect(responseData.ok()).toBeTruthy();

    const responseJson = await responseData.json();
    console.log(responseJson[0].email);

    expect(responseJson[1].email).toBe('sumitra_phd_rana@kerluke.example');
    
})