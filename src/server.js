const jsonServer = require("json-server");
const server = jsonServer.create();
const router = jsonServer.router("db.json");
const middlewares = jsonServer.defaults();
const bodyParser = require("body-parser");

server.use(middlewares);
server.use(bodyParser.json());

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

server.use(router);
server.listen(5000, () => {
  console.log("✅ JSON Server is running on http://localhost:5000");
});
