const BASE = "https://scramjet-app-aba4.onrender.com/";
const output = document.getElementById('output');
function show(o){ output.innerHTML = '<pre>'+JSON.stringify(o,null,2) + '</pre>'; }
async function tryFetch(path){
  output.innerText = 'Fetching ' + path + ' ...';
  try{
    const r = await fetch(new URL(path, BASE).toString(), {mode:'cors'});
    const ct = r.headers.get('content-type') || '';
    if(ct.includes('application/json')){
      const j = await r.json();
      show(j);
    } else {
      const t = await r.text();
      show({status:r.status, text: t.slice(0,2000)});
    }
  } catch(e){ show({error: e.message}); }
}

document.getElementById('try-root').addEventListener('click', ()=>tryFetch('/'));
document.getElementById('try-api').addEventListener('click', ()=>tryFetch('/api'));
document.getElementById('try-data').addEventListener('click', ()=>tryFetch('/data'));

// Try root automatically on load
tryFetch('/');
