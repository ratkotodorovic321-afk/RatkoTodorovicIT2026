
const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
        navigation.classList.toggle("active");
    });

    const navigationLinks = navigation.querySelectorAll("a");

    navigationLinks.forEach((link) => {
        link.addEventListener("click", () => {
            navigation.classList.remove("active");
        });
    });
}

const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();
        const status = document.getElementById("form-status");
        const contactEmail = "YOUR_EMAIL@example.com";

        if (contactEmail === "YOUR_EMAIL@example.com") {
            status.textContent = "The contact form has not been connected to an email address yet.";
            return;
        }

        const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
        const mailto = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        status.textContent = "Opening your email application...";
        window.location.href = mailto;
    });
}

const shareButton = document.getElementById("share-button");

if (shareButton) {
    shareButton.addEventListener("click", async () => {
        const shareData = {
            title: "Hollow Knight Website",
            text: "Discover this website about Hollow Knight, its gameplay and the world of Hallownest.",
            url: "https://ratkotodorovic321-afk.github.io/RatkoTodorovicIT2026/contact.html"
        };

        const shareStatus = document.getElementById("share-status");

        if (navigator.share) {
            try {
                await navigator.share(shareData);
                shareStatus.textContent = "Thank you for sharing!";
            } catch (error) {
                if (error.name !== "AbortError") {
                    shareStatus.textContent = "Sharing could not be completed.";
                }
            }
        } else {
            try {
                await navigator.clipboard.writeText(shareData.url);
                shareStatus.textContent = "Website link copied to clipboard!";
            } catch (error) {
                shareStatus.textContent = "Use one of the social media buttons below to share the website.";
            }
        }
    });
}
