
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';


dotenv.config();


const config = defineConfig({
  testDir: './tests',

  //worker set up
   
  workers: 1,              // ← 1 worker
  fullyParallel: false,    // ← sequential

  timeout: 20 * 3000, // global timeout

  expect: {
    timeout: 60 * 3000, // assertion timeout
  },

  //reporter: 'html',
  reporter: [['html', { open: 'on-failure' }]],
  use: {
    baseURL: process.env.URL1,
  },

  projects: [
    {
      name: 'setup',
      testMatch: /.*\.setup\.spec\.js/, // your setup file
    },
    {
      name: 'chromium',
      use: {
        storageState: '.auth/customer02.json',
        ...devices['Desktop Chrome'],
        screenshot: 'only-on-failure',
        headless: false,
        launchOptions: { slowMo: 500 },
        video: 'off',
        testIdAttribute: 'data-test',
      },
      dependencies: ['setup'], // ✅ correct place
    },
  ],
});

export default config;
// // @ts-check
// import { defineConfig, devices } from '@playwright/test';
// //declairing a container or creating an object (container)

// const config = defineConfig(   //config is a variable that contain all the confogration related to test and we export this variable
//   {
//     testDir:'./tests',
//     timeout:20*3000, //implesite wait
//     expect:
//       {
//         timeout:60*3000 //explesite wait work only for assertion
//       },
//     reporter:'html',

//     use:
//     {
//       browserName:'chromium',
//       screenshot:'only-on-failure',
//        headless: false,
//        launchOptions:{slowMo:500},
//       video:'off',
//       testIdAttribute :"data-test",
//       dependencies:["setup"],
//     } , 


//    /// projects: [
//     // {
//     //   name: 'Chromium',
//     //   use: { browserName: 'chromium' },
//     // },
//     // {
//     //   name: 'Firefox',
//     //   use: { browserName: 'firefox' },
//     // },
//     // {
//     //   name: 'WebKit',
//     //   use: { browserName: 'webkit' },
//     // },
//   //],


//  }
// )
// export default config;

