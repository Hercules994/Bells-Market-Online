// --- Global Utility Functions ---

/**
 * Displays a custom modal message to the user.
 * Replaces browser's alert() for better UI control.
 * @param {string} message - The message to display.
 * @param {string} [title="Notification"] - The title of the modal.
 * @param {function} [onCloseCallback=null] - Callback function to execute when the modal is closed.
 */
function showModal(message, title = "Notification", onCloseCallback = null) {
    let modalOverlay = document.getElementById('customModalOverlay');
    if (!modalOverlay) {
        // Create modal elements if they don't exist
        modalOverlay = document.createElement('div');
        modalOverlay.id = 'customModalOverlay';
        modalOverlay.classList.add('modal-overlay');
        modalOverlay.innerHTML = `
            <div class="modal-content">
                <h3 id="modalTitle"></h3>
                <p id="modalMessage"></p>
                <button id="modalCloseButton">OK</button>
            </div>
        `;
        document.body.appendChild(modalOverlay);
    }

    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalMessage').textContent = message;

    const closeButton = document.getElementById('modalCloseButton');
    // Remove any existing event listener to prevent multiple calls
    closeButton.onclick = null;
    closeButton.onclick = () => {
        modalOverlay.classList.remove('visible');
        if (onCloseCallback && typeof onCloseCallback === 'function') {
            onCloseCallback();
        }
    };

    modalOverlay.classList.add('visible');
}

/**
 * Manages Local Storage operations.
 */
const LocalStorageManager = {
    /**
     * Saves data to Local Storage.
     * @param {string} key - The key under which to store the data.
     * @param {any} data - The data to store. Will be JSON stringified.
     */
    saveData: function(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
            console.log(`Data saved to Local Storage under key: ${key}`);
        } catch (e) {
            console.error(`Error saving data to Local Storage for key "${key}":`, e);
            showModal("Could not save data. Your browser's storage might be full or disabled.", "Storage Error");
        }
    },

    /**
     * Retrieves data from Local Storage.
     * @param {string} key - The key from which to retrieve the data.
     * @param {any} [defaultValue=null] - Default value to return if key not found or error occurs.
     * @returns {any} The parsed data or defaultValue.
     */
    getData: function(key, defaultValue = null) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : defaultValue;
        } catch (e) {
            console.error(`Error retrieving data from Local Storage for key "${key}":`, e);
            return defaultValue;
        }
    },

    /**
     * Removes data from Local Storage.
     * @param {string} key - The key of the data to remove.
     */
    removeData: function(key) {
        try {
            localStorage.removeItem(key);
            console.log(`Data removed from Local Storage under key: ${key}`);
        } catch (e) {
            console.error(`Error removing data from Local Storage for key "${key}":`, e);
            showModal("Could not remove data from storage.", "Storage Error");
        }
    },

    /**
     * Clears all data from Local Storage (use with caution).
     */
    clearAll: function() {
        try {
            localStorage.clear();
            console.log("All Local Storage data cleared.");
        } catch (e) {
            console.error("Error clearing all Local Storage data:", e);
            showModal("Could not clear all data from storage.", "Storage Error");
        }
    }
};


// --- Homepage Specific Logic (if any) ---
document.addEventListener('DOMContentLoaded', () => {
    // Example of using the modal on the homepage if needed
    // For MVP, the homepage is mostly static.
    // We can use this for a welcome message or initial setup if desired.

    // Example: Check if user has visited before (for a future welcome message)
    const hasVisited = LocalStorageManager.getData('hasVisitedBellMarket');
    if (!hasVisited) {
        // showModal("Welcome to Bell's Market Online! Find your everyday essentials delivered fast.", "Welcome!");
        LocalStorageManager.saveData('hasVisitedBellMarket', true);
    }

    // Add active class to current navigation link
    const currentPath = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.main-nav a');
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath || (currentPath === '' && link.getAttribute('href') === 'index.html')) {
            link.classList.add('active');
        }
    });
});

// Placeholder for future global initialization or shared logic
// For instance, a simple "user login" state could be managed here
// let currentUser = LocalStorageManager.getData('loggedInUser');
// if (currentUser) {
//     console.log(`User ${currentUser.username} is logged in.`);
//     // Update UI elements for logged-in state if needed
// }

