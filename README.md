# pixelblade

A private, fast Pixel Blade wiki with a build planner, for a few friends. Unofficial.

Three containers:

| Container | Does |
|---|---|
| `sync` | Reads the two wikis, builds the site and swaps it in. Checks for changes every hour, reads everything once a day. |
| `web` | Caddy: serves the site and asks for the shared login. |
| `builds` | Keeps saved builds and hit reports in SQLite. |

## Start

1. `cp .env.example .env`
2. Make the password hash: `docker run --rm -it caddy:2-alpine caddy hash-password`
3. Put the hash between the single quotes in `.env`.
4. `docker compose up -d --build`

The first sync takes 5 to 10 minutes, because it reads the wikis slowly on purpose. Until then every page is a 404. Follow it with `docker compose logs -f sync`; it is done at "Published".

## HAProxy

The site speaks plain HTTP on `127.0.0.1:8090` (`SITE_BIND` and `SITE_PORT` in `.env`). Let HAProxy add HTTPS and pass everything on. Do not open the port to the internet: the login would travel unencrypted.

```
backend pixelblade
    server wiki 127.0.0.1:8090 check
    option httpchk
    http-check expect status 401
```

## Update

`git pull && docker compose up -d --build`. The new version is built within a minute; the old one is served until then.

## When something is wrong

- **"BLOCKED by the wiki" in the sync log:** a wiki refuses this server. The old site stays online. Do not work around the block; wait, or ask the wiki.
- **"only N items could be read":** a wiki changed its pages. The old site stays. The parser in `sync/src/parse.ts` needs a look.
- **Read everything again now:** `docker compose exec sync node sync/src/main.ts --once` while no other sync is running.

## Backups

`builds` writes a copy of its database every day to `/data/backup` in the `builds` volume and keeps seven. Copy them off this machine now and then:

`docker compose cp builds:/data/backup ./backup`

To restore one:

```
docker compose stop builds
docker compose run --rm --no-deps builds sh -c 'rm -f /data/builds.db-wal /data/builds.db-shm && cp /data/backup/builds-2026-12-29.db /data/builds.db'
docker compose start builds
```

## Develop

Needs Node 22.23.4 or newer.

```
npm ci
npm test            # unit tests
npm run check       # types
npm run e2e         # browser tests, with the sample data in site/e2e/data
node sync/src/main.ts --once    # a real sync into data/
```

Texts and pictures come from [pixelblade.fandom.com](https://pixelblade.fandom.com) and [pixelblade.wiki](https://pixelblade.wiki), under CC BY-SA. What to build and why: `docs/superpowers/specs/`.
