// Bethany Golf Carts - Professional Dealership Background Images
// 7 new professional Bethany Delaware golf cart dealership images for dynamic backgrounds

import image1 from "@assets/Bethany Delaware Golf Carts - Golf Carts In Bethany Delaware_1756237080942.jpeg";
import image2 from "@assets/Bethany Delaware Golf Carts - Golf Carts In Bethany Delaware 2_1756237080942.jpeg";
import image3 from "@assets/Bethany Delaware Golf Carts - Golf Carts In Bethany Delaware 3_1756237080942.jpeg";
import image4 from "@assets/Bethany Delaware Golf Carts - Golf Carts In Bethany Delaware 4_1756237080943.jpeg";
import image5 from "@assets/Bethany Delaware Golf Carts - Golf Carts In Bethany Delaware 5_1756237080943.jpeg";
import image6 from "@assets/Bethany Delaware Golf Carts - Golf Carts In Bethany Delaware 6_1756237080943.jpeg";
import image7 from "@assets/Bethany Delaware Golf Carts - Golf Carts In Bethany Delaware 7_1756237080944.jpeg";

export const backgroundImages = [
  image1,
  image2,
  image3,
  image4,
  image5,
  image6,
  image7,
];

// Page-specific background image assignments for random variety
export const pageBackgrounds = {
  home: image1,           // Bethany Golf Carts main dealership for homepage
  inventory: image2,      // Bethany Golf Carts showroom display
  rentals: image3,        // Bethany Golf Carts service-focused view
  services: image4,       // Bethany Golf Carts professional service area
  about: image5,          // Bethany Golf Carts welcoming interior
  contact: image6,        // Bethany Golf Carts customer service area
  showroom: image7,       // Bethany Golf Carts premium showroom
  denago: image1,         // Bethany Golf Carts for Denago vehicles (randomly assigned)
  evolution: image2,      // Bethany Golf Carts for Evolution vehicles (randomly assigned)
  vehicle: image3,        // Bethany Golf Carts individual vehicle display (randomly assigned)
  vehicleDetail: image4,  // Bethany Golf Carts premium vehicle showcase (randomly assigned)
  beachAreas: image5,     // Bethany Golf Carts for beach area pages (randomly assigned)
  locations: image6,      // Bethany Golf Carts for location pages (randomly assigned)
  financing: image7,      // Bethany Golf Carts for financing pages (randomly assigned)
  newInventory: image1,   // Bethany Golf Carts for new inventory (randomly assigned)
  policies: image2,       // Bethany Golf Carts for policy pages (randomly assigned)
  default: image3,        // Bethany Golf Carts random fallback
};

// Function to get background image for a specific page
export const getPageBackground = (pageName: string): string => {
  return pageBackgrounds[pageName as keyof typeof pageBackgrounds] || pageBackgrounds.default;
};

// Function to get a random background image
export const getRandomBackground = (): string => {
  const randomIndex = Math.floor(Math.random() * backgroundImages.length);
  return backgroundImages[randomIndex];
};

// Function to get hero background style with overlay for readability
export const getHeroBackgroundStyle = (pageName: string) => {
  const backgroundImage = getPageBackground(pageName);
  return {
    backgroundImage: `linear-gradient(rgba(14, 46, 85, 0.75), rgba(14, 46, 85, 0.75)), url(${backgroundImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  };
};

// Function to get lighter background style for content sections
export const getLightBackgroundStyle = (pageName: string) => {
  const backgroundImage = getPageBackground(pageName);
  return {
    backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.9)), url(${backgroundImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  };
};

// Function to get random hero background style for varied page experiences
export const getRandomHeroBackgroundStyle = () => {
  const backgroundImage = getRandomBackground();
  return {
    backgroundImage: `linear-gradient(rgba(14, 46, 85, 0.75), rgba(14, 46, 85, 0.75)), url(${backgroundImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  };
};

// Function to get vehicle-specific background with random selection
export const getVehicleBackgroundStyle = (vehicleId?: string) => {
  // Use a random image for vehicle pages to show variety
  const backgroundImage = getRandomBackground();
  return {
    backgroundImage: `linear-gradient(rgba(14, 46, 85, 0.75), rgba(14, 46, 85, 0.75)), url(${backgroundImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  };
};