const $=id=>document.getElementById(id),rnd=(a,b)=>Math.random()*(b-a)+a;

/* Values below come from the PHP config at the top of this file */
const REDIRECT_URL = "?go=1";
const SOUNDS = window.APP_CONFIG.sounds || [];

let ac,out;
function audio(){if(ac)return;ac=new AudioContext();
  const boost=ac.createGain();boost.gain.value=3;
  const dist=ac.createWaveShaper(),k=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/512-1;k[i]=Math.tanh(x*4)}dist.curve=k;
  const comp=ac.createDynamicsCompressor();comp.threshold.value=-6;comp.ratio.value=4;
  boost.connect(dist).connect(comp).connect(ac.destination);out=boost}
function noise(t,dur,type,freq,vol){const len=ac.sampleRate*dur,b=ac.createBuffer(1,len,ac.sampleRate),d=b.getChannelData(0);
  for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,type==='lowpass'?2:5);
  const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;f.type=type;f.frequency.value=freq;g.gain.value=vol;
  s.connect(f).connect(g).connect(out);s.start(t)}
function thump(t,from,to,dur,vol){const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(from,t);o.frequency.exponentialRampToValueAtTime(to,t+dur);
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(out);o.start(t);o.stop(t+dur)}
const synth=[
  t=>{noise(t,1.2,'lowpass',700,1);thump(t,120,25,.9,1)},
  t=>{noise(t,.18,'highpass',900,1);thump(t,180,60,.08,.9)},
  t=>{for(let i=0;i<6;i++){noise(t+i*.07,.12,'highpass',800,.9);thump(t+i*.07,160,60,.06,.7)}}
];
function play(){const n=Math.floor(Math.random()*3);
  if(SOUNDS[n]){const a=new Audio(SOUNDS[n]);a.volume=1;a.play().catch(()=>{});return}
  audio();synth[n](ac.currentTime)}
document.addEventListener('keydown',e=>{if(e.target.matches('input'))play()});

/* Gender */
['nigga','nigger','stop racism nigga','lonely nigga','broke nigga','100% nigga','pure nigga','real nigga'].forEach(x=>$('g').add(new Option(x,x)));

/* Password gate uses a mock checkout and never requests payment details */
const password=$('p'),payment=$('payment');
const openPayment=()=>{
  if(!password.readOnly||payment.classList.contains('on'))return;
  payment.classList.add('on');
  payment.setAttribute('aria-hidden','false');
  $('closepayment').focus();
};
const closePayment=()=>{
  payment.classList.remove('on');
  payment.setAttribute('aria-hidden','true');
  $('e').focus();
};
password.addEventListener('focus',openPayment);
password.addEventListener('click',openPayment);
$('closepayment').addEventListener('click',closePayment);
$('cancelpayment').addEventListener('click',closePayment);
$('mockpay').addEventListener('click',()=>{
  $('paymentcontent').innerHTML=`<p class="payment-secure">ACTIVATED</p>
    <h2 id="payment-title">Student Premium unlocked</h2>
    <p class="payment-joke">“Just GCash my location, sir!”</p>
    <p class="payment-disclaimer">broke ass nigga.</p>
    <button id="continuepassword" class="payment-primary" type="button">Continue to password</button>`;
  $('continuepassword').addEventListener('click',()=>{
    password.readOnly=false;
    password.placeholder='••••••••';
    closePayment();
    password.focus();
  });
  $('continuepassword').focus();
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&payment.classList.contains('on'))closePayment();
});

/* Age: one line of code that evaluates to the age (+ - * / % ** and parentheses) */
function calc(s){let i=0;s=s.replace(/\s+/g,'');
  const num=()=>{const m=/^\d+(\.\d+)?/.exec(s.slice(i));if(!m)throw 0;i+=m[0].length;return +m[0]};
  const atom=()=>{if(s[i]==='-'){i++;return -atom()}if(s[i]==='('){i++;const v=expr();if(s[i++]!==')')throw 0;return v}return num()};
  const pow=()=>{const b=atom();if(s.startsWith('**',i)){i+=2;return b**pow()}return b};
  const term=()=>{let v=pow();while(s[i]&&'*/%'.includes(s[i])){const o=s[i++],r=pow();v=o==='*'?v*r:o==='/'?v/r:v%r}return v};
  const expr=()=>{let v=term();while(s[i]==='+'||s[i]==='-'){const o=s[i++],r=term();v=o==='+'?v+r:v-r}return v};
  const v=expr();if(i!==s.length)throw 0;return v}
