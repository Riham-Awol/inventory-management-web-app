<div align="center">

# Inventory Management System

**Track stock levels, sales and purchases in real time, with product categories and reports.**

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white) ![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white) ![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white) ![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white)

</div>

---
## Overview

A full-stack inventory app that helps businesses manage stock. It updates stock automatically on every sale and purchase, organises products by category and produces reports to support decisions.

## Features

- Product and category management
- Automatic stock updates on sales and purchases
- Sales and purchase records
- Reporting for better decision-making
- REST API with controllers, models and routes

## Tech stack

**Client:** React · Vite · Axios  
**Server:** Node.js · Express · MySQL

## Configuration

Create `server/.env` with your MySQL connection details:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your-password
DB_NAME=inventory
```

## Run locally

```bash
git clone https://github.com/Riham-Awol/inventory-management-web-app.git
cd inventory-management-web-app
# API
cd server && npm install && node index.js

# Client (new terminal)
cd ../client && npm install && npm run dev
```

---

## 👩‍💻 Author

**Riham Awol**: Full-Stack Developer

[![GitHub](https://img.shields.io/badge/GitHub-Riham--Awol-181717?style=flat-square&logo=github)](https://github.com/Riham-Awol) [![Portfolio](https://img.shields.io/badge/Portfolio-Visit-E11D48?style=flat-square&logo=googlechrome&logoColor=white)](https://portfolio-psi-five-pybfliaesh.vercel.app)
