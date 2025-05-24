# 🌿 Plantly Server

This is the **backend server** for the [Plantly](https://plantly-server-ten.vercel.app/) application — a full-stack plant care tracker where users can log, manage, and monitor the care of their indoor/outdoor plants.

The server is built with **Express.js** and uses **MongoDB** as the database. It handles all CRUD operations and ensures secure communication with the frontend through RESTful APIs.

---

## 🔗 Live Server URL

👉 [https://plantly-server-ten.vercel.app/](https://plantly-server-ten.vercel.app/)

---

## 📦 Tech Stack

- Node.js
- Express.js
- MongoDB (Cloud)
- dotenv
- CORS

---

## 📁 API Endpoints

### 🌱 Plants

| Method | Endpoint            | Description                           |
|--------|---------------------|---------------------------------------|
| GET    | `/plants`           | Get all plants                        |
| GET    | `/plants/:id`       | Get a single plant by ID              |
| POST   | `/plants`           | Add a new plant                       |
| PUT    | `/plants/:id`       | Update plant data                     |
| DELETE | `/plants/:id`       | Delete a plant                        |
| GET    | `/user-plants`      | Get plants added by a specific user   |

**Note:** Authentication & user filtering logic should be handled by the client using Firebase user data.

---

