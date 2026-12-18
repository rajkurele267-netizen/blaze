function getuser(id, callback) {
    setTimeout(() => {
        console.log("user Fetched");

        const user = {
            id: 1,
            username: "raj"
        };

        callback(null, user);

    }, 1000);
}


function getprofile(userId, callback) {
    setTimeout(() => {
        console.log("profile Fetched");

        const profile = {
            id: 1,
            username: "raj",
            location: "delhi",
            interests: ["cricket", "football"]
        };

        callback(null, profile);

    }, 1000);
}


function getposts(userId, callback) {
    setTimeout(() => {
        console.log("posts Fetched");

        const posts = ["post1", "post2", "post3"];

        callback(null, posts);

    }, 1000);
}


// Calling getuser
getuser(10101, (error, user) => {

    if (error) {
        console.log(error);
        return;
    }

    // Calling getprofile after user is fetched
    getprofile(user.id, (error, profile) => {

        if (error) {
            console.log(error);
            return;
        }

        // Calling getposts after profile is fetched
        getposts(profile.id, (error, posts) => {

            if (error) {
                console.log(error);
                return;
            }

            console.log("User:", user);
            console.log("Profile:", profile);
            console.log("Posts:", posts);

        });

    });

});