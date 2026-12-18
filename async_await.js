const userdata = new promise((resolve, reject) => {
    let user = true;

    if(user) {
        resolve({
            username: "raj",
            role: "admin"
        });
    }

    const response = await getuser()
    console.log(response);
})5