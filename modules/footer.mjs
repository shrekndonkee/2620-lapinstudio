export function footer() {
  /* ============================
      Build Footer Wrapper
  ============================ */
  const footer = document.createElement('footer');
  footer.className = "bg-mygrey-100 py-6 mt-10 text-center";

  /* ============================
      Social Icons Row
  ============================ */
const social = document.createElement('section');
social.className = "flex justify-evenly py-4 bg-mygrey-100";

/* A helper builder to reduce repeated code */
function buildSocialIcon(imgSrc, altText) {
  const link = document.createElement('a');
  link.href = "#";
  link.target = "_blank";

  link.className =
    "w-10 h-10 p-2 rounded-full " +
    "bg-mypink-80 shadow-sm border-2 border-mypink-80 " +   // deep pink background + border
    "hover:shadow-lg hover:shadow-mypink-50/50 " +           // glowing pink shadow on hover
    "transition";

  const img = document.createElement('img');
  img.src = imgSrc;
  img.alt = altText;
  img.className = "size-full invert";   // invert makes SVG white

  link.appendChild(img);
  return link;
}

/* Build each icon */
const facebook = buildSocialIcon("images/social-facebook.svg", "Facebook icon");
const instagram = buildSocialIcon("images/social-instagram.svg", "Instagram icon");
const twitter = buildSocialIcon("images/social-twitter.svg", "Twitter icon");

/* Add social icons */
social.appendChild(facebook);
social.appendChild(instagram);
social.appendChild(twitter);


  /* ============================
      Copyright Section
  ============================ */
  const copy = document.createElement('section');
  copy.className = "mt-4  text-mygrey-0 text-sm";

  const copyText = document.createElement('p');
  copyText.innerHTML = `©<span id="year"></span> Alan Martinez-Diaz • Lapin Studio`;
  
  copy.appendChild(copyText);

  /* ============================
      Append to Footer
  ============================ */
  footer.appendChild(social);
  footer.appendChild(copy);

  /* ============================
      Add Footer to DOM
  ============================ */
  document.body.appendChild(footer);

  /* ============================
      Set Dynamic Year
  ============================ */
  document.getElementById("year").textContent = new Date().getFullYear();
}
