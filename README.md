# DevTinder Web

## Environment setup

Copy `.env.example` to `.env` and set the API URL values for your environment:

```env
VITE_API_BASE_URL=/api
API_PROXY_TARGET=http://localhost:5000
```

`VITE_API_BASE_URL` is included in the browser bundle and is not a place for
secrets. Keep private API keys, tokens, and credentials on the backend.

Run the app locally with `npm run dev`.
