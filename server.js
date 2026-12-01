const http = require("http");
http.createServer((req, res) => {
  res.end("Hello from the live demo\n");
}).listen(3000);
