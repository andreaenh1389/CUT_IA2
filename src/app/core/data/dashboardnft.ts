/**
 * Monitoreo CUT Tonalá – Datos adaptados (mock)
 * Reusa los mismos nombres/exportaciones para compatibilidad con la UI.
 */

/**
 * Stat Counter (antes: nftstatData)
 */
const nftstatData = [
  {
    icon: 'bx-user',
    title: 'Personas detectadas hoy',
    value: 258,
    persantage: '5.20',
    profit: 'up',
    bg_color: 'success'
  },
  {
    icon: 'bx-bus',
    title: 'Camiones registrados hoy',
    value: 12,
    persantage: '1.80',
    profit: 'up',
    bg_color: 'primary'
  }
];

/**
 * Cámaras/Zonas destacadas (antes: nftfeaturedData)
 * - likes: detecciones totales hoy
 * - highest: personas hoy
 * - price: camiones hoy
 */
const nftfeaturedData = [
  {
    id: 1,
    img: 'assets/images/nft/img-03.jpg',
    likes: '178',
    title: 'Entrada 1 - Acceso Principal',
    category: 'Entrada',
    highest: 'Personas: 178',
    price: 'Camiones: 6'
  },
  {
    id: 2,
    img: 'assets/images/nft/img-01.jpg',
    likes: '96',
    title: 'Entrada 2 - Acceso Secundario',
    category: 'Entrada',
    highest: 'Personas: 96',
    price: 'Camiones: 3'
  },
  {
    id: 3,
    img: 'assets/images/nft/img-06.jpg',
    likes: '121',
    title: 'Parada Externa (Transporte)',
    category: 'Transporte',
    highest: 'Personas: 121',
    price: 'Camiones: 9'
  },
  {
    id: 4,
    img: 'assets/images/nft/img-04.jpg',
    likes: '58',
    title: 'Estacionamiento Norte',
    category: 'Estacionamiento',
    highest: 'Personas: 58',
    price: 'Camiones: 0'
  }
];

/**
 * Resumen reciente por zona (antes: nftrecentData)
 * - volume: personas hoy
 * - hours: variación % vs. ayer
 * - creators: camiones hoy
 * - items: eventos hoy
 * - icon/iconClass/color: para flecha y color en tarjetas
 */
const nftrecentData = [
  {
    id: 1,
    img: 'assets/images/nft/img-02.jpg',
    title: 'Entrada 1',
    category: 'Personas',
    icon: 'assets/images/svg/crypto-icons/btc.svg',
    volume: '178',
    hours: 5.26,
    creators: '6',
    items: '320',
    iconClass: 'trending-up',
    color: 'text-success'
  },
  {
    id: 2,
    img: 'assets/images/nft/img-03.jpg',
    title: 'Entrada 2',
    category: 'Personas',
    icon: 'assets/images/svg/crypto-icons/ltc.svg',
    volume: '96',
    hours: 3.07,
    creators: '3',
    items: '205',
    textColor: true,
    iconClass: 'trending-down',
    color: 'text-danger'
  },
  {
    id: 3,
    img: 'assets/images/nft/img-01.jpg',
    title: 'Parada Externa',
    category: 'Transporte',
    icon: 'assets/images/svg/crypto-icons/etc.svg',
    volume: '121',
    hours: 7.13,
    creators: '9',
    items: '182',
    iconClass: 'trending-up',
    color: 'text-success'
  },
  {
    id: 4,
    img: 'assets/images/nft/img-06.jpg',
    title: 'Estacionamiento Norte',
    category: 'Personas',
    icon: 'assets/images/svg/crypto-icons/dash.svg',
    volume: '58',
    hours: 0.97,
    creators: '0',
    items: '74',
    iconClass: 'trending-up',
    color: 'text-success'
  },
  {
    id: 5,
    img: 'assets/images/nft/img-04.jpg',
    title: 'Pasillo Biblioteca',
    category: 'Personas',
    icon: 'assets/images/svg/crypto-icons/bnb.svg',
    volume: '73',
    hours: 1.08,
    creators: '0',
    items: '121',
    textColor: true,
    iconClass: 'trending-down',
    color: 'text-danger'
  },
  {
    id: 6,
    img: 'assets/images/nft/img-05.jpg',
    title: 'Centro Cultural',
    category: 'Personas',
    icon: 'assets/images/svg/crypto-icons/usdt.svg',
    volume: '61',
    hours: 4.52,
    creators: '0',
    items: '98',
    iconClass: 'trending-up',
    color: 'text-success'
  }
];

/**
 * Colecciones Top (antes: nfttopCollectionData)
 * - category: grupo de zonas
 * - items: cantidad aproximada de eventos/cámaras
 */
const nfttopCollectionData = [
  { id: 1, img: 'assets/images/nft/img-03.jpg', category: 'Entradas (E1/E2)', items: '2 cámaras' },
  { id: 2, img: 'assets/images/nft/img-04.jpg', category: 'Transporte',        items: '1 cámara'  },
  { id: 3, img: 'assets/images/nft/img-06.jpg', category: 'Estacionamientos',  items: '2 cámaras' },
  { id: 4, img: 'assets/images/nft/img-01.jpg', category: 'Interiores',        items: '3 cámaras' }
];

/**
 * Cámaras populares (antes: nftpopularData)
 * - author: ubicación
 * - price: personas acumuladas (semana)
 */
const nftpopularData = [
  { id: 1, img: 'assets/images/nft/img-02.jpg', author: 'Entrada 1',        price: '914 pers.' },
  { id: 2, img: 'assets/images/nft/img-01.jpg', author: 'Parada Externa',   price: '705 pers.' },
  { id: 3, img: 'assets/images/nft/img-04.jpg', author: 'Entrada 2',        price: '612 pers.' },
  { id: 4, img: 'assets/images/users/avatar-1.jpg', author: 'Pasillo Biblioteca', price: '321 pers.' }
];

export {
  nftstatData,
  nftfeaturedData,
  nftrecentData,
  nfttopCollectionData,
  nftpopularData
};
