# 一体化部署镜像：构建前端 + 后端 serve dist
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json ./
RUN npm install
COPY . .
RUN npm run build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package.json ./
RUN npm install --omit=dev
COPY --from=build /app/server ./server
COPY --from=build /app/dist ./dist
RUN mkdir -p /app/data
ENV DATA_DIR=/app/data
ENV PORT=3001
EXPOSE 3001
CMD ["node", "server/index.js"]
