import fs from 'fs';

// fs.symlink("notes.txt", "link.txt", (err) => {
//   if (err) {
//     console.log(err);
//     return;
//   }
//   console.log("Symbolic link created");
// });

fs.lstat("link.txt",(err,stats) => {
    if(err){
        console.log(err);
        return;
    }
    console.log();
})

fs.renamimport fs from 'fs';

// fs.symlink("notes.txt", "link.txt", (err) => {
//   if (err) {
//     console.log(err);
//     return;
//   }
//   console.log("Symbolic link created");
// });

fs.lstat("link.txt",(err,stats) => {
    if(err){
        console.log(err);
        return;
    }
    console.log();
fs.rename("link.txt","new_link.txt",()=>{
    fs.truncate()

    fs