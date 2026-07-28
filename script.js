document.getElementById("visitorForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    const data = {
        name: document.getElementById("name").value,
        phone: document.getElementById("phone").value,
        email: document.getElementById("email").value,
        purpose: document.getElementById("purpose").value,
        dateTime: document.getElementById("dateTime").value
    };

    try {
        const response = await fetch("https://kapilpatil.app.n8n.cloud/webhook-test/regestration ", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        if (response.ok) {
            document.getElementById("message").innerHTML =
                "✅ Registration Successful!";
            document.getElementById("visitorForm").reset();
        } else {
            document.getElementById("message").innerHTML =
                "❌ Registration Failed!";
        }

    } catch (error) {
        console.error(error);
        document.getElementById("message").innerHTML =
            "❌ Error connecting to n8n!";
    }
});