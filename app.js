
if('serviceWorker' in navigator){
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(()=>{});
  });
}

window.REGISTRO_POR_VOZ_VERSION = 'v8-wakelock-modern-table-psi-export-excel';
