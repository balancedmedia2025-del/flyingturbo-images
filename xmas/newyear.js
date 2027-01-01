/* Flying Turbo New Year banner: 1 Jan only (Santa, hat, tree and snow removed) */
(function(){
  var d=new Date(),m=d.getMonth(),day=d.getDate();
  if(!(m===0&&day<2))return;
  var st=document.createElement('style');st.textContent="#ft-xmas{background:linear-gradient(90deg,#0b2350,#1f4fa0,#0b2350);color:#fff;text-align:center;font:600 13px/1.2 Inter,system-ui,sans-serif;padding:7px 36px;position:relative;letter-spacing:.2px}#ft-xmas b{color:#ffd76a}#ft-xmas button{position:absolute;right:8px;top:50%;transform:translateY(-50%);background:none;border:0;color:#fff;font-size:16px;cursor:pointer;padding:4px 8px}";document.head.appendChild(st);
  try{if(!sessionStorage.getItem('ftXmasOff')){
    var r=document.createElement('div');r.id='ft-xmas';r.className='notranslate';
    r.innerHTML='🎉 <b>Happy New Year 2027</b> from Flying Turbo ✈️<button aria-label="Close">×</button>';
    document.body.insertBefore(r,document.body.firstChild);
    r.querySelector('button').onclick=function(){r.remove();try{sessionStorage.setItem('ftXmasOff','1')}catch(e){}};
  }}catch(e){}
})();