let age=null;
$('a').addEventListener('input',e=>{const h=$('ah'),s=e.target.value.trim();age=null;h.className='hint';
  if(!s){h.textContent='Write one line of code that equals your age.';return}
  if(/^\d+$/.test(s)){h.textContent='Plain numbers are not allowed. Write code.';return}
  try{const v=calc(s);if(Number.isInteger(v)&&v>0&&v<=120){age=v;h.className='hint ok';h.textContent=`= ${v}. Age: ${v}`}else h.textContent=`= ${v}. That is not an age.`}
  catch{h.textContent='Syntax error.'}});

/* Sign-in button dodges near the cursor, then stops */
const go=$('go'),msg=$('msg');let dodges=0,limit=5+Math.floor(Math.random()*4),tame=false,ox=0,oy=0,last=0,verified=false;
function dodge(dx,dy){const now=Date.now();if(now-last<260)return;last=now;dodges++;
  if(dodges>=limit){tame=true;go.style.translate='0 0';return}
  const d=Math.hypot(dx,dy)||1;ox+=dx/d*130;oy+=dy/d*70;
  const mx=Math.min(innerWidth*.35,170);if(Math.abs(ox)>mx)ox=-Math.sign(ox)*mx*.6;if(Math.abs(oy)>120)oy=-Math.sign(oy)*60;
  go.style.translate=`${ox}px ${oy}px`}
document.addEventListener('pointermove',e=>{if(tame)return;const r=go.getBoundingClientRect(),dx=r.left+r.width/2-e.clientX,dy=r.top+r.height/2-e.clientY;
  if(Math.abs(dx)<r.width/2+40&&Math.abs(dy)<r.height/2+40)dodge(dx||rnd(-1,1),dy||rnd(-1,1))});
go.onclick=()=>{
  if(!tame){dodge(rnd(-1,1),rnd(-1,1));return}
  if(password.readOnly){msg.textContent='Click the password field to unlock it with the Student Premium.';return}
  if(!$('e').value||!$('p').value){msg.textContent='Enter your email and password.';return}
  if(age===null){msg.textContent='Enter a valid age.';return}
  if(!verified){tongits();return}
  if(!window.open(REDIRECT_URL,'_blank'))msg.innerHTML=`<a href="${REDIRECT_URL}" target="_blank" rel="noopener">Continue</a>`;
};

