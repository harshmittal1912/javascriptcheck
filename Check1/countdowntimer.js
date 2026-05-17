let count = 3;

let timer = setInterval(() => {
    console.log(count);

    count--;

    if (count < 0) {
        clearInterval(timer);
        console.log("Time's up!");
    }
}, 1000);