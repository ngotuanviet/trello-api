# syntax=docker/dockerfile:1
FROM node:22-bookworm-slim

WORKDIR /app

# Force IPv4 inside Docker container to prevent Node 22 IPv6 TLSSocket timeouts on VPS
ENV NODE_OPTIONS="--dns-result-order=ipv4first --no-network-family-autoselection"

# Copy dependency definitions
COPY package.json yarn.lock ./

# Install dependencies with BuildKit cache, extended timeout, and throttled concurrency for VPS stability
RUN --mount=type=cache,target=/usr/local/share/.cache/yarn \
    yarn install --frozen-lockfile --network-timeout 600000 --network-concurrency 8

# Copy source code and build
COPY . .

RUN yarn build

EXPOSE 8017

CMD ["yarn", "production"]
