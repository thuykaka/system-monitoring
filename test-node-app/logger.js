const pino = require('pino');

const transport = pino.transport({
  targets: [
    {
      target: 'pino-pretty',
      options: {
        singleLine: true,
        translateTime: 'SYS:standard',
      },
    },
  ],
});

const logger = pino(
  {
    timestamp: pino.stdTimeFunctions.isoTime,
    base: null,
  },
  transport
);

setInterval(() => {
  logger.info('Hello via Bun!');

  logger.error(new Error('test error multiple line'), 'something wrong');

  logger.info(`test obj ${JSON.stringify({ ping: 'pong' })}`);
}, 2000);
