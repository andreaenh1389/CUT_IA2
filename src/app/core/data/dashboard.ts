import { ChartOptions } from "src/app/store/Crypto/crypto_model";

/**
 * === Monitoreo CUT Tonalá — Datos simulados (mock) ===
 * - Personas y camiones detectados por YOLO
 * - Entradas E1 / E2, cámaras, KPIs y gráficos
 * - Se mantienen los nombres originales de export para compatibilidad
 */

/**
 * Resumen por cámaras/entradas (antes: BestSelling)
 * Campos reusados:
 *  - pName: nombre/ubicación
 *  - date: última actualización
 *  - price: promedio personas/hora
 *  - orders: camiones/hora
 *  - stock: estado de la cámara
 *  - amount: total del día (personas)
 */
const BestSelling = [
  {
    image: "assets/images/products/img-1.png",
    pName: "Entrada 1 - Acceso Principal",
    date: "Actualizado: 07:30",
    price: "82",            // prom. personas/h
    orders: "3",            // camiones/h
    stock: "Operativa",
    amount: "178"           // total acumulado personas hoy
  },
  {
    image: "assets/images/products/img-2.png",
    pName: "Entrada 2 - Acceso Secundario",
    date: "Actualizado: 07:28",
    price: "41",
    orders: "1",
    stock: "Operativa",
    amount: "96"
  },
  {
    image: "assets/images/products/img-3.png",
    pName: "Estacionamiento Norte",
    date: "Actualizado: 07:25",
    price: "22",
    orders: "0",
    stock: "Operativa",
    amount: "58"
  },
  {
    image: "assets/images/products/img-4.png",
    pName: "Estacionamiento Sur",
    date: "Actualizado: 07:22",
    price: "17",
    orders: "0",
    stock: "Mantenimiento",
    amount: "34"
  },
  {
    image: "assets/images/products/img-5.png",
    pName: "Parada Externa (Transporte)",
    date: "Actualizado: 07:29",
    price: "35",
    orders: "5",
    stock: "Operativa",
    amount: "121"
  }
];

/**
 * Top de rutas / afluencia (antes: TopSelling)
 *  - type = tipo: Ruta/Línea
 *  - stock = afluencia diaria
 *  - amount = personas acumuladas semana
 *  - percentage = ocupación estimada %
 */
const TopSelling = [
  {
    image: "assets/images/companies/img-1.png",
    pName: "Ruta 380",
    subtitle: "Ingreso por E1",
    type: "Transporte público",
    stock: "1120",
    amount: "7420",
    percentage: "78"
  },
  {
    image: "assets/images/companies/img-2.png",
    pName: "Ruta 619",
    subtitle: "Ingreso por E2",
    type: "Transporte público",
    stock: "640",
    amount: "3890",
    percentage: "61"
  },
  {
    image: "assets/images/companies/img-3.png",
    pName: "Ruta 275-B",
    subtitle: "Parada externa",
    type: "Transporte público",
    stock: "480",
    amount: "3120",
    percentage: "69"
  },
  {
    image: "assets/images/companies/img-4.png",
    pName: "Bici+Peatón",
    subtitle: "Varios accesos",
    type: "Movilidad mixta",
    stock: "980",
    amount: "5280",
    percentage: "34"
  },
  {
    image: "assets/images/companies/img-5.png",
    pName: "Transporte Interno",
    subtitle: "Circuito CUT",
    type: "Shuttle",
    stock: "210",
    amount: "915",
    percentage: "42"
  }
];

/**
 * Eventos recientes (antes: Recentelling)
 *  - product = tipo (Persona/Camión)
 *  - vendor = cámara/entrada
 *  - status = estado
 *  - rating/average: confianza del modelo
 */
const Recentelling = [
  {
    id: "#CUT-001",
    image: "assets/images/users/avatar-1.jpg",
    customer: "Detección múltiple",
    product: "Personas",
    amount: "15",
    vendor: "Entrada 1",
    status: "OK",
    rating: "0.93",
    average: "93"
  },
  {
    id: "#CUT-002",
    image: "assets/images/users/avatar-2.jpg",
    customer: "Camión identificado",
    product: "Camión",
    amount: "1",
    vendor: "Parada Externa",
    status: "OK",
    rating: "0.88",
    average: "88"
  },
  {
    id: "#CUT-003",
    image: "assets/images/users/avatar-3.jpg",
    customer: "Conteo horario",
    product: "Personas",
    amount: "32",
    vendor: "Entrada 2",
    status: "OK",
    rating: "0.90",
    average: "90"
  },
  {
    id: "#CUT-004",
    image: "assets/images/users/avatar-4.jpg",
    customer: "Oclusión parcial",
    product: "Personas",
    amount: "7",
    vendor: "Estac. Norte",
    status: "Revisar",
    rating: "0.74",
    average: "74"
  },
  {
    id: "#CUT-005",
    image: "assets/images/users/avatar-6.jpg",
    customer: "Retroceso de camión",
    product: "Camión",
    amount: "1",
    vendor: "Entrada 1",
    status: "OK",
    rating: "0.91",
    average: "91"
  }
];

