import { Component, OnInit } from '@angular/core';
import { circle, latLng, tileLayer } from 'leaflet';
import { analyticTopPages } from 'src/app/core/data';


@Component({
  selector: 'app-analytics',
  templateUrl: './analytics.component.html',
  styleUrls: ['./analytics.component.scss'],
  standalone: false
})
export class AnalyticsComponent implements OnInit {

  // breadcrumb
  breadCrumbItems!: Array<{}>;

  // widgets / tablas
  statData!: any[];
  TopPages: any;

  // charts (existentes)
  basicBarChart: any;        // Camiones por hora
  basicColumnChart: any;     // Comparativa E1 vs E2 (personas)
  basicHeatmapChart: any;    // (Legacy) Heatmap Hora × Día — ya no se usa, pero lo dejamos definido
  simpleDonutChart: any;     // Personas por Entrada (E1/E2)

  // NUEVOS charts
  horaFlujoChart: any;       // Área (Personas + Camiones por hora)
  topHorariosChart: any;     // Barras horizontales (Top 5 horas)

  constructor() {}

  ngOnInit(): void {
    // Migas de pan
    this.breadCrumbItems = [
      { label: 'Dashboards' },
      { label: 'Analítica', active: true }
    ];

    // Datos de ejemplo (widgets) — ajusta cuando conectes backend
    this.statData = [
  { title: 'Personas detectadas hoy', value: 1284,      icon: 'user',   persantage: 12.4, profit: 'up' },
  { title: 'Camiones detectados hoy', value: 86,        icon: 'truck',  persantage: 4.2,  profit: 'up' },
  { title: 'Hora pico (personas)',     value: '07:30',  icon: 'clock',  persantage: 0,    profit: ''   },
  { title: 'Entrada más usada',        value: 'Entrada 1', icon: 'log-in', persantage: 0, profit: '' }
];


    // Tabla “TopPages”: reutilízala como Top Cámaras/Entradas
    this.TopPages = analyticTopPages;

    // Inicializa charts con esquema YOLO/CUT
    this._basicBarChart('["--vz-info"]');                       // barras (camiones/hora)
    this._basicColumnChart('["--vz-primary","--vz-info"]');     // columnas (E1 vs E2)
    // this._basicHeatmapChart('["--vz-warning","--vz-danger"]'); // (legacy) NO la llamamos ya
    this._simpleDonutChart('["--vz-primary","--vz-info"]');     // dona (E1/E2)

    // NUEVOS
    this._horaFlujoChart('["--vz-primary","--vz-info"]');       // Personas, Camiones por hora
    this._topHorariosChart('["--vz-primary"]');                 // Top 5 horas
  }

  // -------- utilidades --------
  num: number = 0;
  option = { startVal: this.num, useEasing: true, duration: 2, decimalPlaces: 0 };

private getChartColorsArray(colors: any) {
  colors = JSON.parse(colors);

  return colors.map((value: any) => {
    const token = String(value).trim(); // limpia espacios

    // ¿variable CSS como "--vz-primary" ?
    if (token.startsWith('--')) {
      let cssVal = getComputedStyle(document.documentElement).getPropertyValue(token);
      cssVal = cssVal.trim(); // <- CLAVE: quita espacios y saltos
      return cssVal || token; // si no existe la var, regresa el token
    }

    // ¿formato "--var, 0.2" para rgba?
    if (token.includes(',')) {
      const [varName, alphaRaw] = token.split(',');
      let base = getComputedStyle(document.documentElement).getPropertyValue(varName.trim()).trim();
      const alpha = parseFloat(alphaRaw);
      // convierte "#rrggbb" a "r,g,b" si es necesario
      if (base.startsWith('#')) {
        const bigint = parseInt(base.slice(1), 16);
        const r = (bigint >> 16) & 255, g = (bigint >> 8) & 255, b = bigint & 255;
        base = `${r}, ${g}, ${b}`;
      } else if (base.startsWith('rgb')) {
        base = base.replace(/rgba?\(|\)/g, '').trim();
      }
      return `rgba(${base}, ${isNaN(alpha) ? 1 : alpha})`;
    }

    // color literal "#hex" o "rgb(...)"
    return token;
  });
}


