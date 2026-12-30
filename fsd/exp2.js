
const fs = require('fs');

fs.writeFile('student.txt', 'Name: Priyanshu\nAge: 20', (err) => {
    if (err) throw err;
    console.log("File created successfully");

    fs.readFile('student.txt', 'utf8', (err, data) => {
        if (err) throw err;
        console.log("File Content:");
        console.log(data);

        fs.appendFile('student.txt', '\nBranch: CSE', (err) => {
            if (err) throw err;
            console.log("File updated successfully");

            fs.readFile('student.txt', 'utf8', (err, updatedData) => {
                if (err) throw err;
                console.log("Updated Content:");
                console.log(updatedData);

                fs.unlink('student.txt', (err) => {
                    if (err) throw err;
                    console.log("File deleted successfully");
                });
            });
        });
    });
});