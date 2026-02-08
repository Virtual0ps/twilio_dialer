// document.getElementById("allow").addEventListener("click", (e) => {
//   console.log("click init");
  navigator.mediaDevices
    .getUserMedia({ audio: true })
    .then(function () {
      document.querySelector(".alert-wrapper").style.display = "none";
      document.querySelector(".success-alert").style.display = "flex";
      document.querySelector(".allow-btn-text").innerText = "Access granted";
    })
    .catch(function () {
      alert("Something went wrong! Possible cause: blocked mic permission for extension. Unblock and Try again later.");
    });
// });
document.getElementById("allow").addEventListener("click", (e) => {
  console.log("click init");
navigator.mediaDevices
.getUserMedia({ audio: true })
.then(function () {
  document.querySelector(".alert-wrapper").style.display = "none";
  document.querySelector(".success-alert").style.display = "flex";
  document.querySelector(".allow-btn-text").innerText = "Access granted";
})
.catch(function () {
  alert("Something went wrong! Possible cause: blocked mic permission for extension. Unblock and Try again later.");
});
});