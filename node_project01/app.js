const express = require("express");
const app = express();
const port = 3000;
const bodyParser = require("body-parser");

app.set("view engine", "ejs");
app.set("views", "views");

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use("/", express.static("public"));

var carList = [
  { _id: 101, name: "Sonata", price: 3000, year: 2020, company: "HYUNDAI" },
  { _id: 102, name: "Grandeur", price: 4000, year: 2022, company: "HYUNDAI" },
  { _id: 103, name: "S80", price: 6000, year: 2021, company: "VOLVO" },
];

var sequence = 104;

// form의 데이터는 post 방식으로 전달 받는다.
// post 방식은 body에 파라미터가 들어감.
app.post("/input", function (req, res) {
  var car = req.body;
  car._id = sequence++;
  console.log(car);
  // 스스로 해 보기: postman을 이용해서 전달한 car데이터를
  // carList에 저장하고 /list로 리다이렉트
  carList.push(car);
  res.redirect("/list");
});

app.get("/list", function (req, res) {
  req.app.render("list", { carList }, function (err, html) {
    if (err) {
      console.log(err);
      return;
    }
    res.send(html);
  });
});

app.get("/delete", function (req, res) {
  // 스스로 해보기 carList에서 _id와 동일한 요소를 찾기(findIndex())
  var key = Number(req.query._id);
  var idx = carList.findIndex(function(item, i) {
    return item._id === key;
  });
  // 제거(carlist.splice())
  // /list 리다이렉션 하기
  // postman으로 테스트 하고 delete 버튼 만들기
  console.log(req.query._id);
  if(carList != -1) {
    carList.splice(idx, 1);
      res.redirect("/list");
  }

});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
