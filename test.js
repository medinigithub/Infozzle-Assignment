const windowSlider = document.querySelector('.custom-slider-window');
const slides = document.querySelectorAll('.custom-slide');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

let currentIndex = 0;

function changeSlide(index) {
  // 1. Manage boundary safety limits
  if (index < 0 || index >= slides.length) return;
  currentIndex = index;

  // 2. Toggle the active pop up class appearance
  slides.forEach((slide, idx) => {
    if (idx === currentIndex) {
      slide.classList.add('active');
    } else {
      slide.classList.remove('active');
    }
  });

  // 3. Move to the target card cleanly
  const slideWidth = slides[currentIndex].offsetWidth + 40; // Card width + margins
  windowSlider.scrollTo({ left: currentIndex * slideWidth });
}

// Button Click Event listeners
nextBtn.addEventListener('click', () => changeSlide(currentIndex + 1));
prevBtn.addEventListener('click', () => changeSlide(currentIndex - 1));

// Initialize the active class state cleanly on load
changeSlide(0);


// Amenities data

const amenityData = {
    relax: {
        items: [
            "Reception", "Lounge Space", "Pre-function Area",
            "Party Hall", "Pantry", "Change Room/Toilets",
            "Steam Room", "Yoga Room", "Crèche", "Multipurpose Studio"
        ],
        images: [
            "./images/relaxImage1.png",
            "./images/relaxImage2.png",
            
        ]
    },
    recharge: {
        items: [
            "Swimming Pool", "Kids Pool", "Badminton Court", "PickleBAll Court",
            "BAsketBAll Court", "Tennis Court", "PAdel Court", "Kids Play Area",
            "Pets Park", "table Tennis Room", "Football Table", "Pool Room",
            "Cards Room", "Billiards Table", "Gymnasium"
        ],
        images: [
            "./images/RechargeImage1.png",
            "./images/RechargeImage2.png",
            "./images/RechargeImage3.png",
            "./images/rechargeImage4.png"
        ]
    },
    reconnect: {
        items: ["LAndscaped Courtyard", "Amphitheatre", "Senior Citizens Court",
           "Outdoor Co-working Space", "Tree court with Seating", "Community Sitting Area",
          "Conference Room", "Bus Drop-off-Area"],
        images: [
          "./images/ReconnectImage1.png",
          "./images/ReconnectImage2.png",
          "./images/ReconnectImage3.png",
          "./images/ReconnectImage4.png"
        ]
    }
};

// 2. DOM Selectors
const amenityButtons = document.querySelectorAll('.amenitiesButtonsR');
const Lists = document.getElementById('amenitiesList');
const amenityImages = document.getElementById('amenitiesImages');

// 3. The Easy-to-Understand Function
function amenitiesData(key) {
  const data = amenityData[key]; 

  if (!data) return; 

  // 1. Render the items list (Kept exactly as you like it)
  Lists.innerHTML = `
    <div class="row g-3">
      ${data.items.map((item, index) => `
        <div class="col-md-4 d-flex align-items-center">
          <span class="badge bg-dark rounded-circle me-2">${index + 1}</span>
          <span class="small fw-medium">${item}</span>
        </div>
      `).join('')}
    </div>
  `;

  // 2. Render ALL images (UPDATED: Removed the row/col wrappers to let Masonry do its magic)
  amenityImages.innerHTML = data.images.map(imgSrc => {
    const finalSrc = imgSrc === "" ? "https://placehold.co/200x150?text=No+Image" : imgSrc;
    
    return `
        <img 
          src="${finalSrc}" 
          alt="amenity visual"
          class="img-fluid rounded-4"
          style="width: 100%; height: auto; display: block;"
        >
    `;
  }).join('');
}

// 4. Button Tabs Event Listeners
amenityButtons.forEach(button => {
  button.addEventListener('click', () => {
    const currentActive = document.querySelector('.amenitiesButtonsR.active');
    if (currentActive) {
      currentActive.classList.remove('active');
    }

    button.classList.add('active');

    const key = button.getAttribute('data-target');
    amenitiesData(key);
  });
});

// 5. Force initial load
amenitiesData('relax');