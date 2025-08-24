const socket = io("http://localhost:2003");
const apiURL = "http://localhost:2003";

$(async function () {
  console.log("ready");
    const botStatus = await fetch(`${apiURL}/status`);
    const response = await botStatus.json();
    const { status, error = null } = response;
    console.log(error);

    if (!status) {
      $(".status_bot").html('<i class="bi bi-exclamation-triangle-fill text-danger"></i>');
      $(".status_error").html(error.response.description);
      $(".status_code").html(error.response.error_code);
      $("li.error").removeClass("d-none");
    } else {
      $(".status_bot").html('<i class="bi bi-power text-success"></i>');
      $("li.error").addClass("d-none");
    }
  
  socket.on("botStatus", function (data) {
    if (!data.status) {
      $(".status_bot").html('<i class="bi bi-exclamation-triangle-fill text-danger"></i>');
      $(".status_error").html(data.error.response.description);
      $(".status_code").html(data.error.response.error_code);
      $("li.error").removeClass("d-none");
    } else {
      $(".status_bot").html('<i class="bi bi-power text-success"></i>');
      $("li.error").addClass("d-none");
    }
  });
});
