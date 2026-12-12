
function analyzeEmail() {

    // Get email content
    let email = document.getElementById("emailInput").value;

    // Get result section
    let result = document.getElementById("result");

    // Check empty input
    if (email.trim() === "") {
        result.innerHTML = `
            <h3>Please Enter an Email</h3>
            <p>Paste an email before clicking Analyze.</p>
        `;
        return;
    }

    // Convert email into lowercase
    let text = email.toLowerCase();

    // Phishing indicators
    let indicators = [
        "urgent",
        "verify your account",
        "account will be blocked",
        "click here",
        "won a prize",
        "claim your reward",
        "password",
        "suspended",
        "personal details",
        "immediately"
    ];

    // Find suspicious words
    let found = [];

    for (let word of indicators) {
        if (text.includes(word)) {
            found.push(word);
        }
    }

    // Classify email
    let status;
    let explanation;

    if (found.length >= 3) {
        status = "PHISHING";
        explanation = "Multiple phishing indicators were identified.";
    }
    else if (found.length >= 1) {
        status = "SUSPICIOUS";
        explanation = "Some suspicious indicators were identified. Further checking is needed.";
    }
    else {
        status = "NO COMMON INDICATORS FOUND";
        explanation = "No matching indicators were found. This does not guarantee that the email is safe.";
    }

    // Display result
    result.innerHTML = `
        <h3>Analysis Result: ${status}</h3>
        <p>${explanation}</p>
        <br>
        <h4>Identified Indicators:</h4>
        <p>${found.length > 0 ? found.join(", ") : "None found"}</p>
    `;
}
