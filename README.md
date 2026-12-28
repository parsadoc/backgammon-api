# Backgammon backend

Online play for the Backgammon app: guest and Google (email) sign-in, the
online player list, friends, invites, and server-run matches.

The rules are the app's Dart rules, compiled to `src/game/core/backgammon_core.js`
by `scripts/sync-core.sh` (runs from `../backgammon`, or `BACKGAMMON_ROOT`).

## Run

```bash
cp .env.dev .env
npm install
npm run build
npm start          # copies .env.dev, listens on 0.0.0.0:4020
```

## Deploy

Push to `production` runs `.github/workflows/deploy-production.yml`.
The API listens on port 4020 at `/usr/projects/backgammon-api`.
MongoDB uses the same cluster as car-race, database `backgammon`.
Nginx snippet: `deploy/nginx-backgammon.conf`.

## Routes (prefix `/api`)

- `POST auth/device` `{deviceID, holder?, fcm?}` → `{accessToken, user}`
- `POST auth/email` `{email, deviceID, name?, googleId?, avatar?}` → `{accessToken, user}`
- `POST auth/link-email` (Bearer) same body
- `GET users/me`, `PUT users/me` `{name?, fcm?, matchLength?}`
- `GET friends`, `POST friends` `{username}`, `DELETE friends/:id`

## Socket events

Client → server: `lobby:watch {matchLength}`, `invite:send {to, matchLength?}`,
`invite:answer {id, accept}`, `invite:cancel {id}`,
`match:act {type: roll|move|undo|end|double|respond, from?, to?, die?, accept?}`,
`match:next`, `match:leave`, `friends:refresh`.

Server → client: `hello`, `lobby:list`, `friends:list`, `invite:received`,
`invite:declined`, `invite:cancelled`, `invite:expired`, `match:state`,
`session:expired`.

Push needs a Firebase service account (`FIREBASE_SERVICE_ACCOUNT_PATH`).
The file stays out of git. Production reads `FIREBASE_SERVICE_ACCOUNT_JSON`
from the GitHub secret of the same name.
