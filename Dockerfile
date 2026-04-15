FROM node:20-alpine AS base
WORKDIR /app
RUN corepack enable && corepack prepare pnpm@latest --activate

FROM base AS dev
COPY package.json pnpm-lock.yaml ./
RUN pnpm install
COPY . .
EXPOSE 3000
CMD ["pnpm", "dev"]

FROM base AS builder
COPY . .
RUN pnpm install && pnpm build

FROM base AS runner
COPY --from=builder /app ./
EXPOSE 3000
CMD ["pnpm", "start"]