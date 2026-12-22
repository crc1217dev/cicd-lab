const test = require("node:test");
const assert = require("node:assert/strict");
const { message } = require("./server");

test("응답이 약속한 문구로 시작한다", () => {
  assert.match(message(), /^hello cicd-lab .+ .+$/);
});
