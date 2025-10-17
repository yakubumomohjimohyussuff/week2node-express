require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();


app.use(express.json());


app.use(express.static(path.join(__dirname, 'public')));


let users = {};


app.post('/user', (req, res) => {
  const { id, name } = req.body;

  if (!id || !name) {
    return res.status(400).json({
      error: 'Missing required fields: id and name',
    });
  }

  users[id] = { id, name };
  res.status(201).json({
    message: 'User created successfully',
    user: users[id],
  });
});


app.get('/user/:id', (req, res) => {
  const { id } = req.params;
  const user = users[id];

  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  res.json(user);
});


app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(500).json({ error: 'Internal server error' });
});


const PORT = process.env.PORT ||5000;

app.listen(PORT, () => 
    console.log(`Server running on port http://localhost:${PORT}`));