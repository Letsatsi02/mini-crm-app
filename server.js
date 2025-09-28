const jsonServer = require("json-server");
const server = jsonServer.create();
const router = jsonServer.router("db.json");
const middlewares = jsonServer.defaults();

server.use(middlewares);

// Log all requests
server.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`, req.body || '');
  next();
});

// Add CORS headers
server.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE,OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

// Mock login route
server.post("/login", (req, res) => {
  const { email, password } = req.body;
  const users = router.db.get("users").value();
  const user = users.find((u) => u.email === email && u.password === password);

  if (user) {
    res.json({ token: "fake-jwt-token", user });
  } else {
    res.status(400).json({ error: "Invalid credentials" });
  }
});

// Mock registration route
server.post("/register", (req, res) => {
  console.log("Registration request received:", req.body);
  const { name, email, password } = req.body;
  const users = router.db.get("users").value();
  
  // Check if user already exists
  const existingUser = users.find((u) => u.email === email);
  if (existingUser) {
    console.log("User already exists:", email);
    return res.status(400).json({ error: "User already exists" });
  }
  
  // Create new user
  const newUser = {
    id: users.length + 1,
    name,
    email,
    password,
    role: "user"
  };
  
  console.log("Creating new user:", newUser);
  router.db.get("users").push(newUser).write();
  console.log("User created successfully");
  res.json({ token: `fake-jwt-token-${newUser.id}`, user: newUser });
});

server.use(router);
server.listen(3001, () => {
  console.log("✅ JSON Server is running on http://localhost:3001");
});