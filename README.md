# Laundry Hub

Laundry Hub is a laundry management and delivery system. Customers order from a laundry and follow the order until the clothes are back. Laundry owners manage their shop. Drivers take pickup and delivery jobs from any laundry. The admin approves new laundries and drivers.

The project uses HTML, CSS and JavaScript. There is no backend or database. Data is kept in arrays and stored temporarily in the browser tab, so it resets when the tab is closed.

## Live preview

You can view the project online here: https://laundry-managment-system-6q1d.onrender.com/

## Roles

| Role | Main tasks |
|---|---|
| Customer | Registers, browses laundries, places orders, tracks orders, rates laundries |
| Laundry owner | Manages the laundry profile, prices and fees, adds shopkeepers, accepts or rejects orders, sees deliveries and reports |
| Shopkeeper | Registers walk-in orders, updates order status, hands over clothes and records payment |
| Driver | Takes pickup and delivery jobs from any laundry, updates jobs, sees earnings |
| Admin | Approves or rejects laundries and drivers, suspends users |

## How it works

- A laundry or driver registers and waits for the admin to approve it.
- The owner adds shopkeepers.
- Order statuses: Pending, Accepted, Rejected, Received, Washing, Finished, Ready for collection, Collected / Delivered.
- Every pickup and delivery is a job on a shared job board. The first approved driver who accepts a job gets it.
- Each laundry sets its own pickup and delivery fee. The fee is the driver's earning.
- Payment methods: cash, Telebirr and bank transfer. Currency is ETB.

## Pages

The project has 34 pages, one folder for each role:

- **Main folder:** `index.html`, `login.html`, `register-customer.html`, `register-laundry.html`, `register-driver.html`
- **`customer/`:** laundries, laundry-detail, place-order, order-confirmation, my-orders, order-tracking, rate-laundry
- **`owner/`:** dashboard, order-requests, deliveries, prices, staff, laundry-profile, reports
- **`shop/`:** dashboard, new-order, receipt, search-order, update-status, handover
- **`driver/`:** dashboard, available-jobs, job-details, update-job, history
- **`admin/`:** dashboard, laundries, drivers, users

## Project structure

```
Laundry-Management-System/
├── index.html, login.html, register-*.html, style.css
├── customer/
├── owner/
├── shop/
├── driver/
├── admin/
└── README.md
```

## How to run

1. Extract the zip file.
2. Open `index.html` in a web browser.

There is one login page. It checks the username and password and opens the dashboard of that role. Demo accounts:

| Role | Username | Password |
|---|---|---|
| Customer | abebe | 1234 |
| Shopkeeper | hirut | 1234 |
| Driver | mulugeta | 1234 |
| Owner | bereket | 1234 |
| Admin | admin | admin123 |

## JavaScript

- `script.js` in the main folder holds the sample arrays and the shared logic: login, registration, order totals and approve/suspend actions.
- Each role folder has its own `script.js` for the features of that role.

