const $=s=>document.querySelector(s);
const mail=(subject,body='')=>'mailto:lilysolsol30@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
document.querySelectorAll('[data-mail]').forEach(a=>a.href=mail(a.dataset.mail,a.dataset.body));
function oldLink(){if(['#w-writer','#w-press','#w-ssum','#work'].includes(location.hash))location.replace('archive.html'+location.hash)}
oldLink();window.addEventListener('hashchange',oldLink);
function menu(open){$('#links').classList.toggle('show',open);$('#toggle').setAttribute('aria-expanded',open)}
$('#toggle').onclick=()=>menu(!$('#links').classList.contains('show'));
$('#links').onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const ideas=[
[$('#question').textContent,$('#draft').placeholder],
['남들은 이해 못 하는 내 취향은?','누군가 내게 굳이 그걸 사냐고 물었다.'],
['직함 없이 나를 소개한다면?','아무도 시키지 않았는데 두 시간이나 나는…'],
['가장 최근에 누구를 부러워했나요?','내가 정말 갖고 싶었던 건 그 사람의…'],
['내가 몇 번이고 다시 고른 것은?','이번에도 결국 같은 쪽으로 발길을 돌렸다.']];
const words=ideas.map(()=>''),draft=$('#draft'),msg=$('#msg'),hint=msg.textContent;let i=0;
draft.oninput=()=>{words[i]=draft.value;$('#length').textContent=Array.from(draft.value).length+'자';msg.textContent=hint};
$('#next').onclick=()=>{words[i]=draft.value;i=(i+1)%ideas.length;$('#count').textContent='글감 '+(i+1)+' / '+ideas.length;$('#question').textContent=ideas[i][0];draft.placeholder=ideas[i][1];draft.value=words[i];draft.oninput()};
$('#save').onclick=()=>{
words[i]=draft.value;
const text=words.map((w,n)=>w.trim()?ideas[n][0]+'\n\n'+w:'').filter(Boolean).join('\n\n———\n\n');
if(!text){msg.textContent='먼저 한 문장을 적어 주세요.';draft.focus();return}
const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFF',text],{type:'text/plain;charset=utf-8'}));a.download='나의-첫문장.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
msg.textContent='작성한 글감을 모두 담았어요. 다운로드 폴더를 확인해 주세요.'};
const dialog=$('dialog');
document.querySelectorAll('.book').forEach((book,n)=>book.onclick=()=>{
const name=book.querySelector('b').innerText.replaceAll('\n',' ');
$('#title').textContent=name;dialog.querySelector('img').hidden=n!==0;dialog.querySelector('p').textContent=book.dataset.note;
$('#ask').href=mail('도서 구입 문의 · '+name);$('#find').href='https://search.kyobobook.co.kr/search?keyword='+encodeURIComponent(name);dialog.showModal()});
