import { Component, OnInit, ViewChild, Output, EventEmitter, TemplateRef } from '@angular/core';
import { EventService } from '../../core/services/event.service';
import { RootReducerState } from 'src/app/store';
import { Store } from '@ngrx/store';
import {
  getLayoutMode, getLayoutPosition, getLayoutTheme, getLayoutWith, getPreloader,
  getSidebarColor, getSidebarImage, getSidebarSize, getSidebarView, getSidebarVisibilitye, getTopbarColor
} from 'src/app/store/layouts/layout-selector';
import {
  changeDataPreloader, changeLayoutPosition, changeLayoutWidth, changeMode, changeSidebarColor,
  changeSidebarImage, changeSidebarSize, changeSidebarView, changeSidebarVisibility, changeTopbar, changelayout
} from 'src/app/store/layouts/layout-action';
import { NgbOffcanvas } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-rightsidebar',
  templateUrl: './rightsidebar.component.html',
  styleUrls: ['./rightsidebar.component.scss'],
  standalone: false
})
export class RightsidebarComponent implements OnInit {

  /** 🚫 Set en true para desactivar por completo el customizer */
  readonly DISABLE_CUSTOMIZER = true;

  layout?: string;
  mode?: string;
  width?: string;
  position?: string;
  topbar?: string;
  size?: string;
  sidebarView?: string;
  sidebar?: string;
  attribute: any;
  sidebarImage: any;
  sidebarVisibility: any;
  preLoader: any;
  grd: any;

  @Output() settingsButtonClicked = new EventEmitter();
  @ViewChild('filtetcontent') filtetcontent!: TemplateRef<any>;

  constructor(
    private eventService: EventService,
    private offcanvasService: NgbOffcanvas,
    private store: Store<RootReducerState>
  ) { }

  ngOnInit(): void {
    // ❌ Quitamos el autoload del offcanvas (era lo que lo abría solo).
    // setTimeout(() => {
    //   if (this.offcanvasService.hasOpenOffcanvas() == false) {
    //     this.openEnd(this.filtetcontent);
    //   }
    // }, 1000);

    // Estado del layout (sin cambios)
    this.store.select('layout').subscribe((data) => {
      this.layout = data.LAYOUT;
      this.mode = data.LAYOUT_MODE;
      this.width = data.LAYOUT_WIDTH;
      this.position = data.LAYOUT_POSITION;
      this.topbar = data.TOPBAR;
      this.size = data.SIDEBAR_SIZE;
      this.sidebarView = data.SIDEBAR_VIEW;
      this.sidebar = data.SIDEBAR_COLOR;
      this.sidebarImage = data.SIDEBAR_IMAGE;
      this.preLoader = data.DATA_PRELOADER;
      this.sidebarVisibility = data.SIDEBAR_VISIBILITY;
    });
  }

  // ---------- Acciones del customizer (sin cambios de lógica) ----------
  changeLayout(layout: string) {
    this.attribute = layout;
    this.store.dispatch(changelayout({ layout }));
    this.store.select(getLayoutTheme).subscribe((l) => {
      document.documentElement.setAttribute('data-layout', l);
    });
    setTimeout(() => window.dispatchEvent(new Event('resize')), 100);
  }

  addActive(grdSidebar: any) {
    this.grd = grdSidebar;
    document.documentElement.setAttribute('data-sidebar', grdSidebar);
    document.getElementById('collapseBgGradient')?.classList.toggle('show');
    document.getElementById('collapseBgGradient1')?.classList.add('active');
  }

  removeActive() {
    this.grd = '';
    document.getElementById('collapseBgGradient1')?.classList.remove('active');
    document.getElementById('collapseBgGradient')?.classList.remove('show');
  }

  topFunction() {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
  }

