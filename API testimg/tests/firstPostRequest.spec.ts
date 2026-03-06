import {test, expect} from '@playwright/test'

test('Testing the first POST API request', async({request})=>{
    const responseData = await request.post('https://gorest.co.in/public/v2/users', {
        data:{
            "name": "Karthik V",
            "gender": "male",
            "email": "karthik.v@gl.com",
            "status": "active"
        }, headers:{
            "Authorization": "Bearer 59d80d6923deb2b4690b3985b841f9d39675f4e5d5370464ea32c43b87108b38"
        }
    });
    console.log(await responseData.json());
    expect(responseData.ok()).toBeTruthy();
    expect(responseData.status()).toBe(201);

    const responseBody = await responseData.json();
    console.log("Name is " + await responseBody.name);
    expect(await responseBody.name).toBe("Karthik V");
    expect(await responseBody).toHaveProperty('name', 'Karthik V');
})
