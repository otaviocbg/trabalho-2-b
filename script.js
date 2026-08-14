const cards=[
["Mecânica","O que é velocidade média?","É a razão entre o deslocamento de um corpo e o intervalo de tempo gasto.\n\nVm = ΔS / Δt"],
["Mecânica","O que é aceleração?","É a taxa de variação da velocidade no tempo.\n\na = ΔV / Δt"],
["Mecânica","Qual é a 1ª Lei de Newton?","É o princípio da inércia: um corpo tende a manter seu estado de repouso ou movimento retilíneo uniforme se a força resultante for zero."],
["Mecânica","Qual é a 2ª Lei de Newton?","A força resultante é igual ao produto da massa pela aceleração.\n\nF = m · a"],
["Mecânica","Qual é a 3ª Lei de Newton?","Para toda força de ação existe uma força de reação de mesma intensidade e direção, mas sentido oposto."],
["Mecânica","O que é trabalho de uma força constante?","É a transferência de energia associada à atuação de uma força ao longo de um deslocamento.\n\nW = F · d · cosθ"],
["Mecânica","Qual é a energia cinética?","É a energia associada ao movimento de um corpo.\n\nEc = m · v² / 2"],
["Mecânica","O que é potência?","É a rapidez com que o trabalho é realizado ou a energia é transferida.\n\nP = W / Δt"],
["Mecânica","O que é quantidade de movimento?","É o produto da massa pela velocidade de um corpo.\n\np = m · v"],
["Termologia","Qual a diferença entre calor e temperatura?","Temperatura indica o estado térmico de um corpo. Calor é energia transferida entre corpos devido a uma diferença de temperatura."],
["Termologia","O que é calor específico?","É a quantidade de energia necessária para elevar em 1 °C a temperatura de uma unidade de massa de uma substância."],
["Termologia","Qual é a fórmula do calor sensível?","Q = m · c · ΔT"],
["Termologia","O que acontece durante uma mudança de estado?","Em condições ideais, a temperatura permanece constante enquanto a energia recebida ou cedida altera o estado físico."],
["Termologia","Quais são as escalas Celsius, Kelvin e Fahrenheit?","São escalas usadas para medir temperatura. A escala Kelvin é absoluta e tem o zero absoluto como referência."],
["Ondulatória","O que é frequência?","É o número de oscilações realizadas por unidade de tempo.\n\nf = 1 / T"],
["Ondulatória","O que é comprimento de onda?","É a distância entre dois pontos consecutivos em fase, como duas cristas sucessivas."],
["Ondulatória","Qual é a relação entre velocidade, frequência e comprimento de onda?","v = λ · f"],
["Ondulatória","O que é reflexão?","É o fenômeno em que uma onda retorna ao meio de origem após atingir uma superfície."],
["Ondulatória","O que é refração?","É a mudança de velocidade e, em geral, de direção de uma onda ao passar de um meio para outro."],
["Eletricidade","O que é corrente elétrica?","É o movimento ordenado de cargas elétricas. Sua unidade no SI é o ampere (A)."],
["Eletricidade","O que é tensão elétrica?","É a diferença de potencial elétrico entre dois pontos, medida em volts (V)."],
["Eletricidade","O que diz a Lei de Ohm?","A tensão é igual ao produto da resistência pela corrente.\n\nU = R · i"],
["Eletricidade","Qual é a fórmula da potência elétrica?","P = U · i"],
["Eletricidade","Qual é a unidade da resistência elétrica?","Ohm (Ω)."],
["Óptica","O que é reflexão da luz?","É o retorno da luz ao meio de origem após incidir sobre uma superfície."],
["Óptica","O que é refração da luz?","É a mudança da velocidade da luz ao passar de um meio para outro, podendo ocorrer mudança de direção."],
["Óptica","O que é uma lente convergente?","É uma lente que tende a convergir raios de luz paralelos para uma região chamada foco."],
["Óptica","O que é uma lente divergente?","É uma lente que faz raios paralelos se afastarem, como se viessem de um foco virtual."],
["Óptica","Qual é a diferença entre imagem real e virtual?","Uma imagem real pode ser projetada em uma tela; uma imagem virtual não pode ser projetada diretamente em uma tela."]
].map((x,i)=>({id:i+1,category:x[0],q:x[1],a:x[2]}));

