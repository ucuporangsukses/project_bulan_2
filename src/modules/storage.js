export const Storage = (()=>{
  const CACHE_KEY = 'mrcoffee_cache_v1';
  const PREF_KEY = 'mrcoffee_pref_v1';
  function saveCache(data){localStorage.setItem(CACHE_KEY,JSON.stringify({ts:Date.now(),data}))}
  function readCache(){const raw = localStorage.getItem(CACHE_KEY);return raw?JSON.parse(raw):null}
  function clearCache(){localStorage.removeItem(CACHE_KEY)}
  function savePref(pref){localStorage.setItem(PREF_KEY,JSON.stringify(pref))}
  function readPref(){const raw=localStorage.getItem(PREF_KEY);return raw?JSON.parse(raw):{useCache:true}}
  function setLastViewed(item){sessionStorage.setItem('mrcoffee_last',JSON.stringify(item))}
  function getLastViewed(){const raw=sessionStorage.getItem('mrcoffee_last');return raw?JSON.parse(raw):null}
  return {saveCache,readCache,clearCache,savePref,readPref,setLastViewed,getLastViewed};
})();