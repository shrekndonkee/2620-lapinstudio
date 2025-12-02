import { footer } from "../modules/footer.mjs"; 
import { myReviwes } from "../data/myreview.mjs";
import { myBunnies } from "../data/lapins.mjs"; 

footer();


const htmlEl = document.getElementById('reviews');


if (htmlEl) {
  myReviwes.forEach(r => {


//Create a section for one review
const rSection = document.createElement('section')
rSection.className = "p-4 rounded bg-mygrey-0 drop-shadow-xl"

//Build the Reviewers Name
const thename = document.createElement('h2')
thename.className = "text-2xl text-mypink-80 "
thename.textContent = r.reviewer

//Build the Comments
const theappraisal = document.createElement('p')
theappraisal.textContent = r.comment
theappraisal.className = "text-mygrey-60 font-stack"

//Build the Stars
const thestars = document.createElement('div')
thestars.className = "flex my-4"
for (let i = 0; i < 5; i++) {
  //console.log(r.review.stars)
  const starimage = document.createElement('img')
  console.log(r.rating)
  i < r.rating ? starimage.src = "images/star-fill.svg" : starimage.src = "images/star-unfill.svg"
  starimage.className = "w-4 mr-1"
  thestars.appendChild(starimage)
}


rSection.appendChild(thename);
rSection.appendChild(thestars);
rSection.appendChild(theappraisal);
htmlEl.appendChild(rSection);

})
}




const displaymenuitems = document.getElementById("lapin"); // or "bunnies" if you renamed it


if(displaymenuitems) {
function displayItems(data) {
  console.log(data);

  myBunnies.forEach((x) => {
    console.log(x);

    // Card wrapper
    const myItemContainer = document.createElement('div')
    myItemContainer.className =
      "border border-mygrey-30 rounded-xl bg-mygrey-0 text-center shadow-md overflow-hidden flex flex-col";

    // --- Image ---
    const myPhoto = document.createElement('img');
    myPhoto.src = x.imagePath;
    myPhoto.alt = x.name;
    myPhoto.className = "w-full aspect-square object-cover bg-mygrey-10";
    myItemContainer.appendChild(myPhoto);

    // --- Title ---
    const myTitle = document.createElement('h2');
    myTitle.className = "mt-3 px-3 text-base font-semibold text-mygrey-90";
    myTitle.textContent = x.name;
    myItemContainer.appendChild(myTitle);

    // --- Price ---
    const myPrice = document.createElement('p');
    myPrice.className = "mt-1 text-sm text-mygrey-70";
    myPrice.textContent = x.price;
    myItemContainer.appendChild(myPrice);

    // --- Quantity (small helper text) ---
    const myQty = document.createElement('p');
    myQty.className = "mt-1 mb-2 text-xs text-mygrey-60";
    myQty.textContent = `Quantity available: ${x.quantityAvailable}`;
    myItemContainer.appendChild(myQty);

    // --- View Button ---
    const myLearnBtn = document.createElement('button');
    myLearnBtn.textContent = "View";
    myLearnBtn.className =
      "inline-block self-center mb-4 mt-1 px-5 py-1.5 rounded-full border border-mygrey-40 " +
      "bg-mypink-50 text-mygrey-0 text-sm font-semibold tracking-wide shadow-sm " +
      "hover:bg-mypink-80 hover:border-mypink-80 transition";
    myLearnBtn.addEventListener("click", () => showStuff(x));
    myItemContainer.appendChild(myLearnBtn);

    // Add card to page
    displaymenuitems.appendChild(myItemContainer);
  });
} // end loop

displayItems(myBunnies);

// ===== Dialog wiring =====
const mydialog = document.querySelector('#mydialog');
const mytitle = document.querySelector('#mydialog h2');
const myclose = document.querySelector('#mydialog button');
myclose.addEventListener("click", () => mydialog.close());

const myphoto = document.querySelector('#photo');
const mydesc = document.querySelector('#desc');
const myprice = document.querySelector('#price');
const myquantity = document.querySelector('#quantity');

// populate the popup dialog box
function showStuff(x) {
  mytitle.textContent = x.name;

  myphoto.src = x.imagePath;
  myphoto.alt = x.name;
  myphoto.className = "w-full rounded bg-mygrey-10";

  mydesc.textContent = x.description;

  myprice.innerHTML = `Price: <span class="text-mygrey-90">${x.price}</span>`;
  myquantity.innerHTML = `Quantity available: <span class="text-mygrey-90">${x.quantityAvailable}</span>`;

  mydialog.showModal();
}
}


const orderpageitems = document.getElementById("lapin-order"); 
if(orderpageitems) {
function displayOrderItems(data) {
  console.log(data);

myBunnies.forEach((x) => {
    console.log(x);

    // Card wrapper
    const myItemContainer = document.createElement('div')
    myItemContainer.className =
      "border border-mygrey-30 rounded-xl bg-mygrey-0 text-center shadow-md overflow-hidden flex flex-col";

    // --- Image ---
    const myPhoto = document.createElement('img');
    myPhoto.src = x.imagePath;
    myPhoto.alt = x.name;
    myPhoto.className = "w-full aspect-square object-cover bg-mygrey-10";
    myItemContainer.appendChild(myPhoto);

    // --- Title ---
    const myTitle = document.createElement('h2');
    myTitle.className = "mt-3 px-3 text-base font-semibold text-mygrey-90";
    myTitle.textContent = x.name;
    myItemContainer.appendChild(myTitle);

    // --- Price ---
    const myPrice = document.createElement('p');
    myPrice.className = "mt-1 text-sm text-mygrey-70";
    myPrice.textContent = x.price;
    myItemContainer.appendChild(myPrice);

   

    // --- Row for button + checkmark ---
    const controlsRow = document.createElement("div");
    controlsRow.className = "mt-3 mb-4 flex items-center justify-center gap-2";

    // --- Order Button ---
    const myLearnBtn = document.createElement("button");
    myLearnBtn.textContent = "Order";
    myLearnBtn.className =
      "inline-block px-5 py-1.5 rounded-full border border-mygrey-40 " +
      "bg-mypink-50 text-mygrey-0 text-sm font-semibold tracking-wide shadow-sm " +
      "hover:bg-mypink-80 hover:border-mypink-80 transition";

    // --- Checkmark icon (hidden by default) ---
    const check = document.createElement("img");
    check.src = "images/check-circle-fill.svg";      // 
    check.alt = "Order added";
    check.className = "w-6 h-6 hidden";  // start hidden

    // Toggle checkmark when clicking Order
    myLearnBtn.addEventListener("click", () => {
      check.classList.toggle("hidden");  // or use .remove("hidden") if one-way
    });

    // Put button + check into the row
    controlsRow.appendChild(myLearnBtn);
    controlsRow.appendChild(check);

    // Add row to card
    myItemContainer.appendChild(controlsRow);
    // Add card to page
    orderpageitems.appendChild(myItemContainer);
  });
} // end loop

displayOrderItems(myBunnies);


  

}