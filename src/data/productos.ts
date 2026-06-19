import Aprilia from "../assets/Aprilia.jpg";
import Artistica from "../assets/Artistica.jpg";
import BajajChetak from "../assets/BajajChetak.jpg";
import HeroDash from "../assets/HeroDash.jpg";
import Honda from "../assets/Honda.jpg";
import HondaActiva from "../assets/HondaActiva.jpg";
import HondaDio from "../assets/HondaDio.jpg";
import HondaElit from "../assets/HondaElit.jpg";
import HondaNavi from "../assets/HondaNavi.jpg";
import Italika from "../assets/Italika.jpg";
import KTM from "../assets/KTM.jpg";
import Kymco from "../assets/Kymco.jpg";
import KymcoAgility from "../assets/KymcoAgility.jpg";
import NIU from "../assets/NIU.jpg";
import Peugeot from "../assets/Peugeot.jpg";
import Piaggio from "../assets/Piaggio.jpg";
import Segway from "../assets/Segway.jpg";
import Suzuki1 from "../assets/Suzuki1.jpg";
import Suzuki2 from "../assets/Suzuki2.jpg";
import SuzukiAddress from "../assets/SuzukiAddres.jpg";
import SYM from "../assets/SYM.jpg";

export interface Product {
  id: number;
  title: string;
  image: string;
  price: number;
  categoria: string;
  description: string;
  stock: number;
}

export const products: Product[] = [
  {
    id: 1,
    title: "Aprilia",
    image: Aprilia,
    price: 95000,
    categoria: "pasolas",
    description: "Moto deportiva ligera y moderna",
    stock: 5,
  },
  {
    id: 2,
    title: "Artistica",
    image: Artistica,
    price: 120000,
    categoria: "pasolas",
    description: "Moto deportiva elegante y potente",
    stock: 4,
  },
  {
    id: 3,
    title: "BAJAJ CHETAK",
    image: BajajChetak,
    price: 95000,
    categoria: "pasolas",
    description: "Pasola moderna y cómoda",
    stock: 6,
  },
  {
    id: 4,
    title: "Hero Dash",
    image: HeroDash,
    price: 87000,
    categoria: "pasolas",
    description: "Pasola cómoda y eficiente",
    stock: 8,
  },
  {
    id: 5,
    title: "Honda",
    image: Honda,
    price: 150000,
    categoria: "pasolas",
    description: "Moto Honda de alto rendimiento",
    stock: 3,
  },
  {
    id: 6,
    title: "Honda Activa",
    image: HondaActiva,
    price: 78000,
    categoria: "pasolas",
    description: "Pasola económica y práctica",
    stock: 10,
  },
  {
    id: 7,
    title: "Honda Dio",
    image: HondaDio,
    price: 82000,
    categoria: "pasolas",
    description: "Diseño juvenil y dinámico",
    stock: 7,
  },
  {
    id: 8,
    title: "Honda Elite",
    image: HondaElit,
    price: 90000,
    categoria: "pasolas",
    description: "Pasola elegante y cómoda",
    stock: 5,
  },
  {
    id: 9,
    title: "Honda Navi",
    image: HondaNavi,
    price: 95000,
    categoria: "pasolas",
    description: "Moto compacta ideal para ciudad",
    stock: 6,
  },
  {
    id: 10,
    title: "Italika",
    image: Italika,
    price: 68000,
    categoria: "pasolas",
    description: "Moto económica y resistente",
    stock: 9,
  },
  {
    id: 11,
    title: "KTM",
    image: KTM,
    price: 180000,
    categoria: "pasolas",
    description: "Moto deportiva extrema",
    stock: 2,
  },
  {
    id: 12,
    title: "Kymco",
    image: Kymco,
    price: 99000,
    categoria: "pasolas",
    description: "Pasola moderna y segura",
    stock: 5,
  },
  {
    id: 13,
    title: "Kymco Agility",
    image: KymcoAgility,
    price: 102000,
    categoria: "pasolas",
    description: "Pasola ágil y eficiente",
    stock: 4,
  },
  {
    id: 14,
    title: "NIU",
    image: NIU,
    price: 130000,
    categoria: "pasolas",
    description: "Moto eléctrica innovadora",
    stock: 3,
  },
  {
    id: 15,
    title: "Peugeot",
    image: Peugeot,
    price: 115000,
    categoria: "pasolas",
    description: "Pasola con diseño europeo",
    stock: 4,
  },
  {
    id: 16,
    title: "Piaggio",
    image: Piaggio,
    price: 125000,
    categoria: "pasolas",
    description: "Pasola italiana clásica",
    stock: 5,
  },
  {
    id: 17,
    title: "Segway",
    image: Segway,
    price: 210000,
    categoria: "pasolas",
    description: "Moto eléctrica premium",
    stock: 2,
  },
  {
    id: 18,
    title: "Suzuki 1",
    image: Suzuki1,
    price: 98000,
    categoria: "pasolas",
    description: "Moto Suzuki confiable",
    stock: 6,
  },
  {
    id: 19,
    title: "Suzuki 2",
    image: Suzuki2,
    price: 110000,
    categoria: "pasolas",
    description: "Moto urbana moderna",
    stock: 4,
  },
  {
    id: 20,
    title: "Suzuki Address",
    image: SuzukiAddress,
    price: 93000,
    categoria: "pasolas",
    description: "Pasola compacta y cómoda",
    stock: 7,
  },
  {
    id: 21,
    title: "SYM",
    image: SYM,
    price: 97000,
    categoria: "pasolas",
    description: "Pasola eficiente y moderna",
    stock: 5,
  },
];