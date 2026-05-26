let http = require("http");

// Node.js express 프레임워크 사용

const express = require("express");
const app = express();
const port = 3000;

// Define a route for GET requests to the root URL
app.get("/", (req, res) => {
  res.send("Home page");
});

app.get("/hello", (req, res) => {
  res.send("Hello World!");
});

// 쿼리스트링 파라미터 받기
// http://localhost:3000/world?user=kim&message=hello
app.get("/world", (req, res) => {
  console.log(req.query); // { user: 'kim', message: 'hello }
  console.log(req.query.user);  // kim
  console.log(req.query.message); //hello
  res.send("The World!");
});

// Start the server
app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
