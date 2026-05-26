let http = require('http');

// node.js에서 기본 제공 하는 http 모듈을 이용해서 서버 생성
// nodemon 모듈: 수정시 server 자동 재실행
// nodemon 설치 후 package.json에 srcripts 설정 후 사용
http.createServer(function (req, res) {
  res.writeHead(200, {'Content-Type': 'text/html'});
  res.end('The World!');
}).listen(3000, function () {
  console.log('http://localhost:3000');
});