// // Create a Promise Object
// let myPromise = new Promise(function(myResolve, myReject) {
//   let result = true;

// // Code that may take some time goes here

//   if (result == true) {
//     myResolve("OK");
//   } else {
//     myReject("Error");
//   }
// });

// // Using then() to display result
// myPromise.then(x => myDisplay(x), x => myDisplay(x));



// async function
// async function asyncFunc() {

//     // wait until the promise resolves 
//     let result = await promise; 

//     console.log(result);
//     console.log('hello');
// }

// // calling the async function
// asyncFunc();



// a promise
// let promise = new Promise(function (resolve, reject) {
//     setTimeout(function () {
//     resolve('Promise resolved')}, 4000); 
// });

// async function
// async function asyncFunc() {
//     try {
//         // wait until the promise resolves 
//         let result = await promise; 

//         console.log(result);
//     }   
//     catch(error) {
//         console.log(error);
//     }
// }

// // calling the async function
// asyncFunc(); 



