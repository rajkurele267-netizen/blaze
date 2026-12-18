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

const promise2 = new Promise((resolve, reject) => {

    let success = true;

    if (success) {
        resolve({
            username: "raj",
            location: "delhi"
        });
    } 
    else {
        reject(new Error("User not fetched"));
    }
});

promise2
    .then((response) => {
        console.log(response);
    })
    .catch((error) => {
        console.log(error);
    });

    Promise.all([promise1, promise2])
        .then((responses) => {
            console.log(responses);
        })
        .catch((error) => {
            console.log(error);
        });

        Promise.race([promise1, promise2])
        .then((responses) => {
            console.log(responses);
        })
        .catch((error) => {
            console.log(error);
        });

        Promise.any([promise1, promise2])
        .then((responses) => {
            console.log(responses);
        })
        .catch((error) => {
            console.log(error);
        });



        new Promise(function(resolve, reject) {
            if(user)
                resolve({
                    username: "raj",
                    location: "delhi"
                })
            }else{
                reject(new Error("user not fetched"));

                }
            }
        )