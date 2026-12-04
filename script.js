// Website Search Function

function searchWebsite() {

    let input = document.getElementById("searchInput").value.toLowerCase();

    let resources = document.querySelectorAll(".resource");

    resources.forEach(function(resource) {

        let content = resource.textContent.toLowerCase();

        if (content.includes(input)) {

            resource.style.display = "block";

        } else {

            resource.style.display = "none";

        }

    });

}


// Contact Form Demonstration

document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Thank you for contacting BIM 1.0!");

});