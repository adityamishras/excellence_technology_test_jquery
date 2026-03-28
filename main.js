/**
 * SECTION 1: GLOBAL FUNCTIONS
 * We define these outside so they are reusable and easy to find.
 */

// Handles the fade effect (In/Out)
function handleFade() {
 $("#target-box").fadeToggle(500);
}

// Handles the slide effect (Up/Down)
function handleSlide() {
 $("#target-box").slideToggle("slow");
}

// Moves the box and changes transparency
function startAnimation() {
 $("#target-box").animate({
  left: "150px",
  opacity: "0.7",
  width: "300px",
 }, 1500);
}

// Updates the HTML content and the status bar text
function updateContent() {
 $("#target-box").html("<b>Global Function Updated This!</b>");
 $("#status-bar").text("Status: Content Updated Successfully.");
}

// Toggles the 'highlight' CSS class
function toggleVisuals() {
 $("#target-box").toggleClass("highlight");
}

// --- Global Function for Dimensions ---
function displayDimensions() {
 // .width() and .height() get the inner dimensions of the element
 let w = $("#target-box").width();
 let h = $("#target-box").height();

 // Display the result in the status bar
 $("#status-bar").text("Current Box Dimensions -  Width: " + w + "px | Height: " + h + "px");

 // Optional: Log it to the console for debugging
 console.log("Calculated Dimensions: " + w + "x" + h);
}
/**
 * SECTION 2: DOCUMENT READY
 * We only bind events here to ensure the HTML elements exist first.
 */


$(document).ready(function () {
 // IMPORTANT: Pass the function name WITHOUT parentheses ().
 // Using handleFade() would execute it immediately on page load.
 // Using handleFade (the reference) waits for the actual click.

 $("#btn-fade").on("click", handleFade);
 $("#btn-slide").on("click", handleSlide);
 $("#btn-animate").on("click", startAnimation);
 $("#btn-get-set").on("click", updateContent);
 $("#btn-css").on("click", toggleVisuals);
 $("#btn-dimensions").on("click", displayDimensions);
 console.log("system check: DOM is ready and events are bound!");


});