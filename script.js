var nav = document.querySelector(".nav");
console.log(nav);
var menu = document.querySelector(".menu");
console.log(menu);
var open = null;

function toggleMenu(event) {
  event.preventDefault();
  if (open) {
    nav.style.display = "none";
    console.log(event.target);
    open = false;
  } else {
    nav.style.display = "flex";
     console.log(event.target);
    open = true;
  }
}

menu.addEventListener("click", toggleMenu);




// git add .
// git commit -m "first commit"

// git remote add <name> <url>
// name: origin (it could be anything you want)
// url: the github repository url

// git push -u <name> master
//


// sddd