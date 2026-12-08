export const displayRazorpay = async (amount) => {
    const fallbackAmount = 500; // INR
    const amountValue = Number(amount);
    const finalAmount = Number.isFinite(amountValue) && amountValue > 0
        ? amountValue
        : fallbackAmount;
    // 1. Load Razorpay script dynamically
    const loadScript = (src) => {
        return new Promise((resolve) => {
            const script = document.createElement("script");
            script.src = src;
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };

    const res = await loadScript("https://checkout.razorpay.com/v1/checkout.js");

    if (!res) {
        alert("Razorpay SDK failed to load. Are you online?");
        return;
    }

    // 2. Create order on your backend
    let order;
    try {
        const apiUrl = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/$/, "");
        const response = await fetch(`${apiUrl}/create-order`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ amount: finalAmount }),
        });

        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }

        order = await response.json();
    } catch (error) {
        console.error(error);
        alert("Unable to create order. Please try again later.");
        return;
    }

    // 3. Initialize Razorpay Options
    const razorpayKey = import.meta.env.VITE_RAZORPAY_KEY_ID;
    if (!razorpayKey) {
        alert("Missing Razorpay key. Add VITE_RAZORPAY_KEY_ID in trust/.env and restart the dev server.");
        return;
    }

    const options = {
        key: razorpayKey, // Razorpay publishable key
        amount: order.amount,
        currency: "INR",
        name: "Trust Organization",
        description: "Program Enrollment",
        order_id: order.id,
        handler: function (response) {
            alert(`Success! Payment ID: ${response.razorpay_payment_id}`);
        },
        prefill: {
            name: "User",
            email: "user@example.com",
        },
        theme: { color: "#3399cc" },
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
};
