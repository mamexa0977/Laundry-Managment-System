# Laundry Hub

Laundry Hub is a web system that brings many independent laundries, their customers and a shared pool of delivery drivers into one platform. A customer chooses a laundry, orders online and follows the order until the clothes are back. A laundry owner registers the laundry and manages prices, staff and orders. Drivers register once and take pickup and delivery jobs from any laundry. An administrator approves new laundries and drivers.

The project is written in **plain HTML only** (no CSS, no JavaScript, no backend). Every page shows fixed sample data, so the full workflow of the system can be viewed and discussed in a browser.

## Contents

1. [Roles](#1-roles)
2. [How the system works](#2-how-the-system-works)
3. [Pages](#3-pages)
4. [Project structure](#4-project-structure)
5. [Running the project](#5-running-the-project)
6. [Sample data](#6-sample-data)
7. [Demonstration walkthrough](#7-demonstration-walkthrough)
8. [Business rules](#8-business-rules)
9. [Technology and scope](#9-technology-and-scope)
10. [Future development](#10-future-development)
11. [Team responsibilities](#11-team-responsibilities)
12. [Version history](#12-version-history)

---

## 1. Roles

| Role | Joins by | Main tasks |
|---|---|---|
| Customer | Registering | Browses laundries, compares prices, places orders, tracks orders, rates laundries |
| Laundry owner | Registering a laundry (approved by the admin) | Maintains the laundry profile, prices and fees, adds shopkeepers, accepts or rejects orders, follows deliveries, reads reports |
| Shopkeeper | Added by the owner | Registers walk-in orders, updates order status, hands over clothes and records payment |
| Driver | Registering (approved by the admin) | Takes pickup and delivery jobs from any laundry, updates job state, records money collected, sees earnings |
| Admin | Built into the platform | Approves or rejects laundries and drivers, suspends users |

A laundry has its own prices, delivery fees, shopkeepers and orders. A driver does **not** belong to a laundry. Drivers work for the whole platform, so one driver can work for several laundries on the same day.

## 2. How the system works

### 2.1 Joining the platform

- **Customers** register with name, phone number, area and address, then log in.
- **Laundries** register the owner and the laundry (area, address, opening hours, pickup and delivery fees). The laundry appears in the customer list after the admin approves it.
- **Drivers** register with personal details, ID number, area and vehicle. The admin checks the ID number and approves the account. Only approved drivers see the job board.
- **Shopkeepers** are created by the laundry owner on the Staff page.

### 2.2 Order lifecycle

An order passes through these statuses:

| Status | Meaning |
|---|---|
| Pending | The customer sent the order. The laundry has not answered yet |
| Accepted | The owner accepted the order |
| Rejected | The owner rejected the order and gave a reason |
| Received | The clothes arrived at the laundry (brought by the customer or by a driver) |
| Washing | The clothes are being washed |
| Finished | Washing is done |
| Ready for collection | The clothes wait at the shop for the customer or for a driver |
| Collected / Delivered | The customer has the clothes and the payment is recorded |

If an order is late, the shopkeeper records a delay reason (no electricity, water problem, machine problem or other) and a new estimated ready date.

### 2.3 Pickup and delivery jobs

Every pickup and every delivery is a **job** on a shared job board.

1. The owner accepts an order that includes pickup. A pickup job is posted to the job board.
2. When the shopkeeper hands over an order marked for delivery, a delivery job is posted.
3. Any approved driver can accept a job. The first driver to accept gets it.
4. The driver updates the job: accepted, picked up, on the way, delivered. If the customer is not available, the job returns to the job board.
5. After a delivery the driver gives the order money to the laundry and keeps the delivery fee.
6. The owner sees the job, the driver's name and the driver's phone number on the Deliveries page. The customer sees the same driver information on the tracking page.

Job states: **posted**, **accepted**, **picked up**, **on the way**, **delivered**, **cancelled**.

### 2.4 Fees and payment

- Each laundry sets a **pickup fee** and a **delivery fee** (Bereket Laundry: ETB 50 and ETB 100).
- The fee of a job is the driver's earning.
- Accepted payment methods: cash, Telebirr and bank transfer.
- Partial payments are allowed. The system shows the remaining balance.
- Walk-in customers pay the shopkeeper at hand over. Delivery customers pay the driver, who records the amount.
- Currency: Ethiopian birr (ETB).

## 3. Pages

The project has **34 pages**.

### Public (root folder)

| File | Purpose |
|---|---|
| `index.html` | Introduction to the system, how it works, links to register |
| `login.html` | One login form for each of the five roles |
| `register-customer.html` | Customer registration |
| `register-laundry.html` | Laundry owner and laundry registration |
| `register-driver.html` | Driver registration |

### Customer (`customer/`)

| File | Purpose |
|---|---|
| `laundries.html` | List of approved laundries with search by name, area and delivery |
| `laundry-detail.html` | Laundry information, services, prices, fees and reviews |
| `place-order.html` | Choose clothes, pickup or drop-off, collect or delivery |
| `order-confirmation.html` | Summary of the order that was sent |
| `my-orders.html` | All orders of the customer |
| `order-tracking.html` | Progress of one order, step by step |
| `rate-laundry.html` | Rating and comment for a collected order |

### Owner (`owner/`)

| File | Purpose |
|---|---|
| `dashboard.html` | Summary of requests, orders, deliveries and unpaid balance |
| `order-requests.html` | Accept or reject new online orders |
| `deliveries.html` | Pickup and delivery jobs of the laundry and the drivers who accepted them |
| `prices.html` | Service prices, active or inactive services, pickup and delivery fees |
| `staff.html` | List and creation of shopkeepers |
| `laundry-profile.html` | Name, phone, area, address, hours, description |
| `reports.html` | Orders, income and unpaid orders by day or month |

### Shopkeeper (`shop/`)

| File | Purpose |
|---|---|
| `dashboard.html` | Pending orders grouped by status |
| `new-order.html` | Register a walk-in order |
| `receipt.html` | Receipt of a registered order |
| `search-order.html` | Find an order by order number or phone number |
| `update-status.html` | Change the status, record a delay, see the status history |
| `handover.html` | Record payment and hand over the clothes |

### Driver (`driver/`)

| File | Purpose |
|---|---|
| `dashboard.html` | Summary and the jobs the driver accepted |
| `available-jobs.html` | Job board with jobs from all laundries, filtered by area and type |
| `job-details.html` | Pickup address, delivery address, order and money to collect |
| `update-job.html` | Update the job state and record the money collected |
| `history.html` | Finished jobs and total earnings |

### Admin (`admin/`)

| File | Purpose |
|---|---|
| `dashboard.html` | Platform totals and items that wait for approval |
| `laundries.html` | Approve, reject or suspend laundries |
| `drivers.html` | Approve, reject or suspend drivers |
| `users.html` | List of all users with role filter |

## 4. Project structure

```
laundry-hub/
├── index.html
├── login.html
├── register-customer.html
├── register-laundry.html
├── register-driver.html
├── customer/
│   ├── laundries.html
│   ├── laundry-detail.html
│   ├── place-order.html
│   ├── order-confirmation.html
│   ├── my-orders.html
│   ├── order-tracking.html
│   └── rate-laundry.html
├── owner/
│   ├── dashboard.html
│   ├── order-requests.html
│   ├── deliveries.html
│   ├── prices.html
│   ├── staff.html
│   ├── laundry-profile.html
│   └── reports.html
├── shop/
│   ├── dashboard.html
│   ├── new-order.html
│   ├── receipt.html
│   ├── search-order.html
│   ├── update-status.html
│   └── handover.html
├── driver/
│   ├── dashboard.html
│   ├── available-jobs.html
│   ├── job-details.html
│   ├── update-job.html
│   └── history.html
├── admin/
│   ├── dashboard.html
│   ├── laundries.html
│   ├── drivers.html
│   └── users.html
└── README.md
```

Folders are named after roles. Every page has the same layout: header, navigation menu of the role, main content and footer. The menu links use relative paths, so the folder can be moved or opened from any location.
