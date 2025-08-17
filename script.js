document.getElementById("myForm").addEventListener("submit", function(event){
  event.preventDefault(); 

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();

  if(name === "" || email === "" || message === ""){
    alert("Fill all the required fields!");
    return;
  }

  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if(!email.match(emailPattern)){
    alert("Enter a valid email address!");
    return;
  }

  alert("Form submitted successfully!");
  document.getElementById("myForm").reset();
});
