// WordGlimpse Support Page Helper — strictly client-side, zero network requests.
(function () {
  var SUPPORT_EMAIL = "socialappdevelop@protonmail.com";

  var copyBtn = document.getElementById("copy-email-btn");
  var copyStatus = document.getElementById("copy-status");
  if (copyBtn && copyStatus) {
    copyBtn.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(SUPPORT_EMAIL).then(
          function () {
            copyStatus.textContent = "E-posta adresi kopyalandı.";
          },
          function () {
            copyStatus.textContent = "Adres: " + SUPPORT_EMAIL;
          }
        );
      } else {
        copyStatus.textContent = "Adres: " + SUPPORT_EMAIL;
      }
    });
  }

  var form = document.getElementById("mailto-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var topic = (document.getElementById("topic") || {}).value || "Genel Destek";
      var iosVersion = ((document.getElementById("ios-version") || {}).value || "").trim();
      var deviceModel = ((document.getElementById("device-model") || {}).value || "").trim();
      var message = ((document.getElementById("message") || {}).value || "").trim();

      var subject = "[WordGlimpse Destek] " + topic;
      var lines = [
        "Merhaba WordGlimpse Destek,",
        "",
        "Konu: " + topic,
        "Uygulama Sürümü: 0.2.0"
      ];
      if (deviceModel) {
        lines.push("Cihaz Modeli: " + deviceModel);
      }
      if (iosVersion) {
        lines.push("iOS Sürümü: " + iosVersion);
      }
      lines.push("", "Açıklama:", message || "(Lütfen sorununuzu veya geri bildiriminizi buraya yazınız.)");

      var mailtoUrl =
        "mailto:" +
        SUPPORT_EMAIL +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(lines.join("\n"));

      window.location.href = mailtoUrl;
    });
  }
})();