const quizzes=[
["Qual é a unidade de força no SI?",["Joule","Newton","Watt","Pascal"],1,"O newton (N) é a unidade de força."],
["Qual fórmula representa a velocidade média?",["Vm = ΔS/Δt","F = m·a","P = U·i","Q = m·c·ΔT"],0,"Velocidade média é deslocamento dividido pelo intervalo de tempo."],
["Qual grandeza é medida em ampere?",["Tensão","Resistência","Corrente elétrica","Potência"],2,"O ampere (A) mede corrente elétrica."],
["Qual é a fórmula da energia cinética?",["m·g·h","m·v²/2","F·d","U·i"],1,"A energia cinética depende da massa e do quadrado da velocidade."],
["Qual fenômeno ocorre quando a luz muda de meio?",["Reflexão","Refração","Inércia","Convecção"],1,"A mudança de meio pode causar refração."],
["Qual é a unidade de potência no SI?",["Watt","Newton","Ohm","Kelvin"],0,"Potência é medida em watt (W)."],
["Se a força resultante é zero, qual princípio pode ser aplicado?",["Inércia","Arquimedes","Pascal","Ohm"],0,"A 1ª Lei de Newton é o princípio da inércia."],
["Qual é a relação correta para uma onda?",["v = λ·f","v = m·a","U = R/i","P = F/d"],0,"A velocidade da onda é o produto do comprimento de onda pela frequência."],
["Qual grandeza é medida em ohm?",["Corrente","Tensão","Resistência","Energia"],2,"A resistência elétrica é medida em ohm (Ω)."],
["Qual é a unidade de temperatura absoluta?",["Celsius","Kelvin","Newton","Joule"],1,"O kelvin (K) é a unidade do SI para temperatura."]
];

const formulas=[
["Cinemática","Velocidade média","Vm = ΔS / Δt"],["Cinemática","Aceleração","a = ΔV / Δt"],["Dinâmica","2ª Lei de Newton","F = m · a"],["Energia","Trabalho","W = F · d · cosθ"],["Energia","Energia cinética","Ec = m · v² / 2"],["Energia","Potência","P = W / Δt"],["Termologia","Calor sensível","Q = m · c · ΔT"],["Ondulatória","Frequência","f = 1 / T"],["Ondulatória","Velocidade da onda","v = λ · f"],["Eletricidade","Lei de Ohm","U = R · i"],["Eletricidade","Potência elétrica","P = U · i"],["Mecânica","Quantidade de movimento","p = m · v"]
];

