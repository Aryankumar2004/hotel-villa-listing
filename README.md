# 🏨 StayFinder - Hotel & Villa Listing Web Application

StayFinder is a fully responsive, modern web application inspired by Airbnb's UI layout. It allows users to browse through exactly 25 curated premium hotels and villas across popular travel destinations in India, search by specific locations, and send enquiries directly to the backend.

Built as a college mini-project to demonstrate **Full-Stack Web Development** using the **Node.js (MVC inspired) stack** and **MongoDB**.

---

## 🚀 Features
* **Airbnb-inspired UI:** Completely fluid, responsive multi-column grid layout for desktop, tablet, and mobile views.
* **Smart Filter & Search:** Real-time search functionality by destination (e.g., Goa, Manali) and category filtering between Hotels and Villas.
* **Dynamic Property Details Page:** Dedicated responsive details view for every single listing displaying custom amenities, images, pricing, and description.
* **Live Database Enquiry Form:** A functional Contact & Enquiry page that validates inputs and saves messages directly into a separate MongoDB collection.
* **Automated Data Seeding:** Includes a robust data seed script to instantly wipe and populate the database with 25 distinct property entries.

---

## 🛠️ Tech Stack Used
* **Frontend:** HTML5, CSS3 (Custom Flexbox & Grid), JavaScript (ES6)
* **Template Engine:** EJS (Embedded JavaScript)
* **Backend:** Node.js, Express.js
* **Database:** MongoDB (using Mongoose ODM)

---

## 📂 Folder Structure
```text
hotel-villa-listing/
│
├── models/
│   ├── Property.js     # Schema for 25 hotel/villa listings
│   └── Contact.js      # Schema for user enquiry messages
│
├── public/
│   └── css/
│       └── style.css   # Main responsive stylesheet (Airbnb style)
│
├── views/
│   ├── partials/
│   │   ├── navbar.ejs  # Reusable navigation bar with search route
│   │   └── footer.ejs  # Reusable footer component
│   ├── index.ejs       # Homepage grid display
│   ├── details.ejs     # Dynamic item description view
│   └── contact.ejs     # Enquiry submission form
│
├── seed.js             # 25 property injector database script
├── app.js              # Central application logic & server manager
└── package.json        # Dependencies configurations
