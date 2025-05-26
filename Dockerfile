FROM node:20-alpine3.20 AS base

# Stage 1
FROM base AS deps

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm install
# Stage 2
FROM base AS builder

WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN cat eslint.config.mjs
RUN npm run build
# RUN mkdir public 

# Check the Public folder if it exists????
# Stage 3
FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
# COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 3001
ENV PORT=3001
ENV HOSTNAME="0.0.0.0"
ARG NEXT_PUBLIC_SERVER_URL
ARG NEXT_PUBLIC_FRONTEND_URL

CMD ["node", "server.js"]