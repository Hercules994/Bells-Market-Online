// script.js

document.addEventListener('DOMContentLoaded', () => {
    // --- Global State and Utility Functions ---

    // Function to get current user ID from Local Storage or generate a random one
    // In a real app, this would come from an authentication system
    function getUserId() {
        let userId = localStorage.getItem('bellsmrkt_userId');
        if (!userId) {
            userId = 'user_' + Math.random().toString(36).substr(2, 9); // Simple unique ID
            localStorage.setItem('bellsmrkt_userId', userId);
        }
        return userId;
    }

    const currentUserId = getUserId();
    console.log('Current User ID:', currentUserId); // Display user ID for multi-user context

    // Function to get data from Local Storage
    function getLocalStorageData(key, defaultValue = {}) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : defaultValue;
        } catch (e) {
            console.error('Error parsing data from Local Storage for key:', key, e);
            return defaultValue;
        }
    }

    // Function to set data to Local Storage
    function setLocalStorageData(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
        } catch (e) {
            console.error('Error saving data to Local Storage for key:', key, e);
        }
    }

    // --- Shopping Cart Logic ---
    let cart = getLocalStorageData(`bellsmrkt_cart_${currentUserId}`, []);

    // Function to update the cart in Local Storage and re-render if needed
    function updateCart(newCart) {
        cart = newCart;
        setLocalStorageData(`bellsmrkt_cart_${currentUserId}`, cart);
        renderCart(); // Re-render cart on cart page if active
        updateCartIconCount(); // Update cart count in header
    }

    // Function to add an item to the cart
    function addToCart(productId, name, price, quantity = 1) {
        const existingItemIndex = cart.findIndex(item => item.id === productId);

        if (existingItemIndex > -1) {
            cart[existingItemIndex].quantity += quantity;
        } else {
            cart.push({ id: productId, name, price, quantity });
        }
        updateCart(cart);
        showMessage(`${name} added to cart! Quantity: ${cart.find(item => item.id === productId).quantity}`);
    }

    // Function to remove an item from the cart
    function removeFromCart(productId) {
        const initialLength = cart.length;
        const newCart = cart.filter(item => item.id !== productId);
        if (newCart.length < initialLength) {
            updateCart(newCart);
            showMessage('Item removed from cart.');
        }
    }

    // Function to update item quantity in cart
    function updateCartItemQuantity(productId, newQuantity) {
        const item = cart.find(item => item.id === productId);
        if (item) {
            item.quantity = Math.max(0, newQuantity); // Ensure quantity is not negative
            if (item.quantity === 0) {
                removeFromCart(productId); // Remove if quantity becomes 0
            } else {
                updateCart(cart);
            }
        }
    }

    // Function to calculate total cart value
    function calculateCartTotal() {
        let subtotal = 0;
        cart.forEach(item => {
            subtotal += item.price * item.quantity;
        });
        return subtotal;
    }

    // --- Product Page Logic (products.html) ---
    const products = [
        { id: 'prod001', name: 'Polish Sauerkraut (Canned)', description: 'Authentic fermented cabbage, perfect for bigos or as a side.', price: 4.99, origin: 'Polish', type: 'Preserves', imageUrl: 'https://placehold.co/300x200/a0d9b4/000000?text=Sauerkraut' },
        { id: 'prod002', name: 'Ukrainian Buckwheat Groats', description: 'Hearty and nutritious, a staple in Eastern European cuisine.', price: 3.49, origin: 'Ukrainian', type: 'Dry Goods', imageUrl: 'https://placehold.co/300x200/a0d9b4/000000?text=Buckwheat' },
        { id: 'prod003', name: 'Balkan Ajvar (Mild)', description: 'Roasted red pepper and eggplant spread, great with bread or grilled meats.', price: 6.79, origin: 'Balkan', type: 'Preserves', imageUrl: 'https://placehold.co/300x200/a0d9b4/000000?text=Ajvar' },
        { id: 'prod004', name: 'Russian Black Bread Mix', description: 'Easy-to-use mix for traditional dense and flavorful rye bread.', price: 5.29, origin: 'Russian', type: 'Baking Ingredients', imageUrl: 'https://placehold.co/300x200/a0d9b4/000000?text=Black+Bread' },
        { id: 'prod005', name: 'Hungarian Paprika (Sweet)', description: 'Premium quality sweet paprika, essential for goulash and other dishes.', price: 7.99, origin: 'Hungarian', type: 'Spices', imageUrl: 'https://placehold.co/300x200/a0d9b4/000000?text=Paprika' },
        { id: 'prod006', name: 'Baltic Sprats in Oil', description: 'Small smoked fish, a popular snack or appetizer.', price: 3.89, origin: 'Baltic', type: 'Canned Goods', imageUrl: 'https://placehold.co/300x200/a0d9b4/000000?text=Sprats' },
        { id: 'prod007', name: 'Eastern European Herbal Tea', description: 'Soothing blend of traditional herbs for a calming drink.', price: 4.50, origin: 'General Eastern Europe', type: 'Beverages', imageUrl: 'https://placehold.co/300x200/a0d9b4/000000?text=Herbal+Tea' },
        { id: 'prod008', name: 'Rye Flour (1kg)', description: 'High-quality rye flour for authentic Eastern European baking.', price: 3.99, origin: 'General Eastern Europe', type: 'Baking Ingredients', imageUrl: 'https://placehold.co/300x200/a0d9b4/000000?text=Rye+Flour' },
        { id: 'prod009', name: 'Pickled Cucumbers (Jar)', description: 'Crispy and tangy, a classic Eastern European pickle.', price: 5.49, origin: 'General Eastern Europe', type: 'Preserves', imageUrl: 'https://placehold.co/300x200/a0d9b4/000000?text=Pickles' },
        { id: 'prod010', name: 'Plum Butter (Powidl)', description: 'Rich and thick plum spread, great for pastries or toast.', price: 6.29, origin: 'General Eastern Europe', type: 'Preserves', imageUrl: 'https://placehold.co/300x200/a0d9b4/000000?text=Plum+Butter' },
        { id: 'prod011', name: 'Eastern European Toothpaste', description: 'Herbal toothpaste with traditional ingredients for oral care.', price: 3.50, origin: 'General Eastern Europe', type: 'Personal Care', imageUrl: 'https://placehold.co/300x200/a0d9b4/000000?text=Toothpaste' },
        { id: 'prod012', name: 'Rose Water Facial Toner', description: 'Gentle and refreshing toner, popular in Eastern European beauty routines.', price: 8.99, origin: 'Balkan', type: 'Personal Care', imageUrl: 'https://placehold.co/300x200/a0d9b4/000000?text=Rose+Water' },
        { id: 'prod013', name: 'Pierogi Meal Kit', description: 'Everything you need to make traditional potato and cheese pierogi at home. (One-time purchase)', price: 18.99, origin: 'Polish', type: 'Meal Kit', imageUrl: 'https://placehold.co/300x200/a0d9b4/000000?text=Pierogi+Kit' },
        { id: 'prod014', name: 'Borscht Meal Kit', description: 'Ingredients for a classic Ukrainian borscht, serves 4. (One-time purchase)', price: 16.50, origin: 'Ukrainian', type: 'Meal Kit', imageUrl: 'https://placehold.co/300x200/a0d9b4/000000?text=Borscht+Kit' },
    ];

    function renderProducts(filteredProducts = products) {
        const productGrid = document.getElementById('product-grid');
        if (!productGrid) return; // Only run if on products.html

        productGrid.innerHTML = ''; // Clear existing products

        filteredProducts.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <img src="${product.imageUrl}" alt="${product.name}" onerror="this.onerror=null;this.src='https://placehold.co/300x200/cccccc/333333?text=No+Image';">
                <div class="product-card-content">
                    <h3>${product.name}</h3>
                    <p>${product.description}</p>
                    <p class="price">$${product.price.toFixed(2)}</p>
                    <div class="quantity-control">
                        <button class="decrement-qty" data-product-id="${product.id}">-</button>
                        <input type="number" class="product-qty-input" value="0" min="0" data-product-id="${product.id}">
                        <button class="increment-qty" data-product-id="${product.id}">+</button>
                    </div>
                    <button class="add-to-cart-btn" data-product-id="${product.id}" data-product-name="${product.name}" data-product-price="${product.price}">Add to Cart</button>
                    <span class="stock-status in-stock">In Stock</span>
                </div>
            `;
            productGrid.appendChild(productCard);
        });

        // Add event listeners for quantity controls and add to cart buttons
        productGrid.querySelectorAll('.increment-qty').forEach(button => {
            button.addEventListener('click', (e) => {
                const productId = e.target.dataset.productId;
                const input = productGrid.querySelector(`.product-qty-input[data-product-id="${productId}"]`);
                input.value = parseInt(input.value) + 1;
            });
        });

        productGrid.querySelectorAll('.decrement-qty').forEach(button => {
            button.addEventListener('click', (e) => {
                const productId = e.target.dataset.productId;
                const input = productGrid.querySelector(`.product-qty-input[data-product-id="${productId}"]`);
                input.value = Math.max(0, parseInt(input.value) - 1);
            });
        });

        productGrid.querySelectorAll('.add-to-cart-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const productId = e.target.dataset.productId;
                const productName = e.target.dataset.productName;
                const productPrice = parseFloat(e.target.dataset.productPrice);
                const input = productGrid.querySelector(`.product-qty-input[data-product-id="${productId}"]`);
                const quantity = parseInt(input.value);

                if (quantity > 0) {
                    addToCart(productId, productName, productPrice, quantity);
                    input.value = 0; // Reset quantity after adding to cart
                } else {
                    showMessage('Please select a quantity greater than 0.', 'error');
                }
            });
        });

        // Load quantities from cart into product inputs
        cart.forEach(cartItem => {
            const input = productGrid.querySelector(`.product-qty-input[data-product-id="${cartItem.id}"]`);
            if (input) {
                input.value = cartItem.quantity;
            }
        });
    }

    // Filter products based on selected criteria
    function applyFilters() {
        const countryFilter = document.getElementById('country-filter');
        const typeFilter = document.getElementById('type-filter');

        if (!countryFilter || !typeFilter) return; // Ensure filters exist

        const selectedCountry = countryFilter.value;
        const selectedType = typeFilter.value;

        let filtered = products;

        if (selectedCountry !== 'all') {
            filtered = filtered.filter(p => p.origin === selectedCountry);
        }
        if (selectedType !== 'all') {
            filtered = filtered.filter(p => p.type === selectedType);
        }
        renderProducts(filtered);
    }

    // Populate filter options dynamically
    function populateFilters() {
        const countryFilter = document.getElementById('country-filter');
        const typeFilter = document.getElementById('type-filter');

        if (!countryFilter || !typeFilter) return;

        const countries = [...new Set(products.map(p => p.origin))].sort();
        const types = [...new Set(products.map(p => p.type))].sort();

        countries.forEach(country => {
            const option = document.createElement('option');
            option.value = country;
            option.textContent = country;
            countryFilter.appendChild(option);
        });

        types.forEach(type => {
            const option = document.createElement('option');
            option.value = type;
            option.textContent = type;
            typeFilter.appendChild(option);
        });

        countryFilter.addEventListener('change', applyFilters);
        typeFilter.addEventListener('change', applyFilters);
    }

    // --- Shopping Cart / Checkout Page Logic (cart.html) ---
    function renderCart() {
        const cartItemsContainer = document.getElementById('cart-items');
        const cartSubtotalSpan = document.getElementById('cart-subtotal');
        const cartTotalSpan = document.getElementById('cart-total');
        const deliveryAddressFields = document.getElementById('delivery-address-fields');
        const homeDeliveryRadio = document.getElementById('home-delivery-radio');
        const curbsidePickupRadio = document.getElementById('curbside-pickup-radio');
        const couponCodeInput = document.getElementById('coupon-code');
        const applyCouponBtn = document.getElementById('apply-coupon-btn');
        const currentUserIdDisplay = document.getElementById('current-user-id');


        if (!cartItemsContainer) return; // Only run if on cart.html

        cartItemsContainer.innerHTML = ''; // Clear existing items

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<tr><td colspan="5" class="text-center py-4 text-gray-500">Your cart is empty.</td></tr>';
            cartSubtotalSpan.textContent = '$0.00';
            cartTotalSpan.textContent = '$0.00';
            return;
        }

        cart.forEach(item => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td class="item-name">${item.name}</td>
                <td>
                    <div class="quantity-control flex items-center">
                        <button class="decrement-cart-qty" data-product-id="${item.id}">-</button>
                        <input type="number" value="${item.quantity}" min="1" class="w-16 text-center border rounded-md py-1 px-2 mx-1" data-product-id="${item.id}">
                        <button class="increment-cart-qty" data-product-id="${item.id}">+</button>
                    </div>
                </td>
                <td>$${item.price.toFixed(2)}</td>
                <td>$${(item.price * item.quantity).toFixed(2)}</td>
                <td><button class="remove-item-btn" data-product-id="${item.id}">Remove</button></td>
            `;
            cartItemsContainer.appendChild(row);
        });

        // Add event listeners for cart quantity controls and remove buttons
        cartItemsContainer.querySelectorAll('.increment-cart-qty').forEach(button => {
            button.addEventListener('click', (e) => {
                const productId = e.target.dataset.productId;
                const input = cartItemsContainer.querySelector(`input[data-product-id="${productId}"]`);
                updateCartItemQuantity(productId, parseInt(input.value) + 1);
            });
        });

        cartItemsContainer.querySelectorAll('.decrement-cart-qty').forEach(button => {
            button.addEventListener('click', (e) => {
                const productId = e.target.dataset.productId;
                const input = cartItemsContainer.querySelector(`input[data-product-id="${productId}"]`);
                updateCartItemQuantity(productId, parseInt(input.value) - 1);
            });
        });

        cartItemsContainer.querySelectorAll('.remove-item-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const productId = e.target.dataset.productId;
                removeFromCart(productId);
            });
        });

        // Update totals
        let subtotal = calculateCartTotal();
        let total = subtotal; // Placeholder for total, can include tax/shipping later

        // Coupon application
        const appliedCoupon = getLocalStorageData(`bellsmrkt_coupon_${currentUserId}`, { code: '', discount: 0 });
        if (appliedCoupon.code === 'EASTERN10' && appliedCoupon.discount > 0) {
            total = subtotal * (1 - appliedCoupon.discount);
            couponCodeInput.value = appliedCoupon.code;
            showMessage(`Coupon '${appliedCoupon.code}' applied!`, 'success');
        }

        cartSubtotalSpan.textContent = `$${subtotal.toFixed(2)}`;
        cartTotalSpan.textContent = `$${total.toFixed(2)}`;

        // Delivery options visibility
        if (homeDeliveryRadio) {
            homeDeliveryRadio.addEventListener('change', () => {
                deliveryAddressFields.classList.remove('hidden');
            });
        }
        if (curbsidePickupRadio) {
            curbsidePickupRadio.addEventListener('change', () => {
                deliveryAddressFields.classList.add('hidden');
            });
        }

        // Coupon apply button logic
        if (applyCouponBtn) {
            applyCouponBtn.addEventListener('click', () => {
                const couponCode = couponCodeInput.value.trim().toUpperCase();
                if (couponCode === 'EASTERN10') {
                    setLocalStorageData(`bellsmrkt_coupon_${currentUserId}`, { code: 'EASTERN10', discount: 0.10 });
                    renderCart(); // Re-render to apply discount
                    showMessage('Coupon EASTERN10 applied successfully!', 'success');
                } else {
                    setLocalStorageData(`bellsmrkt_coupon_${currentUserId}`, { code: '', discount: 0 }); // Clear invalid coupon
                    renderCart(); // Re-render to remove any old discount
                    showMessage('Invalid coupon code.', 'error');
                }
            });
        }

        // Display User ID
        if (currentUserIdDisplay) {
            currentUserIdDisplay.textContent = `User ID: ${currentUserId}`;
        }
    }

    // Handle "Proceed to Payment"
    const proceedToPaymentBtn = document.getElementById('proceed-to-payment-btn');
    if (proceedToPaymentBtn) {
        proceedToPaymentBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                showMessage('Your cart is empty. Please add items before proceeding.', 'error');
                return;
            }

            const deliveryOption = document.querySelector('input[name="delivery-option"]:checked');
            if (!deliveryOption) {
                showMessage('Please select a delivery option.', 'error');
                return;
            }

            if (deliveryOption.value === 'home-delivery') {
                const address1 = document.getElementById('delivery-address1').value.trim();
                const city = document.getElementById('delivery-city').value.trim();
                const zip = document.getElementById('delivery-zip').value.trim();
                if (!address1 || !city || !zip) {
                    showMessage('Please fill in all delivery address fields.', 'error');
                    return;
                }
            }

            const deliveryDate = document.getElementById('delivery-date').value;
            if (!deliveryDate) {
                showMessage('Please select a desired delivery date.', 'error');
                return;
            }

            // Simulate payment success
            showMessage('Order placed successfully! (Payment simulation complete)', 'success');
            // Clear cart after successful order (MVP simulation)
            updateCart([]);
            // Optionally redirect to a confirmation page
            // window.location.href = 'order-confirmation.html';
        });
    }

    // --- Saved Shopping List Logic (products.html and account.html) ---
    function saveCurrentList() {
        const listName = prompt('Enter a name for your shopping list:');
        if (listName) {
            const currentSelections = [];
            document.querySelectorAll('.product-qty-input').forEach(input => {
                const qty = parseInt(input.value);
                if (qty > 0) {
                    const productId = input.dataset.productId;
                    const product = products.find(p => p.id === productId);
                    if (product) {
                        currentSelections.push({
                            id: productId,
                            name: product.name,
                            quantity: qty
                        });
                    }
                }
            });

            if (currentSelections.length > 0) {
                const savedLists = getLocalStorageData(`bellsmrkt_saved_lists_${currentUserId}`, {});
                savedLists[listName] = currentSelections;
                setLocalStorageData(`bellsmrkt_saved_lists_${currentUserId}`, savedLists);
                showMessage(`Shopping list "${listName}" saved!`);
                renderSavedLists(); // Update account page if active
            } else {
                showMessage('No items selected to save in the list.', 'error');
            }
        }
    }

    function loadSavedList(listName) {
        const savedLists = getLocalStorageData(`bellsmrkt_saved_lists_${currentUserId}`, {});
        const listToLoad = savedLists[listName];

        if (listToLoad) {
            // Clear current selections on product page first
            document.querySelectorAll('.product-qty-input').forEach(input => {
                input.value = 0;
            });

            listToLoad.forEach(item => {
                const input = document.querySelector(`.product-qty-input[data-product-id="${item.id}"]`);
                if (input) {
                    input.value = item.quantity;
                }
            });
            showMessage(`Shopping list "${listName}" loaded to product selections.`);
        } else {
            showMessage('Saved list not found.', 'error');
        }
    }

    // --- User Account / Basic Dashboard Logic (account.html) ---
    function renderSavedLists() {
        const savedListsContainer = document.getElementById('saved-shopping-lists');
        if (!savedListsContainer) return; // Only run if on account.html

        savedListsContainer.innerHTML = ''; // Clear existing lists
        const savedLists = getLocalStorageData(`bellsmrkt_saved_lists_${currentUserId}`, {});
        const listNames = Object.keys(savedLists);

        if (listNames.length === 0) {
            savedListsContainer.innerHTML = '<p class="text-gray-500">No saved shopping lists found.</p>';
            return;
        }

        listNames.forEach(listName => {
            const listItem = document.createElement('div');
            listItem.className = 'saved-list-item';
            listItem.innerHTML = `
                <span>${listName} (${savedLists[listName].length} items)</span>
                <div>
                    <button class="load-list-btn" data-list-name="${listName}">Load</button>
                    <button class="delete-list-btn bg-red-500 hover:bg-red-600 ml-2" data-list-name="${listName}">Delete</button>
                </div>
            `;
            savedListsContainer.appendChild(listItem);
        });

        savedListsContainer.querySelectorAll('.load-list-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const listName = e.target.dataset.listName;
                // Redirect to products page and then load the list
                window.location.href = `products.html#loadList=${encodeURIComponent(listName)}`;
            });
        });

        savedListsContainer.querySelectorAll('.delete-list-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const listName = e.target.dataset.listName;
                if (confirm(`Are you sure you want to delete "${listName}"?`)) { // Using confirm for MVP, replace with custom modal
                    const savedLists = getLocalStorageData(`bellsmrkt_saved_lists_${currentUserId}`, {});
                    delete savedLists[listName];
                    setLocalStorageData(`bellsmrkt_saved_lists_${currentUserId}`, savedLists);
                    showMessage(`Shopping list "${listName}" deleted.`);
                    renderSavedLists();
                }
            });
        });
    }

    // Simulate order history (hardcoded for MVP)
    function renderOrderHistory() {
        const orderHistoryContainer = document.getElementById('order-history');
        if (!orderHistoryContainer) return; // Only run if on account.html

        // In a real app, this would be fetched from a backend
        const simulatedOrders = [
            { id: 'ORD001', date: '2024-07-20', total: 25.50, items: ['Polish Sauerkraut', 'Ukrainian Buckwheat'] },
            { id: 'ORD002', date: '2024-06-15', total: 42.10, items: ['Hungarian Paprika', 'Balkan Ajvar', 'Rye Flour'] },
        ];

        if (simulatedOrders.length === 0) {
            orderHistoryContainer.innerHTML = '<p class="text-gray-500">No past orders found.</p>';
            return;
        }

        simulatedOrders.forEach(order => {
            const orderItem = document.createElement('div');
            orderItem.className = 'order-history-item';
            orderItem.innerHTML = `
                <h3>Order #${order.id}</h3>
                <p>Date: ${order.date}</p>
                <p>Total: $${order.total.toFixed(2)}</p>
                <p>Items: ${order.items.join(', ')}</p>
            `;
            orderHistoryContainer.appendChild(orderItem);
        });
    }

    // --- User Login/Registration (account.html) ---
    let currentUser = getLocalStorageData(`bellsmrkt_user_${currentUserId}`, { username: null, loggedIn: false });

    function renderAuthSection() {
        const authSection = document.getElementById('auth-section');
        const loggedInSection = document.getElementById('logged-in-section');
        const usernameDisplay = document.getElementById('logged-in-username');
        const currentUserIdDisplay = document.getElementById('current-user-id');

        if (!authSection || !loggedInSection) return;

        if (currentUser.loggedIn && currentUser.username) {
            authSection.classList.add('hidden');
            loggedInSection.classList.remove('hidden');
            usernameDisplay.textContent = currentUser.username;
            currentUserIdDisplay.textContent = `User ID: ${currentUserId}`; // Display user ID
        } else {
            authSection.classList.remove('hidden');
            loggedInSection.classList.add('hidden');
        }
    }

    function handleLogin(event) {
        event.preventDefault();
        const usernameInput = document.getElementById('login-username').value;
        const passwordInput = document.getElementById('login-password').value;

        // Simple MVP login: any non-empty username/password works
        if (usernameInput && passwordInput) {
            currentUser = { username: usernameInput, loggedIn: true };
            setLocalStorageData(`bellsmrkt_user_${currentUserId}`, currentUser);
            showMessage(`Welcome, ${usernameInput}!`);
            renderAuthSection();
            renderAccountSettings(); // Re-render account settings with logged-in user
        } else {
            showMessage('Please enter both username and password.', 'error');
        }
    }

    function handleLogout() {
        currentUser = { username: null, loggedIn: false };
        setLocalStorageData(`bellsmrkt_user_${currentUserId}`, currentUser);
        showMessage('You have been logged out.');
        renderAuthSection();
    }

    function renderAccountSettings() {
        const accountSettingsForm = document.getElementById('account-settings-form');
        if (!accountSettingsForm) return;

        const nameInput = document.getElementById('account-name');
        const emailInput = document.getElementById('account-email');

        const userProfile = getLocalStorageData(`bellsmrkt_profile_${currentUserId}`, { name: '', email: '' });
        nameInput.value = userProfile.name;
        emailInput.value = userProfile.email;

        accountSettingsForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const newName = nameInput.value.trim();
            const newEmail = emailInput.value.trim();
            setLocalStorageData(`bellsmrkt_profile_${currentUserId}`, { name: newName, email: newEmail });
            showMessage('Account settings saved!');
        });
    }

    // --- Message Box Utility ---
    function showMessage(message, type = 'info') {
        const messageBox = document.getElementById('message-box');
        const messageText = document.getElementById('message-text');
        if (!messageBox || !messageText) return;

        messageText.textContent = message;
        messageBox.className = `message-box fixed bottom-4 right-4 p-4 rounded-lg shadow-lg transition-transform duration-300 ease-out transform translate-y-full opacity-0 z-50`;

        if (type === 'success') {
            messageBox.classList.add('bg-green-500', 'text-white');
        } else if (type === 'error') {
            messageBox.classList.add('bg-red-500', 'text-white');
        } else { // info
            messageBox.classList.add('bg-blue-500', 'text-white');
        }

        // Animate in
        setTimeout(() => {
            messageBox.classList.remove('translate-y-full', 'opacity-0');
            messageBox.classList.add('translate-y-0', 'opacity-100');
        }, 100);

        // Animate out after 3 seconds
        setTimeout(() => {
            messageBox.classList.remove('translate-y-0', 'opacity-100');
            messageBox.classList.add('translate-y-full', 'opacity-0');
        }, 3000);
    }

    // Append message box to body if not already present
    function createMessageBox() {
        if (!document.getElementById('message-box')) {
            const messageBoxHTML = `
                <div id="message-box" class="message-box fixed bottom-4 right-4 p-4 rounded-lg shadow-lg transition-transform duration-300 ease-out transform translate-y-full opacity-0 z-50">
                    <span id="message-text"></span>
                </div>
            `;
            document.body.insertAdjacentHTML('beforeend', messageBoxHTML);
        }
    }

    // --- Cart Icon Count Update ---
    function updateCartIconCount() {
        const cartCountElement = document.getElementById('cart-count');
        if (cartCountElement) {
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            cartCountElement.textContent = totalItems;
            if (totalItems > 0) {
                cartCountElement.classList.remove('hidden');
            } else {
                cartCountElement.classList.add('hidden');
            }
        }
    }


    // --- Initialization based on current page ---
    createMessageBox(); // Create message box on every page load

    // Add a span for cart count in the header navigation
    const cartNavLink = document.querySelector('header nav ul li a[href="cart.html"]');
    if (cartNavLink && !document.getElementById('cart-count')) {
        const cartCountSpan = document.createElement('span');
        cartCountSpan.id = 'cart-count';
        cartCountSpan.className = 'ml-1 px-2 py-1 text-xs font-bold bg-red-500 text-white rounded-full hidden';
        cartNavLink.appendChild(cartCountSpan);
    }
    updateCartIconCount(); // Initial update of cart count

    if (document.body.classList.contains('products-page')) {
        populateFilters();
        renderProducts();

        const saveListBtn = document.getElementById('save-list-btn');
        if (saveListBtn) {
            saveListBtn.addEventListener('click', saveCurrentList);
        }

        const loadListBtn = document.getElementById('load-list-btn');
        if (loadListBtn) {
            loadListBtn.addEventListener('click', () => {
                const savedLists = getLocalStorageData(`bellsmrkt_saved_lists_${currentUserId}`, {});
                const listNames = Object.keys(savedLists);
                if (listNames.length > 0) {
                    const selectedList = prompt('Enter the name of the list to load:\n' + listNames.join('\n'));
                    if (selectedList) {
                        loadSavedList(selectedList);
                    }
                } else {
                    showMessage('No saved lists found.', 'info');
                }
            });
        }

        // Check for #loadList hash in URL for redirection from account page
        const hash = window.location.hash;
        if (hash.startsWith('#loadList=')) {
            const listName = decodeURIComponent(hash.substring('#loadList='.length));
            loadSavedList(listName);
            // Clear hash to prevent re-loading on refresh
            window.history.replaceState(null, null, window.location.pathname);
        }

    } else if (document.body.classList.contains('cart-page')) {
        renderCart();
    } else if (document.body.classList.contains('account-page')) {
        renderAuthSection();
        renderOrderHistory();
        renderSavedLists();
        renderAccountSettings();

        const loginForm = document.getElementById('login-form');
        if (loginForm) {
            loginForm.addEventListener('submit', handleLogin);
        }

        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', handleLogout);
        }
    }
});