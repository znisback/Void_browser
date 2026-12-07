let nextId=1;
export function createTab(){return{id:nextId++,title:'Nova aba',url:'',entries:[],index:-1}}
export function navigateTab(tab,url,title=url){tab.entries=tab.entries.slice(0,tab.index+1);tab.entries.push({url,title});tab.index=tab.entries.length-1;tab.url=url;tab.title=title;return tab}
export function moveTab(tab,delta){const i=tab.index+delta;if(i<0||i>=tab.entries.length)return null;tab.index=i;tab.url=tab.entries[i].url;tab.title=tab.entries[i].title;return tab.entries[i]}
