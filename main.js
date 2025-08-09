let stars = document.getElementById("stars");
let moon = document.getElementById("moon");
let mountain3 = document.getElementById("mountains3");
let mountain4 = document.getElementById("mountains4");
let river = document.getElementById("river");
let boat = document.getElementById("boat");
let mountains7 = document.getElementById("mountains7");

window.onscroll = function () {
  let value = scrollY;
  console.log(value);

  stars.style.left = value + "px";
  moon.style.top = value * 3 + "px";
  mountain3.style.top = value * 2 + "px";
  mountain4.style.top = value * 1.5 + "px";
  river.style.top = value + "px";
  boat.style.top = value + "px";
  boat.style.left = value * 1.5 + "px";

  if (scrollY >= 140) {
    moon.style.display = "none";
  } else {
    moon.style.display = "block";
  }
if (scrollY >= 127) {
  document.querySelector('.main').style.background =
    'linear-gradient( #376281, #10001f)';
} else {
  document.querySelector('.main').style.background =
    'linear-gradient( #200016, #10001f)';
}
};
