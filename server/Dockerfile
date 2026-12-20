FROM node:20-alpine
WORKDIR /app
COPY package.json package-lock.json ./
COPY client/package.json client/package.json
COPY server/package.json server/package.json
RUN npm ci --omit=dev
COPY server server
COPY client/dist client/dist
ENV NODE_ENV=production
EXPOSE 4000
CMD ["node", "server/src/index.js"]
