const { faker } = require("@faker-js/faker");
const mysql = require("mysql2");
const express = require("express");
const path = require("path");
const methodOverride = require("method-override");
const { v4: uuidv4 } = require("uuid");
const { constrainedMemory } = require("process");

const app = express();

app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));

let createRandomUser = () => {
    return [
        faker.string.uuid(),
        faker.internet.username(),
        faker.internet.email(),
        faker.internet.password(),
    ];
}

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'instagram',
    password: 'j@i95#p@ndey74'
});
// let q = "INSERT INTO user (id ,username,email,password) VALUES ?";
// let data = [];

// for (let i = 1; i <= 100; i++) {
//     data.push(createRandomUser());
// }

// try {

//     connection.query(q, [data], (err, result) => {
//         if (err) throw error;
//         console.log(result);
//     })
// } catch (err) {
//     console.log(err);
// }

// connection.end();

let port = 3000;

app.listen(port, (req, res) => {
    console.log("App is listening on port :- ", port);
});

app.get("/", (req, res) => {
    let q = "SELECT COUNT(*) FROM user";
    try {
        connection.query(q, (err, result) => {
            if (err) throw err;
            let count = result[0]["COUNT(*)"];
            res.render("home.ejs", { count });

        });
    } catch (err) {
        console.log("Error");
        res.send("Error occured in DB !!!!");
    }
});

app.get("/user", (req, res) => {
    try {
        let q = "SELECT * FROM user";
        connection.query(q, (err, users) => {
            // console.log(result);
            res.render("showUsers.ejs", { users });
        });
    } catch (err) {
        throw err;
    }
});

app.get("/user/:id/edit", (req, res) => {
    let { id } = req.params;
    let q = `SELECT * FROM user WHERE id ='${id}'`;
    try {
        connection.query(q, (err, result) => {
            if (err) {
                throw err;
            }
            let user = result[0];
            res.render("edit.ejs", { user });
        });
    } catch (err) {
        res.send("Some error occured !!!");
    }
});

app.patch("/user/:id", (req, res) => {
    let { id } = req.params;
    let { password: formPass, username: newUsername } = req.body;
    let q = `SELECT * FROM user WHERE id="${id}"`;
    try {
        connection.query(q, (err, result) => {
            if (err) throw err;
            let user = result[0];
            if (formPass != user.password) {
                res.send("Wrong Password !!!");
            } else {
                let q2 = `UPDATE user SET username="${newUsername}" WHERE id="${id}"`;
                connection.query(q2, (err, result) => {
                    if (err) throw err;
                    res.redirect("/user");
                });
            }
        });
    } catch (err) {
        console.log("Some error occured !!!")
    }
});

app.get("/user/new", (req, res) => {
    res.render("new.ejs");
});

app.post("/user/new", (req, res) => {
    let id = uuidv4();
    let { username, email, password } = req.body;
    let q = `INSERT INTO user (id,username,email,password) VALUES ("${id}","${username}","${email}","${password}")`;

    try {
        connection.query(q, (err, result) => {
            if (err) throw err;
            res.send("User Added");
        });
    } catch (err) {
        res.send("Some error occured !!!")
    }
});

app.get("/user/:id/delete", (req, res) => {
    let { id } = req.params;
    let q = `SELECT * FROM user WHERE id="${id}"`;

    try {
        connection.query(q, (err, result) => {
            if (err) throw err;
            let user = result[0];
            res.render("delete.ejs", { user });
        });
    } catch (err) {
        res.send("Some error occured !!!");
    }
});

app.delete("/user/:id", (req, res) => {
    let { id } = req.params;
    let { password } = req.body;

    let q = `SELECT * FROM user WHERE id="${id}"`;

    try {
        connection.query(q, (err, result) => {
            if (err) throw err;
            let user = result[0];

            if (user.password != password) {
                res.send("Wrong Password Entered !!!");
            } else {
                let q2 = `DELETE FROM user WHERE id="${id}"`;
                connection.query(q2, (err, result) => {
                    if (err) throw err;
                    else {
                        console.log(result);
                        console.log("Deleted");
                        res.redirect("/user");
                    }
                });
            }
        });
    } catch (err) {
        res.send("Some error occured !!!");
    }
});