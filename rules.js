/* How-to-play pages, written for this app with original diagrams. Each game is a list of sections:
   [heading, list of points, optional figures]. fig(caption, [[picture, label], …]) draws one figure. */
window.RULES=(()=>{
const RED="#d8402b",BLU="#2167d8",GRN="#1f8f50",YEL="#f2b600",INK="#2a1512",GRY="#8d7b76",WLD="#4a3a8c";
const svg=(w,h,b,s=1)=>`<svg viewBox="0 0 ${w} ${h}" style="width:${w*s}px" aria-hidden="true">${b}</svg>`;
const T=(x,y,t,size,fill)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="middle" font-family="Nunito,system-ui,sans-serif" font-weight="800">${t}</text>`;
/* coloured number card */
const cg=(v,f,x=0,y=0,o="")=>`<g transform="translate(${x} ${y})" ${o}><rect x="1" y="1" width="34" height="48" rx="6" fill="${f}" stroke="#fff" stroke-width="2"/>${T(18,String(v).length>3?29:32,v,String(v).length>4?9.5:String(v).length>2?12:19,f===YEL?INK:"#fff")}</g>`;
const C=(v,f)=>svg(36,50,cg(v,f));
const back=svg(36,50,`<rect x="1" y="1" width="34" height="48" rx="6" fill="${INK}" stroke="#fff" stroke-width="2"/><path d="M9 13h18v24H9z" fill="none" stroke="${YEL}" stroke-width="2"/>`);
/* playing card */
const S={h:[RED,"M10 18C2 12 1 8 1 6a4.500 4.500 0 0 1 9-1.500A4.500 4.500 0 0 1 19 6c0 2-1 6-9 12z"],d:["#e07a00","M10 1l7 9-7 9-7-9z"],s:[INK,"M10 1c2 4 8 6 8 11a4 4 0 0 1-7 2.600L13 19H7l2-4.400A4 4 0 0 1 2 12c0-5 6-7 8-11z"],c:[GRN,"M10 1a4 4 0 0 1 3.500 6A4 4 0 1 1 11 13.500L13 19H7l2-5.500A4 4 0 1 1 6.500 7 4 4 0 0 1 10 1z"],x:["#b88700","M10 1l2.700 6 6.300.600-4.800 4.300 1.500 6.400L10 15l-5.700 3.300 1.500-6.400L1 7.600 7.300 7z"]};
const pg=(r,s,x=0,y=0)=>{const[c,d]=S[s]||[WLD];return`<g transform="translate(${x} ${y})"><rect x="1" y="1" width="34" height="48" rx="6" fill="#fff" stroke="#b9a7a2" stroke-width="1.500"/>${d?T(18,21,r,17,s==="d"?RED:s==="c"?INK:c)+`<path transform="translate(9 26) scale(.9)" d="${d}" fill="${s==="d"?RED:s==="c"?INK:c}"/>`:T(18,29,r,10,c)}</g>`};
const P=(r,s)=>svg(36,50,pg(r,s));
/* five-suit cards keep their own colours */
const K=(r,s)=>{const[c,d]=s?[{h:RED,d:BLU,s:INK,c:GRN,x:"#b88700"}[s],S[s][1]]:[WLD];return svg(36,50,`<rect x="1" y="1" width="34" height="48" rx="6" fill="#fff" stroke="#b9a7a2" stroke-width="1.500"/>`+(d?T(18,21,r,17,c)+`<path transform="translate(9 26) scale(.9)" d="${d}" fill="${c}"/>`:T(18,29,r,10,c)))};
const fan=(...a)=>svg(a.length*38,50,a.map((m,i)=>m.replace(/^<svg[^>]*>|<\/svg>$/g,"").replace(/^/,`<g transform="translate(${i*38} 0)">`)+"</g>").join(""));
/* dominoes */
const PIP={0:[],1:[[1,1]],2:[[0,0],[2,2]],3:[[0,0],[1,1],[2,2]],4:[[0,0],[2,0],[0,2],[2,2]],5:[[0,0],[2,0],[1,1],[0,2],[2,2]],7:[[0,0],[2,0],[0,1],[1,1],[2,1],[0,2],[2,2]],8:[[0,0],[1,0],[2,0],[0,1],[2,1],[0,2],[1,2],[2,2]]};
const half=(n,x)=>n===12?[0,1,2,3].flatMap(r=>[0,1,2].map(c=>[c,r*.67])).map(([c,r])=>`<circle cx="${x+6+c*7}" cy="${5+r*7}" r="1.900" fill="${YEL}"/>`).join(""):PIP[n].map(([c,r])=>`<circle cx="${x+6+c*7}" cy="${6+r*7}" r="2.300" fill="${YEL}"/>`).join("");
const dg=(a,b,x,y,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot} 26 13)"><rect width="52" height="26" rx="5" fill="${INK}" stroke="#fff" stroke-width="1.500"/><path d="M26 4v18" stroke="#fff"/>${half(a,0)}${half(b,26)}</g>`;
const D=(a,b)=>svg(54,28,dg(a,b,1,1),1.150);
/* dice and tiles */
const die=(n,x=0)=>`<g transform="translate(${x} 0)"><rect x="1" y="1" width="30" height="30" rx="7" fill="#fff" stroke="${INK}" stroke-width="2"/>${(n===6?[[0,0],[0,1],[0,2],[2,0],[2,1],[2,2]]:PIP[n]).map(([c,r])=>`<circle cx="${8+c*8}" cy="${8+r*8}" r="2.900" fill="${n===1?RED:INK}"/>`).join("")}</g>`;
const dice=(...a)=>svg(a.length*35,32,a.map((n,i)=>die(n,i*35)).join(""),.94);
const tile=(...a)=>svg(a.length*36,46,a.map(([n,c],i)=>`<g transform="translate(${i*36} 0)"><rect x="1" y="1" width="32" height="44" rx="5" fill="#fff6e0" stroke="#c9b48a" stroke-width="1.500"/>${n==="J"?`<circle cx="17" cy="20" r="9" fill="none" stroke="${c}" stroke-width="2.500"/><circle cx="14" cy="18" r="1.500" fill="${c}"/><circle cx="20" cy="18" r="1.500" fill="${c}"/><path d="M13 23q4 4 8 0" fill="none" stroke="${c}" stroke-width="2"/>`:T(17,27,n,18,c)}</g>`).join(""));
const fig=(cap,items)=>`<figure><div>${items.map(([p,l])=>`<span>${p}${l?`<small>${l}</small>`:""}</span>`).join("")}</div><figcaption>${cap}</figcaption></figure>`;
const sky=v=>v<0?"#2b3a8f":v===0?"#3aa0d8":v<5?GRN:v<9?YEL:RED;
const grid=(rows,f)=>svg(rows[0].length*38,rows.length*52,rows.map((r,y)=>r.map((v,x)=>v==="?"?`<g transform="translate(${x*38} ${y*52})">${back.replace(/^<svg[^>]*>|<\/svg>$/g,"")}</g>`:f(v,x*38,y*52)).join("")).join("")+(rows.ring!=null?`<rect x="${rows.ring*38-1}" y="0" width="38" height="${rows.length*52-1}" rx="8" fill="none" stroke="${INK}" stroke-width="3" stroke-dasharray="6 4"/>`:""));
const ring=(r,i)=>(r.ring=i,r);

return{
train:{need:"2 to 8 players with a double-12 set, up to 12 with a double-15 set",goal:"Empty your hand of dominoes. Leftover dots count against you, and the lowest total after the last round wins.",s:[
 ["Set up",["Shuffle the dominoes face down. With a double-12 set, 2 to 4 players draw 15 each, 5 or 6 draw 12, and 7 or 8 draw 10. Sets differ, so follow your box if it says otherwise.","The rest is the boneyard, or draw pile.","The round’s double goes in the middle: double-12 first, then double-11, and so on down to double-blank. Whoever holds it plays it. If nobody has it, draw until someone does."]],
 ["Trains",["Each player builds a private train out from the middle. Touching ends must match.","The Mexican Train is a shared extra line that anyone can start and anyone can add to.","On your first turn you may lay as long a train as you can make."],[fig("A private train on top and the Mexican Train below. Doubles go sideways.",[[svg(230,96,dg(12,12,-8,35,90)+dg(12,7,42,12)+dg(7,3,97,12)+dg(3,8,152,12)+dg(12,5,42,58)+dg(5,5,84,58,90)+dg(5,1,126,58),1.15)]])]],
 ["On your turn",["Play one domino on your own train, the Mexican Train, or any train with a marker on it.","If you can’t play, draw one. If it fits, play it. If not, put a marker on your train, which opens it to everyone.","Take your marker off once you play on your own train again."]],
 ["Doubles",["After playing a double, you play again straight away to cover it, if you can.","If you can’t, the next player must cover it before anything else is played, drawing and marking their train if they can’t either. This carries on until it’s covered."]],
 ["Scoring",["The round ends when someone plays their last domino, or when nobody can play and the boneyard is empty.","Everyone else adds up the dots still in their hand.","The double-blank is often worth 50. Some families count it as 0, so agree first."],[fig("This hand scores 12 + 10 = 22.",[[D(7,5),"12 points"],[D(8,2),"10 points"]])]]]},

uno:{need:"2 to 10 players",goal:"Be first to play all your cards, and collect points for what everyone else is holding.",s:[
 ["Set up",["Deal 7 cards each. The rest is the draw pile.","Turn the top card over to start the discard pile."]],
 ["On your turn",["Play a card that matches the top card by color, number or symbol, or play a wild.","If you can’t, draw one. You may play it right away if it fits. Otherwise your turn ends."],[fig("On a red 7 you can play any red card, any 7 or a wild.",[[C(7,RED),"Top card"],[C(2,RED),"Same color"],[C(7,BLU),"Same number"],[C("Wild",INK),"Any time"]])]],
 ["Action cards",["Skip: the next player misses a turn.","Reverse: play changes direction. With 2 players it works like a Skip.","Draw Two: the next player takes 2 cards and loses their turn.","Wild: choose the color.","Wild Draw Four: choose the color, and the next player takes 4 and loses their turn. You may only play it when you have no card in the current color.","If you’re hit with a Wild Draw Four, you can challenge it. If it was played wrongly, they draw the 4. If it was fair, you draw 6."]],
 ["One card left",["Say “Uno” as you play your second-to-last card.","If someone catches you before the next player starts, draw 2. Older sets say 4."]],
 ["Scoring",["Whoever goes out scores the value of every card left in the other hands. First to 500 wins.","If the last card was a Draw Two or Wild Draw Four, the next player still draws, and those cards count."],[fig("What each leftover card is worth.",[[C(8,GRN),"Face value"],[C("Skip",BLU),"20"],[C("Rev",RED),"20"],[C("+2",YEL),"20"],[C("Wild",INK),"50"],[C("+4",INK),"50"]])]],
 ["House rules worth agreeing on",["Stacking one draw card on another isn’t in the official rules, but many families allow it.","Some play the other way round: everyone keeps their own points, and the lowest wins when someone hits 500. For that, choose Lowest score in the setup and tap “Type final scores” when you enter a round."]]]},

skipbo:{need:"2 to 6 players",goal:"Be first to play every card in your stockpile.",s:[
 ["Set up",["Deal each player a face-down stockpile: 30 cards for 2 to 4 players, or 20 for 5 or 6.","Turn the top stockpile card face up. The rest of the deck is the draw pile."],[fig("Your own area. You can also see everyone’s stockpile card.",[[C(6,GRN),"Stockpile"],[fan(C(2,BLU),C(9,RED),C(9,RED),C(11,YEL),C("Wild",WLD)),"Hand of 5"]]),fig("Your discard piles. Only the top card of each can be played.",[[fan(C(4,GRN),C(10,YEL),C(7,BLU),C(12,RED)),"Up to 4"]])]],
 ["On your turn",["Draw until you have 5 cards in hand.","Play cards onto the shared building piles in the middle. They can come from your stockpile, your hand or the top of your discard piles.","Each time you play your stockpile card, turn over the next one.","Play all 5 hand cards and you draw 5 more and keep going.","End your turn by putting one hand card on one of your discard piles."]],
 ["Building piles",["There are up to four. Each starts at 1 and counts up to 12, and color doesn’t matter.","Skip-Bo cards are wild and stand for any number.","A pile that reaches 12 is cleared away, and a new one can start."],[fig("This pile shows a 3, so it needs a 4 or a wild next.",[[fan(C(1,BLU),C(2,RED),C(3,GRN)),"So far"],[C(4,YEL),"Plays"],[C("Wild",WLD),"Plays"]])]],
 ["Scoring",["The first player to empty their stockpile wins the round.","They score 25, plus 5 for every card left in the other stockpiles. First to 500 wins."]]]},

skyjo:{need:"2 to 8 players",goal:"Finish with the fewest points. Low cards are good, and negative cards are better.",s:[
 ["Set up",["Deal 12 cards each, face down, in 3 rows of 4. Don’t look at them.","Everyone turns over any 2 cards.","Turn one card over to start the discard pile.","The highest total showing goes first. In later rounds, whoever ended the last round starts."],[fig("Cards run from −2 to 12. The colors show which to keep and which to swap.",[-2,-1,0,3,7,12].map(v=>[C(String(v).replace("-","−"),sky(v)),""]))]],
 ["On your turn",["Either take the top discard and swap it for any of your cards, face up or face down.","Or draw from the pile. Swap it in, or discard it and turn one of your face-down cards over.","The card you swap out goes on the discard pile."]],
 ["Three of a kind",["When all 3 cards in a column are face up and the same, the whole column is discarded and scores nothing."],[fig("The 9s in the outlined column would have cost 27. Now they’re gone.",[[grid(ring([[4,9,"?",0],["?",9,-1,"?"],[2,9,"?",11]],1),(v,x,y)=>cg(String(v).replace("-","−"),sky(v),x,y))]])]],
 ["Ending a round",["When someone’s cards are all face up, everyone else gets one more turn.","Then turn everything over and add up your cards."]],
 ["Scoring",["Add your round total to your score.","If the player who ended the round doesn’t have the lowest total on their own, their points double. A tie counts against them. Zero and negative totals don’t double.","The app does this for you: tap “Finished?” next to that player.","The game ends when someone reaches 100. The lowest score wins."]]]},

phase10:{need:"2 to 6 players",goal:"Be first to complete all 10 phases, in order.",s:[
 ["Set up",["Deal 10 cards each. The rest is the draw pile.","Turn the top card over to start the discard pile."]],
 ["On your turn",["Draw the top card of the draw pile or the discard pile.","Lay your phase down if you have the whole thing. You can lay down one phase per round.","Once your phase is down, you can add cards to any phase on the table, yours or anyone’s. This is called hitting.","Discard one card to end your turn."]],
 ["The ten phases",["A set is cards with the same number. A run is numbers in order. Color only matters for phase 8."],[
  ["2 sets of 3",[4,4,4,9,9,9]],["1 set of 3 and 1 run of 4",[7,7,7,2,3,4,5]],["1 set of 4 and 1 run of 4",[6,6,6,6,1,2,3,4]],["1 run of 7",[3,4,5,6,7,8,9]],["1 run of 8",[2,3,4,5,6,7,8,9]],["1 run of 9",[1,2,3,4,5,6,7,8,9]],["2 sets of 4",[5,5,5,5,8,8,8,8]],["7 cards of one color",[1,3,4,6,8,9,12],GRN],["1 set of 5 and 1 set of 2",[10,10,10,10,10,3,3]],["1 set of 5 and 1 set of 3",[11,11,11,11,11,2,2,2]]
 ].map(([n,a,c],i)=>`<div class="ph"><b>${i+1}</b><div><span>${n}</span>${svg(a.length*25,36,a.map((v,j)=>`<g transform="translate(${j*25} 0) scale(.66)">${cg(v,c||[BLU,RED,YEL,GRN][(j*3+i)%4])}</g>`).join(""),1.02)}</div></div>`)],
 ["Special cards",["Wild: stands for any number or color.","Skip: discard it and choose a player to miss their next turn. A Skip can’t be picked up from the discard pile."]],
 ["Scoring",["The round ends when someone gets rid of all their cards. Everyone else adds up what they’re holding.","If you made your phase, you move to the next one. If not, you try the same phase again.","The first to complete phase 10 wins. If two players do it in the same round, the lowest score wins."],[fig("What each leftover card costs.",[[C("1–9",BLU),"5"],[C("10–12",RED),"10"],[C("Skip",GRY),"15"],[C("Wild",WLD),"25"]])]]]},

crowns:{need:"2 to 7 players",goal:"Have the lowest score after 11 rounds.",s:[
 ["Set up",["The deck has five suits and no 1s or 2s.","Deal 3 cards each in round 1, 4 in round 2, and so on up to 13 in round 11.","Put the rest face down and turn one card over for the discard pile."]],
 ["Wild cards",["Jokers are always wild.","The card that matches the number dealt is wild too: 3s in round 1, 4s in round 2, up to Kings in round 11. The app shows which is wild."],[fig("The wild card for each round.",["3","4","5","6","7","8","9","10","J","Q","K"].map((r,i)=>[K(r,"hdscx"[i%5]),i+1]))]],
 ["Books and runs",["A book is 3 or more cards of the same rank, in any suits.","A run is 3 or more cards in order, all in the same suit.","Wilds can fill any gap."],[fig("Two ways to use your cards.",[[fan(K("8","h"),K("8","x"),K("8","c")),"Book"],[fan(K("5","d"),K("Joker"),K("7","d"),K("8","d")),"Run, joker as the 6"]])]],
 ["On your turn",["Draw from the draw pile or the discard pile, then discard one.","Keep your cards in your hand. You only lay them down when you go out, or on your last turn."]],
 ["Going out",["You go out when every card in your hand fits into books and runs, with one left to discard.","Everyone else then gets one last turn and lays down what they can. You can’t add to other players’ cards."]],
 ["Scoring",["Cards you couldn’t use count against you. Number cards are face value."],[fig("What each leftover card costs.",[[K("9","s"),"Face value"],[K("J","h"),"11"],[K("Q","c"),"12"],[K("K","x"),"13"],[K("Wild"),"20"],[K("Joker"),"50"]])]]]},

farkle:{need:"2 or more players and 6 dice",goal:"Be first past 10,000 points.",s:[
 ["On your turn",["Roll all 6 dice and set aside at least one that scores.","Then choose: stop and bank your points, or roll the dice you have left to try for more.","If a roll has nothing that scores, that’s a farkle. You lose everything from this turn.","If all 6 dice have scored, you can roll all 6 again and keep building."]],
 ["What scores",["Sets only count when rolled together in one throw.","Sets of dice vary. Some score three 1s as 300, for example. Use the card in your box, or agree on this list."],[fig("Single dice.",[[dice(1),"100"],[dice(5),"50"]]),fig("Three of a kind is 100 times the number, except 1s.",[[dice(1,1,1),"1,000"],[dice(2,2,2),"200"],[dice(3,3,3),"300"],[dice(4,4,4),"400"],[dice(5,5,5),"500"],[dice(6,6,6),"600"]]),fig("Bigger combinations.",[[dice(3,3,3,3),"Four of a kind: 1,000"],[dice(3,3,3,3,3),"Five of a kind: 2,000"],[dice(3,3,3,3,3,3),"Six of a kind: 3,000"],[dice(1,2,3,4,5,6),"Straight: 1,500"],[dice(2,2,4,4,5,5),"Three pairs: 1,500"],[dice(2,2,2,6,6,6),"Two triplets: 2,500"]])]],
 ["Getting on the board",["Many families need 500 points in one turn before you can bank your first score."]],
 ["Winning",["When someone banks 10,000 or more, everyone else gets one last turn to beat it. The highest score wins."]],
 ["Using the app",["Each row is one time around the table. Enter 0 for a farkle.","Once someone passes 10,000, make sure everyone’s last turn is in that round or a tiebreaker round."]]]},

rummikub:{need:"2 to 4 players",goal:"Be first to play every tile from your rack.",s:[
 ["Set up",["Mix the 106 tiles face down. Everyone takes 14 and stands them on their rack.","The rest of the tiles are the pool."]],
 ["Sets you can play",["A group is 3 or 4 tiles with the same number, each in a different color.","A run is 3 or more numbers in order, all in one color. 1 is always low, so a run can’t go from 13 to 1."],[fig("A group and a run.",[[tile([8,RED],[8,BLU],[8,INK]),"Group"],[tile([4,"#d98200"],[5,"#d98200"],[6,"#d98200"],[7,"#d98200"]),"Run"]])]],
 ["Your first play",["It must add up to 30 or more, using only tiles from your own rack. A joker counts as the tile it stands for.","Until then you can’t use anything on the table."]],
 ["On your turn",["Play at least one tile, or draw one from the pool and end your turn.","After your first play, you can rearrange the sets on the table to fit your tiles. Everything must be in a proper set when you finish."],[fig("Take the 6 from the end of this run to finish a group with your own two 6s.",[[tile([3,BLU],[4,BLU],[5,BLU],[6,BLU]),"On the table"],[tile([6,BLU],[6,RED],[6,INK]),"New group"]])]],
 ["Jokers",["A joker stands for any tile.","You can take one off the table by swapping in the tile it stands for. You must use it in a set on that same turn."],[fig("Swap in the red 11 to take the joker.",[[tile([10,RED],["J",RED],[12,RED]),"On the table"],[tile([11,RED]),"From your rack"]])]],
 ["Scoring",["When someone empties their rack, everyone else adds up the tiles they have left. A joker costs 30.","Losers score that as a minus. The winner scores the total of all of them. The app works this out.","Play as many rounds as you like. The highest score wins."]]]},

hearts:{need:"4 players is best, and 3 to 5 works with a few cards removed",goal:"Take as few points as you can. The lowest score wins.",s:[
 ["Set up",["Deal a standard 52-card deck evenly, so 13 cards each with 4 players.","Pass 3 cards before you play: left in round 1, right in round 2, across in round 3, and no pass in round 4. Then repeat."],[fig("Passing, round by round.",[["left","M34 20H8m8-8-8 8 8 8"],["right","M6 20h26m-8-8 8 8-8 8"],["across","M20 34V8m-8 8 8-8 8 8"],["keep","M9 20h22"]].map(([l,d],i)=>[svg(40,40,`<rect width="40" height="40" rx="9" fill="${YEL}"/><path d="${d}" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`),`${i+1}: ${l}`]))]],
 ["Playing tricks",["The player with the 2 of clubs leads it.","Everyone must play the suit that was led, if they have it. If not, they can play anything.","The highest card in the suit that was led takes the trick and leads the next one. There are no trumps.","You can’t lead a heart until one has been played, unless hearts are all you have.","No point cards on the first trick, unless you have nothing else."]],
 ["Scoring",["Each heart you take is 1 point. The queen of spades is 13."],[fig("The only cards that score.",[[P("7","h"),"1 each"],[P("A","h"),"1 each"],[P("Q","s"),"13"]])]],
 ["Shooting the moon",["Take all 13 hearts and the queen of spades, and you score 0 while everyone else gets 26."]],
 ["Winning",["The game ends when someone reaches 100. The lowest score wins."]]]},

rummy:{need:"2 to 8 players",goal:"Score points by laying down sets and runs. First to 500 wins.",s:[
 ["Set up",["Deal 7 cards each, or 13 with 2 players. Use two decks with 5 or more.","Turn one card over to start the discard pile. Spread the pile out so every card can be seen."]],
 ["Sets and runs",["A set is 3 or 4 cards of the same rank.","A run is 3 or more cards in order in the same suit."],[fig("Both of these can be laid down.",[[fan(P("9","h"),P("9","s"),P("9","d")),"Set"],[fan(P("4","c"),P("5","c"),P("6","c"),P("7","c")),"Run"]])]],
 ["On your turn",["Draw the top card of the draw pile, or take from the discard pile.","You can take a card from deeper in the discard pile. You must use it right away, and you also pick up every card on top of it.","Lay down any sets and runs, and add cards to ones already on the table. Cards you add score for you, so keep them in front of you.","Discard one card to end your turn."],[fig("To take the 8, you also take the jack and the 3 on top of it.",[[fan(P("K","d"),P("8","h"),P("J","s"),P("3","c")),"Discard pile, newest on the right"]])]],
 ["Ending a round",["The round ends when someone runs out of cards, or the draw pile is empty and nobody wants the discards."]],
 ["Scoring",["Add up the cards you laid down, then subtract the ones still in your hand. The total can be negative, so use the ± key."],[fig("Card values.",[[P("6","d"),"2 to 10: face value"],[P("Q","s"),"J, Q, K: 10"],[P("A","h"),"Ace: 15, or 1 in A-2-3"]])]],
 ["Winning",["The first to reach 500 wins. If two players pass it in the same round, the higher score wins."]]]},

golf:{need:"2 to 8 players",goal:"Have the lowest score after nine rounds, called holes. This is the popular six-card version.",s:[
 ["Set up",["Use one standard deck, or two with 5 or more players.","Deal 6 cards each, face down, in 2 rows of 3. Everyone turns over any 2.","Put the rest face down and turn one card over for the discard pile."]],
 ["On your turn",["Draw from the draw pile or take the top discard.","Swap it for any of your 6 cards, which goes face up on the discard pile. The new card stays face up.","If you drew from the pile, you can discard it instead."]],
 ["Matching pairs",["Two cards of the same rank in one column cancel out and score 0."],[fig("The 8s cancel. This player scores 0 + 1 + 5 + 0 = 6.",[[grid(ring([[["8","h"],["A","s"],["K","d"]],[["8","c"],["5","h"],["K","s"]]],0),(v,x,y)=>pg(v[0],v[1],x,y))]])]],
 ["Ending a hole",["When someone has all 6 cards face up, everyone else gets one more turn. Then turn everything over and score."]],
 ["Scoring",["Golf has many versions, so agree on the values first. These are common ones."],[fig("Card values.",[[P("K","d"),"0"],[P("A","s"),"1"],[P("2","h"),"−2"],[P("7","c"),"3 to 10: face value"],[P("J","h"),"10"],[P("Q","s"),"10"]])]]]}
};
})();
