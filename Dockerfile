FROM node:20-alpine

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts

COPY dist/ ./dist/

EXPOSE 3000

ENTRYPOINT ["node", "dist/cli.js", "mcp", "-m", "streamable", "--host", "0.0.0.0", "-p", "3000"]
