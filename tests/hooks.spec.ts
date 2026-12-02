import {test} from "@playwright/test"


// test.beforeAll("test",async()=>{
//     console.log("ready to login")
// })
// test("test1",async()=>{
//     console.log("login1");
// });
// test("test2",async()=>{
//     console.log("login2");
// })

// test.beforeEach("test",async()=>{
//     console.log("ready to login")
// })
// test("test1",async()=>{
//     console.log("login1");
// });
// test("test2",async()=>{
//     console.log("login2");
// })

// test.afterAll("test",async()=>{
//     console.log("ready to login")
// })
// test("test1",async()=>{
//     console.log("login1");
// });
// test("test2",async()=>{
//     console.log("login2");
// })
test.afterEach("test",async()=>{
    console.log("ready to login")
})
test("test1",async()=>{
    console.log("login1");
});
test("test2",async()=>{
    console.log("login2");
})