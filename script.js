function openLogin(){
  document.getElementById("loginModal").style.display = "flex";
}

function closeLogin(){
  document.getElementById("loginModal").style.display = "none";
}

/* GET STARTED BUTTON */
document.querySelector(".nav-btn").addEventListener("click", function(){
  document.getElementById("features").scrollIntoView({behavior:"smooth"});
});

/* LOGIN BUTTON */
document.querySelector(".login-btn").addEventListener("click", openLogin);

/* CLOSE ON OUTSIDE CLICK */
window.onclick = function(event){
  let modal = document.getElementById("loginModal");
  if(event.target == modal){
    modal.style.display = "none";
  }
};