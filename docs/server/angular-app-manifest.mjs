
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/SIitio---Estructura/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/SIitio---Estructura"
  },
  {
    "renderMode": 2,
    "route": "/SIitio---Estructura/elementos"
  },
  {
    "renderMode": 2,
    "route": "/SIitio---Estructura/menu"
  },
  {
    "renderMode": 2,
    "route": "/SIitio---Estructura/breadcrumbs"
  },
  {
    "renderMode": 2,
    "route": "/SIitio---Estructura/mapa-sitio"
  },
  {
    "renderMode": 2,
    "route": "/SIitio---Estructura/busqueda"
  },
  {
    "renderMode": 2,
    "route": "/SIitio---Estructura/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 1445, hash: 'ebe4cadb9c98ed53659762904bcbaa5a23c589f9bd7ab94da57623a0dda24ff4', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 973, hash: 'ac96c45b1532194bafc8b06d7d91b007d0bda15e49923795ae0a74a5aebd789d', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'busqueda/index.html': {size: 6932, hash: '320d3047e3ab1bfa513f3625a654c95b5a20e1600a4443ae2ea34e97f896c87e', text: () => import('./assets-chunks/busqueda_index_html.mjs').then(m => m.default)},
    'mapa-sitio/index.html': {size: 6932, hash: '320d3047e3ab1bfa513f3625a654c95b5a20e1600a4443ae2ea34e97f896c87e', text: () => import('./assets-chunks/mapa-sitio_index_html.mjs').then(m => m.default)},
    'elementos/index.html': {size: 6932, hash: '320d3047e3ab1bfa513f3625a654c95b5a20e1600a4443ae2ea34e97f896c87e', text: () => import('./assets-chunks/elementos_index_html.mjs').then(m => m.default)},
    'index.html': {size: 6932, hash: '320d3047e3ab1bfa513f3625a654c95b5a20e1600a4443ae2ea34e97f896c87e', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'breadcrumbs/index.html': {size: 6932, hash: '320d3047e3ab1bfa513f3625a654c95b5a20e1600a4443ae2ea34e97f896c87e', text: () => import('./assets-chunks/breadcrumbs_index_html.mjs').then(m => m.default)},
    'menu/index.html': {size: 6932, hash: '320d3047e3ab1bfa513f3625a654c95b5a20e1600a4443ae2ea34e97f896c87e', text: () => import('./assets-chunks/menu_index_html.mjs').then(m => m.default)},
    'styles-RAWPC7H5.css': {size: 1618, hash: 'UIEJgq7UBPU', text: () => import('./assets-chunks/styles-RAWPC7H5_css.mjs').then(m => m.default)}
  },
};
