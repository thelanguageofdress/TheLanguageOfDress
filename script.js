const video = document.getElementById("openingVideo");
const intro = document.getElementById("introVideo");
const main = document.getElementById("mainContent");

function showHome() {
  if (!intro || !main) return;

  main.classList.add("show");
  window.scrollTo(0, 0);

  setTimeout(() => {
    intro.style.opacity = "0";
  }, 150);

  setTimeout(() => {
    intro.style.display = "none";
    document.body.style.overflow = "auto";
  }, 900);
}

if (video && intro && main) {
  document.body.style.overflow = "hidden";
  video.addEventListener("ended", showHome);
  setTimeout(showHome, 6200);
}

const choices = {
  color: "",
  fabric: "",
  accessory: ""
};

const buttons = document.querySelectorAll(".choice-group button");
const judgeButton = document.getElementById("judgeButton");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const type = button.dataset.type;
    const value = button.dataset.value;

    choices[type] = value;

    document
      .querySelectorAll(`[data-type="${type}"]`)
      .forEach((btn) => btn.classList.remove("active"));

    button.classList.add("active");
  });
});

if (judgeButton) {
  judgeButton.addEventListener("click", () => {
    const queenFace = document.getElementById("queenFace");
    const judgmentText = document.getElementById("judgmentText");

    if (!queenFace || !judgmentText) return;

    let status = "Presenza osservata";
    let title = "La Regina non è ancora convinta.";
    let text = "Il tuo look contiene elementi interessanti, ma non comunica ancora una posizione sociale chiara.";
    let image = "assets/queen-neutral.jpg";

    if (choices.color === "modiste" && choices.fabric === "velvet") {
      status = "Autonomia creativa";
      title = "Intrigante. Non aristocratico, ma impossibile da ignorare.";
      text = "Nero e velluto costruiscono un’immagine di controllo, mistero e indipendenza. Il tuo potere non nasce dal lignaggio, ma dalla capacità di costruire un’identità visiva forte.";
      image = "assets/queen-happy.jpg";
    } else if (choices.color === "queen" && choices.accessory === "tiara") {
      status = "Potere scenografico";
      title = "La Regina riconosce una presenza regale.";
      text = "Oro e tiara trasformano il corpo in spettacolo politico. Il look comunica autorità, teatralità e desiderio di dominare la scena.";
      image = "assets/queen-happy.jpg";
    } else if (choices.color === "bridgerton" && choices.accessory === "pearls") {
      status = "Eleganza aristocratica";
      title = "Approvato. Raffinato, misurato, impeccabile.";
      text = "Azzurro e perle comunicano grazia, stabilità e prestigio silenzioso. È un’eleganza controllata, perfettamente leggibile nel codice dell’alta società.";
      image = "assets/queen-happy.jpg";
    } else if (choices.color === "featherington" && choices.fabric === "velvet") {
      status = "Eccesso sociale";
      title = "Audace. Forse troppo audace.";
      text = "Giallo e velluto costruiscono una presenza volutamente appariscente. Il look cerca attenzione e riconoscibilità, ma rischia di trasformare l’ambizione in spettacolo.";
      image = "assets/queen-shocked.jpg";
    } else if (choices.color === "featherington" && choices.accessory === "tiara") {
      status = "Ambizione mal calibrata";
      title = "La Regina non sembra impressionata.";
      text = "Il look tenta di dichiarare potere, ma l’accumulo di colore e simboli regali appare eccessivo. La visibilità è alta, ma la raffinatezza vacilla.";
      image = "assets/queen-disgusted.jpg";
    } else if (choices.fabric === "cotton" && choices.accessory === "tiara") {
      status = "Contraddizione sociale";
      title = "Una tiara non basta a costruire nobiltà.";
      text = "Il contrasto tra cotone e tiara crea un codice instabile: l’accessorio dichiara prestigio, ma il tessuto suggerisce semplicità e funzione pratica.";
      image = "assets/queen-disgusted.jpg";
    } else if (choices.accessory === "mask") {
      status = "Scandalo potenziale";
      title = "Lady Whistledown prenderà nota.";
      text = "La maschera introduce ambiguità: nasconde il volto ma amplifica desiderio, performance e rischio sociale. Il look è elegante, ma pericolosamente leggibile.";
      image = "assets/queen-shocked.jpg";
    }

    queenFace.src = image;

    judgmentText.innerHTML = `
      <p class="judgment-kicker">${status}</p>
      <h3>${title}</h3>
      <p>${text}</p>
    `;
  });
}