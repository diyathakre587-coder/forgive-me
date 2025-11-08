const noButton = document.getElementById('no-button');
const yesButton = document.getElementById('yes-button');
const promptText = document.getElementById('prompt-text');
const apologyHeader = document.getElementById('apology-header');

// Logic for the 'No' button to run away
noButton.addEventListener('mouseover', function() {
    const container = document.querySelector('.forgiveness-prompt');
    const containerRect = container.getBoundingClientRect();
    const noButtonRect = noButton.getBoundingClientRect();

    // Calculate a random position within the container bounds
    const newX = Math.random() * (containerRect.width - noButtonRect.width);
    const newY = Math.random() * (containerRect.height - noButtonRect.height);

    // Apply the new position relative to its current absolute position
    noButton.style.left = newX + 'px';
    noButton.style.top = newY + 'px';
});


// Logic for the 'Yes' button
yesButton.addEventListener('click', function() {
    promptText.innerHTML = '🎉 *YES! I love you!* 🎉';
    apologyHeader.innerHTML = '💖 We Are Okay! 💖';
    noButton.style.display = 'none'; // Hide the 'No' button
    yesButton.style.backgroundColor = '#90ee90'; // Light Green
    yesButton.innerHTML = 'Thank You!';
    yesButton.disabled = true; // Prevent further clicks
});

// Reset 'No' button position to its starting point on click, 
// just to make it a little more tricky!
noButton.addEventListener('click', function(e) {
    e.preventDefault(); // Stop default button action
    promptText.innerHTML = 'Aww, please try again! 🥺';
    noButton.style.left = '50%'; // Back to center (ish)
    noButton.style.top = 'auto'; // Back to default
    noButton.style.transform = 'translateX(60%)'; // Reset positioning
});