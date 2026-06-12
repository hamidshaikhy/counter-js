const increasebutton = document.querySelector(".increase");
const decreasebutton = document.querySelector(".decrease");
const countervalue = document.querySelector(".value");
const reset = document.querySelector(".reset");

function incrementcounter() {
  const curentvalue = countervalue.textContent;
  const NewValue = +curentvalue + 1;
  countervalue.textContent = NewValue;
}
increasebutton.addEventListener("click", incrementcounter);
document.addEventListener("keydown", incrementcounter);

function decrementcounter() {
  const curentvalue = countervalue.textContent;
  const NewValue = +curentvalue - 1;
  if(NewValue<0){
    NewValue=0
  };
  countervalue.textContent = NewValue;
  
}

decreasebutton.addEventListener("click", decrementcounter);

reset.addEventListener("click", function () {
  countervalue.textContent = 0;
});

