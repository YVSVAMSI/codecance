# ---------------------------------------------------------
# Stage 1: Build the React frontend
# ---------------------------------------------------------
FROM node:20-alpine AS frontend-builder
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY vite.config.js index.html postcss.config.js tailwind.config.js ./
COPY src/ ./src/
COPY shared/ ./shared/

RUN npm run build

# ---------------------------------------------------------
# Stage 2: Production runtime (Express serving dist/ & API)
# ---------------------------------------------------------
FROM node:20-alpine AS runner
WORKDIR /app

RUN apk add --no-cache openssl dumb-init

ENV NODE_ENV=production
ENV PORT=8080

COPY package*.json ./
RUN npm ci --omit=dev

COPY prisma/ ./prisma/
RUN npx prisma generate

COPY server/ ./server/
COPY shared/ ./shared/
COPY --from=frontend-builder /app/dist/ ./dist/

# Run as non-root node user for container security
USER node

EXPOSE 8080

# dumb-init ensures SIGTERM signals from App Runner are handled properly
ENTRYPOINT ["/usr/bin/dumb-init", "--"]
CMD ["node", "server/index.js"]
