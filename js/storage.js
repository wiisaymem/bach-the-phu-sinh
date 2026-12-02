const KEY='btps-rebuild-v1';
export function saveGame(state){try{localStorage.setItem(KEY,JSON.stringify({schema:1,state}));return true;}catch{return false;}}
export function loadSavedGame(){try{const x=JSON.parse(localStorage.getItem(KEY));if(x?.schema!==1||x.state?.version!==1||!Array.isArray(x.state.log)||!Number.isFinite(x.state.age)||typeof x.state.name!=='string')return null;return x.state;}catch{return null;}}
