console.log("hello!")

const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".btn[alt= 'Yes']");

const title = document.getElementById("letter-title");
const catImg = document.getElementById("letter-cat");
const buttons = document.getElementById("letter-buttons");
const finalText = document.getElementById("final-text"); 

//Into
envelope.addEventListener("click", ()=>{
  envelope.style.display = "none";
  letter.style.display = "flex";

  setTimeout(()=>{
    document.querySelector(".letter-window").classList.add("open")
  },50)
})

//buttons
/* let yesScale = 1;

yesBtn.style.position = "relative";
yesBtn.style.transformOrigin = "center center";
yesBtn.style.transition = "transform 0.3s ease";

noBtn.addEventListener("click", ()=>{
  yesScale += 2;

  if(yesBtn.style.position !== "fixed"){
    yesBtn.style.position = "fixed";
    yesBtn.style.top = "50%";
    yesBtn.style.left = "50%";
    yesBtn.style.transform = `translate(-50%, -50%) scale(${yesScale})`;
  }else{
    yesBtn.style.transform = `translate(-50%, -50%) scale(${yesScale})`;
  }
}) */
//moving no
/* noBtn.addEventListener("mouseover", ()=>{
  const min = 200;
  const max = 200;

  const distance = Math.random() * (max - min) + min;
  const angle = Math.random() * 2 * Math.PI;

  const moveX = distance * Math.cos(angle);
  const moveY = distance * Math.sin(angle);

  noBtn.style.transition = "transform 0.3s ease";
  noBtn.style.transform = `translate(${moveX}px, ${moveY}px)`;
})
 */


document.addEventListener("mousemove", (e) => {
  const rect = noBtn.getBoundingClientRect();

  const btnCenterX = rect.left + rect.width / 2;
  const btnCenterY = rect.top + rect.height / 2;

  const dx = e.clientX - btnCenterX;
  const dy = e.clientY - btnCenterY;
  const distance = Math.sqrt(dx * dx + dy * dy);

  const triggerDistance = 120;

  if (distance < triggerDistance) {
    const padding = 12;

    const btnWidth = rect.width;
    const btnHeight = rect.height;

    const maxX = window.innerWidth - btnWidth - padding;
    const maxY = window.innerHeight - btnHeight - padding;

    const newX = Math.random() * (maxX - padding) + padding;
    const newY = Math.random() * (maxY - padding) + padding;

    noBtn.style.position = "fixed";
    noBtn.style.left = `${newX}px`;
    noBtn.style.top = `${newY}px`;
  }
});
// yes is clicked
yesBtn.addEventListener("click", ()=>{
  title.textContent = `Yeah Baby! 
                        what took you so long Bighead!. 
                        we should probably get married okay?`
  catImg.src = "graphics/cat_dance.gif";

  document.querySelector(".letter-window").classList.add("final");
  buttons.style.display = "none";
  finalText.style.display = "block";
})