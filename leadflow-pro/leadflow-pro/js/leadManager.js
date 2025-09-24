/**
 * @file This file contains the JavaScript logic for managing individual leads,
 * including displaying details and handling updates and activities.
 */

/**
 * Loads and displays the details for a specific lead.
 * In a real application, this function would take a lead ID as a parameter,
 * fetch the data from a backend, and then populate the HTML elements.
 * This placeholder function uses hardcoded data to demonstrate functionality.
 *
 * @param {number} leadId The ID of the lead to load.
 */
function loadLeadDetails(leadId) {
    console.log(`Loading details for lead ID: ${leadId}`);

    // Simulate fetching lead data from a database
    const leadData = {
        name: "John Smith",
        email: "john@email.com",
        phone: "+91 9876543210",
        location: "Mumbai, Maharashtra",
        source: "Facebook Ad Campaign",
        interest: "SUV, Budget: 15-20L",
        assignedTo: "Sarah Johnson",
        lastContact: "Not contacted yet",
        preferredCarType: "SUV",
        budgetRange: "₹15,00,000 - ₹20,00,000",
        preferredContact: "Phone Call",
        timeline: "Within 2 weeks",
        status: "New",
        priority: "High",
        notes: "Customer is very interested and has a clear budget.",
        activityLog: [
            { timestamp: "2 hours ago", type: "Lead Created", notes: "Lead generated from Facebook ad campaign" },
            { timestamp: "2 hours ago", type: "Auto-Assignment", notes: "Assigned to Sarah Johnson based on location and expertise" },
            { timestamp: "2 hours ago", type: "Priority Set", notes: "Priority set to High based on budget and timeline" }
        ]
    };

    // Populate the Lead Details screen with the fetched data
    document.querySelector('#details .lead-header h2').textContent = `Lead Details - ${leadData.name}`;
    document.querySelector('#details .status-badge').textContent = `${leadData.status} Lead`;
    document.querySelector('#details .priority-badge').textContent = `${leadData.priority} Priority`;

    // Populate contact information
    document.querySelector('#details .info-item:nth-child(1) span:last-child').textContent = leadData.name;
    document.querySelector('#details .info-item:nth-child(2) span:last-child').textContent = leadData.email;
    document.querySelector('#details .info-item:nth-child(3) span:last-child').textContent = leadData.phone;
    document.querySelector('#details .info-item:nth-child(4) span:last-child').textContent = leadData.location;
    
    // You would continue populating all the other fields here...
    
    // Clear and populate the activity log
    const activityLog = document.querySelector('.activity-log');
    activityLog.innerHTML = '';
    leadData.activityLog.forEach(activity => {
        const activityItem = document.createElement('div');
        activityItem.classList.add('activity-item');
        activityItem.innerHTML = `
            <div><strong>${activity.type}</strong></div>
            <div class="activity-time">${activity.timestamp}</div>
            <div>${activity.notes}</div>
        `;
        activityLog.appendChild(activityItem);
    });
}

/**
 * Handles the form submission on the Lead Management screen.
 * This function would collect all the form data and send it to a backend
 * API to update the lead's information.
 */
function updateLead() {
    console.log("Updating lead information...");
    const status = document.querySelector('#management select:nth-child(1)').value;
    const priority = document.querySelector('#management select:nth-child(2)').value;
    const assignedRep = document.querySelector('#management select:nth-child(3)').value;
    const notes = document.querySelector('#management textarea').value;

    // In a real app, this data would be sent to a server via an API call
    console.log("Form Data Submitted:");
    console.log({ status, priority, assignedRep, notes });

    alert("Lead information updated successfully!");
}

// In a real application, you would attach these functions to specific
// events, like a button click or a navigation event.
// For demonstration, these can be called manually.
// For example:
// loadLeadDetails(123);
// document.querySelector('.btn-primary.save-changes').addEventListener('click', updateLead);
