FROM node:24-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./

FROM deps AS sync-deps
# Packages bring their binaries along, so none needs to run code here.
RUN npm ci --omit=dev --ignore-scripts

FROM node:24-alpine AS base
WORKDIR /app
ENV NODE_ENV=production
# Astro keeps its working files in .astro.
RUN mkdir /data .astro && chown node:node /data .astro
COPY --from=sync-deps /app/node_modules node_modules
COPY package.json package-lock.json ./
COPY shared shared
USER node

FROM base AS builds
COPY builds builds
CMD ["node", "builds/src/main.ts"]

FROM base AS sync
COPY sync sync
COPY --chown=node:node site site
CMD ["node", "sync/src/main.ts"]