/* Tong-its captcha: build four melds before the bot */
function tongits(){
  let selected=[];
  let laid=0;
  const target=4;
  let botLaid=1;
  let botCards=9;
  const hand=[
    {rank:'3',suit:'♣',key:'3c'},
    {rank:'4',suit:'♣',key:'4c'},
    {rank:'5',suit:'♣',key:'5c'},
    {rank:'J',suit:'♦',key:'jd'},
    {rank:'Q',suit:'♦',key:'qd'},
    {rank:'K',suit:'♦',key:'kd'},
    {rank:'8',suit:'♣',key:'8c'},
    {rank:'8',suit:'♦',key:'8d'},
    {rank:'8',suit:'♥',key:'8h'},
    {rank:'2',suit:'♠',key:'2s'},
    {rank:'3',suit:'♠',key:'3s'},
    {rank:'4',suit:'♠',key:'4s'},
    {rank:'5',suit:'♥',key:'5h'},
    {rank:'6',suit:'♥',key:'6h'},
    {rank:'7',suit:'♥',key:'7h'},
    {rank:'A',suit:'♣',key:'ac'},
    {rank:'9',suit:'♦',key:'9d'},
    {rank:'K',suit:'♠',key:'ks'}
  ];
  const melds=[
    ['3c','4c','5c'],
    ['jd','qd','kd'],
    ['8c','8d','8h'],
    ['2s','3s','4s'],
    ['5h','6h','7h']
  ];
  for(let i=hand.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [hand[i],hand[j]]=[hand[j],hand[i]];
  }

  const isRank=(cards)=>cards.length===3 && cards.every(card=>card.rank===cards[0].rank);
  const isSequence=(cards)=>{
    if(cards.length!==3 || cards.some(card=>card.suit!==cards[0].suit))return false;
    const order=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
    const values=cards.map(card=>order.indexOf(card.rank)).sort((a,b)=>a-b);
    return values[1]===values[0]+1 && values[2]===values[1]+1;
  };

  const draw=()=>{
    const cards=hand.map(card=>{
      const red=card.suit==='♥'||card.suit==='♦';
      return `<button type="button" class="tong-card ${selected.includes(card.key)?'selected':''} ${red?'red':''}" data-card="${card.key}" aria-label="${card.rank} ${card.suit}">
        <span>${card.rank}</span><small>${card.suit}</small>
      </button>`;
    }).join('');
    const backs='<span class="bot-card">TONG</span>'.repeat(botCards);
    $('tongcards').innerHTML=cards;
    $('botcards').innerHTML=backs;
    $('tongyou').style.width=`${laid/target*100}%`;
    $('tongbot').style.width=`${botLaid/target*100}%`;
    $('tongscore').textContent=`YOU ${laid}/${target}  ·  BOT ${botLaid}/${target}`;
    document.querySelectorAll('[data-card]').forEach(button=>{
      button.onclick=()=>{
        const key=button.dataset.card;
        selected=selected.includes(key)?selected.filter(item=>item!==key):[...selected,key];
        if(selected.length>3)selected=selected.slice(1);
        draw();
      };
    });
  };

  $('capbox').innerHTML=`<div class="casino-header"><span>♠ &nbsp; GRAND CASINO &nbsp; ♥</span><strong>HUMAN VERIFICATION</strong><span>♦ &nbsp; TONG-ITS &nbsp; ♣</span></div>
    <div class="casino-felt">
      <div class="tong-title">TONG-ITS <span>HIGH STAKES TABLE</span></div>
      <b>Lay 4 melds before the dealer-bot.</b>
      <p class="tong-help">Select any 3 cards that make a same-rank set or a same-suit sequence. There are decoys in your hand. You get one hint.</p>
      <div class="casino-pot"><span>TABLE POT</span><i>♟</i><i>♟</i><i>♟</i></div>
      <div id="tongscore"></div>
      <div class="tong-meter"><span id="tongyou"></span></div>
      <div class="tong-bot"><strong>DEALER-BOT</strong><div id="botcards"></div></div>
      <div class="tong-table"><span>♠ &nbsp; FELT TABLE &nbsp; ♣</span></div>
      <div class="tong-player"><strong>YOUR HAND</strong><div id="tongcards" class="tong-cards"></div></div>
      <div class="tong-meter bot-meter"><span id="tongbot"></span></div>
    </div>
    <div id="tongstatus">Choose a meld.</div>
    <button type="button" id="laymeld" class="tong-button">Lay Meld</button>
    <button type="button" id="tonghint" class="tong-button hint-button">Use One Hint</button>
    <button type="button" id="redeal" class="tong-button hint-button" hidden>Deal Again</button>`;

  draw();
  $('tonghint').onclick=()=>{
    const available=melds.find(group=>group.every(key=>hand.some(card=>card.key===key)));
    if(available){
      const cards=available.map(key=>hand.find(card=>card.key===key));
      $('tongstatus').textContent=`Hint: look for ${cards.map(card=>`${card.rank}${card.suit}`).join(', ')}.`;
      $('tonghint').disabled=true;
    }
  };
  $('laymeld').onclick=()=>{
    if(selected.length!==3){
      $('tongstatus').textContent='Select exactly 3 cards.';
      return;
    }
    const chosen=hand.filter(card=>selected.includes(card.key));
    if(!isRank(chosen)&&!isSequence(chosen)){
      $('tongstatus').textContent='That is not a valid 3-card meld.';
      return;
    }

    selected.forEach(key=>{
      const index=hand.findIndex(card=>card.key===key);
      if(index>=0)hand.splice(index,1);
    });
    selected=[];
    laid++;
    if(laid===target){
      finish('TONG-IT! You beat the dealer-bot.','win');
      return;
    }

    if(Math.random()<0.65)botLaid++;
    botCards=Math.max(0,12-botLaid*3);
    draw();
    if(botLaid>=target){
      finish('The dealer-bot went out first. Try another deal.','lose');
    }else{
      $('tongstatus').textContent=botLaid>1?'The dealer-bot laid a meld. Your turn.':'The dealer-bot drew and discarded. Your turn.';
    }
  };

  $('redeal').onclick=tongits;
  $('cap').classList.add('on');

  function finish(message,result){
    $('tongstatus').textContent=message;
    $('laymeld').disabled=true;
    $('tonghint').disabled=true;
    if(result==='lose'){
      $('redeal').hidden=false;
      return;
    }
    draw();
    setTimeout(()=>{
      verified=true;
      $('cap').classList.remove('on');
      msg.textContent='Verified. Press Sign in.';
    },900);
  }
}
const v=$('void');
$('dark').onclick=()=>{$('dimg').style.display=$('dimg').getAttribute('src')?'':'none';v.classList.add('on');requestAnimationFrame(()=>requestAnimationFrame(()=>v.classList.add('show')))};
v.onclick=()=>{v.classList.remove('show');setTimeout(()=>v.classList.remove('on'),600)};