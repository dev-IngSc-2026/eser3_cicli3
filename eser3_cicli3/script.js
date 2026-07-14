// Variabile che fa da "interruttore" per il nostro ciclo
let bevandaScelta = false;

// Il ciclo continua a girare finché l'interruttore è "false"
while (!bevandaScelta) {
    
    // Mostriamo la finestra di input. 
    // \n serve ad andare a capo per formattare bene il testo nel prompt
    let scelta = prompt("Distributore di bevande:\n1 - Acqua\n2 - Coca Cola\n3 - Birra\n\nInserisci il numero della tua scelta:");

    // Valutiamo cosa ha digitato l'utente
    switch (scelta) {
        case "1":
            console.log("E’ stata selezionata l’acqua");
            bevandaScelta = true; // Spegne il ciclo
            break;
            
        case "2":
            console.log("E’ stata selezionata coca cola");
            bevandaScelta = true; // Spegne il ciclo
            break;
            
        case "3":
            console.log("E’ stata selezionata birra");
            bevandaScelta = true; // Spegne il ciclo
            break;
            
        case null:
            // Gestione del tasto "Annulla": fondamentale per non bloccare il browser!
            console.log("Hai annullato l'operazione. Nessuna bevanda erogata.");
            bevandaScelta = true; // Spegne il ciclo per uscire
            break;
            
        default:
            // RISOLUZIONE DELL'EXTRA: 
            // Se l'utente digita "ciao", "4", lettere o lascia vuoto, finisce qui.
            // Mostriamo un alert di errore. Il ciclo riparte perché bevandaScelta è ancora false!
            alert("Scelta non valida! Per favore, inserisci solo 1, 2 o 3.");
            break;
    }
}