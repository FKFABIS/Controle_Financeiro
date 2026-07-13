const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const port = process.env.PORT || 3000;
const usersPath = path.join(__dirname, 'data', 'users.json');
const publicPath = path.join(__dirname, 'public');

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(publicPath));

function readUsers() {
  try {
    const data = fs.readFileSync(usersPath, 'utf8');
    return data ? JSON.parse(data) : [];
  } catch (error) {
    if (error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }
}

function writeUsers(users) {
  fs.writeFileSync(usersPath, JSON.stringify(users, null, 2), 'utf8');
}

app.post('/register', (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
  }

  const users = readUsers();
  if (users.some(user => user.email === email)) {
    return res.status(409).json({ error: 'Email já cadastrado' });
  }

  users.push({ name, email, password });
  writeUsers(users);
  res.json({ redirect: '/login.html' });
});

app.post('/login', (req, res) => {
  const { email, password } = req.body;
  const users = readUsers();
  const user = users.find(user => user.email === email && user.password === password);

  if (!user) {
    return res.status(401).json({ error: 'Email ou senha inválidos' });
  }

  res.json({ redirect: '/dashboard.html' });
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
