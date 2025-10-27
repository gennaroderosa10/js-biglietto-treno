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
let km = parseInt(kmPrompt)
let prezzo = km * 0.21;

if (eta < 18) {
    prezzo = (km * 0.21) - ((km * 0.21 * 20) / 100);
}

if (eta > 65) {
    prezzo = (km * 0.21) - ((km * 0.21 * 40) / 100);
}

let roundedPrezzo = Math.round(prezzo * 100) / 100;

let message = `Il prezzo del tuo biglietto è di ${roundedPrezzo}€`
console.log(message);

