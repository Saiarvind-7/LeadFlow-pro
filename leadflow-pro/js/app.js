/**
 * @file This file contains the JavaScript logic for the LeadFlow Pro application.
 * It handles screen navigation and simulates real-time data updates.
 */

/**
 * Hides all screens and shows the one with the given ID.
 * It also updates the active navigation tab accordingly.
 * @param {string} screenId The ID of the screen to show.
 */
function showScreen(screenId) {
    // Hide all screens by removing the 'active' class
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => screen.classList.remove('active'));

    // Show the selected screen by adding the 'active' class
    const selectedScreen = document.getElementById(screenId);
    if (selectedScreen) {
        selectedScreen.classList.add('active');
    }

    // Update the navigation tabs to reflect the active screen
    const navTabs = document.querySelectorAll('.nav-tab');
    navTabs.forEach(tab => tab.classList.remove('active'));
    // Find the corresponding tab and set it as active.
    // We use event.target here to directly reference the clicked element.
    const clickedTab = event.target;
    if (clickedTab && clickedTab.classList.contains('nav-tab')) {
        clickedTab.classList.add('active');
    }
}

/**
 * A placeholder function to simulate real-time updates from a backend.
 * In a production environment, this would be replaced with actual API calls
 * to a database or a real-time service.
 */
function simulateRealTimeUpdates() {
    console.log('Real-time updates would be handled here');
}

// Initialize the application once the DOM is fully loaded.
document.addEventListener('DOMContentLoaded', function() {
    simulateRealTimeUpdates();
    console.log('LeadFlow Pro initialized successfully');
});
