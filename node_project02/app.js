const http = require('http');
const express = require('express');
const { throws } = require('assert');
const app = express();

app.set("view engine", "ejs"); // 확장자(접미사는 사용할때 생략)
app.set("views", __dirname + "/views"); // 템플릿 파일 위치

app.use('/', express.static("public"));
app.use(express.json());
app.use(express.urlencoded({extended:false}));

app.get("/hello", function(req, res) {
    console.log("/ 요청 들어옴.")
    res.end("<h1>Hello world</h1>");
});

// 임시 데이터 리스트
var carList = [
    {_id: 1, name:"Sonata", price:2000, company:"HYUNDAI", year:2020},
    {_id: 2, name:"Grandeur", price:3000, company:"HYUNDAI", year:2022},
    {_id: 3, name:"S80", price:5000, company:"VOLVO", year:2021},
]
var sequence = 4;

// view engine: ejs를 설치 하고 view engine 셋팅
app.get("/list", function(req,res) {
    // 파일명, 객체, 콜백
    req.app.render("list", {name:"hong", carList}, function(err, html) {
        if(err) {
            throw err;
            return;
        }
        res.end(html);
    });
});

app.post("/input", function(req, res) {
    var car = req.body;
    car._id = sequence++;
    console.log(car);
    carList.push(car);
    res.redirect("/list");
})

app.get("/delete", function(req, res) {
    console.log(req.query._id);
    // 삭제 처리 후 list로 리다이렉트
    var _id = Number(req.query._id);
    var idx = carList.findIndex(function(car) {
        return car._id == _id;
    });
    if(idx != -1) {
        carList.splice(idx, 1);
    }
    res.redirect("/list");
});

app.get("/update", function(req, res) {
    var _id = Number(req.query._id);
    var car = carList.find(function(item) {
        return item._id === _id;
    });

    if(car) {
        req.app.render("updateForm", { car }, function(err, html) {
            if(err) {
                throw err;
                return;
            }
            res.end(html);
        });
    } else {
        res.redirect("/list");
    }
});

app.post("/update", function(req, res) {
    var updatedCar = req.body;
    var _id = Number(updatedCar._id);

    var idx = carList.findIndex(function(item) {
        return item._id === _id;
    });

    if(idx != -1) {
        carList[idx] = {
            _id: _id,
            name: updatedCar.name,
            price: Number(updatedCar.price),
            company: updatedCar.company,
            year: Number(updatedCar.year)
        };
    }
    res.redirect("/list");
});

const server = http.createServer(app);
server.listen(3000, function() {
    console.log("http://localhost:3000");
});