$(document).ready(function () {
  var envelope = $("#envelope");
  var btn_open = $("#open");
  var btn_reset = $("#reset");

  envelope.click(function () {
    open();
  });
  btn_open.click(function () {
    open();
  });
  btn_reset.click(function () {
    close();
  });

  function open() {
    envelope.addClass("open").removeClass("close");
  }
  function close() {
    envelope.addClass("close").removeClass("open");
  }
  function open() {
  envelope.addClass("open").removeClass("close");

  const music = document.getElementById("bgMusic");

  if (music) {
    music.play();
  }
}
function updateCountdown() {
  // Mai 10h sáng
  const target = new Date("2026-06-11T10:00:00");

  const now = new Date();

  const diff = target - now;

  if (diff <= 0) {
    document.getElementById("countdown").innerHTML =
      "🌷 Đến giờ phỏng vấn rồi, cố lên nha Phương!";
    return;
  }

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor(
    (diff % (1000 * 60 * 60)) / (1000 * 60)
  );
  const seconds = Math.floor(
    (diff % (1000 * 60)) / 1000
  );

  document.getElementById("countdown").innerHTML =
    `${hours}h ${minutes}m ${seconds}s`;
}

setInterval(updateCountdown, 1000);
updateCountdown();
const luckyMessages = [
  "🍀 +100 May Mắn",
  "✨ +100 Tự Tin",
  "🌷 +100 Bình Tĩnh",
  "💖 +100 Năng Lượng",
  "🎯 +100 Điểm Phỏng Vấn",
  "🌟 Hôm nay là ngày của em!",
  "😊 Anh tin em làm được!"
];

$("#luckBtn").click(function () {
  const random =
    luckyMessages[Math.floor(Math.random() * luckyMessages.length)];

  $("#luckResult")
    .hide()
    .html(random)
    .fadeIn();
});
});
