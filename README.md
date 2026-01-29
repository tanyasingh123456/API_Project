# API Pagination Project 🛒

This is a simple **Product Listing Web Application** built using **HTML, CSS, and JavaScript**.  
The project fetches product data from the **Fake Store API** and displays it with **search, filter, sort, debounce, and pagination** features.

---

## 🚀 Features

- 🔗 Fetches products from Fake Store API
- 🔍 Search products by title or category (with debounce)
- 🗂️ Filter products by category
- 💰 Sort products by price (Low → High / High → Low)
- 📄 Pagination for better user experience
- 🎨 Responsive and modern UI design

---

## 🛠️ Technologies Used

- **HTML5** – Structure of the application  
- **CSS3** – Styling and responsive layout  
- **JavaScript (ES6)** – Logic, API handling, pagination  
- **Fake Store API** – Product data source  

---

## 📦 API Used

- **Base URL:**  
https://fakestoreapi.com/products/


---

## ⚙️ How It Works

1. Products are fetched using `fetch()` from the Fake Store API.
2. Users can:
   - Search products using the input field.
   - Filter products by category.
   - Sort products by price.
3. Pagination displays **4 products per page**.
4. Search input uses **debouncing** to improve performance.

---

## 🧪 Pagination Logic

- `currentPage` tracks the active page
- `itemsPerPage` controls items shown per page
- **Previous** and **Next** buttons navigate between pages

---

## 🖥️ How to Run the Project

1. Clone the repository or download the files
2. Open `index.html` in your browser
3. No server or installation required 🚀

---

## 📸 Screenshot (Optional)

_Add screenshots here if you want_

---

## 📌 Future Improvements

- Add loading spinner
- Add page numbers
- Add product details modal
- Improve accessibility

---

## 👩‍💻 Author

**Your Name**  
Frontend Developer | JavaScript Learner  

---

## ⭐ Acknowledgements

- Fake Store API for free product data  
- Inspiration from real-world e-commerce platforms
