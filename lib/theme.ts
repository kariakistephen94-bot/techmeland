/** Runs before the page is drawn, so a visitor who chose dark never sees a light flash. */
export const themeScript = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`;
