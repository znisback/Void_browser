const KEYS={bookmarks:'void_bookmarks_v1',history:'void_history_v1'};
export function read(key){try{return JSON.parse(localStorage.getItem(key)||'[]')}catch{return []}}
export function write(key,value){try{localStorage.setItem(key,JSON.stringify(value))}catch{}}
export const getBookmarks=()=>read(KEYS.bookmarks);
export const getHistory=()=>read(KEYS.history);
export function addBookmark(item){const all=getBookmarks();if(!all.some(x=>x.url===item.url)){all.unshift(item);write(KEYS.bookmarks,all)}}
export function removeBookmark(url){write(KEYS.bookmarks,getBookmarks().filter(x=>x.url!==url))}
export function addHistory(item){const all=getHistory().filter(x=>x.url!==item.url);all.unshift({...item,date:Date.now()});write(KEYS.history,all.slice(0,100))}
export function clearHistory(){write(KEYS.history,[])}