  private hours(): string[] {
    // 06:00 a 22:00
    const out: string[] = [];
    for (let h = 6; h <= 22; h++) {
      out.push((h < 10 ? '0' + h : h) + ':00');
    }
    return out;
  }

  private generateData(count: number, yrange: { max: number; min: number; }) {
    let i = 0;
    const series: any[] = [];
    while (i < count) {
      const x = 'h' + (i + 1).toString();
      const y = Math.floor(Math.random() * (yrange.max - yrange.min + 1)) + yrange.min;
      series.push({ x, y });
      i++;
    }
    return series;
  }

  // -------- Camiones por hora (barras horizontales) --------
  selectvalue(range: 'today' | '7d' | '30d') {
    // Ejemplos: ajusta cuando conectes datos reales
    const baseToday = [2, 5, 8, 12, 15, 18, 10, 7, 5, 4, 6, 8, 9, 7, 6, 5, 4]; // 17 horas
    const multiply = range === '7d' ? 3 : range === '30d' ? 10 : 1;

    this.basicBarChart.series = [{
      data: baseToday.map(v => v * multiply),
      name: 'Camiones'
    }];
  }

  private _basicBarChart(colors: any) {
    colors = this.getChartColorsArray(colors);
    const labels = this.hours();
    const data = [2, 5, 8, 12, 15, 18, 10, 7, 5, 4, 6, 8, 9, 7, 6, 5, 4]; // ejemplo

    this.basicBarChart = {
      series: [{ data, name: 'Camiones' }],
      chart: { type: 'bar', height: 436, toolbar: { show: false } },
      plotOptions: {
        bar: {
          borderRadius: 4,
          horizontal: true,
          distributed: false,
          dataLabels: { position: 'top' }
        }
      },
      dataLabels: {
        enabled: true,
        offsetX: 12,
        style: { fontSize: '12px', fontWeight: 400, colors: ['#adb5bd'] }
      },
      colors,
      grid: { show: false },
      xaxis: { categories: labels, title: { text: 'Camiones' } },
      legend: { show: false }
    };
  }

  // -------- Comparativa E1 vs E2 (personas) - columnas apiladas --------
  setcolumnchartvalue(range: 'today' | '7d' | '30d' | '90d') {
    // Ejemplos de personas por entrada a lo largo del día
    const baseE1 = [15, 22, 35, 48, 60, 58, 40, 30, 28, 25, 22, 20, 24, 26, 20, 18, 16];
    const baseE2 = [10, 14, 20, 28, 34, 36, 25, 20, 18, 16, 15, 14, 16, 18, 14, 12, 10];
    const factor = range === '7d' ? 3 : range === '30d' ? 10 : range === '90d' ? 30 : 1;

    this.basicColumnChart.series = [
      { name: 'Entrada 1', data: baseE1.map(v => v * factor) },
      { name: 'Entrada 2', data: baseE2.map(v => v * factor) }
    ];
  }

  private _basicColumnChart(colors: any) {
    colors = this.getChartColorsArray(colors);
    const cats = this.hours(); // eje X por horas

    this.basicColumnChart = {
      series: [
        { name: 'Entrada 1', data: [15, 22, 35, 48, 60, 58, 40, 30, 28, 25, 22, 20, 24, 26, 20, 18, 16] },
        { name: 'Entrada 2', data: [10, 14, 20, 28, 34, 36, 25, 20, 18, 16, 15, 14, 16, 18, 14, 12, 10] }
      ],
      chart: { type: 'bar', height: 306, stacked: true, toolbar: { show: false } },
      plotOptions: { bar: { horizontal: false, columnWidth: '28%', borderRadius: 6 } },
      dataLabels: { enabled: false },
      legend: {
        show: true, position: 'bottom', horizontalAlign: 'center',
        fontWeight: 400, fontSize: '10px',
        markers: { width: 9, height: 9, radius: 4 }
      },
      stroke: { show: true, width: 2, colors: ['transparent'] },
      grid: { show: false },
      colors,
      xaxis: { categories: cats, axisTicks: { show: false } },
      yaxis: { title: { text: 'Personas' } },
      fill: { opacity: 1 }
    };
  }

