export interface Municipality {
  name: string;
  type: 'Town' | 'City' | 'Village';
  slug: string;
  url: string;
  population: number;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export const BETHANY_BEACH_AREA_MUNICIPALITIES: Municipality[] = [
  { name: 'Bethany Beach', type: 'Town', slug: 'bethany-beach', url: '/bethany-beach-golf-carts', population: 954, coordinates: { lat: 38.5407, lng: -75.0635 } },
  { name: 'South Bethany', type: 'Town', slug: 'south-bethany', url: '/south-bethany-golf-carts', population: 449, coordinates: { lat: 38.5181, lng: -75.0657 } },
  { name: 'Fenwick Island', type: 'Town', slug: 'fenwick-island', url: '/fenwick-island-golf-carts', population: 343, coordinates: { lat: 38.4604, lng: -75.0535 } },
  { name: 'Ocean View', type: 'Town', slug: 'ocean-view', url: '/ocean-view-golf-carts', population: 2049, coordinates: { lat: 38.5426, lng: -75.0893 } },
  { name: 'Millville', type: 'Town', slug: 'millville', url: '/millville-golf-carts', population: 544, coordinates: { lat: 38.5648, lng: -75.1565 } },
  { name: 'Dagsboro', type: 'Town', slug: 'dagsboro', url: '/dagsboro-golf-carts', population: 870, coordinates: { lat: 38.5501, lng: -75.2471 } },
  { name: 'Frankford', type: 'Town', slug: 'frankford', url: '/frankford-golf-carts', population: 790, coordinates: { lat: 38.5109, lng: -75.2335 } },
  { name: 'Selbyville', type: 'Town', slug: 'selbyville', url: '/selbyville-golf-carts', population: 2731, coordinates: { lat: 38.4582, lng: -75.2235 } },
  { name: 'Bethel', type: 'Town', slug: 'bethel', url: '/bethel-golf-carts', population: 239, coordinates: { lat: 38.5590, lng: -75.6293 } },
  { name: 'Dewey Beach', type: 'Town', slug: 'dewey-beach', url: '/dewey-beach-golf-carts', population: 353, coordinates: { lat: 38.6928, lng: -75.0713 } },
  { name: 'Rehoboth Beach', type: 'City', slug: 'rehoboth-beach', url: '/rehoboth-beach-golf-carts', population: 1108, coordinates: { lat: 38.7209, lng: -75.0760 } },
  { name: 'Lewes', type: 'City', slug: 'lewes', url: '/lewes-golf-carts', population: 3303, coordinates: { lat: 38.7747, lng: -75.1412 } }
];