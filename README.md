# 🚀 Scalable RBAC RESTful API with JWT Authentication & Swagger Docs

[![Node.js](https://img.shields.io/badge/Node.js-v18%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-v4.21-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![JWT](https://img.shields.io/badge/JWT-Authentication-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)](https://jwt.io/)
[![Swagger](https://img.shields.io/badge/Swagger-API%20Docs-85EA2D?style=for-the-badge&logo=swagger&logoColor=black)](https://swagger.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

An enterprise-ready, highly secure **RESTful API backend** engineered with **Node.js, Express, and JSON Web Tokens (JWT)**. This architecture implements robust **Role-Based Access Control (RBAC)**, helmet security hardening, global rate limiting, and an interactive **Swagger UI** documentation interface.

---

## 📋 Table of Contents
1. [Key Features & Security Layers](#-key-features--security-layers)
2. [Tech Stack & Architecture](#-tech-stack--architecture)
3. [Project Folder Structure](#-project-folder-structure)
4. [API Endpoints & RBAC Matrix](#-api-endpoints--rbac-matrix)
5. [Local Installation & Setup](#-local-installation--setup)
6. [Interactive API Documentation (Swagger)](#-interactive-api-documentation-swagger)
7. [Author & Developer](#-author--developer)

---

## 🌟 Key Features & Security Layers

* **JSON Web Token (JWT) Authentication:** Secure stateless session management with configurable expiration tokens.
* **Role-Based Access Control (RBAC):** Granular permission checks (`admin`, `manager`, `user`) restricting route execution based on assigned user roles.
* **Password Encryption:** Industry-standard hashing via `bcryptjs` with salt rounds.
* **Security Hardening (Helmet):** Automatically sets secure HTTP response headers to protect against common web vulnerabilities.
* **Rate Limiting:** Mitigates brute-force and DDoS attacks by capping global requests per IP window.
* **Interactive Swagger UI:** Real-time API documentation allowing developers and clients to test endpoints directly from the browser.

---

## 🛠️ Tech Stack & Architecture

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Runtime** | Node.js | Asynchronous server-side execution |
| **Framework** | Express.js | Routing, middleware pipeline, and REST controllers |
| **Security & Auth** | JWT & Bcryptjs | Token generation and secure password hashing |
| **Network Security** | Helmet & Rate-Limit | HTTP headers protection and traffic throttling |
| **Documentation** | Swagger-JSDoc & UI | OpenAPI 3.0 specification generation |

---

## 📂 Project Folder Structure

```text
scalable-rbac-rest-api/
├── src/
│   ├── config/
│   │   └── swagger.js         # Swagger OpenAPI 3.0 configuration
│   ├── middleware/
│   │   └── authMiddleware.js  # JWT verification & RBAC role guards
│   ├── routes/
│   │   ├── authRoutes.js      # Registration & Login endpoints
│   │   └── projectRoutes.js   # RBAC-protected project management endpoints
│   └── data/
│       └── store.js           # In-memory mock database store
├── server.js                  # Main entry point, security plugins & server boot
├── package.json               # Dependencies and scripts manifest
├── .env                       # Environment variables config
├── .gitignore                 # Git ignore exclusions
└── README.md                  # Comprehensive technical documentation
