'use strict';
// O texto permanece no HTML; a pesquisa usa os mesmos parágrafos e traços.
const searchDialog=document.querySelector('#search-dialog');
const searchInput=document.querySelector('#search-input');
const searchResults=document.querySelector('#search-results');
const normalizeSearch=text=>text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function renderAncestrySearch(){
  const query=normalizeSearch(searchInput.value.trim());
  const entries=ANCESTRALIDADES.map(name=>({title:name,href:ANCESTRALIDADE_LINKS[name],text:name==='Matuyús'?document.querySelector('#story').textContent:''}));
  entries.push({title:'Uma breve história de Pindorama',href:'mundo.html',text:'O Mundo'});
  document.querySelectorAll('.trait').forEach(trait=>entries.push({title:trait.querySelector('h3').textContent,href:'#'+trait.id,text:[...trait.querySelectorAll('p')].map(p=>p.textContent).join(' ')}));
  searchResults.replaceChildren();
  const found=entries.filter(entry=>!query||normalizeSearch(entry.title+' '+entry.text).includes(query));
  if(!found.length){searchResults.textContent='Nenhum resultado encontrado.';return;}
  for(const entry of found){
    const result=document.createElement(entry.href?'a':'div');
    if(entry.href){result.href=entry.href;result.addEventListener('click',()=>searchDialog.close());}
    const title=document.createElement('strong');title.textContent=entry.title;result.append(title);
    if(!entry.href){const status=document.createElement('small');status.textContent='Página ainda não implementada';result.append(status);}
    searchResults.append(result);
  }
}
document.querySelector('#search-open').addEventListener('click',()=>{searchDialog.showModal();renderAncestrySearch();searchInput.focus();});
searchInput.addEventListener('input',renderAncestrySearch);
searchDialog.querySelector('[data-close]').addEventListener('click',()=>searchDialog.close());
