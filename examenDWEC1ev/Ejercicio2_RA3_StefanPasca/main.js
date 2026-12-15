// '💣'
document.addEventListener("DOMContentLoaded", () =>{
    
  let botones = document.getElementsByClassName("cell");
  let arrayBotones = Array.from(botones);
  
  
  function coordenadasBomba(){
    let x = Math.floor(Math.random() * (3 - 1 + 1)) + 1;
    let y = Math.floor(Math.random() * (3 - 1 + 1)) + 1;
    return [x, y];
   }
});