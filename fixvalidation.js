const assert = require("node:assert/strict");
const register = require("./validation.js");

assert.equal(
    register("", "student@gmail.com"),
    "Name is required"
);

assert.equal(
    register("Rahul", ""),
    "Email is required"
);

assert.equal(
    register("Rahul", "abc"),
    "Invalid email"
);

assert.equal(
    register("Rahul", "rahul@gmail.com"),
    "Registration successful"
);

console.log("All tests passed!");
