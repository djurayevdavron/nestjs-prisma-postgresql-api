# NestJS + Prisma + PostgreSQL API

This project was built using NestJS, Prisma ORM, and PostgreSQL. | Ushbu loyiha NestJS, Prisma ORM va PostgreSQL yordamida yaratildi.

## Features | Imkoniyatlar

- User model | User modeli
- Product model | Product modeli
- PostgreSQL database integration | PostgreSQL ma'lumotlar bazasi bilan integratsiya
- Prisma ORM integration | Prisma ORM integratsiyasi
- One-to-Many relationship between User and Product | User va Product jadvallari orasida One-to-Many bog'lanish
- GET and POST endpoints for Users | User uchun GET va POST endpointlari
- GET and POST endpoints for Products | Product uchun GET va POST endpointlari

## Technologies Used | Ishlatilgan texnologiyalar

- NestJS
- Prisma ORM
- PostgreSQL
- TypeScript
- Postman
- Prisma Studio

## API Endpoints | API Endpointlari

### Users | Foydalanuvchilar

- GET `/users`
- POST `/users`

### Products | Mahsulotlar

- GET `/products`
- POST `/products`

## Database Relationship | Ma'lumotlar bazasi bog'lanishi

One User can have multiple Products. | Bitta User bir nechta Productga ega bo'lishi mumkin.

```text
User (1) --------< Product (N)
```

## Environment Variables | Muhit o'zgaruvchilari

Create a `.env` file in the project root and add the following variable. | Loyihaning asosiy papkasida `.env` fayl yarating va quyidagi o'zgaruvchini kiriting.

```env
DATABASE_URL="postgresql://username:password@localhost:5432/database_name"
```

Example | Misol:

```env
DATABASE_URL="postgresql://postgres:your_password@localhost:5432/nest_prisma_db"
```

## Run the Project | Loyihani ishga tushirish

Install dependencies | Kutubxonalarni o'rnatish

```bash
npm install
```

Run Prisma Migration | Prisma migratsiyalarini ishga tushirish

```bash
npx prisma migrate dev --name init
```

Generate Prisma Client | Prisma Client yaratish

```bash
npx prisma generate
```

Run the application | Loyihani ishga tushirish

```bash
npm run start:dev
```

Open Prisma Studio | Prisma Studio'ni ishga tushirish

```bash
npx prisma studio
```

## Sample Data | Namunaviy ma'lumotlar

### Users | Foydalanuvchilar

- Jurayev Davron
- Ubaydullayev Baxtiyor
- Abdullayev Sanjar
- Salihov Ikrom
- Mirodilov Dilshod
- Abdullayeva Zilola

### Products | Mahsulotlar

- Samsung S25 Ultra
- LG Microwave
- Panasonic Electric Shaver
- LG Smart TV 55 Inch
- Huawei Watch GT 6
- iPhone 17 Pro

## Screenshots | Screenshotlar

### Users API | User API

#### POST /users

![POST User 1](screenshots/users/01-post-user.png)
![POST User 2](screenshots/users/02-post-user.png)
![POST User 3](screenshots/users/03-post-user.png)
![POST User 4](screenshots/users/04-post-user.png)
![POST User 5](screenshots/users/05-post-user.png)
![POST User 6](screenshots/users/06-post-user.png)

#### GET /users

![GET Users](screenshots/users/07-get-all-users.png)

---

### Products API | Product API

#### POST /products

![POST Product 1](screenshots/products/01-post-product.png)
![POST Product 2](screenshots/products/02-post-product.png)
![POST Product 3](screenshots/products/03-post-product.png)
![POST Product 4](screenshots/products/04-post-product.png)
![POST Product 5](screenshots/products/05-post-product.png)
![POST Product 6](screenshots/products/06-post-product.png)

#### GET /products

![GET Products](screenshots/products/07-get-all-products.png)

---

### Prisma Studio

#### User Table

![Prisma User Table](screenshots/prisma/01-prisma-user-table.png)

#### Product Table

![Prisma Product Table](screenshots/prisma/02-prisma-product-table.png)

#### User Product Relation

![User Product Relation](screenshots/prisma/user-product-relation.png)

## Author | Muallif

**Davron Jurayev**