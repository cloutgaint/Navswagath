const apiUrl = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/$/, "");
let razorpayScriptPromise;

const loadRazorpay = () => {
  if (window.Razorpay) {
    return Promise.resolve(true);
  }

  if (!razorpayScriptPromise) {
    razorpayScriptPromise = new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => {
        razorpayScriptPromise = undefined;
        resolve(false);
      };
      document.body.appendChild(script);
    });
  }

  return razorpayScriptPromise;
};

const readResponse = async (response) => {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const details = data.diagnostics
      ? Object.entries(data.diagnostics)
          .map(([field, value]) => `${field}: ${value}`)
          .join("; ")
      : "";
    throw new Error([data.error || `Request failed (${response.status}).`, details]
      .filter(Boolean)
      .join(" "));
  }
  return data;
};

export const displayRazorpay = async (amount) => {
  const donationAmount = Number(amount);
  if (!Number.isFinite(donationAmount) || donationAmount < 1) {
    alert("Please enter a valid donation amount of at least ₹1.");
    return;
  }

  if (!(await loadRazorpay())) {
    alert("Razorpay Checkout could not load. Check your internet connection and try again.");
    return;
  }

  let order;
  try {
    const response = await fetch(`${apiUrl}/create-order`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: donationAmount }),
    });
    order = await readResponse(response);
  } catch (error) {
    console.error("Unable to create Razorpay order:", error);
    alert(`Unable to start your donation: ${error.message}`);
    return;
  }

  if (!order.id || !order.key || !order.amount || !order.currency) {
    console.error("The payment server returned an incomplete order.");
    alert("The payment service returned an invalid order. Please contact the foundation.");
    return;
  }

  const paymentObject = new window.Razorpay({
    key: order.key,
    amount: order.amount,
    currency: order.currency,
    name: "Navswagath Ability Foundation",
    description: "Donation",
    order_id: order.id,
    handler: async (payment) => {
      try {
        const response = await fetch(`${apiUrl}/verify-payment`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payment),
        });
        await readResponse(response);
        alert("Thank you! Your donation was successful.");
      } catch (error) {
        console.error("Unable to verify Razorpay payment:", error);
        alert(
          `Payment was submitted but could not be verified. Please contact the foundation with payment ID ${payment.razorpay_payment_id}.`
        );
      }
    },
    prefill: {
      name: "User",
      email: "user@example.com",
    },
    theme: { color: "#3399cc" },
    modal: {
      ondismiss: () => {
        console.info("Razorpay checkout was closed before payment completed.");
      },
    },
  });

  paymentObject.on("payment.failed", (event) => {
    const description = event.error?.description || "Please try again.";
    alert(`Payment failed: ${description}`);
  });
  paymentObject.open();
};
