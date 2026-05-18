/* Card animation */

const btn = document.querySelectorAll(".btn__main__tabs");
const card = document.querySelectorAll(".card");

card.forEach((el) => {
  el.addEventListener("mousemove", (e) => {
    let elRect = el.getBoundingClientRect();

    let x = e.clientX - elRect.x;
    let y = e.clientY - elRect.y;

    let midCardWidth = elRect.width / 2;
    let midCardHeight = elRect.height / 2;

    let angleY = -(x - midCardWidth) / 10;
    let angleX = -(y - midCardHeight) / 10;

    el.children[0].style.transform = `rotateX(${angleX}deg) rotateY(${angleY}deg) scale(1.1)`;
  });

  el.addEventListener("mouseleave", () => {
    el.children[0].style.transform = "rotateX(0) rotateY(0)";
  });
});

// Filtre des cards
function filter(category, item) {
  item.forEach((item) => {
    const isItemFiltered = !item.classList.contains(category);

    const isShowAll = category.toLowerCase() === "all";

    if (isItemFiltered && !isShowAll) {
      item.classList.add("hide");
    } else {
      item.classList.remove("hide");
    }
  });
}

btn.forEach((btn) => {
  btn.addEventListener("click", () => {
    const currentCategory = btn.dataset.filter;
    console.log(currentCategory);
    filter(currentCategory, card);
  });
});
