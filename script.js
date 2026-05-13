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




// Getting Started
// - git init
// - git add .
// - git commit -m "my commit essages"

// Add origin
// - git remote add <name> <url> // name: origin (it could be anything you want) url: the github repository url


// Set upstream : git push --set-upstream origin master
// Or git push -u <name> <branch-name> or git pull -u <name> <branch-name></branch-name>

// Check branches
// git branch, git branch -a, git branch  -r

// Create and switch branches
// git switch -c <branch-name> or git checkout -b <branch-name>

// Switch branches
// git switch <branch-name> or git checkout <branch-name> 

// Delete a local branch:
// git branch -d <branch-name>

// Delete a remote branch:
// git push origin --delete <branch-name></branch-name>


// ADVANCED 
// local branch: devtest
// tracks remote branch: origin/dev

// git push -u origin devtest:dev

//  --allow-unrelated-histories