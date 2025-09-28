import {formatPrice} from '../modules/utils.js';
export function createCard(item, index){
  const el = document.createElement('article');
  el.className='card';
  const img = document.createElement('img');
  img.alt = item.title || 'kopi';
  img.src = item.image || `https://picsum.photos/seed/coffee${index}/600/400`;
  const title = document.createElement('h3');
  title.textContent = item.title || 'Untitled';
  const desc = document.createElement('p');
  desc.textContent = item.description ? (item.description.slice(0,120)+'...') : (item.ingredients?item.ingredients.join(', '):'Deskripsi kosong');
  const price = document.createElement('div');
  price.className='price small';
  const p = 15000 + (index*1250 % 40000);
  price.textContent = formatPrice(p);
  const wink = document.createElement('a');
  wink.href = `detail.html?id=${index}`;
  wink.textContent = 'Lihat detail →';
  wink.className = 'small';
  el.append(img,title,desc,price,wink);
  return el;
}