/**
 * KPIs (antes: statData)
 *  - titles adaptados a movilidad
 *  - value: números de ejemplo (mock)
 *  - link: acciones comunes del tablero
 */
const statData = [
  {
    title: "PERSONAS HOY",
    value: 258,
    icon: "bx-user",
    persantage: "5.2",
    profit: "up",
    icon_color: "text-primary",
    icon_bg_color: "bg-primary-subtle",
    link: "Ver detalle de personas"
  },
  {
    title: "CAMIONES HOY",
    value: 12,
    icon: "bx-bus",
    persantage: "1.8",
    profit: "up",
    icon_color: "text-info",
    icon_bg_color: "bg-info-subtle",
    link: "Ver detalle de camiones"
  },
  {
    title: "HORA PICO",
    value: 7.30, // 7:30
    icon: "bx-time",
    persantage: "—",
    profit: "equal",
    icon_color: "text-primary",
    icon_bg_color: "bg-primary-subtle",
    link: "Histórico de hora pico"
  },
  {
    title: "ENTRADA MÁS USADA (E1)",
    value: 178,
    icon: "bx-door-open",
    persantage: "64",
    profit: "up",
    icon_color: "text-info",
    icon_bg_color: "bg-info-subtle",
    link: "Distribución por entrada"
  }
];

/**
 * Indicadores extra (antes: cryptostatData)
 */
const cryptostatData = [
  {
    title: "PERSONAS (SEMANA)",
    value: 2390.68,
    icon: "ri-user-follow-fill",
    persantage: "6.24",
    profit: "up"
  },
  {
    title: "CAMIONES (SEMANA)",
    value: 195.0,
    icon: "ri-bus-2-fill",
    persantage: "3.67",
    profit: "up"
  },
  {
    title: "OCUPACIÓN ESTIMADA %",
    value: 54.8,
    icon: "ri-pulse-fill",
    persantage: "1.20",
    profit: "down"
  }
];

/**
 * Gráficos pequeños tipo sparkline (se conservan nombres crypto*Chart)
 * Los usamos para pequeñas tarjetas: Entrada 1, Entrada 2, Camiones, etc.
 */
const cryptoBitcoinChart: ChartOptions = {
  series: [{ name: "Entrada 1", data: [10, 35, 80, 95, 70, 55, 38, 22] }],
  chart: { width: 130, height: 50, type: "area", sparkline: { enabled: true }, toolbar: { show: false } },
  dataLabels: { enabled: false },
  stroke: { curve: "smooth", width: 1.5 },
  fill: { type: "gradient", gradient: { shadeIntensity: 1, inverseColors: false, opacityFrom: 0.45, opacityTo: 0.05, stops: [50, 100, 100, 100] } },
  colors: ["#3fb950"]
};

const cryptolitecoinChart: ChartOptions = {
  series: [{ name: "Entrada 2", data: [8, 22, 41, 60, 44, 31, 18, 9] }],
  chart: { width: 130, height: 46, type: "area", sparkline: { enabled: true }, toolbar: { show: false } },
  dataLabels: { enabled: false },
  stroke: { curve: "smooth", width: 1.5 },
  fill: { type: "gradient", gradient: { shadeIntensity: 1, inverseColors: false, opacityFrom: 0.45, opacityTo: 0.05, stops: [50, 100, 100, 100] } },
  colors: ["#3fb950"]
};

const cryptoEatherreumChart: ChartOptions = {
  series: [{ name: "Camiones (E1+E2)", data: [0, 1, 2, 3, 2, 1, 2, 1] }],
  chart: { width: 130, height: 46, type: "area", sparkline: { enabled: true }, toolbar: { show: false } },
  dataLabels: { enabled: false },
  stroke: { curve: "smooth", width: 1.5 },
  fill: { type: "gradient", gradient: { shadeIntensity: 1, inverseColors: false, opacityFrom: 0.45, opacityTo: 0.05, stops: [50, 100, 100, 100] } },
  colors: ["#3fb950"]
};

