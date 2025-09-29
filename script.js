let menu = document.querySelector(".menu-icon");
let buttons = document.querySelector(".nav-menu");

menu.addEventListener("click" , menuOpen = () => {

if(buttons.style.display === "none") {
buttons.style.display = "flex";
buttons.style.flexDirection = "column";
buttons.style.gap = "16px";
buttons.style.width = "100%";
buttons.style.textAlign = "center";
} else {
buttons.style.display = "none";
}

});

let arrows = document.querySelectorAll(".arrow");

arrows.forEach(arrow => {

  arrow.addEventListener("click", (e) => {
    let questionBlock = e.target.closest(".question");
    let question = questionBlock.innerText; 

    // Ako je strelica rotirana, ukloni answer i skini klasu
    if(arrow.classList.contains("rotated")) {
        let existingAnswer = questionBlock.nextElementSibling;
        if(existingAnswer && existingAnswer.classList.contains("answer")) {
            existingAnswer.remove();
        }
        arrow.classList.remove("rotated");

    } else {
        // Pre nego što dodaš novi odgovor, ukloni sve postojeće odgovore i rotaciju svih strelica
        document.querySelectorAll(".answer").forEach(ans => ans.remove());
        document.querySelectorAll(".arrow.rotated").forEach(a => a.classList.remove("rotated"));

        // Kreiranje novog odgovora
        let answer = document.createElement("div");
        answer.classList.add("answer"); // OBAVEZNO da kasnije može da se ukloni
        answer.style.color = "#1F8063";
        answer.classList.add("manrope-weight");

        if(question === "How can I participate in the token presale?") {
            answer.innerText = "You can join the presale by connecting your crypto wallet to the platform and following the simple purchase steps.";
        } else if(question === "What are the benefits of buying during the presale?") {
            answer.innerText = "Early buyers receive tokens at discounted rates before the official launch, with the opportunity to maximize long-term value.";
        } else if(question === "Is there a minimum or maximum purchase limit?") {
            answer.innerText = "Yes, the presale includes both minimum and maximum contribution limits to ensure fair access for all participants.";
        } else if(question === "When will the purchased tokens be available?") {
            answer.innerText = "Tokens will be distributed after the presale ends and prior to the official launch, following the project's vesting schedule.";
        }

        questionBlock.insertAdjacentElement('afterend', answer);
        arrow.classList.add("rotated");
    }

  });
  
});


let btn = document.querySelector("button");
btn.addEventListener("click" , scroll = () => {

    document.querySelector(".Pre-sale").scrollIntoView();

});