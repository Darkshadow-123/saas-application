FROM node:18-alpine AS builder

WORKDIR /app

COPY client/package*.json ./client/
RUN cd client && npm ci

COPY client/ ./client/
RUN cd client && npm run build

FROM node:18-alpine AS server-builder

WORKDIR /app

COPY server/package*.json ./server/
RUN cd server && npm ci

COPY server/ ./server/
COPY shared/ ./shared/
RUN cd server && npm run build

FROM node:18-alpine

WORKDIR /app

COPY --from=server-builder /app/server/dist ./server/dist
COPY --from=server-builder /app/server/node_modules ./server/node_modules
COPY --from=server-builder /app/server/package.json ./server/
COPY --from=builder /app/client/dist ./client/dist

EXPOSE 5000

CMD ["node", "server/dist/index.js"]
