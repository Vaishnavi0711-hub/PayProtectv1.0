const { createBullBoard } = require("@bull-board/api");
const { BullMQAdapter } = require("@bull-board/api/bullMQAdapter");
const { ExpressAdapter } = require("@bull-board/express");

const serverAdapter = new ExpressAdapter();
serverAdapter.setBasePath("/admin/queues");

const queue = require("./queue/queue");
const failedQueue = require("./queue/failedQueue");

createBullBoard({
  queues: [
    new BullMQAdapter(queue),
    new BullMQAdapter(failedQueue),
  ],
  serverAdapter,
});

module.exports = serverAdapter;