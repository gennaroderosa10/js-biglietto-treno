// RACCOLTA DATI
// 1. chiedere km da percorrere
// 2. chiedere età passeggero
// N.B. creare prompt con conversione da stringa a numero
// ESECIZIONE LOGICA
// prezzo del biglietto uguale a X km * 0,21
// applicare eventuli sconti: -20% se minorenni -40% se over 65
// OUTPUT
// stampare prezzo finale con massimo 2 decimale


let etaPrompt = prompt("Età");
let eta = parseInt(etaPrompt);

let kmPrompt = prompt("Quanti Km devi percorrere?");
let km = parseInt(kmPrompt);

let prezzoPieno = km * 0.21;

let prezzoFinale;

if (isNaN(eta) || isNaN(km)) {
    alert("inserisci un valore corretto");

} else if (eta <= 0 || km <= 0) {
    alert("inserisci un valore corretto");

}

if (eta < 18) {
    let sconto = 20;
    let prezzoDaScontare = (prezzoPieno * sconto) / 100;
    prezzoFinale = prezzoPieno - prezzoDaScontare;

    // prezzoPieno = (km * 0.21) - ((km * 0.21 * 20) / 100);
} else if (eta > 65) {
    let sconto = 40;
    let prezzoDaScontare = (prezzoPieno * sconto) / 100;
    prezzoFinale = prezzoPieno - prezzoDaScontare;

    // prezzoPieno = (km * 0.21) - ((km * 0.21 * 40) / 100);
} else {
    prezzoFinale = prezzoPieno;
}




const prezzoArrotondato = prezzoFinale.toFixed(2);

let message = `Il prezzo del tuo biglietto è di ${prezzoArrotondato}€`;
console.log(message);

