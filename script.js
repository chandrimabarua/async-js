// async await >> promise chains >> callback hell 

// sync in js 

// synchronous 
// Synchronous means the code runs in a particular sequence of instructions given in the program. each instruction waits for the previous instruction to complete its execution. 
// --------------------------------
console.log("one")
console.log("two");
console.log("three");
// ------------------------------


// asynchronous 

// Due to synchronous programming sometimes imp instructions get blocked due to some previous instructions, which causes a delay in the ui. asynchronous code execution allows to execute next instructions immediately and doesn't block the flow.
// ==========================================
console.log("one");
console.log("two");

setTimeout(() => {
    console.log("hello");
    
}, 4000); //timeout

console.log("three");
console.log("four");
// =================================================



// callback 
// == A callback is a function passed as an argument to another function

function sum(a, b) {
console.log(a + b);
    
}

function calculator(a, b, sumCallback) {
    sumCallback(a, b);
}

calculator(1, 2, sum);



// calllbackHell
// Callback Hell হলো এমন একটি পরিস্থিতি যেখানে অনেকগুলো callback function একটার ভেতরে আরেকটা লিখতে লিখতে কোড খুব বেশি nested হয়ে যায়। ফলে কোড পড়া, বোঝা, ডিবাগ করা এবং মেইনটেইন করা কঠিন হয়ে যায়।

function getData(dataId, getNextData) { //2s
    setTimeout(() => {
        console.log("data", dataId);
        if (getNextData) {
            getNextData();
        }

        
    }, 2000)
}

getData(1, () => {
    getData(2, () => {
        getData(3);
    });
});



