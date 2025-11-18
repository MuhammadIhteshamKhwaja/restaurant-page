# 🍔 Restaurant Page

A fully dynamic and responsive **Restaurant Page** built using **JavaScript (ES6 Modules)**, **HTML**, **CSS**, and **Webpack**. All content (Home, Menu, Contact) is generated through DOM manipulation — no hardcoded HTML sections.

---

## 📌 Features

- Fully dynamic UI (Home, Menu, Contact)
- ES6 module-based architecture
- JavaScript-rendered components
- Responsive layout for all screen sizes
- Hover animations for menu cards
- Clean and simple navigation logic
- Webpack bundling with asset imports (images, CSS)

---


---

## 🖥️ Pages Overview

### 🏠 Home Page
- Large hero heading  
- Sub-heading details  
- Cartoon burger image (clickable → goes to Menu)  
- Left–right layout (text + image)

---

### 🍽️ Menu Page
Rendered from an array of `Item` class objects.

Each menu item includes:
- Image  
- Title  
- Description  
- Price  

Cards use:
- `.item-card`
- `.item-image-wrapper`
- `.item-image`
- `.item-title`
- `.item-details`
- `.item-price`

---

### ☎️ Contact Page
Generated from reusable `contactData` class.

Each contact card includes:
- Heading  
- Contact detail  
- Punch line  

Cards use:
- `.contact-card`
- `.contact-name`
- `.contact-detail`
- `.contact-punchline`

---

📱 Responsive Design

Works on screens as small as 320px

Adjusts layout using flexbox + grid

Mobile-first approach

Custom media queries

### Clone Repo

git clone https://github.com/MuhammadIhteshamKhwaja/restaurant-page.git
cd restaurant-page

### Live Demo :

https://muhammadihteshamkhwaja.github.io/restaurant-page/

