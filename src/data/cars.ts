import ferrariImg from "@/assets/car-ferrari.jpg";
import lamborghiniImg from "@/assets/car-lamborghini.jpg";
import bmwImg from "@/assets/car-bmw.jpg";
import mercedesImg from "@/assets/car-mercedes.jpg";
import audiImg from "@/assets/car-audi.jpg";
import mclarenImg from "@/assets/car-mclaren.jpg";

export interface Car {
  id: number;
  name: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  image: string;
  specs: {
    power: string;
    acceleration: string;
    topSpeed: string;
    transmission: string;
  };
  description: string;
  category: "Sport" | "GT" | "Berline" | "SUV";
  available: boolean;
}

export const cars: Car[] = [
  {
    id: 1,
    name: "Ferrari 488 GTB",
    brand: "Ferrari",
    model: "488 GTB",
    year: 2024,
    price: 289000,
    image: ferrariImg,
    specs: {
      power: "670 ch",
      acceleration: "3.0s 0-100",
      topSpeed: "330 km/h",
      transmission: "Dual-clutch 7 vitesses",
    },
    description: "Un chef-d'œuvre de performance italienne. Le V8 biturbo de 3.9L redéfinit les limites du possible.",
    category: "Sport",
    available: true,
  },
  {
    id: 2,
    name: "Lamborghini Huracán",
    brand: "Lamborghini",
    model: "Huracán EVO",
    year: 2024,
    price: 235000,
    image: lamborghiniImg,
    specs: {
      power: "640 ch",
      acceleration: "2.9s 0-100",
      topSpeed: "325 km/h",
      transmission: "LDF 7 vitesses",
    },
    description: "Taureau de Sant'Agata déchaîné. Agilité chirurgicale et son V10 atmosphérique légendaire.",
    category: "Sport",
    available: true,
  },
  {
    id: 3,
    name: "BMW M3 Competition",
    brand: "BMW",
    model: "M3 Competition",
    year: 2024,
    price: 98000,
    image: bmwImg,
    specs: {
      power: "510 ch",
      acceleration: "3.5s 0-100",
      topSpeed: "290 km/h",
      transmission: "M Steptronic 8 vitesses",
    },
    description: "La berline de performance parfaite. Polyvalence quotidienne avec une âme de circuit.",
    category: "Berline",
    available: true,
  },
  {
    id: 4,
    name: "Mercedes-AMG GT S",
    brand: "Mercedes",
    model: "AMG GT S",
    year: 2024,
    price: 165000,
    image: mercedesImg,
    specs: {
      power: "585 ch",
      acceleration: "3.8s 0-100",
      topSpeed: "310 km/h",
      transmission: "AMG Speedshift 9G",
    },
    description: "Élégance allemande à l'état pur. Le V8 biturbo chante une mélodie inoubliable.",
    category: "GT",
    available: true,
  },
  {
    id: 5,
    name: "Audi RS6 Avant",
    brand: "Audi",
    model: "RS6 Avant",
    year: 2024,
    price: 125000,
    image: audiImg,
    specs: {
      power: "600 ch",
      acceleration: "3.4s 0-100",
      topSpeed: "305 km/h",
      transmission: "Tiptronic 8 vitesses",
    },
    description: "Le break de sport ultime. Pratique la semaine, dévore les circuits le week-end.",
    category: "GT",
    available: true,
  },
  {
    id: 6,
    name: "McLaren 720S",
    brand: "McLaren",
    model: "720S",
    year: 2024,
    price: 310000,
    image: mclarenImg,
    specs: {
      power: "720 ch",
      acceleration: "2.9s 0-100",
      topSpeed: "341 km/h",
      transmission: "SSG 7 vitesses",
    },
    description: "Aérodynamique active, carbone partout. Une formule 1 avec des plaques d'immatriculation.",
    category: "Sport",
    available: true,
  },
];

export const brands = ["Toutes", "Ferrari", "Lamborghini", "BMW", "Mercedes", "Audi", "McLaren"];
export const categories = ["Toutes", "Sport", "GT", "Berline", "SUV"];
