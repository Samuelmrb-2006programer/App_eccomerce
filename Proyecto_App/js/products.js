// Base de datos de productos mockeada
const products = [
  {
    id: 1,
    name: "Turbina Dental Alta Velocidad",
    price: 350000,
    category: "Equipos",
    description: "Turbina dental de alta velocidad con luz LED, sistema push button y rodamientos cerámicos para mayor durabilidad y menor ruido.",
    image: "https://placehold.co/400x400/ffffff/111111?text=Turbina+Dental"
  },
  {
    id: 2,
    name: "Composite Resina Universal",
    price: 120000,
    category: "Materiales",
    description: "Resina compuesta nano-híbrida para restauraciones anteriores y posteriores. Excelente pulido y estética.",
    image: "https://placehold.co/400x400/ffffff/111111?text=Composite"
  },
  {
    id: 3,
    name: "Guantes de Nitrilo (Caja x 100)",
    price: 25000,
    category: "Higiene",
    description: "Guantes de nitrilo libres de polvo, color azul. Alta resistencia a punciones y químicos.",
    image: "https://placehold.co/400x400/ffffff/111111?text=Guantes+Nitrilo"
  },
  {
    id: 4,
    name: "Brackets Metálicos (Caso completo)",
    price: 85000,
    category: "Ortodoncia",
    description: "Sistema de brackets metálicos Mini Roth 0.22, perfil bajo para mayor confort del paciente.",
    image: "https://placehold.co/400x400/ffffff/111111?text=Brackets"
  },
  {
    id: 5,
    name: "Sutura Seda Negra (Docena)",
    price: 45000,
    category: "Materiales",
    description: "Sutura no absorbible de seda trenzada negra con aguja reverso cortante 3/8 círculo.",
    image: "https://placehold.co/400x400/ffffff/111111?text=Sutura"
  },
  {
    id: 6,
    name: "Kit de Fresas Diamantadas",
    price: 55000,
    category: "Instrumentos",
    description: "Set de 10 fresas diamantadas de diferentes formas para preparación de cavidades y tallado.",
    image: "https://placehold.co/400x400/ffffff/111111?text=Fresas"
  },
  {
    id: 7,
    name: "Eyectores de Saliva (Bolsa x 100)",
    price: 15000,
    category: "Higiene",
    description: "Eyectores desechables transparentes con punta removible y alambre de cobre interno.",
    image: "https://placehold.co/400x400/ffffff/111111?text=Eyectores"
  },
  {
    id: 8,
    name: "Baberos Odontológicos (x 100)",
    price: 18000,
    category: "Higiene",
    description: "Baberos impermeables de 3 capas (2 papel, 1 plástico) en color azul.",
    image: "https://placehold.co/400x400/ffffff/111111?text=Baberos"
  },
  {
    id: 9,
    name: "Rollos de Algodón (x 500)",
    price: 12000,
    category: "Materiales",
    description: "Rollos de algodón 100% absorbente, no estéril. Tamaño #2.",
    image: "https://placehold.co/400x400/ffffff/111111?text=Algodon"
  },
  {
    id: 10,
    name: "Anestesia Lidocaína 2% (Caja x 50)",
    price: 75000,
    category: "Materiales",
    description: "Cartuchos de anestesia local de Lidocaína al 2% con Epinefrina 1:80.000.",
    image: "https://placehold.co/400x400/ffffff/111111?text=Anestesia"
  },
  {
    id: 11,
    name: "Set de Espátulas de Resina",
    price: 65000,
    category: "Instrumentos",
    description: "Kit de 4 espátulas de titanio antiadherentes para modelado de resina compuesta.",
    image: "https://placehold.co/400x400/ffffff/111111?text=Espatulas"
  },
  {
    id: 12,
    name: "Porta Amalgama Metálico",
    price: 22000,
    category: "Instrumentos",
    description: "Instrumento doble activo en acero inoxidable para la inserción de amalgama.",
    image: "https://placehold.co/400x400/ffffff/111111?text=Porta+Amalgama"
  }
];

// Función para formatear precio a COP
const formatPrice = (price) => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0
  }).format(price);
};

// Exponer globalmente si estamos en el navegador
window.products = products;
window.formatPrice = formatPrice;
