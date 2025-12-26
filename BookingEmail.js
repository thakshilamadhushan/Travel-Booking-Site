function emailSend() {
  var params = {
      name: document.getElementById('name').value,
      date: document.getElementById('rdate').value,
      time: document.getElementById('rtime').value,
      country: document.getElementById('country').value
  };

  emailjs.send("service_264mvil", "template_0bufrtt", params)
  .then(function(response) {
      alert("✅ Email sent successfully!");
      console.log("SUCCESS!", response);
  })
  .catch(function(error) {
      alert("❌ Failed to send email.");
      console.error("EmailJS Error:", error);
  });
}
