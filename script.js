$(document).ready(function () {
  // Function to calculate GST
  function calculateGST() {
    let amount = parseFloat($("#amount").val()) || 0;
    let gstPercent = parseFloat($("#gst").val()) || 0;

    if (amount > 0 && gstPercent > 0) {
      let gstAmount = (amount * gstPercent) / 100;
      let totalAmount = amount + gstAmount;

      $("#actual").text(amount.toFixed(2));
      $("#gstAmount").text(gstAmount.toFixed(2));
      $("#total").text(totalAmount.toFixed(2));
    }
  }

  // Trigger calculation on input change
  $("#amount, #gst").on("keyup change", function () {
    calculateGST();
  });

  // Reset button
  $("#reset").click(function () {
    $("#amount").val("");
    $("#gst").val("");
    $("#actual").text("0.00");
    $("#gstAmount").text("0.00");
    $("#total").text("0.00");
  });
});
