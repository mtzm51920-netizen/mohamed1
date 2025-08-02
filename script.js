function toggleDescription(element) {
  const desc = element.querySelector(".description");
  if (desc.style.display === "none") {
    desc.style.display = "block";
  } else {
    desc.style.display = "none";
  }
}
