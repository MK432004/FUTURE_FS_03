function orderNow() {
  document.getElementById("menu").scrollIntoView({
    behavior: "smooth"
  });
}

function submitForm(e) {
  e.preventDefault();
  alert("Thank you! We will contact you soon.");
}