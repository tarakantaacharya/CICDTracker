# CI/CD Tracker (MySQL)

Quick start:
1. Copy api/.env.example -> api/.env and adjust values.
2. cd infra
3. docker-compose up --build
4. Create DB schema:
   docker exec -it <db_container> bash
   mysql -u root -ppassword cicd < /app/src/migrations/001_init.sql
5. Open frontend: http://localhost:5173
