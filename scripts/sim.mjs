// How does each room treat a decent, a loose and a weak player?
//   npm run sim -- good 24      policy (good | loose | caller), nights per room
import { createController, DEFAULT_SETTINGS, HUMAN, equityVsRandom, makeRng, preflopPercentile } from '../src/engine/index.js';
import { newGame, regularsOf, castFor, sitDown, settle } from '../src/story/state.js';
import { VENUES } from '../src/story/venues.js';
const pol=process.argv[2] ?? 'good', nights=+process.argv[3]||24, deadline=Date.now()+50000;
const rng=makeRng(99);
function decide(s){const h=s.tournament.hand,me=h.seats[0],L=s.legal,n=h.seats.filter(x=>x.seat&&x.inHand&&!x.folded).length,pot=h.seats.reduce((a,x)=>a+x.committed,0);
 const chk=L.canCheck?{type:'check',amount:0}:null,call={type:'call',amount:L.callAmount},fold={type:'fold',amount:0};
 const R=t=>L.canRaise?{type:'raise',amount:Math.max(L.minRaiseTo,Math.min(L.maxRaiseTo,Math.round(t)))}:(chk||call);
 if(pol==='caller')return chk||(rng.next()<0.85?call:fold);
 if(h.board.length===0){const p=preflopPercentile(me.hole);const facing=h.currentBet>h.blinds.bb;const cut=pol==='good'?(facing?0.12:0.25):0.45;
  if(p<0.04)return R(h.currentBet*3);if(p<cut)return facing?call:R(h.blinds.bb*3);return chk||(p<cut*1.5&&L.callAmount<=h.blinds.bb?call:fold)}
 const e=equityVsRandom(me.hole,h.board,Math.max(1,n),160,rng);const odds=L.callAmount/(pot+L.callAmount||1);
 const adj=pol==='good'?e-0.12*(L.callAmount>0?1:0):e;
 if(adj>0.72)return R(h.currentBet+pot*0.65);if(adj>0.55&&chk)return R(h.currentBet+pot*0.5);return chk||(adj>odds?call:fold)}
for(const [vi,v] of VENUES.entries()){let net=0,hands=0,bust=0,host=0,up=0,k=0;
 for(let i=0;i<nights&&Date.now()<deadline;i++){k++;const st=newGame(1,1000+i);st.cash=1e9;st.rooms[v.id].nights=i;const cast=castFor(st,v,regularsOf(st)[v.id]);sitDown(st,v,cast);
  const c=createController({autoplay:false});c.start({...DEFAULT_SETTINGS,bots:v.bots,cast,startingStack:v.buyIn,depthBB:v.depthBB,handsPerLevel:v.handsPerLevel,anteFrom:v.anteFrom,difficulty:v.difficulty,botSpeed:'instant',seed:i*77+5});
  let g=6000;while(g--){const s=c.snapshot();if(s.humanOut||s.awaiting==='finished')break;if(s.awaiting==='human')c.act(decide(s));else if(s.awaiting==='bot')c.step();else{if(s.tournament.stacks[0]>v.buyIn*2.5)break;c.nextHand()}}
  const s=c.snapshot(),chips=s.tournament.stacks[0];net+=chips/v.buyIn-1;hands+=s.tournament.handsPlayed;if(!chips)bust++;if(chips>v.buyIn)up++;if(s.tournament.stacks[cast.findIndex(p=>p.host)+1]===0&&chips)host++}
 console.log(pol.padEnd(7),v.id.padEnd(11),'nights',k,'avg net x buy-in',(net/k).toFixed(2),'| up',Math.round(up/k*100)+'%','bust',Math.round(bust/k*100)+'%','outlast host',Math.round(host/k*100)+'%','hands/night',Math.round(hands/k))}
