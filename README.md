# testing_mcp_calculator

Full-stack calculator — FastAPI backend + React (Vite) frontend, containerized with Docker.

## Endpoints
| Method | Path | Description |
|--------|------|-------------|
| POST | /add | a + b |
| POST | /subtract | a - b |
| POST | /multiply | a × b |
| POST | /divide | a ÷ b (zero-check) |
| GET | /health | liveness probe |

## Run locally
```bash
docker-compose up --build
```
Frontend → http://localhost  
API docs → http://localhost:8000/docs
