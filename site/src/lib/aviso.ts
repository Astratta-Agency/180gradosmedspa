// Corre antes de pintar: si ya se cerró el aviso para IA, no aparece ni mueve la página.
export const recordarAviso = `try{if(localStorage.getItem("sin-ia"))document.documentElement.dataset.sinIa=""}catch{}`;
