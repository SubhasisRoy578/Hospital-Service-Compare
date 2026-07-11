<<<<<<< HEAD
# Hospital Service Compare

This is your hospital service comparison project.

It has two main folders:

```text
HospitalServiceCompare/
  frontend/   The website people use.
  backend/    The server, prediction service, database, and cloud files.
```

## What It Does

- Finds nearby hospitals.
- Compares service prices.
- Shows open booking days.
- Creates bookings with QR codes.
- Handles payment starter flows.
- Gives simple wait-time, price, and demand predictions.

## How To Run It

1. Open Docker Desktop.
2. Add your keys.

Copy this file:

```text
C:\Users\SAMSUNG\Desktop\HospitalServiceCompare\.env.example
```

Rename the copy to:

```text
.env
```

Put your Clerk website key inside it:

```text
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_key_here
```

Now open this file:

```text
C:\Users\SAMSUNG\Desktop\HospitalServiceCompare\backend\.env.example
```

Add these keys:

```text
GOOGLE_MAPS_API_KEY=your_google_maps_key_here
CLERK_SECRET_KEY=sk_test_your_key_here
```

3. Open a terminal in this folder:

```text
C:\Users\SAMSUNG\Desktop\HospitalServiceCompare
```

4. Start the project:

```bash
docker compose up --build
```

5. Open the website:

```text
http://localhost:3000
```

6. Open the API guide:

```text
http://localhost:4000/docs
```

## Simple Folder Map

- `frontend` is the website.
- `backend/api-gateway` is the main server.
- `backend/ml-service` is the prediction helper.
- `backend/database` is the database setup.
- `backend/infra` is for cloud deployment.
- `backend/docs` has safety and recovery notes.

## Before Real Hospital Use

Real hospital software must be checked carefully.

Before launch:
- Add real payment keys.
- Add real map keys.
- Add real email and SMS accounts.
- Get a security review.
- Get a legal privacy review.
=======
# Hospital-Service-Compare
>>>>>>> 2936bd614b994f88b2ec239501d28ba4b521b578
