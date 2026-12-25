/** Runs before the page is drawn, so a visitor who chose light never sees a dark flash. */
export const themeScript = `try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch(e){}`;
