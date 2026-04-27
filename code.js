const header= document.querySelector ("header");

header.style.backgroundColor ="blue";
// makes the header blue  query.selector takes up the first header in this case 
    const h1 =document.querySelector("h1");
    const headerParagraph=document.querySelector("#header-p");

// targets the header and its subheading to display what you want
const button =document.querySelector("#submit-button");
let fullName;
let email;
let message;
button.addEventListener('click',(event) => {
   
    
    // prevent form from refreshing page
    event.preventDefault();

    // retrieve values from the form
    fullName = document.querySelector("#full-name").value;
    email = document.querySelector("#email").value;
    message = document.querySelector("#message").value;
    h1.textContent = fullName;
    headerParagraph.textContent = message;
    // connects the const of the header above to display whatever you want you write in the the label full name and the label message
});
