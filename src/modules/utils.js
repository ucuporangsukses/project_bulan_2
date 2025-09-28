export function qs(selector, root=document){return root.querySelector(selector)}
export function qsa(selector, root=document){return Array.from(root.querySelectorAll(selector))}
export function formatPrice(n){return 'Rp '+Number(n||0).toLocaleString('id-ID')}
export function parseQuery(){return Object.fromEntries(new URLSearchParams(location.search))}