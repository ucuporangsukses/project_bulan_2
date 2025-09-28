import {API} from './modules/api.js';
import {UI} from './modules/ui.js';
import {Storage} from './modules/storage.js';
import {qs,parseQuery} from './modules/utils.js';
(async function app(){
  const isDetail = location.pathname.endsWith('detail.html');
  const pref = Storage.readPref();
  if(isDetail){
    const q=parseQuery();const id=q.id;UI.showLoader();
    try{const item=await API.fetchByIndex(id);Storage.setLastViewed(item);UI.renderDetail(item);UI.clearMessage();}
    catch(err){console.error(err);UI.showMessage('Gagal muat detail — '+err.message)}
    return;
  }
  const search=qs('#search');const refreshBtn=qs('#refreshBtn');const cacheToggle=qs('#cacheToggle');
  cacheToggle.checked=pref.useCache??true;
  cacheToggle.addEventListener('change',()=>Storage.savePref({useCache:cacheToggle.checked}));
  refreshBtn.addEventListener('click',()=>{Storage.clearCache();loadList(true)});
  search.addEventListener('input',debounce(()=>{applySearch(search.value)},300));
  let originalList=[];
  async function loadList(force=false){
    UI.showLoader();UI.showMessage('');
    try{const cached=Storage.readCache();if(!force&&cacheToggle.checked&&cached&&(Date.now()-cached.ts<3600000)){originalList=cached.data}
      else{const list=await API.fetchList();originalList=list;if(cacheToggle.checked)Storage.saveCache(list)}
      UI.renderList(originalList);UI.clearMessage();
    }catch(err){console.error(err);UI.showMessage('Gagal ambil data — '+err.message)}
  }
  function applySearch(q){const v=(q||'').toLowerCase().trim();if(!v){UI.renderList(originalList);return}
    const filtered=originalList.filter(item=>((item.title||'').toLowerCase().includes(v)||(item.description||'').toLowerCase().includes(v)||(item.ingredients||[]).join(' ').toLowerCase().includes(v)));
    UI.renderList(filtered);}
  function debounce(fn,wait=250){let t;return(...a)=>{clearTimeout(t);t=setTimeout(()=>fn(...a),wait)}}
  await loadList();
})();