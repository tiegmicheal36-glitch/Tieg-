const API = (import.meta.env.VITE_API_URL || 'http://localhost:4000/api').replace(/\/$/, '');
export type User = {id:string;name:string;email:string;role:string;country?:string;city?:string;estate?:string;avatarUrl?:string;status?:string};
export function token(){return localStorage.getItem('mzc_token') || ''}
export function saveSession(t:string,u:User){localStorage.setItem('mzc_token',t);localStorage.setItem('mzc_user',JSON.stringify(u))}
export function clearSession(){localStorage.removeItem('mzc_token');localStorage.removeItem('mzc_user')}
export function currentUser():User|null {try{return JSON.parse(localStorage.getItem('mzc_user')||'null')}catch{return null}}
export async function api<T>(path:string, options:RequestInit={}) : Promise<T> {
 const headers = new Headers(options.headers);
 if (!(options.body instanceof FormData)) headers.set('Content-Type','application/json');
 if(token()) headers.set('Authorization',`Bearer ${token()}`);
 const res=await fetch(`${API}${path}`,{...options,headers});
 const data=await res.json().catch(()=>({message:'Unexpected server response'}));
 if(!res.ok) throw new Error(data.message || `Request failed (${res.status})`);
 return data as T;
}
