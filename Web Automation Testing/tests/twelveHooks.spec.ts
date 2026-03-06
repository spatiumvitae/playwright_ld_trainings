import {test} from '@playwright/test'

test.describe.serial('Hooks implementation', async()=>{

    test.beforeAll("This is my before all method", async()=>{
        console.log("This is my before all method");
    })

    test.beforeEach("This is my before each method", async()=>{
        console.log("This is my before each method");
    })

    test('This is my first test', async({})=>{
        console.log('First test method');
    })

    test("This is my second test", async({})=>{
        console.log('Second test method');
    })

    test.afterAll("This is my after all method", async()=>{
        console.log("This is my after all method");
    })

    
})