  // -------- (LEGACY) Heatmap Hora × Día (no se usa ya, lo dejamos por compatibilidad) --------
  private _basicHeatmapChart(colors: any) {
    colors = this.getChartColorsArray(colors);

    const count = this.hours().length; // 17
    const build = (day: string) => ({
      name: day,
      data: this.generateData(count, { min: 0, max: 90 })
    });

    this.basicHeatmapChart = {
      series: [
        build('Lun'), build('Mar'), build('Mié'), build('Jue'),
        build('Vie'), build('Sáb'), build('Dom')
      ],
      chart: { height: 400, type: 'heatmap', offsetX: 0, offsetY: -8, toolbar: { show: false } },
      dataLabels: { enabled: false },
      legend: {
        show: true, horizontalAlign: 'center', offsetY: 20,
        markers: { width: 20, height: 6, radius: 2 },
        itemMargin: { horizontal: 12, vertical: 0 }
      },
      colors,
      plotOptions: {
        heatmap: {
          colorScale: {
            ranges: [
              { from: 0, to: 50, name: '0–50', color: colors[0] },
              { from: 51, to: 100, name: '51–100', color: colors[1] }
            ]
          }
        }
      },
      tooltip: {
        y: [{
          formatter: (y: any) => (typeof y !== 'undefined' ? `${y.toFixed(0)} detecciones` : y)
        }]
      }
    };
  }

  // -------- Dona: Personas por Entrada (E1/E2) --------
  setdevicevalue(range: 'today' | 'last_week' | 'last_month' | 'current_year') {
    const today: [number, number]       = [720, 560];  // E1, E2
    const lastWeek: [number, number]    = [4800, 4200];
    const lastMonth: [number, number]   = [18500, 17100];
    const currentYear: [number, number] = [210000, 198000];

    const map: Record<string, [number, number]> = {
      'today': today,
      'last_week': lastWeek,
      'last_month': lastMonth,
      'current_year': currentYear
    };
    const val = map[range] || today;
    this.simpleDonutChart.series = val;
  }

  private _simpleDonutChart(colors: any) {
    colors = this.getChartColorsArray(colors);
    this.simpleDonutChart = {
      series: [720, 560],                      // E1, E2 (ejemplo)
      labels: ['Entrada 1', 'Entrada 2'],
      chart: { type: 'donut', height: 219 },
      plotOptions: { pie: { donut: { size: '76%' } } },
      dataLabels: { enabled: false },
      legend: { show: false },
      stroke: { width: 0 },
      yaxis: {
        labels: {
          formatter: (value: any) => `${value} personas`
        },
        tickAmount: 4,
        min: 0
      },
      colors
    };
  }

  // -------- NUEVO: Área Flujo por hora (Personas + Camiones) --------
  private _horaFlujoChart(colors: any) {
    colors = this.getChartColorsArray(colors);
    const hours = this.hours(); // 17 labels
    // Datos de ejemplo
    const personas = [12,18,28,40,55,62,48,38,30,26,22,20,24,28,22,18,14];
    const camiones = [1,2,3,5,7,9,8,6,5,4,4,3,3,2,2,2,1];

    this.horaFlujoChart = {
      series: [
        { name: 'Personas', data: personas },
        { name: 'Camiones', data: camiones }
      ],
      chart: { type: 'area', height: 340, toolbar: { show: false }, zoom: { enabled: false } },
      colors,
      dataLabels: { enabled: false },
      stroke: { curve: 'smooth', width: 2 },
      fill: { type: 'gradient', gradient: { shadeIntensity: 0.2, opacityFrom: 0.4, opacityTo: 0.05 } },
      xaxis: { categories: hours, title: { text: 'Hora' }, tickAmount: 6 },
      yaxis: { title: { text: 'Detecciones' } },
      legend: { position: 'top', horizontalAlign: 'left' },
      tooltip: { shared: true, y: { formatter: (v: any) => `${v} detecciones` } }
    };
  }

