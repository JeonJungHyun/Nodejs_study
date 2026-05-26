let http = require("http");

// Node.js express 프레임워크 사용
const express = require("express");
const app = express();
const port = 3000;
// npm i -S body-parser
const bodyParser = require("body-parser");

app.set("view engine", "ejs");    // 접미사(확장자)
app.set("views", "views");        // ejs 템플릿 파일 위치

// bodyParser 미들웨어 설정
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// static 미들웨어 설정
app.use("/", express.static("public"));

// app.get("/", (req, res) => {
//   res.send("Home page!");
// });

// view engine 사용
// view engine 설치 및 설정 필요.
// npm i -S ejs
app.get("/home", function (req, res) {
  // ejs파일, 전달객체, 콜백함수
  req.app.render("home", { data: "현금 100만원" }, function (err, html) {
    if (err) {
      console.log(err);
      return;
    }
    res.send(html);
  });
});

app.get("/hello", (req, res) => {
  res.send("Hello world!");
});

// 쿼리스트링 파라미터 받기
// localhost:3000/hello2?user=kim&message=hello
app.post("/message", (req, res) => {
  console.log(req.body); // bodyParser 미들웨어가 있어야 가능.
  console.log("user:", req.body.user);
  console.log("message:", req.body.message);
  res.send("Hello world!");
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
