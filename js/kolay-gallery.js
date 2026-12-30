document.querySelectorAll(".gallery-group").forEach((group) => {
  const track = group.querySelector(".gallery-track");
  const controls = group.querySelector(".gallery-controls");
  const previous = controls.querySelector("[data-previous]");
  const next = controls.querySelector("[data-next]");

  function updateControls() {
    const remaining = track.scrollWidth - track.clientWidth;
    controls.hidden = remaining <= 1;
    previous.disabled = track.scrollLeft <= 1;
    next.disabled = track.scrollLeft >= remaining - 1;
  }

  function move(direction) {
    const distance = track.children[1].offsetLeft - track.children[0].offsetLeft;
    track.scrollBy({ left: direction * distance });
  }

  previous.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));
  track.addEventListener("scroll", updateControls, { passive: true });
  new ResizeObserver(updateControls).observe(track);
  updateControls();
});
