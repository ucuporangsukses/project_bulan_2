import {createCard} from '../components/card.js';
import {formatPrice} from './utils.js';
export const UI = (()=>{
  const listRoot = document.getElementById('list');
  const message = document.getElementById('message');
  function showLoader(){if(listRoot){listRoot.innerHTML='<div class="loader">Loading...</div>'}}
  function showMessage(msg){if(message) message.textContent=msg}
  function clearMessage(){if(message) message.textContent=''}
  function renderList(items){
    listRoot.innerHTML='';
    if(!items||!items.length){listRoot.innerHTML='<div class="message">Tidak ada data :(</div>';return}
    items.forEach((it,idx)=>{listRoot.appendChild(createCard(it,idx))});
  }
  function renderDetail(item){
    const root=document.getElementById('detail');
    if(!root)return;
    root.innerHTML='';
    const wrap=document.createElement('div');wrap.className='card';
    const img=document.createElement('img');img.src=item.image||`https://picsum.photos/seed/coffee${item._index}/900/600`;img.alt=item.title;
    const title=document.createElement('h2');title.textContent=item.title||'Untitled';
    const desc=document.createElement('p');desc.textContent=item.description||(item.ingredients?item.ingredients.join(', '):'Deskripsi kosong');
    const ing=document.createElement('p');ing.className='small';ing.textContent='Bahan: '+(item.ingredients?item.ingredients.join(', '):'-');
    const price=document.createElement('div');price.className='price';price.textContent=formatPrice(25000+(item._index*1000%20000));
    const buy=document.createElement('button');buy.className='btn';buy.textContent='Tambah ke keranjang (simulasi)';buy.onclick=()=>alert('Simulasi: kopi ditambah ke keranjang!');
    wrap.append(img,title,desc,ing,price,buy);root.appendChild(wrap);
  }
  return {showLoader,showMessage,clearMessage,renderList,renderDetail};
})();