let current=0, filtered=[...cards], studied=new Set(), shuffled=false, quizIndex=0, quizScore=0, answered=false;
const $=id=>document.getElementById(id);
function renderCats(){
 const cats=["Todos",...new Set(cards.map(c=>c.category))];
 $("categories").innerHTML=cats.map(c=>`<button class="cat ${((filtered.length===cards.length&&c==="Todos")||(filtered.length!==cards.length&&filtered[0]?.category===c))?"active":""}" data-cat="${c}">${c}</button>`).join("");
 document.querySelectorAll("[data-cat]").forEach(b=>b.onclick=()=>filterCategory(b.dataset.cat));
}
function filterCategory(cat){filtered=cat==="Todos"?[...cards]:cards.filter(c=>c.category===cat);current=0;studied.clear();renderCats();renderCard()}
function renderCard(){
 if(!filtered.length)return;
 const c=filtered[current];$("question").textContent=c.q;$("answer").textContent=c.a;$("counter").textContent=`Card ${current+1} de ${filtered.length}`;$("categoryLabel").textContent=c.category;
 $("progressBar").style.width=`${((current+1)/filtered.length)*100}%`;$("studied").textContent=studied.size;$("remaining").textContent=Math.max(filtered.length-studied.size,0);$("percent").textContent=`${Math.round(studied.size/filtered.length*100)}%`;
 $("flashcard").classList.remove("flipped");
}
function next(){studied.add(filtered[current].id);current=(current+1)%filtered.length;renderCard()}
function prev(){current=(current-1+filtered.length)%filtered.length;renderCard()}
$("revealBtn").onclick=e=>{e.stopPropagation();$("flashcard").classList.add("flipped");studied.add(filtered[current].id);renderCard();$("flashcard").classList.add("flipped")}
$("backBtn").onclick=e=>{e.stopPropagation();$("flashcard").classList.remove("flipped")}
$("flashcard").onclick=e=>{if(e.target.tagName!=="BUTTON")$("flashcard").classList.toggle("flipped")}
$("nextBtn").onclick=next;$("prevBtn").onclick=prev;
$("shuffleBtn").onclick=()=>{filtered.sort(()=>Math.random()-.5);current=0;shuffled=true;renderCard()}
$("resetBtn").onclick=()=>{filtered=[...cards];current=0;studied.clear();renderCats();renderCard()}
function setFont(delta){let n=parseFloat(localStorage.fontSize||"16");n=Math.max(13,Math.min(22,n+delta));localStorage.fontSize=n;document.documentElement.style.fontSize=n+"px"}
$("fontDown").onclick=$("pFontDown").onclick=()=>setFont(-1);$("fontUp").onclick=$("pFontUp").onclick=()=>setFont(1);$("fontReset").onclick=$("pFontReset").onclick=()=>{localStorage.fontSize=16;document.documentElement.style.fontSize="16px"};
document.documentElement.style.fontSize=(localStorage.fontSize||16)+"px";
$("themeToggle").onclick=()=>{document.body.classList.toggle("light");localStorage.theme=document.body.classList.contains("light")?"light":"dark"};if(localStorage.theme==="light")document.body.classList.add("light");
$("accessibilityBtn").onclick=()=>{$("accessPanel").classList.toggle("open")};$("closeAccess").onclick=()=>{$("accessPanel").classList.remove("open")};
document.querySelectorAll("[data-filter]").forEach(b=>b.onclick=()=>{document.body.classList.remove("protanopia","deuteranopia","tritanopia");if(b.dataset.filter!=="none")document.body.classList.add(b.dataset.filter);localStorage.filter=b.dataset.filter});
if(localStorage.filter&&localStorage.filter!=="none")document.body.classList.add(localStorage.filter);
function showMode(mode){["cardsView","quizView","formulasView"].forEach(x=>$(x).classList.add("hidden"));$(mode==="cards"?"cardsView":mode==="quiz"?"quizView":"formulasView").classList.remove("hidden");document.querySelectorAll(".mode").forEach(b=>b.classList.toggle("active",b.dataset.mode===mode));if(mode==="quiz")renderQuiz();if(mode==="formulas")renderFormulas()}
document.querySelectorAll(".mode").forEach(b=>b.onclick=()=>showMode(b.dataset.mode));
function renderQuiz(){let q=quizzes[quizIndex];$("quizCount").textContent=`Questão ${quizIndex+1} de ${quizzes.length}`;$("quizScore").textContent=`${quizScore} acertos`;$("quizQuestion").textContent=q[0];$("options").innerHTML=q[1].map((x,i)=>`<button class="option" data-i="${i}">${String.fromCharCode(65+i)}) ${x}</button>`).join("");$("quizFeedback").textContent="";$("nextQuiz").disabled=true;answered=false;document.querySelectorAll(".option").forEach(b=>b.onclick=()=>answerQuiz(+b.dataset.i))}
function answerQuiz(i){if(answered)return;answered=true;let q=quizzes[quizIndex];document.querySelectorAll(".option").forEach((b,j)=>{if(j===q[2])b.classList.add("correct");if(j===i&&i!==q[2])b.classList.add("wrong")});if(i===q[2])quizScore++;$("quizScore").textContent=`${quizScore} acertos`;$("quizFeedback").textContent=(i===q[2]?"✓ Correto! ":"✕ Incorreto. ")+q[3];$("nextQuiz").disabled=false}
$("nextQuiz").onclick=()=>{if(!answered)return;if(quizIndex<quizzes.length-1){quizIndex++;renderQuiz()}else{alert(`Quiz finalizado! Você acertou ${quizScore} de ${quizzes.length} (${Math.round(quizScore/quizzes.length*100)}%).`);quizIndex=0;quizScore=0;renderQuiz()}}
function renderFormulas(){$("formulaGrid").innerHTML=formulas.map(f=>`<article class="formula"><small>${f[0]}</small><h3>${f[1]}</h3><div class="eq">${f[2]}</div></article>`).join("")}
document.addEventListener("keydown",e=>{if(["INPUT","TEXTAREA"].includes(document.activeElement.tagName))return;if(e.key==="ArrowRight"&&$("cardsView").classList.contains("hidden")===false)next();if(e.key==="ArrowLeft"&&$("cardsView").classList.contains("hidden")===false)prev();if(e.code==="Space"&&$("cardsView").classList.contains("hidden")===false){e.preventDefault();$("flashcard").classList.toggle("flipped")}});
$("year").textContent=new Date().getFullYear();renderCats();renderCard();