const player = document.getElementById("ytplayer");
const nextBtn = document.getElementById("next");

const videos = [
  "dQw4w9WgXcQ","kxopViU98Xo","9bZkp7q19f0","3JZ_D3ELwOQ","60ItHLz5WEA",
  "RgKAFK5djSk","hY7m5jjJ9mM","C0DPdy98e4c","FTQbiNvZqaY","oHg5SJYRHA0",
  "YQHsXMglC9A","tVj0ZTS4WF4","kJQP7kiw5Fk","2Vv-BfVoq4g","fRh_vgS2dFE",
  "pRpeEdMmmQ0","fJ9rUzIMcZQ","eY52Zsg-KVI","ktvTqknDobU","VbfpW0pbvaU"
];

let current = 0;

nextBtn.addEventListener("click", () => {
  current = (current + 1) % videos.length;
  player.src = `https://www.youtube.com/embed/${videos[current]}`;
});
