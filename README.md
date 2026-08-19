# 👗 VirtuFit — AR-Powered Virtual Try-On Marketplace

<p align="center">
  <strong>Don't guess the fit. See it on you first.</strong>
</p>

<p align="center">
  A modern online fashion marketplace with an integrated AI-powered AR Virtual Try-On experience.
</p>

<p align="center">

[![Live Demo](https://img.shields.io/badge/🚀%20Live%20Demo-VirtuFit-ff4b6e?style=for-the-badge)](https://virtu-fit-five.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge\&logo=github)](https://github.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge\&logo=javascript\&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![TensorFlow.js](https://img.shields.io/badge/TensorFlow.js-MoveNet-FF6F00?style=for-the-badge\&logo=tensorflow\&logoColor=white)](https://www.tensorflow.org/js)
[![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=for-the-badge\&logo=vercel)](https://vercel.com/)

</p>

---

## 🌐 Live Demo

### 🚀 Try VirtuFit Online

**https://virtu-fit-five.vercel.app/**

VirtuFit allows users to browse fashion products like a traditional marketplace while providing an additional **Virtual Try-On** experience.

Users can:

* 📷 Use their camera for live try-on
* 🖼️ Upload an existing photo
* 🤖 Detect body keypoints automatically
* 👕 Visualize garments on their body
* 📏 Get fit-aware product placement
* 🛒 Add products to cart
* ❤️ Save products to wishlist
* 📦 Place orders
* 🕘 View order history

---

# 📌 Table of Contents

* [About VirtuFit](#-about-virtufit)
* [Problem Statement](#-problem-statement)
* [Solution](#-solution)
* [Key Features](#-key-features)
* [Virtual Try-On](#-virtual-try-on)
* [How the AR Engine Works](#-how-the-ar-engine-works)
* [Marketplace Features](#-marketplace-features)
* [Project Structure](#-project-structure)
* [Tech Stack](#-tech-stack)
* [Application Architecture](#-application-architecture)
* [Data Management](#-data-management)
* [Product Catalog](#-product-catalog)
* [Manual Calibration](#-manual-calibration)
* [Fallback Mechanism](#-fallback-mechanism)
* [Getting Started](#-getting-started)
* [Running Locally](#-running-locally)
* [Optional Backend](#-optional-backend)
* [Deployment](#-deployment)
* [Browser Requirements](#-browser-requirements)
* [Future Improvements](#-future-improvements)
* [Use Cases](#-use-cases)
* [Project Highlights](#-project-highlights)
* [Contributing](#-contributing)
* [License](#-license)
* [Author](#-author)

---

# 🛍️ About VirtuFit

**VirtuFit** is a full-featured fashion marketplace prototype that combines traditional e-commerce functionality with an **AR-based Virtual Try-On system**.

The goal is simple:

> **Don't guess the fit. See it on you first.**

Traditional online shopping allows customers to view product images and descriptions, but customers still have uncertainty about how clothing or accessories will look on them.

VirtuFit addresses this problem by allowing users to:

1. Select a fashion product.
2. Open the Virtual Try-On experience.
3. Use their camera or upload a photo.
4. Detect their body position.
5. Automatically position the selected product on their body.
6. Adjust the product manually when necessary.
7. Save the look or continue shopping.

The application combines **e-commerce, computer vision, browser-based AR rendering, product management, and responsive UI design** into one platform.

---

# ❗ Problem Statement

Online fashion shopping has several common problems:

* Customers cannot physically try products before purchasing.
* Product images do not show how an item looks on the customer.
* Customers often choose incorrect sizes.
* Uncertainty about fit can lead to purchase hesitation.
* Product returns can increase because of poor fit or appearance.
* Conventional marketplaces mainly depend on static product photography.

VirtuFit attempts to reduce this uncertainty by providing an interactive **virtual try-on experience directly inside the browser**.

---

# 💡 Solution

VirtuFit introduces an AR-powered shopping workflow:

```text
Browse Product
      ↓
Select Product
      ↓
Click "Try It On"
      ↓
Camera / Upload Photo
      ↓
Body Detection
      ↓
Extract Body Keypoints
      ↓
Calculate Product Position
      ↓
Render Product Overlay
      ↓
Adjust / Calibrate
      ↓
Save Look / Add to Cart
      ↓
Checkout
```

This creates a shopping experience where users can **visualize products before purchasing them**.

---

# ✨ Key Features

## 🏠 1. Marketplace Home Page

The home page provides:

* Hero section
* AR Try-On call-to-action
* Product categories
* Deals of the day
* Trending products
* Discount information
* Fit-prediction information
* Quick access to shopping and try-on

---

## 🔎 2. Product Search & Discovery

Users can browse products using:

* Search
* Categories
* Price ranges
* Ratings
* Discounts
* Popularity
* Product sorting

Supported categories include:

* 👕 Tops
* 🧥 Outerwear
* 👗 Dresses
* 👖 Bottoms
* 👟 Footwear
* 🕶️ Eyewear
* 💍 Jewelry
* ⌚ Watches
* 👜 Bags

---

## 🛒 3. Shopping Cart

The cart system supports:

* Add to cart
* Remove from cart
* Quantity updates
* Product pricing
* Discount calculations
* Checkout workflow
* Saved delivery information

---

## 💳 4. Checkout

Users can proceed from their cart to checkout and place an order.

The order flow is:

```text
Product
   ↓
Add to Cart
   ↓
Cart
   ↓
Checkout
   ↓
Place Order
   ↓
Order History
```

---

## 📦 5. Order History

After placing an order, users can view their previous purchases through the **Order History** section.

---

## ❤️ 6. Wishlist

Users can save products for later.

Wishlist functionality allows users to:

* Save products
* Remove products
* Revisit saved products
* Start the try-on experience from saved products

---

## ⭐ 7. Product Reviews

Each product contains:

* Star rating
* Review count
* Customer review information
* Product-specific generated reviews

Reviews are deterministically generated so that the same product maintains consistent information across reloads.

---

# 🪞 Virtual Try-On

The main feature that differentiates VirtuFit from a conventional marketplace is its **Virtual Try-On engine**.

Users can either:

### 📷 Live Camera Mode

Use the device camera to see the product positioned on their body in real time.

### 🖼️ Photo Mode

Upload an existing photo and apply the selected product to the image.

---

# 🤖 How the AR Engine Works

VirtuFit uses **TensorFlow.js and MoveNet** for browser-based body pose detection.

The system detects body keypoints such as:

* Shoulders
* Hips
* Wrists
* Eyes
* Ears
* Nose
* Ankles

These points are then used to calculate where a particular product should be positioned.

### Example

For a shirt:

```text
Left Shoulder ───────── Right Shoulder
       │                     │
       │      👕 TOP         │
       │                     │
Left Hip ─────────────── Right Hip
```

For sunglasses:

```text
Left Eye ───────── Right Eye
       \   🕶️   /
```

For a watch:

```text
          Wrist
            ↓
           ⌚
```

Different product categories therefore use different body reference points.

---

# 🧠 Body Keypoint Detection

The AR pipeline can be represented as:

```text
Camera / Uploaded Image
          ↓
     TensorFlow.js
          ↓
       MoveNet
          ↓
   Body Keypoint Detection
          ↓
    Keypoint Coordinates
          ↓
   Product Placement Math
          ↓
     Canvas Rendering
          ↓
       Final Result
```

The processing happens directly in the browser.

This means the user does not need to upload their camera feed to a remote server for the basic try-on experience.

---

# 🎯 Automatic Product Placement

The application uses detected body points to determine:

* Product position
* Product scale
* Product orientation
* Product category
* Appropriate body region

For example:

| Product    | Primary Reference Points   |
| ---------- | -------------------------- |
| Tops       | Shoulders + hips           |
| Dresses    | Shoulders + hips           |
| Bottoms    | Hips                       |
| Sunglasses | Eyes                       |
| Watches    | Wrist                      |
| Footwear   | Ankles                     |
| Jewelry    | Face / wrist / body points |

---

# 🖱️ Manual Controls

Automatic detection may not always be perfect because of:

* Poor lighting
* Camera angle
* Body position
* Occlusion
* Low-quality images
* Browser limitations

Therefore VirtuFit provides manual controls.

Users can:

* Drag the product
* Resize the product
* Reposition the overlay
* Calibrate body points

This provides a fallback when automatic tracking is not ideal.

---

# 📐 Manual Calibration

VirtuFit includes a manual calibration system for uploaded photos.

Users can manually place six reference points on:

* Shoulders
* Hips
* Ankles

VirtuFit then estimates the remaining body points using normal body proportions.

```text
Manual Points
     ↓
Shoulders
Hips
Ankles
     ↓
Estimate Remaining Keypoints
     ↓
Generate Body Keypoint Structure
     ↓
Same Placement Engine
     ↓
Automatic Product Positioning
```

The calibration can be saved and reused for future try-on sessions.

This allows the try-on system to continue working even when the external pose detection model is unavailable.

---

# 🛡️ Fallback Mechanism

VirtuFit is designed not to fail silently.

If the pose detection model cannot load because of:

* Network restrictions
* CDN issues
* WebGL limitations
* Browser limitations
* Model loading problems

the application displays an appropriate status message and provides a static/manual placement option.

This creates a more reliable user experience.

---

# 🛍️ Marketplace Features

VirtuFit is not only an AR demonstration.

It includes a complete marketplace-style workflow.

### Product Discovery

```text
Home
 ↓
Categories
 ↓
Search
 ↓
Filters
 ↓
Sorting
 ↓
Product Details
```

### Shopping

```text
Product Details
 ↓
Select Size
 ↓
Try It On
 ↓
Add to Cart
 ↓
Checkout
 ↓
Place Order
```

### User Account

```text
Dashboard
 ├── Orders
 ├── Wishlist
 ├── Saved Looks
 └── Profile
```

---

# 📂 Project Structure

```text
virtufit/
│
├── index.html
│
├── products.html
├── product.html
├── login.html
├── register.html
├── dashboard.html
├── upload.html
├── tryon.html
├── cart.html
├── history.html
└── saved.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── store.js
│   ├── garments.js
│   └── chrome.js
│
├── assets/
│   └── products/
│       └── README.txt
│
└── backend/
    ├── package.json
    ├── .env.example
    └── ...
```

---

# 🧩 File Responsibilities

### `index.html`

Main marketplace landing page containing:

* Hero section
* Categories
* Deals
* Trending products
* Try-On CTA

### `products.html`

Product discovery page containing:

* Search
* Filters
* Sorting
* Product cards
* Categories

### `product.html`

Product detail page containing:

* Product information
* Pricing
* Discounts
* Offers
* Sizes
* Reviews
* Specifications
* Related products
* Try-On button

### `tryon.html`

Virtual Try-On interface containing:

* Camera input
* Photo upload
* Pose detection
* Canvas rendering
* Product overlay
* Manual controls
* Calibration

### `cart.html`

Shopping cart and checkout interface.

### `history.html`

Displays previous orders.

### `saved.html`

Displays:

* Wishlist products
* Saved AR looks

### `js/store.js`

Central prototype data layer responsible for:

* Authentication
* Product catalog
* Cart
* Orders
* Wishlist
* Reviews
* Fit information
* Local storage

### `js/garments.js`

Responsible for:

* Procedural garment generation
* SVG illustrations
* Product visual representation
* AR overlay rendering

### `js/chrome.js`

Contains shared marketplace UI components such as:

* Header
* Navigation
* Footer
* Common UI elements

---

# 🧰 Tech Stack

| Technology      | Purpose                          |
| --------------- | -------------------------------- |
| HTML5           | Application structure            |
| CSS3            | UI and responsive design         |
| JavaScript ES6+ | Application logic                |
| TensorFlow.js   | Browser-based machine learning   |
| MoveNet         | Human pose detection             |
| HTML5 Canvas    | AR rendering                     |
| SVG             | Procedural garment illustrations |
| LocalStorage    | Prototype data persistence       |
| Node.js         | Reference backend                |
| Express.js      | Backend API                      |
| MongoDB Atlas   | Database                         |
| JWT             | Authentication                   |
| Vercel          | Deployment                       |

---

# 🏗️ Application Architecture

```text
                    ┌──────────────────┐
                    │     VirtuFit     │
                    │   Web Frontend   │
                    └────────┬─────────┘
                             │
          ┌──────────────────┼──────────────────┐
          │                  │                  │
          ▼                  ▼                  ▼
     Marketplace         Virtual Try-On     User Account
          │                  │                  │
          │                  ▼                  │
          │             TensorFlow.js           │
          │                  │                  │
          │                MoveNet              │
          │                  │                  │
          │                  ▼                  │
          │            Body Keypoints           │
          │                  │                  │
          │                  ▼                  │
          │             AR Renderer             │
          │                  │                  │
          └──────────────────┼──────────────────┘
                             │
                             ▼
                       LocalStorage
                             │
                             ▼
                    Optional Backend
                             │
                  ┌──────────┴──────────┐
                  ▼                     ▼
              Express.js           MongoDB Atlas
```

---

# 💾 Data Management

The current prototype uses browser `localStorage`.

This allows VirtuFit to work without requiring a backend server for the main marketplace experience.

Stored information can include:

* User account information
* Authentication state
* Cart
* Orders
* Wishlist
* Saved try-on looks
* Product preferences
* Manual calibration
* Product photos

### Why LocalStorage?

It makes the prototype:

* Easy to run
* Easy to demonstrate
* Independent of backend infrastructure
* Suitable for frontend development
* Fast for local testing

For production, the application can be migrated to the provided backend architecture.

---

# 👗 Product Catalog

The prototype includes **23 products across 9 categories**.

### Categories

```text
Tops
Outerwear
Dresses
Bottoms
Footwear
Eyewear
Jewelry
Watches
Bags
```

Each product contains information such as:

* Product name
* Category
* Price
* MRP
* Discount
* Rating
* Review count
* Units sold
* Product status
* Size information

Some products also contain labels such as:

* New
* Bestseller

---

# 🎨 Procedural Product Illustrations

Instead of relying entirely on external product photography, VirtuFit uses procedural SVG illustrations.

These illustrations can include:

* Colors
* Shading
* Patterns
* Garment shapes

The same visual representation can also be used as the AR overlay.

This makes the prototype lightweight and reduces dependency on copyrighted product photography.

---

# 📸 Using Real Product Images

The application also supports replacing the procedural product illustration with a real product image.

Users can select:

**"Use a real photo for this item"**

The selected image can then be used throughout the product experience.

For AR try-on, a **transparent-background clothing cutout** works best because the garment can be layered naturally over the user's body.

---

# 🚀 Getting Started

## Prerequisites

You need:

* A modern web browser
* Python 3 or Node.js
* Internet connection for TensorFlow.js / MoveNet model loading
* Camera permission if using live try-on

Recommended browsers:

* Google Chrome
* Microsoft Edge
* Firefox
* Safari

---

# ▶️ Running Locally

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/virtufit.git
cd virtufit
```

Run a local HTTP server.

### Option 1 — Python

```bash
python3 -m http.server 8080
```

On Windows:

```bash
python -m http.server 8080
```

Then open:

```text
http://localhost:8080
```

---

### Option 2 — Node.js

If you have Node.js installed:

```bash
npx serve .
```

Open the URL displayed by the terminal.

---

# 📷 Camera Permissions

The Virtual Try-On camera requires the application to run through an HTTP/HTTPS server.

Do **not** open:

```text
file:///...
```

Instead use:

```text
http://localhost:8080
```

or the deployed HTTPS version:

```text
https://virtu-fit-five.vercel.app/
```

When prompted, allow camera access.

---

# ☁️ Deployment

VirtuFit can be deployed as a static website.

The current version is deployed using **Vercel**.

### Production URL

**https://virtu-fit-five.vercel.app/**

To deploy your own version:

```bash
git add .
git commit -m "Deploy VirtuFit"
git push origin main
```

Then import the repository into Vercel and deploy it as a static frontend.

---

# 🔧 Optional Backend

The repository also contains a reference backend architecture for moving VirtuFit from a browser-only prototype toward a production application.

```text
backend/
```

The backend is designed around:

* Node.js
* Express.js
* MongoDB Atlas
* JWT authentication

---

# ⚙️ Backend Setup

Navigate to the backend:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create the environment file:

```bash
cp .env.example .env
```

Configure your environment variables:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the development server:

```bash
npm run dev
```

---

# 🔌 Future API Integration

The frontend data layer can eventually be replaced with REST API calls.

Current prototype:

```javascript
VF.auth
VF.cart
VF.orders
```

Possible production architecture:

```text
Frontend
   ↓
REST API
   ↓
Express.js
   ↓
MongoDB Atlas
```

Potential endpoints:

```text
/api/auth/register
/api/auth/login
/api/products
/api/products/:id
/api/cart
/api/orders
/api/wishlist
/api/tryon
```

---

# 🔐 Security Considerations

The current frontend prototype uses browser storage for demonstration purposes.

For a production system, sensitive information should not be stored directly in client-side storage.

A production implementation should include:

* Secure authentication
* Password hashing
* JWT/session management
* Server-side authorization
* Input validation
* API rate limiting
* HTTPS
* Secure cookies where appropriate
* Database access controls
* Environment variables for secrets
* Secure image uploads

---

# 🌐 Browser Requirements

VirtuFit's basic marketplace functionality works in modern browsers.

The Virtual Try-On feature additionally benefits from:

* Camera support
* WebGL support
* JavaScript enabled
* Sufficient device processing power
* Network access for model loading

The application provides fallback behavior when the pose detection model is unavailable.

---

# ⚠️ Current Prototype Limitations

VirtuFit is currently a **working prototype**, rather than a production-scale fashion marketplace.

Current limitations include:

* Product catalog is prototype data.
* Product illustrations are primarily procedural SVGs.
* LocalStorage is used for the main data layer.
* Payment processing is not connected to a real payment gateway.
* Orders are prototype orders.
* Body tracking accuracy depends on camera/photo quality.
* Clothing physics and realistic fabric deformation are not implemented.
* AR overlays are visual approximations rather than physically simulated garments.

These limitations provide opportunities for future development.

---

# 🚀 Future Improvements

## 🤖 AI-Based Size Recommendation

Implement a dedicated size prediction model using:

* Height
* Weight
* Body measurements
* Previous purchases
* Brand sizing
* User feedback

---

## 🧍 3D Body Modeling

Move beyond 2D overlays toward:

```text
Camera
   ↓
Pose Detection
   ↓
3D Body Estimation
   ↓
3D Garment
   ↓
Realistic Draping
   ↓
AR Try-On
```

---

## 👕 Realistic Clothing Simulation

Future versions could introduce:

* Cloth physics
* Body-aware garment deformation
* Occlusion handling
* Fabric movement
* Lighting adaptation
* Realistic shadows

---

## 🧠 AI Fashion Assistant

An AI assistant could recommend products based on:

* User preferences
* Body profile
* Previous purchases
* Budget
* Occasion
* Weather
* Fashion trends

Example:

```text
User:
"I need an outfit for a college event under ₹2000."

AI:
"Here are 5 combinations that match your budget and style."
```

---

## 🔍 AI Visual Search

Users could upload a fashion image and search for visually similar products.

```text
Uploaded Image
      ↓
Computer Vision
      ↓
Feature Extraction
      ↓
Similarity Search
      ↓
Matching Products
```

---

## 🛒 Production Marketplace

Future versions could integrate:

* Real sellers
* Real inventory
* Payment gateways
* Order tracking
* Delivery APIs
* Seller dashboard
* Admin dashboard
* Product management
* Customer support

---

# 🎯 Use Cases

VirtuFit can be useful for:

### 👩‍💻 Online Fashion Shoppers

Preview clothing before buying.

### 🛍️ Fashion Marketplaces

Reduce uncertainty around online purchases.

### 👗 Clothing Brands

Provide interactive product experiences.

### 🏪 Small Fashion Businesses

Offer AR-based shopping without building a complete AR system themselves.

### 📱 E-Commerce Applications

Integrate virtual try-on into existing shopping platforms.

---

# 🌟 Project Highlights

VirtuFit demonstrates practical implementation of several modern web technologies:

### Frontend Development

* Responsive UI
* Multi-page marketplace
* Search and filtering
* Shopping cart
* Checkout flow
* Wishlist
* Product detail pages

### Artificial Intelligence / Computer Vision

* TensorFlow.js
* MoveNet
* Human pose estimation
* Body keypoint detection
* Fit-aware positioning

### AR / Graphics

* HTML5 Canvas
* SVG rendering
* Real-time overlays
* Manual calibration
* Dynamic scaling
* Product positioning

### Backend Architecture

* Node.js
* Express.js
* MongoDB Atlas
* JWT authentication

### Deployment

* Vercel
* Static frontend deployment

---

# 📊 Project Workflow

```text
                         VIRTUFIT
                            │
             ┌──────────────┴──────────────┐
             │                             │
        Marketplace                    Virtual Try-On
             │                             │
       Browse Products               Camera / Photo
             │                             │
       Search / Filter                 MoveNet
             │                             │
       Product Details              Body Keypoints
             │                             │
        Select Size                 Placement Engine
             │                             │
          Try On                     Canvas AR
             │                             │
        Add to Cart                  Save Look
             │                             │
          Checkout                       │
             │                             │
        Place Order              ──────────┘
             │
       Order History
```

---

# 🧪 Testing

The main application can be tested through the following workflow:

### Marketplace

```text
Home → Categories → Products → Product Details
```

### Try-On

```text
Product → Try It On → Camera / Upload → Body Detection → Overlay
```

### Shopping

```text
Product → Add to Cart → Checkout → Place Order → Order History
```

### Wishlist

```text
Product → Save → Wishlist → Try On
```

### Manual Calibration

```text
Upload Photo → Calibrate → Place Body Points → Try On
```

---

# 📌 Why VirtuFit?

Traditional marketplaces answer:

> **"What does this product look like?"**

VirtuFit attempts to answer a more useful question:

> **"What will this product look like on me?"**

That is the core idea behind the project.

---

# 💼 Skills Demonstrated

This project demonstrates practical experience in:

* Frontend development
* JavaScript
* Responsive web design
* E-commerce architecture
* Computer vision
* TensorFlow.js
* Human pose estimation
* AR rendering
* Canvas API
* SVG generation
* Local data persistence
* REST API architecture
* MongoDB
* Authentication
* Deployment
* User experience design

---

# 🤝 Contributing

Contributions are welcome.

### Fork the repository

```bash
git fork https://github.com/YOUR_USERNAME/virtufit.git
```

### Create a feature branch

```bash
git checkout -b feature/new-feature
```

### Commit your changes

```bash
git add .
git commit -m "Add new feature"
```

### Push the branch

```bash
git push origin feature/new-feature
```

Then open a Pull Request.

---

# 📜 License

This project is intended primarily as a portfolio and educational project.

If you plan to use the project commercially, review and define an appropriate open-source license and the licensing requirements of any third-party libraries, models, fonts, icons, or assets used in the project.

---

# 👩‍💻 Author

## Renu Sri J

**AI/ML | Web Development | Computer Vision**

Interested in building intelligent applications that combine:

* Artificial Intelligence
* Machine Learning
* Computer Vision
* Web Technologies
* Interactive User Experiences

### 🌐 VirtuFit

**Live Demo:**
https://virtu-fit-five.vercel.app/

---

# ⭐ Support the Project

If you found VirtuFit interesting:

⭐ Star the repository
🍴 Fork the project
🐛 Report issues
💡 Suggest improvements
🤝 Contribute new features

---

<p align="center">

### 👗 VirtuFit

**Don't guess the fit. See it on you first.**

Built with ❤️ using Web Technologies + Computer Vision + AR

</p>
