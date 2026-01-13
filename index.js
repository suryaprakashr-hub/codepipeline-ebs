
const http = require("http");

const server = http.createServer((req, res) => {
  res.end("Hello from CodePipeline 🚀");
});

server.listen(8080);

