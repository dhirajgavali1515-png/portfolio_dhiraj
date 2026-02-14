document.getElementById("contactForm")
.addEventListener("submit", async function(e) {
  e.preventDefault();

  const response = await fetch("http://localhost:5000/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      message: document.getElementById("message").value
    })
  });

  alert("Message Sent Successfully!");
});
