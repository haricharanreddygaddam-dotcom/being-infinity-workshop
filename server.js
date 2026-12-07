const express = require('express');

const app = express();

app.use(express.json());
app.use(express.static('frontned'));

const users = [
    { id: 1, name: "John Doe", image: "john.png", gender: "male" },
    { id: 2, name: "Jane Smith", image: "jane.png", gender: "female" }
];

let newid = 3;


app.get('/api/users', (req, res) => {
    res.json(users);
});


app.post('/api/users', (req, res) => {

    const newUser = {
        id: newid++,
        name: req.body.name,
        image: req.body.image,
        gender: req.body.gender
    };

    users.push(newUser);

    res.status(201).json(newUser);
});


app.get('/api/users/randomuser', (req, res) => {

    if (users.length === 0) {
        return res.status(404).json({
            error: "No users found"
        });
    }

    const randomIndex = Math.floor(Math.random() * users.length);
    const randomUser = users[randomIndex];

    res.json(randomUser);
});


app.get('/api/users/:id', (req, res) => {

    const userId = Number(req.params.id);
    const user = users.find(u => u.id === userId);

    if (!user) {
        return res.status(404).json({
            error: "User not found"
        });
    }

    res.json(user);
});


app.delete('/api/users/:id', (req, res) => {

    const userId = Number(req.params.id);
    const userIndex = users.findIndex(u => u.id === userId);

    if (userIndex === -1) {
        return res.status(404).json({
            error: "User not found"
        });
    }

    const deletedUser = users.splice(userIndex, 1)[0];

    res.json(deletedUser);
});


app.patch('/api/users/:id', (req, res) => {

    const id = Number(req.params.id);
    const index = users.findIndex(u => u.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    if (req.body.name !== undefined) {
        users[index].name = req.body.name;
    }

    if (req.body.image !== undefined) {
        users[index].image = req.body.image;
    }

    if (req.body.gender !== undefined) {
        users[index].gender = req.body.gender;
    }

    res.status(200).json(users[index]);
});


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});