
// Snack 1
// Creare un array di oggetti:
// Ogni oggetto descriverà una bici da corsa con le seguenti proprietà: nome e peso.
// Stampare a schermo oppure in console la bici con peso minore.
// const biciclette = [
//   { nome: "Giant TCR Advanced SL", peso: 6.6 },
//   { nome: "Specialized Tarmac SL8", peso: 7.1 },
//   { nome: "Trek Emonda SLR", peso: 6.5 },
//   { nome: "Cannondale SuperSix EVO", peso: 7.4 },
//   { nome: "Pinarello Dogma F", peso: 6.9 },
//   { nome: "Canyon Aeroad CFR", peso: 7.2 },
//   { nome: "Bianchi Oltre XR4", peso: 6.8 },
//   { nome: "Scott Addict RC", peso: 7.0 }
// ];
// let bicilettaMinore = biciclette[0];
// for(let i = 1; i<biciclette.length; i++){
//     console.log(i, biciclette);
//     if(biciclette[i].peso < bicilettaMinore.peso){
//         bicilettaMinore = biciclette[i];
//     }

// }


// console.log(`La bici più leggera è la ${bicilettaMinore.nome} con un peso di ${bicilettaMinore.peso} kg.`);









// Snack2
// Creare un array di oggetti di squadre di calcio.
// Ogni squadra avrà diverse proprietà: nome, punti fatti, falli subiti.
// Nome sarà l’unica proprietà da compilare, le altre saranno tutte settate a 0.
// Generare numeri random al posto degli 0 nelle proprietà “punti” fatti e “falli subiti”.
// Infine, creiamo un nuovo array i cui elementi contengono solo nomi e falli subiti e stampiamo tutto in console.
const squadre = [
  { nome: "Juventus", puntiFatti: 0, falliSubiti: 0 },
  { nome: "Inter", puntiFatti: 0, falliSubiti: 0 },
  { nome: "Milan", puntiFatti: 0, falliSubiti: 0 },
  { nome: "Napoli", puntiFatti: 0, falliSubiti: 0 },
  { nome: "Roma", puntiFatti: 0, falliSubiti: 0 },
  { nome: "Lazio", puntiFatti: 0, falliSubiti: 0 },
  { nome: "Atalanta", puntiFatti: 0, falliSubiti: 0 },
  { nome: "Fiorentina", puntiFatti: 0, falliSubiti: 0 }
];

// Funzione per generare un numero casuale tra 1 e x
function generateRandomNumber(x) {
  const randomNumber = Math.floor(Math.random() * x) + 1;
  return randomNumber;
}

// Aggiorna le squadre con valori casuali
for (let i = 0; i < squadre.length; i++) {
  squadre[i].puntiFatti = generateRandomNumber(50); 
  squadre[i].falliSubiti = generateRandomNumber(50); 
}

// Stampa dell'array aggiornato
console.log(squadre);




// Snack 3 (Bonus)
// Scrivere una funzione che accetti tre argomenti, un array e due numeri (a più piccolo di b). 
// La funzione ritornerà un nuovo array con i valori che hanno la posizione compresa tra i due numeri. Non usare i metodi di array di JS 