const cryptoBinanceChart: ChartOptions = {
  series: [{ name: "Personas/h Promedio", data: [25, 48, 72, 90, 60, 42, 28, 15] }],
  chart: { width: 130, height: 46, type: "area", sparkline: { enabled: true }, toolbar: { show: false } },
  dataLabels: { enabled: false },
  stroke: { curve: "smooth", width: 1.5 },
  fill: { type: "gradient", gradient: { shadeIntensity: 1, inverseColors: false, opacityFrom: 0.45, opacityTo: 0.05, stops: [50, 100, 100, 100] } },
  colors: ["#f06548"]
};

const cryptoDashChart: ChartOptions = {
  series: [{ name: "Ocupación %", data: [20, 45, 58, 64, 49, 41, 33, 26] }],
  chart: { width: 130, height: 46, type: "area", sparkline: { enabled: true }, toolbar: { show: false } },
  dataLabels: { enabled: false },
  stroke: { curve: "smooth", width: 1.5 },
  fill: { type: "gradient", gradient: { shadeIntensity: 1, inverseColors: false, opacityFrom: 0.45, opacityTo: 0.05, stops: [50, 100, 100, 100] } },
  colors: ["#3fb950"]
};

const cryptoTetherChart: ChartOptions = {
  series: [{ name: "Eventos (min)", data: [2, 6, 12, 15, 13, 7, 4, 3] }],
  chart: { width: 130, height: 46, type: "area", sparkline: { enabled: true }, toolbar: { show: false } },
  dataLabels: { enabled: false },
  stroke: { curve: "smooth", width: 1.5 },
  fill: { type: "gradient", gradient: { shadeIntensity: 1, inverseColors: false, opacityFrom: 0.45, opacityTo: 0.05, stops: [50, 100, 100, 100] } },
  colors: ["#3fb950"]
};

const cryptoNeoChart: ChartOptions = {
  series: [{ name: "Alertas leves", data: [0, 1, 0, 2, 1, 1, 0, 1] }],
  chart: { width: 130, height: 46, type: "area", sparkline: { enabled: true }, toolbar: { show: false } },
  dataLabels: { enabled: false },
  stroke: { curve: "smooth", width: 1.5 },
  fill: { type: "gradient", gradient: { shadeIntensity: 1, inverseColors: false, opacityFrom: 0.45, opacityTo: 0.05, stops: [50, 100, 100, 100] } },
  colors: ["#f06548"]
};

/**
 * Cámaras/entradas (antes: cryptoCurrencies)
 * Se usan mismos campos para compatibilidad con plantillas.
 *  - coinName = nombre de cámara
 *  - price = personas hoy
 *  - change = variación %
 *  - balance = personas semana
 *  - coin = camiones hoy
 */
const cryptoCurrencies = [
  {
    image: "assets/images/svg/crypto-icons/btc.svg",
    coinName: "Cámara E1",
    price: "178",
    change: "5.26",
    profit: "up",
    balance: "914",
    coin: "6"
  },
  {
    image: "assets/images/svg/crypto-icons/ltc.svg",
    coinName: "Cámara E2",
    price: "96",
    change: "3.07",
    profit: "down",
    balance: "612",
    coin: "3"
  },
  {
    image: "assets/images/svg/crypto-icons/eth.svg",
    coinName: "Parada Externa",
    price: "121",
    change: "7.13",
    profit: "up",
    balance: "705",
    coin: "9"
  },
  {
    image: "assets/images/svg/crypto-icons/bnb.svg",
    coinName: "Estac. Norte",
    price: "58",
    change: "0.97",
    profit: "up",
    balance: "248",
    coin: "0"
  },
  {
    image: "assets/images/svg/crypto-icons/usdt.svg",
    coinName: "Estac. Sur",
    price: "34",
    change: "1.08",
    profit: "down",
    balance: "190",
    coin: "0"
  },
  {
    image: "assets/images/svg/crypto-icons/dash.svg",
    coinName: "Pasillo Biblioteca",
    price: "73",
    change: "4.52",
    profit: "up",
    balance: "321",
    coin: "0"
  },
  {
    image: "assets/images/svg/crypto-icons/neo.svg",
    coinName: "Centro Cultural",
    price: "61",
    change: "2.87",
    profit: "down",
    balance: "276",
    coin: "0"
  },
  {
    image: "assets/images/svg/crypto-icons/doge.svg",
    coinName: "Laboratorios",
    price: "54",
    change: "3.45",
    profit: "up",
    balance: "243",
    coin: "0"
  }
];

