
const test = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");

const app = require("../server");

test("Health API should return OK", async () => {
    const response = await request(app).get("/api/health");

    assert.equal(response.status, 200);
    assert.equal(response.body.status, "OK");
});

test("Employee API should return three employees", async () => {
    const response = await request(app).get("/api/employees");

    assert.equal(response.status, 200);
    assert.equal(response.body.length, 3);
    assert.equal(response.body[0].name, "Rahul Kumar");
});
