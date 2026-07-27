const propertyImages = {
  1: [
    "images/villa2.jpg",
    "images/villainside1.jpg",
    "images/swimmingimage.jpg",
    "https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/2079246/pexels-photo-2079246.jpeg?auto=compress&cs=tinysrgb&w=800",
  ],
  2: [
    "images/apartama2.jpg",
    "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/2079246/pexels-photo-2079246.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800",
  ],
  3: [
    "images/Family House Near Lake.jpg",
    "images/nearly lake room.jpg",
    "images/nearly lakebedroom.jpg",
    "images/nearly lakebedroom.jpg",
    "images/courtyard.jpg",
    "https://images.pexels.com/photos/2079246/pexels-photo-2079246.jpeg?auto=compress&cs=tinysrgb&w=800",
  ],
  4: [
    "images/Commercial Building2.jpg",
    "images/Commercial Building courtyard.jpg",
    "images/Commercial Building room1.jpg",
    "images/Commercial Building room2.jpg",
    "images/commercial building personroom.jpg",
    "images/commercialroombuilding for person.jpg",
  ],
  5: [
    "images/likesie apartama.jpg",
    "images/Lakeside Apartmencourtyard.jpg",
    "images/Lakeside Apartmentkithen.jpg",
    "images/Lakeside Apartmentbedroom.jpg",
    "images/Lakeside Apartmentsofa.jpg",
    "images/likesidedoor.jpg",
  ],
  6: [
    "images/traditional villa.jpg",
    "images/traditionaltoilentroom.jpg",
    "images/traditionalvlasalonroom.jpg",
    "images/traditionlkitchenroom.jpg",
    "images/bedroomtraditionalroom.jpg",
    "images/balconytraditionalroom.jpg",
  ],
  7: [
    "public/addis-ababa-land-plot.png",
    "https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/2079246/pexels-photo-2079246.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800",
  ],
  8: [
    "public/addis-ababa-house.png",
    "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/2079246/pexels-photo-2079246.jpeg?auto=compress&cs=tinysrgb&w=800",
  ],
};

function changePropertyImage(propertyId, direction) {
  const images = propertyImages[propertyId];
  if (!images || images.length === 0) {
    console.log("[v0] No images found for property", propertyId);
    return;
  }

  const imageElement = document.querySelector(
    `img[data-property-id="${propertyId}"]`
  );
  if (!imageElement) {
    console.log("[v0] Image element not found for property", propertyId);
    return;
  }

  const currentIndex =
    Number.parseInt(imageElement.getAttribute("data-image-index")) || 0;
  let newIndex = currentIndex + direction;

  // Handle wrapping
  if (newIndex >= images.length) {
    newIndex = 0;
  } else if (newIndex < 0) {
    newIndex = images.length - 1;
  }

  console.log(
    "[v0] Changing image from index",
    currentIndex,
    "to",
    newIndex,
    "for property",
    propertyId
  );

  // Update image source and index
  imageElement.src = images[newIndex];
  imageElement.setAttribute("data-image-index", newIndex);

  // Update indicators
  const propertyCard = imageElement.closest(".property-card");
  if (propertyCard) {
    const indicators = propertyCard.querySelectorAll(".indicator");
    indicators.forEach((indicator, index) => {
      indicator.classList.toggle("active", index === newIndex);
    });
  }
}

function initializeCarouselIndicators() {
  const propertyCards = document.querySelectorAll(".property-card");

  propertyCards.forEach((card) => {
    const imageElement = card.querySelector(".property-image");
    if (!imageElement) return;

    const propertyId = imageElement.getAttribute("data-property-id");
    const images = propertyImages[propertyId];

    if (!images || images.length === 0) return;

    // Find or create indicators container
    let indicatorsContainer = card.querySelector(".image-indicators");
    if (!indicatorsContainer) {
      indicatorsContainer = document.createElement("div");
      indicatorsContainer.className = "image-indicators";
      const imageContainer = card.querySelector(".property-image-container");
      if (imageContainer) {
        imageContainer.appendChild(indicatorsContainer);
      }
    }

    // Clear existing indicators
    indicatorsContainer.innerHTML = "";

    // Create exactly 6 indicators
    for (let i = 0; i < 6; i++) {
      const indicator = document.createElement("div");
      indicator.className = `indicator ${i === 0 ? "active" : ""}`;
      indicator.addEventListener("click", () => {
        // Set image to specific index
        imageElement.src = images[i];
        imageElement.setAttribute("data-image-index", i);

        // Update active indicator
        indicatorsContainer
          .querySelectorAll(".indicator")
          .forEach((ind, idx) => {
            ind.classList.toggle("active", idx === i);
          });
      });
      indicatorsContainer.appendChild(indicator);
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initializeCarouselIndicators();

  // Add event listeners for navigation arrows
  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("carousel-nav")) {
      const propertyCard = e.target.closest(".property-card");
      const imageElement = propertyCard.querySelector(".property-image");
      const propertyId = imageElement.getAttribute("data-property-id");
      const direction = e.target.classList.contains("prev") ? -1 : 1;

      changePropertyImage(propertyId, direction);
    }
  });
});
