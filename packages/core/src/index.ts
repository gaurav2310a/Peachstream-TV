export type MediaKind = 'movie' | 'tv' | 'anime' | 'live';
export type MediaItem = {id:string;title:string;kind:MediaKind;poster?:string;backdrop?:string;overview?:string;year?:number;streamUrl?:string};
export const CATEGORIES = [{id:'movie',label:'Movies'},{id:'tv',label:'TV Shows'},{id:'anime',label:'Anime'},{id:'live',label:'Live TV'}] as const;
const BASE = (typeof process !== 'undefined' && process.env && (process.env.EXPO_PUBLIC_API_BASE_URL || process.env.VITE_API_BASE_URL)) || '';
export async function fetchCatalog(kind:MediaKind):Promise<MediaItem[]> { if(!BASE)return []; const r=await fetch(BASE.replace(/\\/$/,'')+'/api/tv/catalog?type='+kind); if(!r.ok)throw new Error('Catalog request failed: '+r.status); const data=await r.json(); return Array.isArray(data.items)?data.items:[]; }
