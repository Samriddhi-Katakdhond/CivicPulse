//Select Issue Form

let issueForm = document.getElementById("issue-form");


//Select Input Fields

let issueTitle = document.getElementById("issue-title");
let issueCategory = document.getElementById("issue-category");
let issueDescription = document.getElementById("issue-description");
let issueLocation = document.getElementById("issue-location");

console.log(issueForm);
console.log(issueTitle);
console.log(issueCategory);
console.log(issueDescription);
console.log(issueLocation);


//Select Form Message
let formMessage = document.getElementById("form-message");


//Select Reported Issue Container

let issueList = document.getElementById("issues-list");


//Select Status Filter

let statusFilter = document.getElementById("status-filter");
//Get saved Issues from Local Storage

//let issues = JSON.parse(localStorage.getItem("issues")) || [];


//Get saved Issues from Local Storage

let issues = [];

try {

    let savedIssues = JSON.parse(localStorage.getItem("issues"));

    if (Array.isArray(savedIssues)) {
        issues = savedIssues;
    }

}
catch (error) {

    console.error("Unable to load saved issues:", error);

    issues = [];

}


// Function to Save Issues in Local Storage

function saveIssues() {

    try {
        localStorage.setItem("issues", JSON.stringify(issues));
        return true;
    }
    catch (error) {
        console.error("Unable to save issues:", error);
        return false;
    }

}


/*//Function to Display Issues

function displayIssues() {
    
    issueList.innerHTML = "";


    issues.forEach(function(issue, index) {

        let issueCard = document.createElement("div");
        issueCard.classList.add("issue-card");


        issueCard.innerHTML = `
            <h3>${issue.title}</h3>
            <p>Category: ${issue.category}</p>
            <p>${issue.description}</p>
            <p>Location: ${issue.location}</p>
            <p>Status: <span class="status">${issue.status}</span></p>
            <button type="button" class="update-status-btn">Update Status</button>
            <button type="button" class="delete-btn">Delete</button>
        `;


        //Update Issue Status
        let updateStatusButton = issueCard.querySelector(".update-status-btn");

        updateStatusButton.addEventListener("click", function() {

            if (issue.status === "Pending") {
                issue.status = "In Progress";
            }
            else if (issue.status === "In Progress") {
                issue.status = "Resolved";
            }
            else {
                issue.status = "Pending";
            }

            localStorage.setItem("issues", JSON.stringify(issues));

            displayIssues();

        });

        //Pending → In Progress → Resolved → Pending
        

        //Delete Issue

        let deleteButton = issueCard.querySelector(".delete-btn");

        deleteButton.addEventListener("click", function() {

            console.log("Delete button clicked!");

            issues.splice(index, 1);

            console.log("Updated issues:", issues);

            localStorage.setItem("issues", JSON.stringify(issues));

            displayIssues();

        });
        
        issueList.appendChild(issueCard);

    });

}*/


//Function to Display Issues
function displayIssues() {

    issueList.innerHTML = "";

    issues.forEach(function(issue, index) {

        //Filter Issues by Status

        let selectedStatus = statusFilter.value;

        if(selectedStatus !== "All" && issue.status !== selectedStatus) {
            return;
        }

        let issueCard = document.createElement("div");
        issueCard.classList.add("issue-card");


        //Create Issue Title
        let title = document.createElement("h3");
        title.textContent = issue.title;


        //Create Category
        let category = document.createElement("p");
        category.textContent = "Category: " + issue.category;


        //Create Description
        let description = document.createElement("p");
        description.textContent = issue.description;


        //Create Location
        let location = document.createElement("p");
        location.textContent = "Location: " + issue.location;


        //Create Status
        let statusLine = document.createElement("p");
        statusLine.textContent = "Status: ";

        let status = document.createElement("span");
        status.classList.add("status");

        status.classList.add(issue.status.toLowerCase().replace(" ", "-"));
        
        status.textContent = issue.status;

        statusLine.appendChild(status);


        //Create Update Status Button
        let updateStatusButton = document.createElement("button");
        updateStatusButton.type = "button";
        updateStatusButton.classList.add("update-status-btn");
        updateStatusButton.textContent = "Update Status";


        //Create Delete Button
        let deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.classList.add("delete-btn");
        deleteButton.textContent = "Delete";


        //Update Issue Status
        updateStatusButton.addEventListener("click", function() {

            // Store Previous Status
            let previousStatus = issue.status;

            // Update Status
            if (issue.status === "Pending") {
                issue.status = "In Progress";
            }
            else if (issue.status === "In Progress") {
                issue.status = "Resolved";
            }
            else {
                issue.status = "Pending";
            }

            // Save Updated Status
            if (saveIssues()) {
                displayIssues();
            }
            else {
                issue.status = previousStatus;
                console.error("Status could not be saved.");
            }

        });


        //Delete Issue
        deleteButton.addEventListener("click", function() {

            // Remove Issue
            let removedIssue = issues.splice(index, 1)[0];

            // Save Updated Issues
            if (saveIssues()) {
                displayIssues();
            }
            else {
                // Restore Deleted Issue
                issues.splice(index, 0, removedIssue);

                console.error("This issue could not be deleted.");
            }


        });


        //Append Elements to Issue Card
        issueCard.append(
            title,
            category,
            description,
            location,
            statusLine,
            updateStatusButton,
            deleteButton
        );

        issueList.appendChild(issueCard);

    });


}


//Handle Status Filter

    statusFilter.addEventListener("change", function() {
        displayIssues();
    });


    
//Handle Form Submission

issueForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get and Trim Form Values
    let title = issueTitle.value.trim();
    let category = issueCategory.value.trim();
    let description = issueDescription.value.trim();
    let location = issueLocation.value.trim();


    // Validate Issue Title
    if (title === "") {
        formMessage.textContent = "Please enter an issue title.";
        issueTitle.focus();
        return;
    }

    // Validate Category
    if (category === "") {
        formMessage.textContent = "Please select an issue category.";
        issueCategory.focus();
        return;
    }

    // Validate Description
    if (description === "") {
        formMessage.textContent = "Please enter an issue description.";
        issueDescription.focus();
        return;
    }

    // Validate Location
    if (location === "") {
        formMessage.textContent = "Please enter an issue location.";
        issueLocation.focus();
        return;
    }


    // Clear Previous Message
    formMessage.textContent = "";


    // Create New Issue
    let newIssue = {
        title: title,
        category: category,
        description: description,
        location: location,
        status: "Pending"
    };


    // Add New Issue
    issues.push(newIssue);


    // Save Issues
    if (saveIssues()) {

        displayIssues();
        issueForm.reset();

        formMessage.textContent = "Report submitted successfully!";

    }
    else {

        issues.pop();

        formMessage.textContent = "Unable to save your report. Please try again.";

    }

});



//Display Previously saved issues

displayIssues();



/*User submits issue
        ↓
Get form values
        ↓
Add issue to array
        ↓
Save array in Local Storage
        ↓
Display issue card
        ↓
       Delete?
       /    \
     Yes     No
      ↓       ↓
 Remove     Keep
 from array  issue
      ↓
 Update Local Storage
*/