  /** Abre el offcanvas SOLO si no está deshabilitado */
  openEnd(content: TemplateRef<any>) {
    if (this.DISABLE_CUSTOMIZER) return;  // ⛔ bloqueo total

    this.offcanvasService.open(content, { position: 'end' });
    setTimeout(() => {
      this.attribute = document.documentElement.getAttribute('data-layout');
      if (this.attribute === 'vertical')  document.getElementById('customizer-layout01')?.setAttribute('checked', 'true');
      if (this.attribute === 'horizontal') document.getElementById('customizer-layout02')?.setAttribute('checked', 'true');
      if (this.attribute === 'twocolumn')  document.getElementById('customizer-layout03')?.setAttribute('checked', 'true');
      if (this.attribute === 'semibox')    document.getElementById('customizer-layout04')?.setAttribute('checked', 'true');
    }, 100);
  }

  changeMode(mode: string) {
    this.mode = mode;
    this.store.dispatch(changeMode({ mode }));
    this.store.select(getLayoutMode).subscribe((m) => {
      document.documentElement.setAttribute('data-bs-theme', m);
    });
  }

  changeVisibility(sidebarvisibility: string) {
    this.sidebarVisibility = sidebarvisibility;
    this.store.dispatch(changeSidebarVisibility({ sidebarvisibility }));
    this.store.select(getSidebarVisibilitye).subscribe((v) => {
      document.documentElement.setAttribute('data-sidebar-visibility', v);
    });
  }

  changeWidth(layoutWidth: string, size: string) {
    this.width = layoutWidth;
    this.store.dispatch(changeLayoutWidth({ layoutWidth }));
    this.store.select(getLayoutWith).subscribe((w) => {
      document.documentElement.setAttribute('data-layout-width', w);
      document.documentElement.setAttribute('data-sidebar-size', size);
    });
    setTimeout(() => window.dispatchEvent(new Event('resize')), 100);
  }

  changePosition(layoutPosition: string) {
    this.position = layoutPosition;
    this.store.dispatch(changeLayoutPosition({ layoutPosition }));
    this.store.select(getLayoutPosition).subscribe((p) => {
      document.documentElement.setAttribute('data-layout-position', p);
    });
  }

  changeTopColor(topbarColor: string) {
    this.topbar = topbarColor;
    this.store.dispatch(changeTopbar({ topbarColor }));
    this.store.select(getTopbarColor).subscribe((c) => {
      document.documentElement.setAttribute('data-topbar', c);
    });
  }

  changeSidebarSize(sidebarSize: string) {
    this.size = sidebarSize;
    this.store.dispatch(changeSidebarSize({ sidebarSize }));
    this.store.select(getSidebarSize).subscribe((s) => {
      document.documentElement.setAttribute('data-sidebar-size', s);
    });
  }

  changeSidebar(sidebarView: string) {
    this.sidebarView = sidebarView;
    this.store.dispatch(changeSidebarView({ sidebarView }));
    this.store.select(getSidebarView).subscribe((v) => {
      document.documentElement.setAttribute('data-layout-style', v);
    });
  }

  changeSidebarColor(sidebarColor: string) {
    this.sidebar = sidebarColor;
    this.store.dispatch(changeSidebarColor({ sidebarColor }));
    this.store.select(getSidebarColor).subscribe((c) => {
      document.documentElement.setAttribute('data-sidebar', c);
    });
  }

  changeSidebarImage(sidebarImage: string) {
    this.sidebarImage = sidebarImage;
    this.store.dispatch(changeSidebarImage({ sidebarImage }));
    this.store.select(getSidebarImage).subscribe((img) => {
      document.documentElement.setAttribute('data-sidebar-image', img);
    });
  }

  changeLoader(Preloader: string) {
    this.preLoader = Preloader;
    this.store.dispatch(changeDataPreloader({ Preloader }));
    this.store.select(getPreloader).subscribe((loader) => {
      document.documentElement.setAttribute('data-preloader', loader);
    });

    const preloader = document.getElementById('preloader');
    if (preloader) {
      setTimeout(() => {
        (preloader as HTMLElement).style.opacity = '0';
        (preloader as HTMLElement).style.visibility = 'hidden';
      }, 1000);
    }
  }
}
