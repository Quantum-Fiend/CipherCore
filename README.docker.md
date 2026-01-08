# CypherCore Production Deployment Guide

This project is now fully production-ready and can be deployed with a single command. The entire stack (Backend Servers, Database, and Web Dashboard) is containerized and pre-configured.

## 🚀 One-Command Deployment

Run the complete stack in the background:
```bash
docker-compose up -d --build
```

### Services Started:
- **MariaDB**: Database (Port 3306)
- **BNet Server**: Authentication & Battle.net services (Ports 3724, 1119, 8081)
- **World Server**: Core game logic (Ports 8085, 3443)
- **Dashboard**: Professional Admin Console (Port 3000)

## 📁 File Structure for Production

- **`/Data`**: Place your WoW client data files here (`dbc`, `maps`, `mmaps`, `vmaps`). These are required for the `World Server` to start correctly.
- **`/Logs`**: Sever logs will be automatically written to `./Logs/BNet` and `./Logs/World` on your host machine.
- **`docker-compose.yml`**: Controls the entire orchestration.

## 🔧 Configuration Highlights

- **Database**: The servers are pre-configured to connect to the `mariadb` container using the `cyphercore` user.
- **Auto-Updates**: The backend is configured to automatically set up and update the database schemas on the first run.

## 📊 Management Dashboard

Once the stack is running, access the high-end dashboard at:
[**http://localhost:3000**](http://localhost:3000)

## 📡 Networking

- **Inner Container Network**: The servers use the service names (`mariadb`, `bnetserver`) to communicate, ensuring zero-configuration networking.
- **Host Exposure**: All necessary ports are forwarded to your host machine for game client connectivity.

---
**CypherCore: Precision. Stability. Performance.**
