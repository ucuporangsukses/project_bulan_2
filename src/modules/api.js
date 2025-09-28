export const API = (()=>{
  const BASE = 'https://api.sampleapis.com/coffee/hot';
  async function fetchList(){
    const res = await fetch(BASE);
    if(!res.ok) throw new Error('Gagal ambil data: '+res.status);
    return await res.json();
  }
  async function fetchByIndex(idx){
    const list = await fetchList();
    const i = Number(idx);
    if(Number.isNaN(i) || i<0 || i>=list.length) throw new Error('Item nggak ketemu');
    return {...list[i], _index: i};
  }
  return {fetchList,fetchByIndex,BASE};
})();