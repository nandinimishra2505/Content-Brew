function bookSpace(spaceName, price) {
  const message = document.getElementById("bookingMessage");

  message.innerHTML = `
    ✅ <strong>${spaceName}</strong> booked successfully! <br>
    💰 Price: ₹${price} per hour <br>
    📩 Confirmation will be shared soon.
  `;

  alert(`You have booked ${spaceName} for ₹${price}/hour`);
}