/**
 * Top Performers (ahora: Zonas con mayor flujo)
 *  - price = personas/h promedio
 *  - change = personas en el día
 *  - balance = ocupación %
 *  - percentage = variación semanal %
 */
const cryptoTopPerformers = [
  { image: "assets/images/svg/crypto-icons/btc.svg", coinName: "Entrada 1", price: "82",  change: "178", profit: "up",   balance: "67.21", percentage: "4.33" },
  { image: "assets/images/svg/crypto-icons/eth.svg", coinName: "Parada Externa", price: "61", change: "121", profit: "up", balance: "51.19", percentage: "5.64" },
  { image: "assets/images/svg/crypto-icons/aave.svg", coinName: "Entrada 2", price: "41", change: "96", profit: "down", balance: "59.01", percentage: "4.08" },
  { image: "assets/images/svg/crypto-icons/doge.svg", coinName: "Pasillo Biblioteca", price: "43", change: "73", profit: "up", balance: "74.05", percentage: "3.12" },
  { image: "assets/images/svg/crypto-icons/bnb.svg", coinName: "Estac. Norte", price: "22", change: "58", profit: "down", balance: "61.05", percentage: "2.02" },
  { image: "assets/images/svg/crypto-icons/ltc.svg", coinName: "Estac. Sur", price: "17", change: "34", profit: "up", balance: "33.12", percentage: "1.92" }
];

/**
 * Noticias / boletín (antes: cryptoNewsFeed)
 */
const cryptoNewsFeed = [
  {
    image: "assets/images/small/img-1.jpg",
    content: "Se calibró la Cámara E1 para mejorar detección de camiones.",
    date: "Mar 04, 2025",
    time: "07:15 AM"
  },
  {
    image: "assets/images/small/img-2.jpg",
    content: "Actualización YOLOv8n a YOLOv8s en servidor GPU.",
    date: "Mar 02, 2025",
    time: "06:40 PM"
  },
  {
    image: "assets/images/small/img-3.jpg",
    content: "Se agrega zona de 'Parada Externa' al mapa de cámaras.",
    date: "Feb 27, 2025",
    time: "11:10 AM"
  },
  {
    image: "assets/images/small/img-6.jpg",
    content: "Se corrigió conteo duplicado por oclusión en Estac. Norte.",
    date: "Feb 25, 2025",
    time: "05:22 PM"
  }
];

/**
 * Indicadores analíticos (antes: analyticstatData)
 */
const analyticstatData = [
  { title: "Cámaras operativas", value: 7,  icon: "camera",  persantage: "0",    profit: "up" },
  { title: "Alertas activas",     value: 2,  icon: "alert-triangle", persantage: "—", profit: "down" },
  { title: "Prom. permanencia (min)", value: 3.4, icon: "clock", persantage: "0.24", profit: "down" },
  { title: "Ocupación promedio %", value: 33.5, icon: "activity", persantage: "1.05", profit: "up" }
];

/**
 * Top “páginas” (antes: analyticTopPages) → ahora “Top cámaras por actividad”
 *  - page: id/alias de cámara
 *  - active: eventos/h
 *  - users: % del total
 */
const analyticTopPages = [
  { page: "Cam-E1", active: "99", users: "25.3" },
  { page: "Parada-Externa", active: "86", users: "22.7" },
  { page: "Cam-E2", active: "64", users: "18.7" },
  { page: "Estac-Norte", active: "53", users: "14.2" },
  { page: "Pasillo-Biblio", active: "33", users: "12.6" },
  { page: "Centro-Cultural", active: "20", users: "10.9" },
  { page: "Laboratorios", active: "10", users: "7.3" }
];

export {
  analyticstatData,
  analyticTopPages,
  BestSelling,
  TopSelling,
  Recentelling,
  statData,
  cryptostatData,
  cryptoBitcoinChart,
  cryptolitecoinChart,
  cryptoEatherreumChart,
  cryptoBinanceChart,
  cryptoDashChart,
  cryptoTetherChart,
  cryptoNeoChart,
  cryptoCurrencies,
  cryptoTopPerformers,
  cryptoNewsFeed
};
