document.addEventListener('DOMContentLoaded', function() {
    // Get references to the form elements
    const form = document.querySelector('.order form');
    const cakeSelect = document.getElementById('cake');
    const quantityInput = document.getElementById('quantity');

    // Define cake prices
    const cakePrices = {
        'chocolate': 350,
        'vanilla': 300,
        'redvelvet': 400
    };

    // Add an event listener for form submission
    form.addEventListener('submit', function(event) {
        // Prevent the default form submission behavior (which would refresh the page)
        event.preventDefault();

        // Get the values from the form
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const selectedCake = cakeSelect.value;
        const quantity = parseInt(quantityInput.value); // Convert quantity to an integer

        // Basic validation
        if (!name || !email || !selectedCake || !quantity || quantity <= 0) {
            alert('Please fill in all fields correctly and ensure quantity is at least 1.');
            return; // Stop the function if validation fails
        }

        // Calculate the total price
        const pricePerCake = cakePrices[selectedCake];
        const totalPrice = pricePerCake * quantity;

        // Create the order message
        const orderMessage = `
            Thank you for your order, ${name}!

            Order Details:
            Cake: ${cakeSelect.options[cakeSelect.selectedIndex].text}
            Quantity: ${quantity}
            Total Price: Rs:${totalPrice}

            A confirmation email will be sent to ${email}.
        `;

        // Display the order message using an alert
        alert(orderMessage);

        // Optionally, you can reset the form after submission
        form.reset();
    });
});