<script>
    // After 3 seconds, redirect to the Home screen
    setTimeout(function() {
        window.location.href = 'home.html';
    }, 3000); 
</script>
// Add this to a script.js file
document.querySelector('form').addEventListener('submit', function(event) {
    event.preventDefault(); // This stops the page from reloading
    alert("Account created successfully!"); 
});<script>
    document.querySelector('.btn-next').addEventListener('click', function() {
        // Collect the numbers from the 4 input boxes
        let inputs = document.querySelectorAll('.otp-input input');
        let enteredCode = "";
        inputs.forEach(input => enteredCode += input.value);

        // Simulate the Judge's logic:
        if (enteredCode === "1234") {
            // Correct
       <!DOCTYPE html>  window.location.href = 'success.html';
        } else {
            // Wrong - Show an error
            alert("Verification Failed: The code you entered is incorrect. Please try again.");
        }
    });
</script>
// Add this to your "Request Code" screen script
function generateMockCode() {
    const code = Math.floor(1000 + Math.random() * 9000); // Generates 1000-9999
    alert("Simulation: Your verification code is " + code); 
    // You could also display this in a text element on the page
    document.getElementById('display-code').innerText = "Simulated SMS code: " + code;
}
<script>
    // Paste this at the bottom of your home.html, right before </body>
    const searchBar = document.querySelector('.search-bar');
    const cards = document.querySelectorAll('.product-card');

    searchBar.addEventListener('input', (e) => {
        const value = e.target.value.toLowerCase();
        cards.forEach(card => {
            const isVisible = card.innerText.toLowerCase().includes(value);
            card.style.display = isVisible ? 'block' : 'none';
        });
    });
</script>
// Array to hold products
let products = [
    { name: "Tomato", price: "$1.50/kg", phone: "012 345 678", img: "assets/tomato.jpg" },
    // Add other products here
];

// Function to render products to the grid
function displayProducts() {
    const grid = document.getElementById('vegetables');
    grid.innerHTML = products.map(p => `
        <div class="product-card">
            <img src="${p.img}" alt="${p.name}">
            <p><strong>${p.name}</strong></p>
            <p>${p.price}</p>
            <small>📞 ${p.phone}</small>
        </div>
    `).join('');
}
document.getElementById('new-listing-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const newProduct = {
        name: document.getElementById('pName').value,
        price: document.getElementById('pPrice').value,
        phone: document.getElementById('pPhone').value,
        img: 'assets/default.jpg' // You can handle image uploads later
    };
    
    products.push(newProduct);
    alert('Product listed successfully!');
    window.location.href = 'home.html'; // Redirect back to dashboard
});
function saveListing() {
    // Get values from the input fields
    const product = {
        name: document.getElementById('productName').value,
        quantity: document.getElementById('quantity').value,
        status: 'Just Added'
    };

    // Get existing listings or create an empty array
    let listings = JSON.parse(localStorage.getItem('myListings')) || [];
    listings.push(product);

    // Save back to localStorage
    localStorage.setItem('myListings', JSON.stringify(listings));
    
    // Redirect to dashboard
    window.location.href = 'home.html';
}
window.onload = function() {
    let listings = JSON.parse(localStorage.getItem('myListings')) || [];
    const container = document.getElementById('listings-container');

    listings.forEach(item => {
        const div = document.createElement('div');
        div.className = 'listing-item';
        div.innerHTML = `<span>${item.name} (${item.quantity}kg)</span>
                         <span class="badge">${item.status}</span>`;
        container.appendChild(div);
    });
};
document.getElementById('listingForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevents the page from refreshing

    const product = {
        name: document.getElementById('productName').value,
        quantity: document.getElementById('quantity').value,
        status: 'Just Added'
    };

    let listings = JSON.parse(localStorage.getItem('myListings')) || [];
    listings.push(product);
    localStorage.setItem('myListings', JSON.stringify(listings));

    alert('Listing Saved!'); // A simple test to see if the code runs
    window.location.href = 'home.html'; 
});
// 1. Function to show/hide the form
function toggleForm() {
    const form = document.getElementById('add-product-form');
    form.style.display = (form.style.display === 'none') ? 'block' : 'none';
}

// 2. Function to add the new product card
function addProduct() {
    // Get values from the inputs
    const name = document.getElementById('pName').value;
    const price = document.getElementById('pPrice').value;

    if (name === "" || price === "") {
        alert("Please fill in both fields!");
        return;
    }

    // Create a new div for the product card
    const newCard = document.createElement('div');
    newCard.className = 'product-card';
    newCard.innerHTML = `
        <p><strong>${name}</strong></p>
        <p>${price}</p>
    `;

    // Add it to the "vegetables" grid
    document.getElementById('vegetables').appendChild(newCard);

    // Clear the form and hide it
    document.getElementById('pName').value = "";
    document.getElementById('pPrice').value = "";
    toggleForm();
}
<script>
function filterProducts() {
    // 1. Get the search text
    let input = document.getElementById('searchInput').value.toLowerCase();
    
    // 2. Get all product cards
    let cards = document.getElementsByClassName('product-card');
    
    // 3. Loop through cards
    for (let i = 0; i < cards.length; i++) {
        let name = cards[i].textContent.toLowerCase();
        
        // 4. If name matches, show; else, hide
        if (name.includes(input)) {
            cards[i].style.display = "";
        } else {
            cards[i].style.display = "none";
        }
    }
}
</script>
<script>
function filterProducts() {
    // 1. Get the text from the search bar
    let input = document.getElementById('searchInput').value.toLowerCase();
    
    // 2. Get all cards
    let cards = document.getElementsByClassName('product-card');
    
    // 3. Loop through them
    for (let i = 0; i < cards.length; i++) {
        // Find the title/name inside THIS specific card
        let titleElement = cards[i].querySelector('h3'); 
        let titleText = titleElement.textContent.toLowerCase();
        
        // 4. Compare
        if (titleText.includes(input)) {
            cards[i].style.display = ""; // Show card
        } else {
            cards[i].style.display = "none"; // Hide card
        }
    }
}
</script>