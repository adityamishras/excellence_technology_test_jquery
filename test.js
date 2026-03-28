$(document).ready(function () {

 // Q1: Basic Click Event - Change text
 $("#btn-q1").on("click", function () {
  $("#para1").text("Text has been successfully changed!");
 });

 // Q2: Hide/Show Div
 $("#btn-hide").click(function () {
  $("#target-box").hide();
 });
 $("#btn-show").click(function () {
  $("#target-box").show();
 });

 // Q3: Toggle visibility
 $("#btn-toggle").click(function () {
  $("#para1").toggle();
 });

 // Q4: Fade Effects
 $("#btn-fadein").click(function () { $("#fade-element").fadeIn(); });
 $("#btn-fadeout").click(function () { $("#fade-element").fadeOut(); });
 $("#btn-fadetoggle").click(function () { $("#fade-element").fadeToggle(); });

 // Q5: CSS Manipulation
 $("#btn-css-manip").click(function () {
  $("#color-box").css({
   "color": "white",
   "background-color": "black",
   "font-size": "20px"
  });
 });

 // Q6: Add/Remove Class
 $("#btn-add-class").click(function () {
  $("#color-box").addClass("highlight");
 });
 $("#btn-remove-class").click(function () {
  $("#color-box").removeClass("highlight");
 });

 // Q7: Input Value Handling
 $("#btn-display-val").click(function () {
  let val = $("#user-input").val();
  $("#display-area").text("Input received: " + val);
 });

 // Q8: Multiple Events (on #chain-text)
 $("#chain-text").on({
  click: function () { $(this).text("Text Changed on Click!"); },
  dblclick: function () { $(this).css("color", "red"); },
  mouseenter: function () { $(this).css("font-size", "24px"); },
  mouseleave: function () { $(this).css("font-size", "16px"); } // Reset size
 });

 // Q9: Chaining (Change color, slide up, slide down)
 $("#btn-chain").click(function () {
  $("#chain-text").css("color", "blue").slideUp(1000).slideDown(1000);
 });

 // Q10: Small Mini Project
 // 1. Show hidden message
 $("#btn-project-show").click(function () {
  $(".hidden-msg").fadeIn();
 });
 // 2. Hover changes color & 3. Double-click hides it
 $(".hidden-msg").on({
  mouseenter: function () { $(this).css("color", "orange"); },
  mouseleave: function () { $(this).css("color", "green"); },
  dblclick: function () { $(this).hide(); }
 });
 // 4. Dropdown menu using slideToggle
 $("#btn-dropdown").click(function () {
  $("#dropdown-content").slideToggle();
 });

});