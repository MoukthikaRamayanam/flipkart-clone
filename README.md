Ecommerce Portal #7 – Flipkart‑Style Cart, Shipping & Payment<br>
This project is a simple Flipkart‑style ecommerce portal built as a college mini‑project / case study.<br>  
It covers the full basic flow of an online store: browsing products, adding them to cart, entering shipping details, and completing a mock payment.<br>

***

## Features

- Home page showing multiple products in a Flipkart‑like card layout  
- Cart page to add, remove and update product quantities  
- Automatic total price calculation as items and quantities change  
- Checkout page with a shipping address form and order summary  
- Mock payment page with options such as **COD**, **UPI**, and **Credit/Debit Card**  
- Cart data stored in **localStorage** so it persists across page reloads  
- Simple, responsive UI using **Bootstrap**, suitable for demo and viva

***

## Pages

- **`index.html` – Home / Products**  
  - Displays all sample products with image, name, and price  
  - “Add to Cart” button for each product  

- **`cart.html` – Cart Management**  
  - Shows all items added to cart  
  - Increase/decrease quantity, remove an item, and view running total  

- **`checkout.html` – Shipping & Summary**  
  - Shipping form (name, address, city, pincode, phone) with basic validation  
  - Saves shipping details temporarily in localStorage  
  - Displays an order summary with all items and the total amount  

- **`payment.html` – Mock Payment**  
  - Lets the user choose a payment method (COD / UPI / Card)  
  - Shows final order amount and shipping details for confirmation  
  - On “Pay & Place Order”, shows a success message and clears the cart

***

## Tech Stack

- **Frontend:**  
  - HTML5  
  - CSS3  
  - Bootstrap 5 (for layout and responsive design)  
  - Vanilla JavaScript (no frameworks)

- **Storage:**  
  - Browser **localStorage** for cart items and shipping information

- **Backend (conceptual):**  
  - The project can be extended with basic backend logic in **C++/Java/Python**,  
    e.g., console program to simulate product list, cart operations, and order confirmation.  
  - For this mini‑project, all logic is implemented on the client side for easier demo.

***

## How to Run

1. Download or clone this repository to your local machine.  
2. Open the project folder in any editor or file explorer.  
3. Open **`index.html`** in a modern browser (Chrome/Edge/Firefox).  
4. Use the app in this order:
   - Browse products on **index.html** and click **Add to Cart**.  
   - Open **`cart.html`** to review items, update quantities, and see the total.  
   - Click **Checkout** to go to **`checkout.html`**, fill in shipping details, and save them.  
   - Proceed to **`payment.html`**, choose a payment method, and place the order.  

No server setup is required; everything runs in the browser using static HTML files and JavaScript.

***

## Notes for Viva / Presentation

- Demonstrates understanding of:
  - DOM manipulation and event handling with pure JavaScript  
  - Using **localStorage** for simple state management (cart and shipping data)  
  - Breaking an ecommerce flow into clear pages and modules (products → cart → checkout → payment)  
- The code is kept beginner‑friendly and commented so you can easily explain the logic during viva.  

***

## Author

- **Name:** R.V.Krishna Moukthika 
- **GitHub:** @MoukthikaRamayanam
