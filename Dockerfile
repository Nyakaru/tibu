# Description: Dockerfile for building and running the API
FROM node:18-alpine AS base
RUN apk add --no-cache libc6-compat
RUN yarn global add turbo
# Set working directory
WORKDIR /app

FROM base AS builder
COPY . .
RUN turbo prune --scope=tibu-api --docker

# Add lockfile and package.json's of isolated subworkspace
FROM base AS installer
# First install the dependencies (as they change less often)
COPY --from=builder /app/out/json/ .
COPY --from=builder /app/out/yarn.lock ./yarn.lock
RUN yarn install --frozen-lockfile  --network-timeout 600000

# Build the project
COPY --from=builder /app/out/full/ .

RUN yarn build

FROM node:18-alpine AS runner


# Don't run production as root
USER node
RUN mkdir -p /home/node/app
WORKDIR /home/node/app
COPY --from=installer --chown=node:node /app/ .
WORKDIR /home/node/app/apps/tibu-api


EXPOSE 3030

CMD ["sh", "run-app.sh"]