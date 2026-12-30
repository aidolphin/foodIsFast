if("serviceWorker"in navigator){navigator.serviceWorker.getRegistrations().then(r=>r.forEach(reg=>reg.unregister()));if("caches"in window){caches.keys().then(k=>k.forEach(x=>caches.delete(x)))}}
