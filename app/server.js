const http = require("node:http");
const os = require("node:os");

const VERSION = process.env.APP_VERSION ?? "dev";

//커밋을 위한 주석
function message() {
  return `hello cicd-lab ${VERSION} ${os.hostname()}`;
}

if (require.main === module) {
  http
    .createServer((request, response) => {
      response.writeHead(200, { "content-type": "text/plain; charset=utf-8" });
      response.end(`${message()}\n`);
    })
    .listen(3000, () => console.log("http://localhost:3000"));
}

module.exports = { message };
