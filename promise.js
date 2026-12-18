const promise1 = new Promise((resolve, reject) => {

    let success = true;

    if (success) {
        resolve({
            username: "raj",
            location: "delhi"
        });
    } 
    else {
        reject(new Error("user not fetched"));
    }
});

promise1
    .then((response) => {
        console.log(response);
    })
    .catch((error) => {
        console.log(error);
    });