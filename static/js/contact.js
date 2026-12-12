(function ($) {
  "use strict";

  var form = $(".contact__form"),
    message = $(".contact__msg"),
    submitBtn = form.find('button[type="submit"]'),
    originalBtnText = submitBtn.text();

  function done_func(response) {
    submitBtn.prop("disabled", false).text(originalBtnText);
    message.stop(true, true).fadeIn().removeClass("alert-danger").addClass("alert-success");
    message.text(response || "Your message was sent successfully.");
    setTimeout(function () {
      message.fadeOut();
    }, 4500);
    form.find('input:not([type="submit"]), textarea').val("");
    form.find("select").prop("selectedIndex", 0);
  }

  function fail_func(data) {
    submitBtn.prop("disabled", false).text(originalBtnText);
    message.stop(true, true).fadeIn().removeClass("alert-success").addClass("alert-danger");
    message.text(data.responseText || "Could not send message. Please check your inputs and try again.");
    setTimeout(function () {
      message.fadeOut();
    }, 4500);
  }

  form.submit(function (e) {
    e.preventDefault();
    submitBtn.prop("disabled", true).text("Sending...");
    var form_data = $(this).serialize();
    $.ajax({
      type: "POST",
      url: form.attr("action"),
      data: form_data,
    })
      .done(done_func)
      .fail(fail_func);
  });
})(jQuery);
