import {$,texto} from './utils.js';import {state,STORAGE_API} from './state.js';
export function apiUrl(){return texto(window.PRODEPA_API_URL)}
export function validarUrl(u){try{const x=new URL(u);return x.protocol==='https:'&&x.hostname==='script.google.com'&&x.pathname.endsWith('/exec')}catch{return false}}
export async function apiGet(action='data',token=''){const u=apiUrl();if(!validarUrl(u))throw Error('URL da API inválida.');const qs=new URLSearchParams({action});if(token)qs.set('idToken',token);const r=await fetch(u+'?'+qs.toString(),{redirect:'follow',cache:'no-store'});const j=await r.json();if(j.success!==true)throw Error(j.error||'Erro na API');return j}
export async function apiPost(payload){if(!validarUrl(apiUrl()))throw Error('URL da API inválida.');const r=await fetch(apiUrl(),{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload)});const j=await r.json();if(!j.success)throw Error(j.error||'Erro ao salvar');return j}
