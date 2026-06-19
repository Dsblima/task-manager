
FROM node:20-slim

WORKDIR /app

# Copy monorepo base tsconfig so backend tsconfig can extend it
COPY tsconfig.base.json ./

# Copy backend source into the image
COPY backend ./backend

WORKDIR /app/backend

# Install deps and build
RUN npm install
RUN npm run build && npm prune --production

ENV NODE_ENV=production

EXPOSE 4000

CMD ["node", "dist/server.js"]
