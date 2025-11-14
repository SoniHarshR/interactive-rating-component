console.log("Rating card");

// Above whole script is the layman and long approach script
// const firstRating = document.querySelector(".rating-1");
// const secondRating = document.querySelector(".rating-2");
// const thirdRating = document.querySelector(".rating-3");
// const fourthRating = document.querySelector(".rating-4");
// const fifthRating = document.querySelector(".rating-5");

// firstRating.addEventListener("click", function () {
//     firstRating.classList.toggle("rated");
//     secondRating.classList.remove("rated");
//     thirdRating.classList.remove("rated");
//     fourthRating.classList.remove("rated");
//     fifthRating.classList.remove("rated");
// })

// secondRating.addEventListener("click", function () {
//     secondRating.classList.toggle("rated");
//     firstRating.classList.remove("rated");
//     thirdRating.classList.remove("rated");
//     fourthRating.classList.remove("rated");
//     fifthRating.classList.remove("rated");
// })

// thirdRating.addEventListener("click", function () {
//     thirdRating.classList.toggle("rated");
//     firstRating.classList.remove("rated");
//     secondRating.classList.remove("rated");
//     fourthRating.classList.remove("rated");
//     fifthRating.classList.remove("rated");
// })

// In below script we will fetch all button and than perform loop over it.

// Below will get the div which contains all the rating buttons
const ratingButtons = document.querySelectorAll(".rating-points-container button");
let ratingNo;

ratingButtons.forEach((button) => {

    // Adding event listener to each button
    button.addEventListener("click", function () {

        // If the button is clicked in toggling behaviour than it will add and remove class
        if (button.classList.contains('rated')) {
            button.classList.remove('rated');
        } else {

            // Removing class from all the buttons
            ratingButtons.forEach(btn => btn.classList.remove("rated"));

            // Taking the rating value in a variable
            ratingNo = button.innerText;

            // Adding the class to the button which is clicked
            button.classList.add("rated");
        }
    })
})

// Getting the submitted button element
const submitButtonElement = document.querySelector(".rating-submit-container");

// Applying click event listener to that button
submitButtonElement.addEventListener("click", function () {

    // Hiding the rating card container
    const ratingCardElement = document.querySelector(".rating-container");
    ratingCardElement.style.display = "none";

    // Showing the thank you card container
    const ratingThankYouCardElement = document.querySelector(".rating-thank-you-container");
    const ratingNumberElement = document.getElementById("rating-result");

    // Setting the rating number in the span element using innerText    
    ratingNumberElement.innerHTML = ratingNo;
    ratingThankYouCardElement.style.display = "flex";
})