FROM node:22.18.0-alpine

WORKDIR /app

RUN apk add --no-cache bash

RUN npm init -y && npm install pino pino-pretty

COPY logger.js .

CMD ["node", "logger.js"]
