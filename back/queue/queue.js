const { Queue } = require("bullmq");
const connection = require("../config/redis");

const queue = new Queue("eventQueue", {
  connection,
});

module.exports = queue;