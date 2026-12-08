// Click a card to swap its poster for the video. Only one plays at a time.
document.querySelectorAll(".card").forEach((card) => {
  const media = card.querySelector(".card__media");
  media.addEventListener("click", () => {
    if (media.querySelector("video")) return;
    document.querySelectorAll(".card video").forEach((v) => v.pause());
    const video = document.createElement("video");
    video.src = card.dataset.video;
    video.poster = media.querySelector("img").src;
    video.controls = true;
    video.playsInline = true;
    video.autoplay = true;
    video.addEventListener("play", () => {
      document.querySelectorAll(".card video").forEach((v) => { if (v !== video) v.pause(); });
    });
    media.replaceChildren(video);
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
