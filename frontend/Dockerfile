FROM node:20-slim AS builder

WORKDIR /workspace/frontend

# Copy root tsconfig base so frontend tsconfig can extend it
COPY tsconfig.base.json /workspace/tsconfig.base.json

# Copy frontend package and sources
COPY frontend/package.json frontend/package-lock.json* ./
COPY frontend/ ./

# build with VITE_API_BASE_URL provided as build-arg
ARG VITE_API_BASE_URL
RUN if [ -n "$VITE_API_BASE_URL" ]; then echo "VITE_API_BASE_URL=$VITE_API_BASE_URL" > .env.production; fi

RUN npm install
RUN npm run build

FROM node:20-slim AS runner
WORKDIR /app
RUN npm install -g serve
COPY --from=builder /workspace/frontend/dist ./dist

EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]