  // Botones Hoy / 7D / 30D para área
  setHoraFlujoRange(range: 'today' | '7d' | '30d') {
    const mult = range === '7d' ? 3 : range === '30d' ? 10 : 1;
    const personasBase = [12,18,28,40,55,62,48,38,30,26,22,20,24,28,22,18,14];
    const camionesBase = [1,2,3,5,7,9,8,6,5,4,4,3,3,2,2,2,1];
    this.horaFlujoChart.series = [
      { name: 'Personas', data: personasBase.map(v => v * mult) },
      { name: 'Camiones', data: camionesBase.map(v => v * mult) }
    ];
  }

  // -------- NUEVO: Barras horizontales Top 5 horas --------
  private _topHorariosChart(colors: any) {
    colors = this.getChartColorsArray(colors);
    // Ejemplo: top 5 horas (pueden venir de ordenar la serie de "personas + camiones")
    const categorias = ['07:00','08:00','13:00','18:00','09:00'];
    const valores =    [95,     88,     74,     62,     58]; // total detecciones

    this.topHorariosChart = {
      series: [{ name: 'Detecciones', data: valores }],
      chart: { type: 'bar', height: 340, toolbar: { show: false } },
      colors,
      plotOptions: {
        bar: { horizontal: true, borderRadius: 6, barHeight: '60%' }
      },
      dataLabels: { enabled: true, style: { fontSize: '12px' } },
      xaxis: { categories: categorias, title: { text: 'Detecciones' } },
      yaxis: { title: { text: 'Hora' } },
      grid: { strokeDashArray: 4 },
      tooltip: { y: { formatter: (v: any) => `${v} detecciones` } }
    };
  }

  // Botón “Recalcular” (mock)
  recalcularTopHoras() {
    // Aquí podrías recalcular desde horaFlujoChart o pegarle a tu endpoint
    const base = [95, 88, 74, 62, 58].map(v => Math.max(10, v + Math.round((Math.random() - 0.5) * 10)));
    this.topHorariosChart.series = [{ name: 'Detecciones', data: base }];
  }

  // -------- Mapa: CUT Tonalá --------
  // Coordenadas aproximadas del CUT Tonalá
 // -------- Mapa: CUT Tonalá --------
private CUT_CENTER = latLng(20.56684210096685, -103.22834761534664);
private ENTRADA1   = latLng(20.566043907280086, -103.22290335936678);
private ENTRADA2   = latLng(20.56916348759569,  -103.22797024187261);

options = {
  layers: [
    tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      id: 'osm/standard',
      tileSize: 256,
      zoomOffset: 0,
      attribution:
        'Map data © <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
    })
  ],
  zoom: 16,
  center: this.CUT_CENTER   // ← ya apunta al nuevo centro
};

// Puntos/estilo (puedes dejar los colores que ya tienes)
layers = [
  circle(this.ENTRADA1, { color: '#22c55e', opacity: 0.5, weight: 6, fillColor: '#22c55e', fillOpacity: 0.6, radius: 35 }),
  circle(this.ENTRADA2, { color: '#0FB5C8', opacity: 0.5, weight: 6, fillColor: '#0FB5C8', fillOpacity: 0.6, radius: 35 })
];

  // -------- (mock) fetch de data preexistente --------
  private fetchData() {
    // Ya no usamos analyticstatData; definimos statData arriba con títulos YOLO.
    this.TopPages = analyticTopPages;
  }
}
