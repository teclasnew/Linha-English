/* ---------- B1: dados das 10 unidades (mapa curricular, nível B1) ---------- */
const B1_DATA=[
{title:"Experiências de vida",en:"Life experiences",desc:"Fale sobre experiências, conquistas e mudanças com present perfect, ever/never e for/since.",color:"#4f7f9e",
 topics:["Experiências e conquistas: vocabulário","Present perfect: have/has + particípio","Ever, never, been e gone","Have you ever...? perguntas e follow-up","Listening: entrevista de experiências","Reading: perfil de um viajante","Speaking: conquistas e mudanças","Writing: just, already e yet","Missão: entrevista de experiências","Revisão: present perfect × past simple"],
 vocab:[["Experiências",[["experience","experiência","🌍"],["achievement","conquista","🏆"],["abroad","no exterior","✈️"],["challenge","desafio","🧗"]]],["Mudanças",[["become","tornar-se","🔄"],["improve","melhorar","📈"],["recently","recentemente","🕐"],["so far","até agora","📍"]]]],
 explain:"<p>O <b>present perfect</b> liga o passado ao presente: <i>I have visited Recife</i> = a experiência existe na sua vida até agora, sem dizer quando. Monte assim: <b>have/has + particípio</b>.</p>",
 rightWrong:[["I have been to Bahia twice.","Experiência até agora, sem data fechada.","I have been to Bahia yesterday.","Yesterday fecha o tempo: use past simple, I went."],["She has just finished.","Just = acabou de acontecer.","She has finished yesterday.","Com yesterday, past simple: finished."]],
 dialogue:[["Maya","Have you ever traveled abroad?","Você já viajou para o exterior?"],["Rafael","Yes, I have been to Argentina once.","Sim, já fui à Argentina uma vez."],["Maya","What was it like?","Como foi?"],["Rafael","Amazing. I have never seen snow before that trip.","Incrível. Eu nunca tinha visto neve antes daquela viagem."]],
 examples:[["I have lived here since 2021.","Moro aqui desde 2021."],["She has already read this book.","Ela já leu este livro."],["Have you ever eaten sushi?","Você já comeu sushi?"],["We haven't finished yet.","Ainda não terminamos."]],
 order:["ever","Have","you","traveled","alone","?"],orderAnswer:"Have you ever traveled alone?",orderMeaning:"Você já viajou sozinho(a)?",
 questions:[["Complete: I ___ never flown before.",["have","has","did"],0,"I combina com have."],["Choose: She has lived here ___ 2019.",["for","since","from"],1,"Since + ponto no tempo."],["Qual frase está certa?",["I have seen him yesterday.","I saw him yesterday.","I have saw him yesterday."],1,"Yesterday pede past simple."],["Complete: Have you finished ___?",["already","yet","just"],1,"Yet em pergunta = já?"],["He has ___ to the bank. (foi e ainda não voltou)",["been","gone","went"],1,"Gone = foi e não voltou."],["Complete: We have known each other ___ five years.",["since","for","from"],1,"For + duração."],["Particípio de write:",["wrote","written","writing"],1,"Write-wrote-written."],["Complete: She ___ just arrived.",["have","has","is"],1,"She combina com has."]],
 production:{prompt:"Escreva 6 frases sobre suas experiências: duas com ever/never, uma com just ou already, uma com for ou since e uma mudança com have become ou have learned.",hint:"I have never... / I have just... / I have lived... since...",checks:[["Usa present perfect.", "\\b(have|has)\\s+\\w+(ed|en)\\b",2],["Usa ever ou never.","\\b(ever|never)\\b",1],["Usa for ou since.","\\b(for|since)\\b",1]]},
 oral:"I have traveled to three states. I have never flown abroad, but I have just started saving money for a trip."},
{title:"Histórias e narrativa",en:"Narratives and storytelling",desc:"Narre eventos com contexto, interrupções e sequência usando past simple, past continuous e linkers.",color:"#8a6d4f",
 topics:["Vocabulário de histórias","Past continuous: a cena de fundo","When e while: interrupções","Perguntas e reações a histórias","Listening: uma história com imprevisto","Reading: um conto curto","Speaking: conte um imprevisto","Writing: história com linkers","Missão: história completa com clímax","Revisão: tempos narrativos e used to"],
 vocab:[["Narrativa",[["suddenly","de repente","⚡"],["luckily","por sorte","🍀"],["unfortunately","infelizmente","😞"],["meanwhile","enquanto isso","⏳"]]],["Cena",[["while","enquanto","🔁"],["when","quando","🕐"],["finally","finalmente","🏁"],["in the end","no fim","🎬"]]]],
 explain:"<p>História boa tem <b>cena</b> e <b>acontecimento</b>: past continuous pinta a cena (<i>It was raining</i>) e past simple traz o fato que interrompe (<i>the phone rang</i>).</p>",
 rightWrong:[["While I was cooking, the phone rang.","Cena longa + interrupção curta.","While I cooked, the phone was ringing yesterday at 7.","A interrupção pontual vai no past simple."],["I used to play outside every day.","Hábito antigo que acabou.","I use to play outside.","Used to, com d, para passado."]],
 dialogue:[["Leo","What happened yesterday?","O que aconteceu ontem?"],["Mia","I was walking home when it started to rain.","Eu estava andando pra casa quando começou a chover."],["Leo","Oh no! Did you get wet?","Ah não! Você se molhou?"],["Mia","Luckily, a bus arrived two minutes later.","Por sorte, um ônibus chegou dois minutos depois."]],
 examples:[["While we were eating, the lights went out.","Enquanto comíamos, as luzes apagaram."],["Suddenly, the dog ran away.","De repente, o cachorro fugiu."],["She was studying when I called.","Ela estava estudando quando liguei."],["In the end, everything was fine.","No fim, tudo ficou bem."]],
 order:["cooking","was","I","when","rang","phone","the"],orderAnswer:"I was cooking when the phone rang",orderMeaning:"Eu estava cozinhando quando o telefone tocou.",
 questions:[["Complete: While she ___ , he arrived.",["sleeps","was sleeping","sleep"],1,"Cena em andamento: was sleeping."],["Choose: I ___ to school by bike when I was a child.",["used","use","using"],0,"Used to = hábito antigo."],["Qual linker mostra sorte?",["Unfortunately","Luckily","Meanwhile"],1,"Luckily = por sorte."],["Complete: It was raining, so we ___ at home.",["stay","stayed","stays"],1,"Fato no passado: stayed."],["When the film ___, we left.",["ends","ended","ending"],1,"Past simple na sequência."],["Complete: ___ I was reading, my sister was cooking.",["While","Suddenly","Finally"],0,"While liga duas cenas."],["Qual frase está certa?",["I was walk when he called.","I was walking when he called.","I walking when he called."],1,"Was + verbo-ing."],["In the end significa:",["no começo","no fim","enquanto isso"],1,"In the end = no fim."]],
 production:{prompt:"Escreva uma história curta de 6 frases: cena com past continuous, interrupção com when, um suddenly, um luckily ou unfortunately e fechamento com in the end.",hint:"I was... when... / Suddenly... / Luckily...",checks:[["Usa past continuous.","\\b(was|were)\\s+\\w+ing\\b",1],["Usa when ou while.","\\b(when|while)\\b",1],["Usa linker de história.","\\b(suddenly|luckily|unfortunately|finally)\\b",1]]},
 oral:"Last Saturday I was walking in the park when I saw an old friend. We talked for an hour, and in the end we had coffee together."},
{title:"Escolhas futuras e possibilidades",en:"Future choices and possibilities",desc:"Planeje, preveja e discuta possibilidades com will, going to, may/might e first conditional.",color:"#5d8a66",
 topics:["Decisões e possibilidades: vocabulário","Três futuros: will, going to e arranjos","May e might: probabilidade","Perguntas de planos e previsões","Listening: previsão e planos","Reading: previsões para o futuro","Speaking: possibilidades de vida","Writing: e-mail de planos","Missão: decidir uma mudança","Revisão: first × zero conditional"],
 vocab:[["Futuro",[["decision","decisão","🤔"],["possibility","possibilidade","🎲"],["probably","provavelmente","📊"],["arrangement","compromisso marcado","📅"]]],["Condições",[["if","se","🔀"],["unless","a menos que","🚧"],["as soon as","assim que","⚡"],["depend on","depender de","⚖️"]]]],
 explain:"<p>O futuro muda conforme a decisão: <b>going to</b> plano já decidido, <b>will</b> decisão na hora ou promessa, <b>present continuous</b> compromisso marcado, <b>might</b> possibilidade.</p>",
 rightWrong:[["If it rains, we will stay home.","If + presente, will no resultado.","If it will rain, we stay home.","Depois de if, presente simples."],["I might travel in July.","Might = talvez.","I will maybe travel.","Maybe é advérbio; might é o modal."]],
 dialogue:[["Ava","What are you doing this weekend?","O que você vai fazer neste fim de semana?"],["Ben","I'm meeting my cousins on Saturday. We might go to the beach.","Vou encontrar meus primos no sábado. Talvez a gente vá à praia."],["Ava","If it rains, what will you do?","Se chover, o que vocês vão fazer?"],["Ben","We'll watch a film at home.","Vamos assistir a um filme em casa."]],
 examples:[["I'm going to study medicine.","Vou estudar medicina. (plano)"],["I'll help you with that.","Eu te ajudo com isso. (decisão na hora)"],["She might move to another city.","Ela talvez se mude para outra cidade."],["Unless you hurry, you'll miss the bus.","Se você não se apressar, vai perder o ônibus."]],
 order:["rains","If","it","stay","will","we","home"],orderAnswer:"If it rains we will stay home",orderMeaning:"Se chover, ficaremos em casa.",
 questions:[["Complete: Watch out! You ___ drop your phone.",["are going to","will to","might to"],0,"Evidência agora: going to."],["Choose: If you study, you ___ the test.",["pass will","will pass","would passed"],1,"First conditional."],["Might expressa:",["obrigação","possibilidade","passado"],1,"Might = talvez."],["Complete: I'm ___ my dentist tomorrow at 3. (marcado)",["see","seeing","seen"],1,"Arranjo: present continuous."],["Unless significa:",["a menos que","porque","depois que"],0,"Unless = if not."],["Complete: As soon as I arrive, I ___ you.",["call will","will call","called"],1,"Will no resultado."],["Qual frase está certa?",["If she will come, tell me.","If she comes, tell me.","If she come, tell me will."],1,"If + presente."],["Probably é:",["provavelmente","certamente","raramente"],0,"Probably = provavelmente."]],
 production:{prompt:"Escreva 6 frases sobre seus planos: um plano com going to, um compromisso marcado, uma possibilidade com might e duas condições com if.",hint:"I'm going to... / I'm meeting... / I might... / If..., I will...",checks:[["Usa going to.","\\bgoing to\\b",1],["Usa might ou may.","\\b(might|may)\\b",1],["Usa if com will.","\\bif\\b[^.]*\\bwill\\b",1]]},
 oral:"Next year I'm going to travel with my family. If we save enough money, we will visit the mountains, and we might stay for a week."},
{title:"Opiniões e discussão",en:"Opinions and discussion",desc:"Expresse opiniões e sustente-as com razões, linkers e concordância educada.",color:"#7a5d8a",
 topics:["Opinião e debate: vocabulário","Dar opinião com razão","However e although: contraste","Concordar e discordar sem brigar","Listening: um debate curto","Reading: texto de opinião","Speaking: defenda seu ponto de vista","Writing: parágrafo de opinião","Missão: discussão completa","Revisão: linkers e stance phrases"],
 vocab:[["Opinião",[["opinion","opinião","💬"],["reason","razão","🧩"],["advantage","vantagem","➕"],["disadvantage","desvantagem","➖"]]],["Linkers",[["however","no entanto","↔️"],["although","embora","🌧️"],["on the other hand","por outro lado","🔄"],["in conclusion","em conclusão","🏁"]]]],
 explain:"<p>Opinião forte tem três peças: <b>posição</b> (In my opinion...), <b>razão</b> (because...) e <b>exemplo</b> (For example...).</p>",
 rightWrong:[["Although it was expensive, we bought it.","Although abre a concessão.","Although it was expensive, but we bought it.","Although e but não andam juntos."],["I agree with you.","Agree é verbo.","I am agree with you.","Sem am: I agree."]],
 dialogue:[["Sara","In my opinion, bikes are better than cars in the city.","Na minha opinião, bicicletas são melhores que carros na cidade."],["Tom","I see your point, but buses are safer in the rain.","Entendo seu ponto, mas ônibus são mais seguros na chuva."],["Sara","That's true. However, bikes are cheaper.","É verdade. No entanto, bicicletas são mais baratas."],["Tom","I agree with that.","Concordo com isso."]],
 examples:[["As far as I know, the course is free.","Pelo que eu sei, o curso é gratuito."],["Although he was tired, he finished the work.","Embora estivesse cansado, ele terminou o trabalho."],["On the other hand, living alone is expensive.","Por outro lado, morar sozinho é caro."],["In conclusion, both options have advantages.","Em conclusão, as duas opções têm vantagens."]],
 order:["opinion","my","In","better","are","bikes"],orderAnswer:"In my opinion bikes are better",orderMeaning:"Na minha opinião, bicicletas são melhores.",
 questions:[["Complete: ___ it rained, we went out.",["Although","Because of","However"],0,"Although + frase completa."],["Qual frase está certa?",["I am agree.","I agree.","I agreeing."],1,"Agree é verbo."],["However significa:",["no entanto","por isso","primeiro"],0,"However = contraste."],["Complete: The city is noisy. ___, it has good jobs.",["On the other hand","Because","For example"],0,"Contraste de lados."],["As far as I know expressa:",["certeza total","pelo que sei","obrigação"],1,"Limita a certeza."],["Complete: He stayed home ___ he was sick.",["because","however","although"],0,"Because = razão."],["Discordar com educação:",["You're wrong!","I see your point, but...","No way!"],1,"Reconhece e contrapõe."],["In conclusion serve para:",["abrir","fechar","perguntar"],1,"Fecha o argumento."]],
 production:{prompt:"Escreva um parágrafo de opinião com 6 frases: posição, duas razões, um exemplo, um contraste com however ou although e conclusão.",hint:"In my opinion... / because... / For example... / However...",checks:[["Dá opinião.","\\b(in my opinion|i think|i believe)\\b",1],["Usa linker de contraste.","\\b(however|although|on the other hand)\\b",1],["Conclui.","\\b(in conclusion|overall|in short)\\b",1]]},
 oral:"In my opinion, studying a little every day is better than studying for hours once a week, because your memory stays fresh."},
{title:"Trabalho, estudo e ambições",en:"Work, education and ambitions",desc:"Fale de estudo, trabalho e objetivos com relative clauses, finalidade e padrões de gerúndio/infinitivo.",color:"#4f6d8a",
 topics:["Trabalho e ambições: vocabulário","Relative clauses: who, which e that","Where, whose e omissão do pronome","Perguntas de entrevista","Listening: uma entrevista","Reading: vaga e perfil profissional","Speaking: seus objetivos","Writing: e-mail de candidatura","Missão: entrevista completa","Revisão: relative clauses e finalidade"],
 vocab:[["Carreira",[["career","carreira","💼"],["skill","habilidade","🛠️"],["experience","experiência","📋"],["goal","objetivo","🎯"]]],["Estudo",[["degree","diploma / graduação","🎓"],["course","curso","📚"],["apply for","candidatar-se a","📩"],["interview","entrevista","🎤"]]]],
 explain:"<p><b>Relative clause</b> cola informação numa pessoa ou coisa: <i>the woman <b>who</b> works here</i>, <i>the job <b>which</b> I want</i>.</p>",
 rightWrong:[["The man who called you is my boss.","Who para pessoa.","The man which called you...","Which é para coisa."],["I study English to get a better job.","To + verbo = finalidade.","I study English for get a job.","Finalidade é to get."]],
 dialogue:[["Nina","What kind of job are you looking for?","Que tipo de emprego você procura?"],["Kai","A job that lets me work with people.","Um emprego que me deixe trabalhar com pessoas."],["Nina","Why did you take this course?","Por que você fez este curso?"],["Kai","To improve my computer skills.","Para melhorar minhas habilidades no computador."]],
 examples:[["She is the teacher who helped me.","Ela é a professora que me ajudou."],["This is the city where I was born.","Esta é a cidade onde nasci."],["He saved money to buy a motorcycle.","Ele economizou para comprar uma moto."],["I enjoy working in a team.","Gosto de trabalhar em equipe."]],
 order:["who","woman","The","works","here","kind","is"],orderAnswer:"The woman who works here is kind",orderMeaning:"A mulher que trabalha aqui é gentil.",
 questions:[["Complete: The book ___ I bought is great.",["who","which","where"],1,"Which/that para coisa."],["Choose: He went to the bank ___ some money.",["for get","to get","getting"],1,"Finalidade: to get."],["Complete: I decided ___ a new course.",["take","to take","taking to"],1,"Decide + to."],["Enjoy pede:",["to work","working","work to"],1,"Enjoy + -ing."],["Complete: The office ___ she works is downtown.",["which","where","who"],1,"Where para lugar."],["Qual frase está certa?",["The girl which sings...","The girl who sings...","The girl where sings..."],1,"Who para pessoa."],["Apply for significa:",["candidatar-se a","aplicar em","pedir desculpa"],0,"Apply for a job."],["Complete: She is good at ___ problems.",["solve","solving","to solve"],1,"Good at + -ing."]],
 production:{prompt:"Escreva 6 frases sobre trabalho e objetivos: duas com relative clause, uma de finalidade com to, uma com enjoy ou want e uma ambição futura.",hint:"the job that... / I study to... / I want to...",checks:[["Usa relative clause.","\\b(who|which|that|where)\\b",2],["Usa finalidade.","\\bto\\s+\\w+",1],["Fala de objetivo.","\\b(want|hope|plan|goal)\\b",1]]},
 oral:"I want a job that uses English every day, so I'm studying hard to improve my speaking and writing."},
{title:"Viagens e resolução de problemas",en:"Travel and problem solving",desc:"Resolva problemas e explique situações em viagem com pedidos educados e perguntas indiretas.",color:"#8a5d4f",
 topics:["Viagem e problemas: vocabulário","Pedidos educados: Could you...?","Indirect questions sem inversão","Reclamar com educação no hotel","Listening: anúncio e imprevisto","Reading: reserva e reclamação","Speaking: na recepção do hotel","Writing: e-mail de reclamação educado","Missão: viagem com imprevistos","Revisão: polite e indirect questions"],
 vocab:[["Viagem",[["booking","reserva","🛎️"],["delay","atraso","⏰"],["luggage","bagagem","🧳"],["reception","recepção","🏨"]]],["Problemas",[["broken","quebrado","🔧"],["refund","reembolso","💸"],["complaint","reclamação","📝"],["available","disponível","✅"]]]],
 explain:"<p>Pergunta indireta é educada e <b>não inverte</b>: <i>Could you tell me where the station <b>is</b>?</i> — a ordem volta a ser de afirmação.</p>",
 rightWrong:[["Could you tell me where the bank is?","Ordem de afirmação no fim.","Could you tell me where is the bank?","Sem inversão na indireta."],["Would you mind opening the window?","Mind + verbo-ing.","Would you mind to open...?","Mind pede -ing."]],
 dialogue:[["Ella","Excuse me, could you tell me where breakfast is served?","Com licença, você poderia me dizer onde o café da manhã é servido?"],["Liam","Of course. It's on the first floor, from seven to ten.","Claro. É no primeiro andar, das sete às dez."],["Ella","Thank you. Also, the shower in my room isn't working.","Obrigada. Além disso, o chuveiro do meu quarto não está funcionando."],["Liam","I'm sorry about that. I'll send someone right away.","Sinto muito. Vou mandar alguém agora mesmo."]],
 examples:[["Would you mind helping me with my luggage?","Você se importaria de me ajudar com a bagagem?"],["Do you know if the museum is open today?","Você sabe se o museu está aberto hoje?"],["I'd like a refund, please.","Eu gostaria de um reembolso, por favor."],["The flight was delayed because of the weather.","O voo atrasou por causa do tempo."]],
 order:["tell","Could","me","you","where","station","the","is","?"],orderAnswer:"Could you tell me where the station is?",orderMeaning:"Você poderia me dizer onde fica a estação?",
 questions:[["Qual pergunta indireta está certa?",["Do you know where is he?","Do you know where he is?","Do you know where he is it?"],1,"Sem inversão."],["Complete: Would you mind ___ the door?",["close","closing","to close"],1,"Mind + -ing."],["Refund significa:",["reserva","reembolso","atraso"],1,"Refund = dinheiro de volta."],["Complete: Could you ___ me the way?",["show","shows","showing"],0,"Could you + base."],["Reclamar com educação:",["This is terrible! Fix it!","Excuse me, there seems to be a problem with...","You are bad!"],1,"Suaviza o problema."],["Complete: I wonder if you ___ help me.",["could","can to","could to"],0,"Could sem to."],["Luggage é:",["bagagem","passagem","quarto"],0,"Luggage = malas."],["Complete: The room ___ available tomorrow.",["will be","will is","be will"],0,"Will be."]],
 production:{prompt:"Escreva um e-mail educado de reclamação com 6 frases: saudação, problema, pedido com Could you, pergunta indireta e agradecimento.",hint:"Dear... / There is a problem with... / Could you...?",checks:[["Pedido educado.","\\b(could you|would you)\\b",1],["Pergunta indireta.","\\b(tell me|know if|wonder if)\\b",1],["Agradece.","\\b(thank|thanks)\\b",1]]},
 oral:"Excuse me, could you tell me where I can buy a ticket? My train was delayed and I need another one, please."},
{title:"Mídia e tecnologia",en:"Media and technology",desc:"Compreenda e discuta mídia e tecnologia com passive voice e reported speech básico.",color:"#5d7a8a",
 topics:["Mídia e tecnologia: vocabulário","Passive present: is made, is used","Passive past: was built, were invented","Reported speech: said × told","Listening: uma notícia curta","Reading: notícia de tecnologia","Speaking: redes sociais","Writing: resumo de notícia","Missão: apresente um app ou invenção","Revisão: passive × active"],
 vocab:[["Mídia",[["headline","manchete","📰"],["news","notícias","📺"],["social media","redes sociais","📱"],["advertisement","anúncio","📣"]]],["Tecnologia",[["device","aparelho","💻"],["invent","inventar","💡"],["publish","publicar","🖨️"],["update","atualizar","🔄"]]]],
 explain:"<p>Na <b>passive</b>, o foco é a coisa feita, não quem fez: <i>The bridge <b>was built</b> in 1990</i>. Forma: <b>be + particípio</b>.</p>",
 rightWrong:[["This phone was made in China.","Passive past com was made.","This phone made in China.","Falta o be: was made."],["She told me the news.","Told + pessoa.","She said me the news.","Said não leva pessoa direta assim."]],
 dialogue:[["Iris","Did you see the news about the new app?","Você viu a notícia sobre o novo aplicativo?"],["Max","Yes. It was created by two students.","Sim. Ele foi criado por dois estudantes."],["Iris","The article said it helps people save money.","O artigo disse que ele ajuda as pessoas a economizar."],["Max","Really? It is used by thousands already.","Sério? Já é usado por milhares."]],
 examples:[["English is spoken in many countries.","O inglês é falado em muitos países."],["The house was built in 1980.","A casa foi construída em 1980."],["He said that he was tired.","Ele disse que estava cansado."],["She told us to wait outside.","Ela nos disse para esperar lá fora."]],
 order:["built","was","bridge","The","1990","in"],orderAnswer:"The bridge was built in 1990",orderMeaning:"A ponte foi construída em 1990.",
 questions:[["Complete: Rice ___ in this region.",["is grown","grows is","grown"],0,"Passive present."],["Choose: The windows ___ yesterday.",["was cleaned","were cleaned","cleaned were"],1,"Windows plural: were."],["Complete: She ___ me she was busy.",["said","told","spoke"],1,"Told + pessoa."],["News é:",["contável plural","incontável","verbo"],1,"The news is..."],["Complete: He said he ___ come later. (will →)",["will","would","wills"],1,"Backshift: would."],["Qual frase está na passive?",["They built the school.","The school was built.","The school builds."],1,"Be + particípio."],["Complete: This song ___ by a young singer.",["was written","wrote","is write"],0,"Passive past."],["Advertisement significa:",["anúncio","notícia","aparelho"],0,"Advertisement = anúncio."]],
 production:{prompt:"Escreva um resumo de notícia com 6 frases: duas na passive, uma com said, uma com told e sua opinião no fim.",hint:"was created / is used / The article said...",checks:[["Usa passive.","\\b(is|are|was|were)\\s+\\w+(ed|en)\\b",2],["Usa said ou told.","\\b(said|told)\\b",1]]},
 oral:"My phone was made in another country, and it is used for everything: photos, messages, music and studying English."},
{title:"Saúde, sociedade e ambiente",en:"Health, society and environment",desc:"Explique problemas, hábitos e soluções com modals, causa/efeito e first conditional.",color:"#4f8a5d",
 topics:["Saúde e ambiente: vocabulário","Conselhos: should, ought to e had better","Causa e efeito: because of e as a result","Discutir hábitos e soluções","Listening: campanha de saúde","Reading: texto sobre o ambiente","Speaking: soluções para a cidade","Writing: texto problema-solução","Missão: campanha da comunidade","Revisão: modals e soluções"],
 vocab:[["Saúde",[["habit","hábito","🔁"],["exercise","exercício","🏃"],["diet","alimentação","🥗"],["stress","estresse","😖"]]],["Ambiente",[["pollution","poluição","🏭"],["recycle","reciclar","♻️"],["waste","lixo / desperdício","🗑️"],["protect","proteger","🛡️"]]]],
 explain:"<p>Conselho tem força: <b>should</b> recomenda, <b>ought to</b> é parecido e formal, <b>had better</b> avisa consequência se não fizer.</p>",
 rightWrong:[["You had better rest today.","Aviso com consequência.","You had better to rest.","Had better + base, sem to."],["Because of the rain, we stayed home.","Because of + substantivo.","Because of it rained...","Because + frase; because of + nome."]],
 dialogue:[["Rita","You look tired. You should sleep more.","Você parece cansado. Deveria dormir mais."],["Sam","I know. Because of my job, I go to bed late.","Eu sei. Por causa do meu trabalho, vou dormir tarde."],["Rita","If you turn off your phone earlier, you'll sleep better.","Se desligar o celular mais cedo, vai dormir melhor."],["Sam","You're right. I'll try that tonight.","Você tem razão. Vou tentar hoje à noite."]],
 examples:[["Too much sugar is bad for your teeth.","Açúcar demais faz mal aos dentes."],["As a result, the river became cleaner.","Como resultado, o rio ficou mais limpo."],["We ought to recycle more.","Devemos reciclar mais."],["If we plant trees, the air will improve.","Se plantarmos árvores, o ar vai melhorar."]],
 order:["better","had","You","rest","today"],orderAnswer:"You had better rest today",orderMeaning:"É melhor você descansar hoje.",
 questions:[["Complete: You ___ see a doctor. (conselho forte, consequência)",["had better","had better to","better had"],0,"Had better + base."],["Choose: ___ the traffic, we were late.",["Because","Because of","So"],1,"Because of + nome."],["Too much usa com:",["contável plural","incontável","verbo"],1,"Too much sugar."],["Complete: If we recycle, we ___ waste.",["will reduce","reduce will","reduced"],0,"First conditional."],["Enough significa:",["demais","suficiente","nunca"],1,"Enough = o bastante."],["Complete: She isn't old ___ to drive.",["too","enough","very"],1,"Adjetivo + enough."],["As a result expressa:",["causa","resultado","contraste"],1,"Resultado."],["Qual frase está certa?",["You should to exercise.","You should exercise.","You should exercises."],1,"Should + base."]],
 production:{prompt:"Escreva um texto problema-solução com 6 frases: problema, causa com because of, resultado, conselho com should ou had better e condição com if.",hint:"Because of... / As a result... / If we..., we will...",checks:[["Causa ou resultado.","\\b(because of|as a result|so)\\b",1],["Conselho.","\\b(should|ought to|had better)\\b",1],["Condição.","\\bif\\b[^.]*\\bwill\\b",1]]},
 oral:"In my city, pollution is a problem because of the traffic. If more people use buses, the air will be cleaner."},
{title:"Leitura e escrita estendidas",en:"Extended reading and writing",desc:"Produza textos conectados e compreenda gêneros variados com coesão, parágrafos e resumo.",color:"#6d5d8a",
 topics:["Textos e gêneros: vocabulário","Parágrafo: topic sentence e apoio","Linkers de sequência e adição","Resumir sem copiar: paráfrase","Listening: palestra curta e notas","Reading: artigo e inferência","Speaking: apresentação organizada","Writing: ensaio curto em 3 parágrafos","Missão: resenha de filme ou livro","Revisão: coesão e tempos verbais"],
 vocab:[["Texto",[["paragraph","parágrafo","¶"],["summary","resumo","📄"],["main idea","ideia principal","💡"],["detail","detalhe","🔍"]]],["Conexão",[["firstly","primeiramente","1️⃣"],["moreover","além disso","➕"],["however","no entanto","↔️"],["in conclusion","em conclusão","🏁"]]]],
 explain:"<p>Parágrafo bom começa com <b>topic sentence</b> — a ideia do parágrafo numa frase — e depois prova com detalhes e exemplos.</p>",
 rightWrong:[["Firstly, ... Moreover, ... In conclusion, ...","Linkers guiam o leitor.","First, second, conclusion, more...","Ordem e forma dos linkers importam."],["The main idea is that exercise helps memory.","Resumo com palavras próprias.","Copying the first sentence is a summary.","Resumo não é cópia."]],
 dialogue:[["Nora","What is the article mainly about?","Sobre o que é o artigo, principalmente?"],["Alex","It explains why sleep helps memory.","Ele explica por que o sono ajuda a memória."],["Nora","Can you give me an example?","Você pode me dar um exemplo?"],["Alex","Sure. Students who sleep well remember more words.","Claro. Alunos que dormem bem lembram mais palavras."]],
 examples:[["Firstly, the city needs more parks.","Primeiramente, a cidade precisa de mais parques."],["Moreover, parks help people's health.","Além disso, parques ajudam a saúde das pessoas."],["The main idea is simple: practice every day.","A ideia principal é simples: pratique todos os dias."],["In conclusion, small habits change lives.","Em conclusão, pequenos hábitos mudam vidas."]],
 order:["conclusion","In","habits","small","matter"],orderAnswer:"In conclusion small habits matter",orderMeaning:"Em conclusão, pequenos hábitos importam.",
 questions:[["Topic sentence é:",["a última frase","a ideia do parágrafo","o título"],1,"Abre e guia o parágrafo."],["Moreover adiciona:",["contraste","informação","causa"],1,"Moreover = além disso."],["Resumo bom:",["copia frases","usa palavras próprias","é mais longo"],1,"Paráfrase."],["Complete: ___ , the plan is cheap. Secondly, it is fast.",["Firstly","However","Finally"],0,"Sequência."],["Inferência é:",["copiar","concluir por pistas","traduzir tudo"],1,"Pistas do texto."],["Complete: The text is mainly ___ health.",["about","of","for to"],0,"Mainly about."],["Qual linker fecha texto?",["Firstly","In conclusion","For example"],1,"Fecha."],["Coesão significa:",["frases soltas","texto conectado","texto longo"],1,"Conexão entre ideias."]],
 production:{prompt:"Escreva um texto curto de 3 parágrafos (8 frases): introdução com ideia principal, desenvolvimento com firstly/moreover e conclusão.",hint:"Firstly... / Moreover... / In conclusion...",checks:[["Usa linkers.","\\b(firstly|moreover|however|in conclusion)\\b",2],["Tem ideia principal.","\\b(main idea|in my opinion|this text)\\b",1]]},
 oral:"Today I'm going to talk about reading. Firstly, reading improves vocabulary. Moreover, it helps you write better. In conclusion, read a little every day."},
{title:"Comunicação independente e avaliação B1",en:"Independent communication and B1 assessment",desc:"Integre autonomia comunicativa, estratégias de reparo e mediação em situações reais.",color:"#8a4f5d",
 topics:["Estratégias de reparo e esclarecimento","Revisão: tempos narrativos × perfect","Revisão: futuro e condicionais","Interação: manter a conversa","Listening: conversa real e longa","Reading: textos variados e inferência","Speaking: prova oral simulada","Writing: e-mail e texto conectados","Missão: mediação e situação completa","Avaliação final do B1"],
 vocab:[["Reparo",[["repeat","repetir","🔁"],["mean","significar / querer dizer","❓"],["explain","explicar","💡"],["instead","em vez disso","🔄"]]],["Autonomia",[["confident","confiante","💪"],["fluent","fluente","🌊"],["strategy","estratégia","🧭"],["progress","progresso","📈"]]]],
 explain:"<p>Autonomia não é nunca travar: é <b>reparar</b> — pedir repetição, explicar com outras palavras e continuar a conversa.</p>",
 rightWrong:[["Sorry, could you repeat that, please?","Reparo educado.","Repeat! I don't understand nothing.","Double negative e rudeza."],["What do you mean by 'delayed'?","Pergunta o sentido exato.","What mean delayed?","Estrutura completa da pergunta."]],
 dialogue:[["Eva","Sorry, could you repeat that more slowly?","Desculpe, você poderia repetir mais devagar?"],["Jordan","Of course. The meeting is at half past three.","Claro. A reunião é às três e meia."],["Eva","Thank you. What do you mean by 'bring your notes'?","Obrigada. O que você quer dizer com 'traga suas anotações'?"],["Jordan","Bring the paper where you wrote the ideas.","Traga o papel onde você escreveu as ideias."]],
 examples:[["I have lived here for years, and I still love it.","Moro aqui há anos e ainda adoro."],["If I pass the test, I'll celebrate with my family.","Se eu passar no teste, vou comemorar com minha família."],["The message was sent yesterday.","A mensagem foi enviada ontem."],["She said she would call later.","Ela disse que ligaria mais tarde."]],
 order:["repeat","could","Sorry","you","that","?"],orderAnswer:"Sorry could you repeat that?",orderMeaning:"Desculpe, você poderia repetir isso?",
 questions:[["Complete: I ___ here since 2020.",["live","have lived","lived yesterday"],1,"Since pede perfect."],["Choose: If she calls, I ___ her.",["will tell","tell will","told"],0,"First conditional."],["Passive: The room ___ every day.",["cleans","is cleaned","cleaning"],1,"Is cleaned."],["Reported: He said he ___ busy.",["is","was","be"],1,"Backshift."],["Reparo educado:",["What?","Sorry, could you say that again?","Speak!"],1,"Educado e claro."],["Complete: While I ___ , it started to rain.",["walk","was walking","walks"],1,"Cena de fundo."],["Relative: the friend ___ helped me",["which","who","where"],1,"Who pessoa."],["Complete: You ___ rest if you feel sick. (conselho)",["should","should to","shoulds"],0,"Should + base."]],
 production:{prompt:"Escreva um texto final de 8 frases juntando o B1: experiência com present perfect, história curta, plano com if, opinião com linker e um reparo educado.",hint:"I have... / One day... / If..., I will... / In my opinion...",checks:[["Present perfect.","\\b(have|has)\\s+\\w+(ed|en)\\b",1],["Condicional.","\\bif\\b[^.]*\\bwill\\b",1],["Opinião ou linker.","\\b(in my opinion|however|moreover|in conclusion)\\b",1]]},
 oral:"I have studied English for a long time, and now I can talk about my life, my plans and my opinions with confidence."}
];
const B1_DEEP_01=[
[
{"explain":"<p>No B1, você para de falar só do que aconteceu ontem e começa a falar da sua vida inteira até aqui: experiências, conquistas e coisas que mudaram você. Para isso, primeiro precisamos de vocabulário preciso. <b>Experience</b> é uma experiência vivida, algo que você passou: <i>Traveling alone was an amazing experience</i>. <b>Achievement</b> é uma conquista, algo difícil que você conseguiu: terminar um curso, correr uma corrida, aprender inglês. Não confunda com <b>experiment</b>, que é experimento de laboratório. <b>Abroad</b> significa no exterior, fora do seu país, e já carrega a ideia de lugar, por isso dizemos <i>go abroad</i> e <i>live abroad</i>, sem <i>to</i> antes. <b>Challenge</b> é desafio, <b>opportunity</b> é oportunidade e <b>proud of</b> é orgulhoso de alguma coisa.</p><p>Repare nas combinações certas, porque brasileiro costuma traduzir palavra por palavra. Dizemos <i>have an experience</i>, <i>face a challenge</i> (enfrentar um desafio) e <i>be proud of myself</i>. Errado: <i>I am proud of me</i> ou <i>I went to abroad</i>. Certo: <i>I went abroad last year and I am proud of myself</i>. Outras palavras úteis: <b>skill</b> (habilidade), <b>goal</b> (meta), <b>improve</b> (melhorar) e <b>brave</b> (corajoso). Nesta unidade, cada conquista sua vai virar frase em inglês, então guarde estas palavras como ferramentas, não como lista solta.</p>","examples":[["Learning English is a big achievement for me.","Aprender inglês é uma grande conquista para mim."],["She lived abroad for two years.","Ela morou no exterior por dois anos."],["It was a difficult challenge, but a great experience.","Foi um desafio difícil, mas uma ótima experiência."],["I am proud of my new skills.","Estou orgulhoso das minhas novas habilidades."]],"questions":[["Qual frase está correta?",["I went abroad in 2023.","I went to abroad in 2023.","I went in abroad in 2023."],0,"Abroad já indica lugar, então não usamos to antes dele: go abroad."],["Você terminou um curso difícil. Isso é...",["an experiment","an opportunity","an achievement"],2,"Achievement é conquista, algo difícil que você conseguiu."],["Complete: She is proud ___ her daughter.",["for","of","with"],1,"A combinação fixa é proud of."],["Qual palavra significa desafio?",["skill","goal","challenge"],2,"Challenge é desafio; skill é habilidade e goal é meta."]],"vocabUse":[["achievement","Passing the exam was a real achievement.","Passar na prova foi uma conquista de verdade."],["abroad","He wants to study abroad next year.","Ele quer estudar no exterior no ano que vem."],["challenge","Speaking in public is a challenge for me.","Falar em público é um desafio para mim."],["improve","I practice every day to improve my English.","Eu pratico todo dia para melhorar meu inglês."]],"dialogue":[["Maya","What is your biggest achievement?","Qual é a sua maior conquista?"],["Rafael","I lived abroad and learned to cook alone.","Eu morei no exterior e aprendi a cozinhar sozinho."],["Maya","That sounds like a great experience.","Isso parece uma ótima experiência."],["Rafael","It was a challenge, but I am proud of myself.","Foi um desafio, mas estou orgulhoso de mim."]]},
{"explain":"<p>O <b>present perfect</b> liga o passado ao presente: algo aconteceu antes, mas importa agora, ou aconteceu em algum momento da vida sem dizer quando. A estrutura é montada em duas peças: <b>have/has + particípio passado</b>. A primeira peça muda com a pessoa: <i>I, you, we, they have</i>; <i>he, she, it has</i>. A segunda peça é a forma especial do verbo: nos regulares termina em <i>-ed</i> (<i>visited, finished, learned</i>), nos irregulares precisa memorizar (<i>go-went-gone, see-saw-seen, eat-ate-eaten, be-was-been</i>). Pense assim: <i>have</i> é o motor no presente e o particípio é a carga do passado.</p><p>Exemplo certinho: <i>I have visited Salvador three times</i> — visitei em algum momento da vida, e isso faz parte de quem sou hoje. <i>She has finished her homework</i> — terminou e o resultado importa agora: está pronto. Erro típico de brasileiro: usar só o passado simples com sentido de vida inteira, ou esquecer o <i>have</i>. Errado: <i>I visited Salvador three times in my life</i> soa menos natural aqui, e <i>I gone to Salvador</i> está quebrado. Certo: <i>I have gone</i> ou, para visita e volta, <i>I have been to Salvador</i>. Na negativa: <i>have not / has not + particípio</i>, como <i>He has not called me</i>.</p>","examples":[["I have visited Rio twice.","Eu já visitei o Rio duas vezes."],["She has finished the course.","Ela terminou o curso."],["They have learned a lot this year.","Eles aprenderam muito este ano."],["He has not eaten lunch yet.","Ele ainda não almoçou."]],"questions":[["Complete: She ___ seen this film.",["have","is","has"],2,"Com she usamos has + particípio: has seen."],["Qual é o particípio de eat?",["eaten","ate","eating"],0,"Eat-ate-eaten; eaten é o particípio usado com have."],["Qual frase está correta?",["I have went home.","I have gone home.","I gone home."],1,"Depois de have vem o particípio gone, não went."],["Complete: They ___ not finished yet.",["have","has","does"],0,"Com they usamos have: they have not finished."]],"vocabUse":[["have visited","We have visited three countries together.","Nós já visitamos três países juntos."],["has finished","Ana has finished her project.","Ana terminou o projeto dela."],["have learned","I have learned to swim this year.","Eu aprendi a nadar este ano."],["has seen","He has seen that movie before.","Ele já viu aquele filme antes."]],"dialogue":[["Leo","Have you finished your homework?","Você terminou sua lição de casa?"],["Mia","Yes, I have finished it. And you?","Sim, eu terminei. E você?"],["Leo","I have not finished yet. It is long.","Eu ainda não terminei. É longa."],["Mia","I have learned a trick. I can help you.","Eu aprendi um truque. Posso te ajudar."]]},
{"explain":"<p><b>Ever</b> e <b>never</b> falam da vida inteira. <b>Ever</b> aparece em perguntas e significa alguma vez na vida: <i>Have you ever tried sushi?</i> — em qualquer momento até hoje, sem data. <b>Never</b> é nunca, e já é negativo sozinho, por isso a frase continua afirmativa na forma: <i>I have never tried sushi</i>. Erro clássico: <i>I have not never tried</i>, com duas negações. Em inglês padrão, uma negação basta: ou <i>have not ever</i>, ou <i>have never</i>. A posição também importa: <i>ever/never</i> ficam entre <i>have/has</i> e o particípio.</p><p>Agora o par que confunde todo brasileiro: <b>been</b> e <b>gone</b>. <i>Have been to</i> é fui e voltei, experiência de visita: <i>I have been to Japan</i> — já estive lá e estou aqui contando. <i>Have gone to</i> é foi e ainda está lá, não voltou: <i>She has gone to Japan</i> — ela está no Japão agora. Se a pessoa está na sua frente falando, nunca diga <i>I have gone to Japan</i> para contar viagem antiga. Diga <i>I have been to Japan twice</i>. Essa diferença muda o sentido inteiro da frase. Guarde também a imagem da porta: been é porta que abriu e fechou com você de volta em casa, gone é porta ainda aberta esperando a pessoa retornar.</p>","examples":[["Have you ever slept in a tent?","Você já dormiu em uma barraca alguma vez?"],["I have never eaten octopus.","Eu nunca comi polvo."],["We have been to Portugal.","Nós já fomos a Portugal (e voltamos)."],["Tom has gone to work. He is not here.","Tom foi para o trabalho. Ele não está aqui."]],"questions":[["Complete: Have you ___ ridden a horse?",["never","ever","yet"],1,"Em perguntas sobre a vida inteira usamos ever."],["Qual frase está correta?",["I have never flown.","I have not never flown.","I never have not flown."],0,"Never já nega sozinho; não juntamos com not."],["Maria viajou e já voltou. Diga:",["She has gone to Chile.","She is gone Chile.","She has been to Chile."],2,"Been to indica visita com volta; gone to indica que ainda está lá."],["Seu pai saiu e ainda está no banco:",["He has gone to the bank.","He has been to the bank.","He have gone to the bank."],0,"Gone to mostra que ele foi e ainda não voltou."]],"vocabUse":[["ever","Have you ever won a prize?","Você já ganhou um prêmio alguma vez?"],["never","I have never seen snow.","Eu nunca vi neve."],["been to","They have been to the Amazon.","Eles já foram à Amazônia."],["gone to","She has gone to school.","Ela foi para a escola (e está lá)."]],"dialogue":[["Ava","Have you ever been to the beach at night?","Você já foi à praia à noite?"],["Ben","Yes, I have. It was beautiful.","Sim, já fui. Foi lindo."],["Ava","I have never done that.","Eu nunca fiz isso."],["Ben","My sister has gone to the beach today. She can send photos.","Minha irmã foi à praia hoje. Ela pode mandar fotos."]]},
{"explain":"<p>Perguntar sobre experiências é uma das conversas mais comuns em inglês, e a estrutura é simples se você montar na ordem certa. Comece com <b>Have/Has</b>, depois a pessoa, depois <b>ever</b>, depois o particípio: <i>Have you ever traveled alone?</i> Para ele ou ela: <i>Has she ever worked abroad?</i> Repare que o <i>have</i> vem para a frente, como uma chave que abre a pergunta. Respostas curtas usam a mesma peça: <i>Yes, I have. / No, I have not.</i> Não responda <i>Yes, I traveled</i> a essa pergunta; a resposta curta ecoa o auxiliar da pergunta.</p><p>O segredo de uma boa conversa é a pergunta seguinte, o <b>follow-up</b>. Se a resposta é sim, você muda para o passado simples e pede detalhes com data ou lugar: <i>When did you go? Where did you stay? What was it like?</i> Se é não, você pode reagir e convidar: <i>Really? You should try it one day.</i> Erro típico: continuar no present perfect pedindo detalhe com data. Errado: <i>Have you ever gone there in 2022?</i> Certo: primeiro <i>Have you ever been there?</i>, depois <i>Did you go in 2022?</i> Experiência abre a porta; detalhe entra no passado simples.</p>","examples":[["Have you ever traveled alone?","Você já viajou sozinho alguma vez?"],["Yes, I have. I went to Peru in 2022.","Sim, já viajei. Fui ao Peru em 2022."],["Has he ever cooked for many people?","Ele já cozinhou para muita gente alguma vez?"],["No, he has not. He wants to try.","Não, ele nunca cozinhou. Ele quer tentar."]],"questions":[["Qual pergunta está correta?",["You have ever traveled alone?","Did you ever have traveled alone?","Have you ever traveled alone?"],2,"A ordem é Have + pessoa + ever + particípio."],["Resposta curta para Have you ever flown?",["Yes, I flew.","Yes, I have.","Yes, I am."],1,"A resposta curta ecoa o auxiliar have."],["Depois de Yes, I have, o melhor follow-up é:",["When did you go?","When have you gone yesterday?","When you have go?"],0,"Detalhe com momento específico pede passado simples: When did you go?"],["Complete: ___ she ever worked abroad?",["Have","Has","Does"],1,"Com she, a pergunta começa com Has."]],"vocabUse":[["Have you ever","Have you ever met a famous person?","Você já conheceu uma pessoa famosa?"],["follow-up","Ask a follow-up question to keep talking.","Faça uma pergunta seguinte para continuar conversando."],["What was it like?","What was it like to live abroad?","Como foi morar no exterior?"],["Really?","Really? You should try it one day.","Sério? Você deveria tentar um dia."]],"dialogue":[["Sara","Have you ever camped in the mountains?","Você já acampou nas montanhas?"],["Tom","Yes, I have. I camped there last winter.","Sim, já acampei. Acampei lá no inverno passado."],["Sara","What was it like?","Como foi?"],["Tom","Cold, but the stars were amazing.","Frio, mas as estrelas estavam incríveis."]]},
{"explain":"<p>Listening de entrevista tem um truque: você não precisa entender cada palavra, precisa captar as <b>peças de sinal</b>. Nesta unidade, os sinais são <i>have/has + particípio</i>, <i>ever</i>, <i>never</i> e números de vezes como <i>twice</i> e <i>three times</i>. Quando ouvir <i>Have you ever...?</i>, prepare-se: a resposta fala da vida inteira. Quando ouvir uma data, um ano ou <i>last year</i>, a pessoa mudou para o passado simples e está dando o detalhe. Essa troca de tempo é a pista mais importante da entrevista.</p><p>Antes de ouvir, preveja: entrevista de experiências costuma perguntar viagem, comida estranha, trabalho e conquista. Durante a escuta, anote só palavras-chave: lugar, ano, sim ou não. Não trave numa palavra desconhecida; a próxima frase costuma explicar. Erro comum de brasileiro é traduzir na cabeça palavra por palavra e perder a frase seguinte. Em vez disso, ouça em blocos: <i>I have never / tried that / but I want to</i>. No diálogo desta aula, repare como cada resposta curta vem seguida de um detalhe no passado. Ouça uma vez para o sentido geral, outra para os sinais, e uma terceira conferindo suas anotações.</p>","examples":[["Have you ever worked with children?","Você já trabalhou com crianças alguma vez?"],["Yes, I have. I worked at a school in 2021.","Sim, já trabalhei. Trabalhei em uma escola em 2021."],["I have never lived in a big city.","Eu nunca morei em uma cidade grande."],["She has visited five countries so far.","Ela já visitou cinco países até agora."]],"questions":[["Numa entrevista, Have you ever...? pergunta sobre...",["a vida inteira até hoje","ontem à noite","o futuro"],0,"Ever com present perfect pergunta sobre qualquer momento da vida até agora."],["Você ouve in 2021. A pessoa provavelmente está...",["fazendo uma pergunta","dando um detalhe no passado simples","falando do futuro"],1,"Data específica combina com passado simples para o detalhe."],["Boa estratégia de listening é...",["traduzir cada palavra na cabeça","parar na primeira palavra difícil","anotar palavras-chave e ouvir em blocos"],2,"Palavras-chave e blocos mantêm você na conversa sem travar."],["I have never tried that significa...",["Eu tentei isso ontem","Eu nunca tentei isso","Eu vou tentar isso"],1,"Never com present perfect significa nunca na vida até hoje."]],"vocabUse":[["so far","I have read ten books so far this year.","Eu já li dez livros até agora este ano."],["twice","He has called me twice today.","Ele me ligou duas vezes hoje."],["keyword","Write only keywords while you listen.","Escreva só palavras-chave enquanto escuta."],["detail","After the short answer, ask for a detail.","Depois da resposta curta, peça um detalhe."]],"dialogue":[["Ana","Have you ever lived in another country?","Você já morou em outro país?"],["Noah","Yes, I have. I lived in Canada in 2020.","Sim, já morei. Morei no Canadá em 2020."],["Ana","Have you ever seen snow there?","Você já viu neve lá?"],["Noah","Many times. I have never felt so cold.","Muitas vezes. Eu nunca senti tanto frio."]]},
{"explain":"<p>Reading de perfil funciona como uma foto da vida de alguém até hoje, e o present perfect é a câmera. Quando um texto diz <i>She has visited 30 countries</i>, ele não conta uma viagem, ele resume uma vida. Para ler bem, primeiro faça <b>skimming</b>: passe os olhos pelo título, pela primeira frase de cada parágrafo e pelos números. Isso te dá o mapa. Depois faça <b>scanning</b>: procure informações específicas, como anos, lugares e conquistas, sem ler tudo de novo. São duas leituras com trabalhos diferentes.</p><p>Repare como o perfil mistura os tempos com propósito. Present perfect para o resumo da vida: <i>He has worked as a guide for ten years</i>. Passado simples para o episódio fechado: <i>In 2019, he crossed the desert alone</i>. Se você confunde os dois, perde a linha do tempo do texto. Palavras que sinalizam resumo: <i>so far, since, for, never, already</i>. Palavras de episódio: anos, <i>last summer, yesterday, ago</i>. Erro típico é ler palavra por palavra com dicionário e nunca chegar ao sentido. Tente adivinhar pelo contexto primeiro: se o texto fala de montanhas, rios e mochila, <i>backpacker</i> provavelmente é mochileiro. Confirme depois, se precisar.</p>","examples":[["She has visited thirty countries so far.","Ela já visitou trinta países até agora."],["In 2019, he crossed the desert alone.","Em 2019, ele atravessou o deserto sozinho."],["They have worked as guides since 2015.","Eles trabalham como guias desde 2015."],["The backpacker has never taken a plane.","O mochileiro nunca pegou um avião."]],"questions":[["Skimming serve para...",["pegar a ideia geral do texto","traduzir cada palavra","memorizar o texto"],0,"Skimming é leitura rápida para o mapa geral."],["She has visited 30 countries resume...",["uma viagem ontem","um plano futuro","a vida dela até hoje"],2,"Present perfect resume experiências da vida até o presente."],["In 2019, he crossed... está no passado simples porque...",["é um hábito","é um episódio fechado com data","é uma pergunta"],1,"Data fechada pede passado simples."],["Scanning é procurar...",["a ideia geral","palavras difíceis","informação específica como ano ou lugar"],2,"Scanning busca um dado específico no texto."]],"vocabUse":[["so far","So far, the trip has been wonderful.","Até agora, a viagem tem sido maravilhosa."],["backpacker","The backpacker has slept in small villages.","O mochileiro já dormiu em vilarejos pequenos."],["guide","Our guide has climbed this mountain many times.","Nosso guia já subiu esta montanha muitas vezes."],["cross","They crossed the river in a small boat.","Eles atravessaram o rio em um barco pequeno."]],"dialogue":[["Ella","This traveler has visited thirty countries.","Esta viajante já visitou trinta países."],["Liam","Has she ever traveled alone?","Ela já viajou sozinha alguma vez?"],["Ella","Yes. In 2019 she crossed a desert alone.","Sim. Em 2019 ela atravessou um deserto sozinha."],["Liam","What an achievement. I have never done anything like that.","Que conquista. Eu nunca fiz nada assim."]]},
{"explain":"<p>Speaking sobre conquistas pede duas frases poderosas: <b>I have become</b> e <b>I have learned</b>. <i>Become</i> é tornar-se, virar outra versão de você: <i>I have become more patient</i> — eu me tornei mais paciente. O particípio de <i>become</i> é igual à forma base: <i>become-became-become</i>. <i>Learn</i> pode vir com objeto ou com <i>to + verbo</i>: <i>I have learned English</i> e <i>I have learned to drive</i>. Essas duas estruturas transformam uma lista de fatos numa história de mudança, que é exatamente o que uma entrevista ou conversa quer ouvir.</p><p>Monte sua fala em três passos. Primeiro a conquista: <i>I have finished my course</i>. Depois a mudança: <i>I have become more confident</i>. Por fim o detalhe no passado simples: <i>I studied at night in 2023</i>. Erro típico de brasileiro é dizer <i>I have became</i> ou <i>I learned to be more patient yesterday</i> misturando tudo. Certo: <i>have become</i>, sempre. E não tenha medo de pausas curtas com <i>well</i> ou <i>let me think</i>; falantes reais fazem isso. Falar bem no B1 não é falar rápido, é conectar ideias com clareza e mostrar como você mudou.</p>","examples":[["I have become more confident.","Eu me tornei mais confiante."],["She has learned to drive this year.","Ela aprendeu a dirigir este ano."],["We have become good friends.","Nós nos tornamos bons amigos."],["He has learned a lot from his mistakes.","Ele aprendeu muito com os erros dele."]],"questions":[["Complete: I have ___ more patient.",["became","becoming","become"],2,"O particípio de become é become: have become."],["Qual frase está correta?",["I have learned to drive.","I have learned drive.","I have learn to drive."],0,"Learned to + verbo expressa habilidade aprendida."],["I have become more confident significa...",["Eu era confiante ontem","Eu me tornei mais confiante","Eu vou ser confiante"],1,"Become é tornar-se; have become mostra mudança até hoje."],["Boa ordem para falar de conquista:",["conquista, mudança, detalhe","detalhe, silêncio, fim","só datas"],0,"Conquista, mudança e detalhe criam uma história clara."]],"vocabUse":[["have become","You have become a great cook.","Você se tornou um ótimo cozinheiro."],["have learned to","I have learned to swim without fear.","Eu aprendi a nadar sem medo."],["confident","Speaking English has made me more confident.","Falar inglês me deixou mais confiante."],["mistake","We learn from our mistakes.","Nós aprendemos com nossos erros."]],"dialogue":[["Eva","What have you learned this year?","O que você aprendeu este ano?"],["Noah","I have learned to cook, and I have become more patient.","Eu aprendi a cozinhar e me tornei mais paciente."],["Eva","That is a real change.","Isso é uma mudança de verdade."],["Noah","Yes. I cooked every Sunday and made many mistakes.","Sim. Eu cozinhava todo domingo e cometi muitos erros."]]},
{"explain":"<p><b>Just</b>, <b>already</b> e <b>yet</b> colocam o present perfect no relógio do agora. <b>Just</b> é acabado de acontecer, há segundos ou minutos: <i>I have just finished my homework</i>. <b>Already</b> é já, antes do esperado ou antes de agora, comum em frases afirmativas: <i>She has already eaten</i> — não precisa oferecer comida. <b>Yet</b> é ainda, usado em perguntas e negativas no fim da frase: <i>Have you finished yet? I have not finished yet</i>. A posição é parte do significado: <i>just/already</i> entre <i>have</i> e o particípio; <i>yet</i> no final.</p><p>Num parágrafo de experiências, esses três criam ritmo. Comece com o resumo: <i>I have visited two countries</i>. Adicione o recente: <i>I have just returned from Argentina</i>. Mostre o que já foi feito: <i>I have already booked my next trip</i>. E feche com o que falta: <i>I have not visited Europe yet</i>. Erro típico: <i>I have yet finished</i> ou <i>I already have finished yesterday</i>. Certo é <i>I have already finished</i>, sem data fechada. Escrever bem aqui é escolher a palavra de tempo que mostra sua relação com o presente, não só traduzir já e ainda.</p>","examples":[["I have just arrived home.","Eu acabei de chegar em casa."],["She has already booked the tickets.","Ela já reservou as passagens."],["Have you eaten yet?","Você já comeu?"],["We have not visited Europe yet.","Nós ainda não visitamos a Europa."]],"questions":[["Complete: I have ___ finished. It was one minute ago.",["yet","just","ever"],1,"Just indica algo acabado de acontecer."],["Onde fica yet?",["no fim da frase","no início","entre have e o particípio"],0,"Yet vai no fim em perguntas e negativas."],["Qual frase está correta?",["She has eaten already yesterday.","She already has eat.","She has already eaten."],2,"Already fica entre has e o particípio, sem data fechada."],["I have not called him yet significa...",["Eu ainda não liguei para ele","Eu já liguei para ele","Eu liguei ontem"],0,"Yet em negativa significa ainda não."]],"vocabUse":[["just","The bus has just left.","O ônibus acabou de sair."],["already","I have already read that book.","Eu já li aquele livro."],["yet","Has the film started yet?","O filme já começou?"],["book","We have booked a hotel near the beach.","Nós reservamos um hotel perto da praia."]],"dialogue":[["Nora","Have you packed your bag yet?","Você já fez sua mala?"],["Liam","I have just packed it.","Eu acabei de fazer."],["Nora","I have already booked the taxi.","Eu já reservei o táxi."],["Liam","Great. I have not bought snacks yet.","Ótimo. Eu ainda não comprei lanches."]]},
{"explain":"<p>A missão desta unidade junta tudo numa entrevista completa de experiências, como as que você pode ter num trabalho, numa viagem ou conhecendo alguém. A estrutura tem quatro movimentos. Primeiro, abra com experiência de vida: <i>Have you ever lived abroad?</i> Segundo, reaja de verdade: <i>Really? That is amazing</i> ou <i>Me too</i> / <i>Me neither</i> para nunca. Terceiro, peça o detalhe no passado simples: <i>When did you go? What did you do there?</i> Quarto, conecte com a sua vida: <i>I have never done that, but I have just started a course</i>.</p><p>O que separa uma entrevista B1 de um questionário é a reação e a conexão. Sem reação, parece interrogatório. Com <i>already, just</i> e <i>yet</i>, você mostra o presente da pessoa: <i>Have you finished your degree yet?</i> Com <i>been to</i>, você pergunta de visitas; com <i>gone to</i>, você só fala de quem não voltou. Erro que trava a missão: perguntar detalhe com data no present perfect ou responder <i>Yes, I have went</i>. Prepare cinco perguntas, ouça a resposta inteira e deixe o follow-up nascer dela. Entrevista boa é conversa, não lista decorada.</p>","examples":[["Have you ever worked abroad?","Você já trabalhou no exterior?"],["Me neither. I have never left Brazil.","Eu também não. Eu nunca saí do Brasil."],["When did you start your course?","Quando você começou seu curso?"],["I have just finished my degree.","Eu acabei de terminar minha faculdade."]],"questions":[["Alguém diz I have never flown. Você também não. Responda:",["Me too.","So do I.","Me neither."],2,"Me neither concorda com frase negativa."],["Qual sequência está correta?",["When have you gone there in 2020?","Have you ever been there? When did you go?","Have you went there? When go?"],1,"Experiência no present perfect, detalhe no passado simples."],["Para reagir com interesse, diga:",["Really? Tell me more.","Next question.","I do not care."],0,"Reação mantém a entrevista como conversa."],["Have you finished your degree yet? pergunta...",["o que fez ontem","se já terminou até agora","um plano distante"],1,"Yet pergunta se algo já aconteceu até o momento."]],"vocabUse":[["Me too","I love traveling. Me too!","Eu amo viajar. Eu também!"],["Me neither","I have never tried that. Me neither.","Eu nunca tentei isso. Eu também não."],["degree","She has just finished her degree.","Ela acabou de terminar a faculdade."],["Tell me more","That sounds interesting. Tell me more.","Isso parece interessante. Me conte mais."]],"dialogue":[["Iris","Have you ever lived abroad, Kai?","Você já morou no exterior, Kai?"],["Kai","Yes, I have. I lived in Spain in 2022.","Sim, já morei. Morei na Espanha em 2022."],["Iris","Really? Tell me more. What did you do there?","Sério? Me conte mais. O que você fez lá?"],["Kai","I worked in a café and I have just started teaching Spanish.","Eu trabalhei em um café e acabei de começar a ensinar espanhol."]]},
{"explain":"<p>Revisão da unidade: a escolha entre <b>present perfect</b> e <b>past simple</b> é uma escolha de moldura. Present perfect é a moldura aberta da vida até agora, sem data fechada: <i>I have seen that film</i>. Past simple é a moldura fechada de um momento terminado: <i>I saw that film yesterday</i>. A palavra <b>yesterday</b> trava o passado simples, assim como <i>last week, in 2020</i> e <i>two days ago</i>. Se a data está fechada e terminada, o present perfect não entra. Essa é a regra que mais cai em prova e mais aparece em conversa real.</p><p>Some <b>for</b> e <b>since</b> para duração até agora. <b>For</b> vem com período: <i>for three years, for a week</i>. <b>Since</b> vem com ponto de início: <i>since 2021, since Monday</i>. <i>I have lived here for five years</i> e <i>I have lived here since 2020</i> dizem quase o mesmo por caminhos diferentes. Erro típico: <i>I live here since 2020</i>, traduzindo o português eu moro aqui desde. Em inglês, duração que continua pede present perfect. E <i>I have seen him yesterday</i> mistura as molduras. Antes de falar, pergunte: estou resumindo minha vida ou contando um episódio fechado? A resposta escolhe o tempo.</p>","examples":[["I have seen that film before.","Eu já vi aquele filme antes."],["I saw that film yesterday.","Eu vi aquele filme ontem."],["She has lived here for five years.","Ela mora aqui há cinco anos."],["We have known each other since 2020.","Nós nos conhecemos desde 2020."]],"questions":[["Complete: I ___ him yesterday.",["saw","have seen","have saw"],0,"Yesterday trava o passado simples: saw."],["Complete: I have lived here ___ 2021.",["for","since","ago"],1,"Since vem com ponto de início: since 2021."],["Complete: They have worked here ___ three years.",["since","from","for"],2,"For vem com período de duração."],["Qual frase está correta?",["I live here since 2020.","I have lived here since 2020.","I lived here since 2020 now."],1,"Duração que continua até hoje pede present perfect."]],"vocabUse":[["for","I have studied English for two years.","Eu estudo inglês há dois anos."],["since","He has worked here since January.","Ele trabalha aqui desde janeiro."],["ago","We met two years ago.","Nós nos conhecemos há dois anos."],["before","Have you been here before?","Você já esteve aqui antes?"]],"dialogue":[["Rita","Have you ever visited this city before?","Você já visitou esta cidade antes?"],["Max","Yes, I visited it last year.","Sim, eu a visitei no ano passado."],["Rita","I have lived here since 2019.","Eu moro aqui desde 2019."],["Max","So you have lived here for a long time.","Então você mora aqui há muito tempo."]]}
],
[
{"explain":"<p>História boa não é só uma lista de fatos; é fato mais reação. Nesta unidade, o vocabulário de narrativa coloca emoção e direção nos acontecimentos. <b>Suddenly</b> é de repente, o momento em que tudo muda. <b>Luckily</b> é felizmente, quando algo bom salva a situação. <b>Unfortunately</b> é infelizmente, o azar da história. <b>Finally</b> é finalmente, depois de espera. <b>Meanwhile</b> é enquanto isso, para mostrar outra cena acontecendo ao mesmo tempo. Repare: quase todas terminam em <i>-ly</i> porque são advérbios, palavras que comentam como o fato aconteceu.</p><p>Posição importa. No início da frase, com vírgula, elas preparam o ouvinte: <i>Suddenly, the lights went out</i>. No meio, elas comentam discretamente: <i>We finally arrived</i>. Erro típico de brasileiro é confundir <b>finally</b> com <i>at last</i> em qualquer contexto ou usar <i>actually</i> achando que é atualmente — <i>actually</i> é na verdade. Outro erro: <i>unfortunately</i> escrito como soa. Guarde também <b>strange</b> (estranho), <b>scared</b> (assustado), <b>relieved</b> (aliviado) e <b>immediately</b> (imediatamente). Com essas palavras, você deixa de relatar e começa a contar. Pratique lendo cada exemplo em voz alta e trocando só o fato final, para sentir como a palavra inicial muda o clima inteiro da cena que você está contando para alguém.</p>","examples":[["Suddenly, the lights went out.","De repente, as luzes se apagaram."],["Luckily, we had an umbrella.","Felizmente, nós tínhamos um guarda-chuva."],["Unfortunately, the train was late.","Infelizmente, o trem estava atrasado."],["Finally, we arrived at the hotel.","Finalmente, nós chegamos ao hotel."]],"questions":[["Suddenly significa...",["de repente","finalmente","enquanto isso"],0,"Suddenly marca mudança repentina na história."],["Qual frase expressa alívio por sorte?",["Unfortunately, it rained.","Meanwhile, it rained.","Luckily, it stopped raining."],2,"Luckily apresenta o lado bom que salvou a situação."],["Actually significa...",["atualmente","na verdade","finalmente"],1,"Actually é falso amigo: significa na verdade."],["Meanwhile é usado para...",["o fim da história","azar","outra cena ao mesmo tempo"],2,"Meanwhile mostra cena paralela: enquanto isso."]],"vocabUse":[["suddenly","Suddenly, a dog ran across the street.","De repente, um cachorro atravessou a rua correndo."],["luckily","Luckily, nobody was hurt.","Felizmente, ninguém se machucou."],["unfortunately","Unfortunately, I lost my keys.","Infelizmente, eu perdi minhas chaves."],["finally","We finally found the right road.","Nós finalmente encontramos a estrada certa."]],"dialogue":[["Sam","Suddenly, the car stopped in the middle of the road.","De repente, o carro parou no meio da estrada."],["Mia","Oh no. What did you do?","Ah não. O que você fez?"],["Sam","Luckily, a mechanic lived near there.","Felizmente, um mecânico morava perto dali."],["Mia","Finally, some good luck!","Finalmente, um pouco de sorte!"]]},
{"explain":"<p>O <b>past continuous</b> é a câmera lenta do passado: ele mostra uma ação em andamento num momento, como cena de fundo de um filme. A estrutura é <b>was/were + verbo com -ing</b>. <i>I, he, she, it was</i>; <i>you, we, they were</i>. <i>At 8 p.m., I was cooking</i> não diz que terminei; diz que, naquele momento, a ação estava acontecendo. Compare com o passado simples, que é a foto do fato completo: <i>I cooked dinner</i> — cozinhei e acabou. Continuous é o cenário se movendo; simples é o evento que acontece dentro dele.</p><p>Para montar o <i>-ing</i>, atenção à escrita: <i>make-making</i> perde o <i>e</i>, <i>run-running</i> dobra a consoante, <i>lie-lying</i> troca <i>ie</i> por <i>y</i>. Erro típico de brasileiro: <i>I was cook</i> ou <i>They was sleeping</i>. Certo: <i>I was cooking</i>, <i>They were sleeping</i>. Na negativa: <i>was not / were not + -ing</i>. Use esse tempo para pintar a cena antes do fato principal: <i>It was raining, people were running, and the streets were shining</i>. Quem ouve já está dentro da história antes de qualquer coisa acontecer.</p>","examples":[["At eight, I was cooking dinner.","Às oito, eu estava cozinhando o jantar."],["They were sleeping when I arrived.","Eles estavam dormindo quando eu cheguei."],["It was raining all morning.","Estava chovendo a manhã toda."],["She was not listening to me.","Ela não estava me ouvindo."]],"questions":[["Complete: They ___ playing football at six.",["was","are","were"],2,"Com they no passado usamos were + -ing."],["Qual é a forma -ing de run?",["running","runing","runeing"],0,"Run dobra o n: running."],["I was cooking mostra...",["ação completa e terminada","ação em andamento naquele momento","hábito presente"],1,"Past continuous mostra cena em andamento."],["Qual frase está correta?",["She was reading.","She were reading.","She was read."],0,"She was + verbo com -ing: was reading."]],"vocabUse":[["was cooking","I was cooking when you called.","Eu estava cozinhando quando você ligou."],["were sleeping","The children were sleeping at ten.","As crianças estavam dormindo às dez."],["was raining","It was raining during the trip.","Estava chovendo durante a viagem."],["were waiting","We were waiting for the bus.","Nós estávamos esperando o ônibus."]],"dialogue":[["Nora","What were you doing at nine last night?","O que você estava fazendo às nove ontem à noite?"],["Ravi","I was studying. The house was very quiet.","Eu estava estudando. A casa estava muito quieta."],["Nora","I was watching a film with my sister.","Eu estava assistindo a um filme com minha irmã."],["Ravi","We were both at home, then.","Nós dois estávamos em casa, então."]]},
{"explain":"<p>A interrupção é o coração de quase toda história: uma ação longa estava acontecendo e, de repente, outra curta corta a cena. A ação longa vai no <b>past continuous</b> e a curta, no <b>past simple</b>. <b>When</b> costuma apresentar o corte curto: <i>I was sleeping when the phone rang</i>. <b>While</b> costuma apresentar o fundo longo: <i>While I was sleeping, the phone rang</i>. As duas frases contam a mesma cena; muda o ângulo da câmera. Pense em <i>while</i> como durante o tempo em que, por isso ele combina com ação em andamento.</p><p>O erro típico de brasileiro é colocar as duas ações no mesmo tempo ou trocar as peças: <i>While I slept, the phone was ringing and I answered</i> soa embaralhado, e <i>I was sleep when he called</i> está quebrado. Certo: fundo longo com <i>was/were + -ing</i>, corte curto no passado simples. Outro cuidado: <i>when</i> também pode vir com duas ações curtas em sequência: <i>When I arrived, she smiled</i>. A pergunta que decide é: qual ação já estava em andamento e qual interrompeu? Responda isso e a estrutura se monta sozinha.</p>","examples":[["I was sleeping when the phone rang.","Eu estava dormindo quando o telefone tocou."],["While we were walking, it started to rain.","Enquanto nós estávamos andando, começou a chover."],["She was cooking when the lights went out.","Ela estava cozinhando quando as luzes se apagaram."],["When I arrived, everyone smiled.","Quando eu cheguei, todo mundo sorriu."]],"questions":[["Complete: I was reading ___ he called.",["while","when","during"],1,"When apresenta o corte curto que interrompe."],["Complete: ___ she was driving, she saw a deer.",["While","When","Suddenly"],0,"While apresenta o fundo longo em andamento."],["Qual frase está correta?",["I was sleep when he called.","I sleeping when he called.","I was sleeping when he called."],2,"Fundo longo pede was + -ing: was sleeping."],["Na interrupção, a ação curta vai no...",["past simple","past continuous","present perfect"],0,"O corte curto usa passado simples."]],"vocabUse":[["when","We were eating when the doorbell rang.","Nós estávamos comendo quando a campainha tocou."],["while","While he was working, she was cooking.","Enquanto ele estava trabalhando, ela estava cozinhando."],["interrupt","Sorry to interrupt, but dinner is ready.","Desculpe interromper, mas o jantar está pronto."],["ring","The phone rang in the middle of the night.","O telefone tocou no meio da noite."]],"dialogue":[["Maya","I was taking a shower when the water stopped.","Eu estava tomando banho quando a água parou."],["Tom","Oh no! What did you do?","Ah não! O que você fez?"],["Maya","While I was waiting, my brother brought a bucket.","Enquanto eu estava esperando, meu irmão trouxe um balde."],["Tom","Luckily, he was at home.","Felizmente, ele estava em casa."]]},
{"explain":"<p>Contar história é metade do trabalho; a outra metade é reagir à história dos outros. Perguntas que mantêm a narrativa andando: <b>What happened?</b> (o que aconteceu?), <b>What happened next?</b> (o que aconteceu depois?), <b>What were you doing?</b> (o que você estava fazendo?) e <b>How did you feel?</b> (como você se sentiu?). Repare nos tempos: <i>What happened?</i> pede o fato curto; <i>What were you doing?</i> pede a cena de fundo. Escolher a pergunta certa mostra que você entendeu a estrutura da história, não só as palavras.</p><p>Reações curtas são o tempero: <b>Really?</b> (sério?), <b>No way!</b> (não acredito!), <b>That is scary</b> (que assustador), <b>Thank goodness</b> (graças a Deus) e <b>What a relief</b> (que alívio). Erro típico de brasileiro é ficar em silêncio ou responder só <i>yes</i> e <i>ok</i>, o que soa desinteressado em inglês. Outro erro: <i>What happened next?</i> virar <i>What happen next?</i>, esquecendo o passado de <i>happen</i>. Reagir bem não exige frase longa; exige a reação certa no momento certo, com entonação de surpresa, medo ou alívio combinando com a cena. Treine essas reações em voz alta com a entonação certa, porque reação sem emoção na voz soa como leitura de lista, não como conversa de verdade entre duas pessoas.</p>","examples":[["What happened next?","O que aconteceu depois?"],["Really? No way!","Sério? Não acredito!"],["What were you doing at that moment?","O que você estava fazendo naquele momento?"],["Thank goodness you are safe.","Graças a Deus você está seguro."]],"questions":[["Para pedir a continuação da história:",["What happen yesterday next?","How are you next?","What happened next?"],2,"What happened next pede o próximo fato."],["What were you doing? pergunta sobre...",["o futuro","a cena de fundo","uma opinião"],1,"Past continuous na pergunta pede a ação em andamento."],["Alguém escapou de um acidente. Reaja:",["What a relief!","How boring.","Me neither."],0,"What a relief expressa alívio."],["Qual pergunta está correta?",["What happen next?","What happened next?","What happens next yesterday?"],1,"Happened é o passado de happen."]],"vocabUse":[["What happened?","You look tired. What happened?","Você parece cansado. O que aconteceu?"],["No way!","You met a celebrity? No way!","Você conheceu uma celebridade? Não acredito!"],["How did you feel?","How did you feel during the storm?","Como você se sentiu durante a tempestade?"],["What a relief","The exam is over. What a relief!","A prova acabou. Que alívio!"]],"dialogue":[["Sara","Suddenly, a big dog jumped in front of my bike.","De repente, um cachorro grande pulou na frente da minha bicicleta."],["Ben","No way! What happened next?","Não acredito! O que aconteceu depois?"],["Sara","I stopped quickly and fell on the grass.","Eu parei rápido e caí na grama."],["Ben","Thank goodness you are OK.","Graças a Deus você está bem."]]},
{"explain":"<p>Listening de história pede outro ouvido: em vez de caçar fatos soltos, você segue a <b>linha da cena</b>. Primeiro, identifique o fundo: quem, onde e o que estava acontecendo, geralmente no past continuous. Depois, espere o corte: <i>suddenly</i>, um som, uma ligação, algo que interrompe. Por fim, acompanhe a sequência de fatos curtos no passado simples até o desfecho, muitas vezes marcado por <i>finally</i> ou <i>luckily</i>. Se você sabe essa arquitetura, mesmo perdendo uma palavra, você sabe onde está na história.</p><p>Antes de ouvir, preveja pelo título ou pela primeira frase: história de viagem costuma ter atraso, perda ou encontro inesperado. Durante, anote só três coisas: cena, interrupção e final. Erro comum é tentar escrever tudo e parar de ouvir. Outro é confundir <i>was walking</i> com fato terminado; o <i>-ing</i> é o sinal de que a ação ainda estava aberta quando algo aconteceu. Ouça a primeira vez pela história inteira, a segunda marcando <i>when/while</i> e <i>suddenly</i>, e a terceira conferindo a ordem dos fatos. Narrativa se entende por estrutura, não por tradução. Se perder um trecho, não volte ao início: segure a cena, espere o próximo sinal conhecido e reentre na história a partir dele, como quem retoma um filme.</p>","examples":[["We were driving home when the storm began.","Nós estávamos dirigindo para casa quando a tempestade começou."],["Suddenly, we heard a strange noise.","De repente, nós ouvimos um barulho estranho."],["Luckily, a farmer helped us.","Felizmente, um fazendeiro nos ajudou."],["Finally, we arrived home safely.","Finalmente, nós chegamos em casa em segurança."]],"questions":[["Numa história, o fundo da cena costuma vir no...",["past continuous","futuro","present perfect"],0,"Past continuous pinta a ação em andamento."],["Suddenly geralmente marca...",["o começo calmo","a interrupção ou virada","o título"],1,"Suddenly sinaliza a mudança repentina."],["Boa anotação durante listening de história:",["todas as palavras","só palavras difíceis","cena, interrupção e final"],2,"Três marcos mostram a arquitetura da narrativa."],["Finally costuma aparecer...",["antes da cena","no desfecho, depois da espera","numa pergunta"],1,"Finally marca o alívio do fim da espera."]],"vocabUse":[["storm","A storm began while we were driving.","Uma tempestade começou enquanto estávamos dirigindo."],["strange noise","We heard a strange noise outside.","Nós ouvimos um barulho estranho lá fora."],["safely","They arrived home safely.","Eles chegaram em casa em segurança."],["farmer","The farmer showed us the road.","O fazendeiro nos mostrou a estrada."]],"dialogue":[["Ana","We were walking in the forest when it got dark.","Nós estávamos andando na floresta quando escureceu."],["Leo","That sounds scary. What happened next?","Isso parece assustador. O que aconteceu depois?"],["Ana","Suddenly, we saw lights between the trees.","De repente, nós vimos luzes entre as árvores."],["Leo","Luckily, it was a small village.","Felizmente, era um vilarejo pequeno."]]},
{"explain":"<p>Reading de conto curto é treino de seguir personagens no tempo. Primeiro, localize quem é quem e onde a cena começa; contos apresentam isso rápido, muitas vezes com past continuous: <i>It was raining and Maria was waiting at the station</i>. Depois, marque os verbos no passado simples, porque eles empurram a história para frente: <i>arrived, opened, ran, smiled</i>. Os conectores são as placas da estrada: <i>first</i> (primeiro), <i>then</i> (depois), <i>suddenly</i> (virada), <i>finally</i> (fecho). Lendo as placas, você não se perde mesmo com vocabulário novo.</p><p>Não pare em cada palavra desconhecida. Pergunte: essa palavra muda o fato principal? Se um personagem <i>grabbed his coat and ran</i>, você já entende a ação mesmo sem saber <i>grabbed</i> com precisão. Grife só o que bloqueia o sentido e continue; o contexto costuma devolver o significado duas frases depois. Erro típico de brasileiro é ler conto como lista de vocabulário e perder quem fez o quê. No fim, teste-se contando a história em três frases: cena, problema e solução. Se consegue, você leu de verdade, não só decodificou palavras. Ao terminar, feche o texto e conte a história com suas palavras antes de reler; esse esforço de memória é o que transforma leitura em vocabulário seu.</p>","examples":[["It was raining and Maria was waiting at the station.","Estava chovendo e Maria estava esperando na estação."],["First, he opened the door. Then, he saw the letter.","Primeiro, ele abriu a porta. Depois, ele viu a carta."],["Suddenly, the old man smiled.","De repente, o velho sorriu."],["Finally, she understood the message.","Finalmente, ela entendeu a mensagem."]],"questions":[["Num conto, os verbos no passado simples geralmente...",["empurram a história para frente","descrevem o futuro","são perguntas"],0,"Fatos curtos no passado simples movem a narrativa."],["First e then servem para...",["expressar azar","negar","mostrar ordem dos fatos"],2,"Conectores de sequência organizam a linha do tempo."],["Diante de palavra desconhecida, primeiro...",["pare e traduza tudo","veja se ela bloqueia o sentido e use o contexto","pule o conto"],1,"Contexto resolve a maioria das palavras novas."],["Resumo bom de conto tem...",["só palavras difíceis","todas as frases","cena, problema e solução"],2,"Três partes mostram compreensão real."]],"vocabUse":[["station","She was waiting at the station.","Ela estava esperando na estação."],["letter","He found an old letter in the box.","Ele encontrou uma carta antiga na caixa."],["grab","Grab your coat. We are late.","Pegue seu casaco. Estamos atrasados."],["message","I finally understood the message.","Eu finalmente entendi a mensagem."]],"dialogue":[["Nina","In the story, Maria was waiting at the station.","Na história, Maria estava esperando na estação."],["Kai","What happened then?","O que aconteceu depois?"],["Nina","Suddenly, an old man gave her a letter.","De repente, um velho deu uma carta para ela."],["Kai","Finally, she understood everything.","Finalmente, ela entendeu tudo."]]},
{"explain":"<p>Speaking de imprevisto precisa de uma espinha dorsal simples para você não travar no meio. Use quatro frases-âncora. Cena: <i>I was going to work</i>. Interrupção: <i>Suddenly, my bus stopped</i> ou <i>when my phone died</i>. Reação e ação: <i>I felt nervous, so I called a taxi</i>. Fecho: <i>Finally, I arrived, but I was late</i>. Com essa ordem decorada, seu cérebro só precisa trocar os detalhes de cada história nova. É assim que falante B1 soa organizado mesmo com vocabulário limitado.</p><p>Detalhes que dão vida sem complicar: um sentimento (<i>scared, relieved, embarrassed</i>), um lugar e uma hora. <i>At seven, I was waiting at the stop when...</i> já coloca o ouvinte na cena. Erro típico: começar direto no fato curto sem cena, o que soa como telegrama, ou misturar presente no meio: <i>I was walking and suddenly a dog comes</i>. Mantenha tudo no passado até o fecho. Se esquecer uma palavra, descreva: <i>the thing for rain</i> em vez de travar em <i>umbrella</i>. Contar imprevisto é manter a história andando, não acertar cada palavra. Grave sua voz contando o mesmo imprevisto duas vezes: na segunda, tente manter a mesma ordem com menos pausas e um sentimento final mais claro para quem ouve.</p>","examples":[["I was going to work when my bus stopped.","Eu estava indo para o trabalho quando meu ônibus parou."],["Suddenly, my phone died.","De repente, meu celular descarregou."],["I felt nervous, so I called a taxi.","Eu fiquei nervoso, então chamei um táxi."],["Finally, I arrived, but I was late.","Finalmente, eu cheguei, mas estava atrasado."]],"questions":[["Boa abertura de história de imprevisto:",["Tomorrow I go...","I am happy generally...","I was going to work..."],2,"Cena no past continuous coloca o ouvinte no momento."],["Qual frase mantém o passado?",["I was walking and a dog came.","I was walking and a dog comes.","I walk and a dog came yesterday now."],0,"Cena e interrupção ficam no passado."],["Se esquecer umbrella, você pode...",["parar de falar","descrever: the thing for rain","mudar de assunto"],1,"Descrever mantém a história andando."],["Finally serve para...",["fechar depois da espera","abrir a cena","perguntar"],0,"Finally marca o desfecho após o problema."]],"vocabUse":[["die (phone)","My phone died during the trip.","Meu celular descarregou durante a viagem."],["nervous","I felt nervous before the interview.","Eu fiquei nervoso antes da entrevista."],["embarrassed","He felt embarrassed when he fell.","Ele ficou envergonhado quando caiu."],["relieved","We felt relieved when help arrived.","Nós ficamos aliviados quando a ajuda chegou."]],"dialogue":[["Ella","I was riding my bike when the chain broke.","Eu estava andando de bicicleta quando a corrente quebrou."],["Max","Oh no. Were you far from home?","Ah não. Você estava longe de casa?"],["Ella","Yes. Luckily, a neighbor was driving by.","Sim. Felizmente, um vizinho estava passando de carro."],["Max","Finally, you got home safely.","Finalmente, você chegou em casa em segurança."]]},
{"explain":"<p>Writing de história pede parágrafos com trabalho definido. Parágrafo um: cena e personagens, com past continuous pintando o fundo. Parágrafo dois: o problema ou interrupção, com <i>suddenly</i> e fatos curtos no passado simples. Parágrafo três: tentativas e virada, com <i>then, after that, meanwhile</i> para cenas paralelas. Parágrafo quatro: desfecho e sentimento final, com <i>finally</i> ou <i>luckily</i>. Cada parágrafo é um passo da história; misturar tudo num bloco só cansa o leitor e esconde a ordem dos fatos.</p><p>Os <b>narrative linkers</b> são as juntas entre os fatos: <i>first, then, after that, suddenly, meanwhile, finally</i>. Use um por vez, com vírgula quando abrem a frase: <i>Meanwhile, her brother was looking for her</i>. Erro típico de brasileiro é repetir <i>and then... and then... and then</i> em toda frase, ou usar <i>finally</i> no meio sem espera nenhuma. Outro erro: trocar o tempo no meio do parágrafo. Antes de entregar, leia só os verbos em sequência: cena em <i>-ing</i>, fatos no passado simples, fecho claro. Se a sequência faz sentido sozinha, sua história está de pé. Depois de escrever, troque o texto com um colega e peça que ele marque onde entendeu a virada; se ele não encontrar, o linker ou o parágrafo precisa de ajuste.</p>","examples":[["First, we packed our bags. Then, we left.","Primeiro, nós fizemos as malas. Depois, saímos."],["Meanwhile, her brother was looking for her.","Enquanto isso, o irmão dela estava procurando por ela."],["After that, everything became quiet.","Depois disso, tudo ficou quieto."],["Luckily, the story ended well.","Felizmente, a história terminou bem."]],"questions":[["O primeiro parágrafo da história apresenta...",["só o final","cena e personagens","a moral"],1,"Abertura situa quem, onde e o fundo."],["Meanwhile introduz...",["cena paralela ao mesmo tempo","o fato final","uma pergunta"],0,"Meanwhile mostra o que acontecia em outro lugar."],["Evitar repetir em toda frase:",["finally","suddenly","and then"],2,"And then repetido empobrece a narrativa."],["Linker no início da frase pede...",["vírgula depois dele","ponto final antes","dois pontos"],0,"Meanwhile, ... leva vírgula após o linker."]],"vocabUse":[["first","First, wash your hands. Then, eat.","Primeiro, lave as mãos. Depois, coma."],["after that","We had lunch. After that, we rested.","Nós almoçamos. Depois disso, descansamos."],["meanwhile","I was cooking. Meanwhile, he was setting the table.","Eu estava cozinhando. Enquanto isso, ele estava arrumando a mesa."],["end well","Luckily, the trip ended well.","Felizmente, a viagem terminou bem."]],"dialogue":[["Lia","How should I start my story?","Como devo começar minha história?"],["Ravi","Start with the scene. It was raining and you were waiting.","Comece com a cena. Estava chovendo e você estava esperando."],["Lia","Then suddenly something happens.","Depois, de repente, algo acontece."],["Ravi","Exactly. And finally, show how you felt.","Exatamente. E finalmente, mostre como você se sentiu."]]},
{"explain":"<p>A missão é contar uma história completa com clímax, o ponto de maior tensão antes do desfecho. Monte assim: cena calma no past continuous, um sinal de problema, a interrupção com <i>suddenly</i> ou <i>when</i>, o clímax com fatos curtos e rápidos no passado simples, e a resolução com <i>luckily/finally</i> mais seu sentimento. O clímax funciona porque as frases encurtam: <i>The door opened. Nobody was there. Then I heard steps</i>. Frase curta acelera o coração do ouvinte; frase longa de fundo desacelera e cria clima.</p><p>Prepare sua história em cinco cartões mentais: onde eu estava, o que estava acontecendo, o que interrompeu, o pior momento e como terminou. Inclua uma reação de quem ouve no caminho, parando para <i>Really?</i> e <i>What happened next?</i> se for em dupla. Erro que mata o clímax: explicar tudo antes, sem suspense, ou resolver o problema na mesma frase em que ele aparece. Segure a solução por duas ou três frases. E mantenha os tempos firmes: fundo em <i>was/were + -ing</i>, fatos no passado simples, do início ao fecho. História completa é tensão construída e liberada na hora certa.</p>","examples":[["It was midnight and I was walking home alone.","Era meia-noite e eu estava andando para casa sozinho."],["Suddenly, all the street lights went out.","De repente, todas as luzes da rua se apagaram."],["I heard steps behind me. I ran.","Eu ouvi passos atrás de mim. Eu corri."],["Luckily, it was only my neighbor.","Felizmente, era só meu vizinho."]],"questions":[["O clímax é...",["a cena calma inicial","o título","o ponto de maior tensão"],2,"Clímax concentra o pior momento antes da resolução."],["Frases curtas no clímax servem para...",["explicar gramática","acelerar e criar tensão","encerrar cedo"],1,"Ritmo curto aumenta a tensão."],["Ordem forte de história:",["cena, interrupção, clímax, resolução","solução, cena, problema","clímax, cena, título"],0,"Essa sequência constrói e libera tensão."],["Segurar a solução por algumas frases cria...",["confusão","suspense","erro"],1,"Atrasar a resolução mantém o ouvinte preso."]],"vocabUse":[["midnight","We arrived home at midnight.","Nós chegamos em casa à meia-noite."],["steps","I heard steps in the hall.","Eu ouvi passos no corredor."],["alone","She was walking alone at night.","Ela estava andando sozinha à noite."],["neighbor","My neighbor helped me carry the bags.","Meu vizinho me ajudou a carregar as sacolas."]],"dialogue":[["Tom","It was late and I was driving through the forest.","Era tarde e eu estava dirigindo pela floresta."],["Iris","What happened next?","O que aconteceu depois?"],["Tom","Suddenly, a deer jumped in front of the car. I stopped fast.","De repente, um cervo pulou na frente do carro. Eu parei rápido."],["Iris","Thank goodness you were safe.","Graças a Deus você ficou seguro."]]},
{"explain":"<p>Revisão narrativa: três peças contam o passado de jeitos diferentes. <b>Past simple</b> é o fato completo que move a história: <i>She opened the door</i>. <b>Past continuous</b> é a cena em andamento ao redor do fato: <i>Rain was falling</i>. <b>Used to</b> é o hábito ou estado antigo que não existe mais: <i>I used to live in the countryside</i> — eu morava no campo, hoje não moro. A estrutura é <i>used to + verbo base</i> para todos, e a negativa é <i>did not use to</i>, sem o <i>d</i> final porque o <i>did</i> já marca o passado.</p><p>Não confunda <i>used to</i> com <i>be used to</i>, que é estar acostumado: <i>I am used to waking up early</i>. Erro típico de brasileiro: <i>I use to play football when I was a child</i>, sem <i>d</i>, ou <i>Did you used to...?</i> com <i>d</i> depois de <i>did</i>. Certo: <i>I used to play</i> e <i>Did you use to play?</i> Para fechar a unidade, teste cada frase: é fato que empurra, cena de fundo ou hábito antigo encerrado? Se você responde sem pensar, os tempos narrativos viraram ferramenta, não decoreba.</p>","examples":[["She opened the door and smiled.","Ela abriu a porta e sorriu."],["Rain was falling outside.","A chuva estava caindo lá fora."],["I used to live in the countryside.","Eu morava no campo (antes)."],["Did you use to play football as a child?","Você jogava futebol quando criança?"]],"questions":[["Complete: I ___ to ride a bike to school.",["used","use","using"],0,"Hábito antigo: used to + verbo base."],["Qual pergunta está correta?",["Did you used to swim?","Did you use to swim?","Do you used to swim yesterday?"],1,"Depois de did, use perde o d."],["I am used to waking up early significa...",["eu acordava cedo antes","eu vou acordar cedo","eu estou acostumado a acordar cedo"],2,"Be used to é estar acostumado, diferente de used to."],["Rain was falling é...",["fato curto","cena de fundo","hábito antigo"],1,"Past continuous pinta a cena em andamento."]],"vocabUse":[["used to","We used to visit Grandma every Sunday.","Nós visitávamos a vovó todo domingo."],["countryside","He used to live in the countryside.","Ele morava no campo antes."],["as a child","As a child, I used to fear the dark.","Quando criança, eu tinha medo do escuro."],["be used to","She is used to working at night.","Ela está acostumada a trabalhar à noite."]],"dialogue":[["Rita","Did you use to live near the beach?","Você morava perto da praia antes?"],["Sam","Yes. I used to swim every morning.","Sim. Eu nadava toda manhã."],["Rita","One day, I was swimming when a storm began.","Um dia, eu estava nadando quando uma tempestade começou."],["Sam","Suddenly, everyone ran out of the water.","De repente, todo mundo saiu correndo da água."]]}
]
];
const B1_DEEP_23=[
[
// U3 A1
{explain:"<p>Antes de conjugar futuro, você precisa das palavras que os ingleses usam para falar de escolha. <b>Decide</b> é o verbo decidir e <b>decision</b> é o substantivo: <i>make a decision</i>, nunca <i>do a decision</i>, porque em inglês decisão se 'faz' com <b>make</b>, como bolo. <b>Choose</b> é escolher entre opções concretas — <i>choose a course</i> — e o passado é irregular, <b>chose</b>. <b>Plan</b> serve como verbo e substantivo: <i>plan a trip</i> e <i>my plan is to study</i>. Repare na peça seguinte: depois de plan e decide vem <b>to + verbo</b> (<i>decide to move</i>), porque a decisão aponta para uma ação ainda não feita.</p><p>Para possibilidade, separe três ideias. <b>Possible</b> é o adjetivo (é possível), <b>possibility</b> é o substantivo (uma possibilidade) e <b>probably</b> é o advérbio de probabilidade alta (provavelmente). O erro típico do brasileiro é traduzir 'talvez' sempre por <i>maybe</i> no começo e depois pôr <i>will</i>: <i>Maybe I will go</i> até existe, mas soa como decisão vaga; para chance real, o inglês prefere <b>might</b> antes do verbo, como você verá na aula 3. Outro contraste: <b>sure</b> e <b>certain</b> indicam certeza — <i>I'm sure I'll pass</i> — enquanto <b>hope</b> é torcida, não previsão: <i>I hope it doesn't rain</i> não afirma que não vai chover. Guarde também <b>chance</b> (chance/oportunidade) em <i>have a chance to</i> e <b>option</b> (opção) em <i>another option is...</i>. Com essas peças, você já monta: <i>We have two options. We need to make a decision soon, but it's possible to change the plan.</i></p>",
examples:[["We need to make a decision about the course today.","Precisamos tomar uma decisão sobre o curso hoje."],["She chose the cheaper option, but she can change her plan.","Ela escolheu a opção mais barata, mas pode mudar o plano."],["It's possible to work and study, but you need a clear plan.","É possível trabalhar e estudar, mas você precisa de um plano claro."],["I hope I have a chance to travel next year.","Espero ter uma chance de viajar no ano que vem."]],
questions:[["Complete: 'I can't ___ a decision without more information.'",["do","make","take of"],1,"Decision combina com make: make a decision. Do a decision é tradução literal do português."],
["Qual frase fala de torcida, não de certeza?",["I'm sure it will rain.","I hope it doesn't rain.","It will certainly rain."],1,"Hope expressa desejo. Sure e certainly expressam certeza."],
["Complete: 'After school, he decided ___ engineering.'",["study","studying","to study"],2,"Depois de decide vem to + verbo: decide to study."],
["'Probably' significa:",["talvez, 50% de chance","provavelmente, chance alta","com certeza absoluta"],1,"Probably indica probabilidade alta, mais que maybe/might e menos que certainly."]],
vocabUse:[["make a decision","Let's make a decision before Friday.","Vamos tomar uma decisão antes de sexta."],["option","Another option is to study online.","Outra opção é estudar online."],["chance","This job is a great chance to learn.","Este emprego é uma ótima chance de aprender."],["hope","I hope you choose what makes you happy.","Espero que você escolha o que te faz feliz."]],
dialogue:[["Maya","We have two options for next year. Which one do you prefer?","Temos duas opções para o ano que vem. Qual você prefere?"],["Rafael","I hope I can study in another city, but I need to make a decision soon.","Espero poder estudar em outra cidade, mas preciso decidir logo."],["Maya","It's possible. You just need a clear plan and some money.","É possível. Você só precisa de um plano claro e um pouco de dinheiro."],["Rafael","You're right. I'll probably choose the course near my sister's house.","Você tem razão. Provavelmente vou escolher o curso perto da casa da minha irmã."]]},
// U3 A2
{explain:"<p>Os três futuros não são sinônimos: cada um conta <b>quando</b> a decisão nasceu. <b>Will + verbo</b> nasce agora, no momento da fala: alguém bate na porta e você diz <i>I'll get it</i> (eu atendo). Também serve para promessa e previsão sem prova: <i>I think Brazil will win</i>. A peça <b>will</b> não muda com a pessoa e o verbo depois vem puro, sem <i>to</i>: certo <i>she will help</i>, errado <i>she will to help</i>.</p><p><b>Going to + verbo</b> mostra decisão já tomada antes da conversa, ou previsão com prova visível: <i>Look at those clouds! It's going to rain</i> — as nuvens são a prova. A estrutura é <b>be + going to + verbo</b>, e o <i>be</i> muda: <i>I'm going to move, she is going to move</i>. Já o <b>present continuous</b> (<i>I'm meeting Ana at seven</i>) é futuro de agenda: horário marcado, outra pessoa envolvida, compromisso quase como um trem já na plataforma. O erro do brasileiro é usar <i>will</i> para tudo, porque o português 'vou' cobre tudo. Compare a mesma cena: <i>I'll help you</i> (decidi agora, ao ver você com as caixas), <i>I'm going to help you on Saturday</i> (já tinha decidido), <i>I'm helping you on Saturday at nine</i> (combinado, na agenda). Pergunte sempre: decidi agora, já decidi, ou já está marcado? A resposta escolhe a forma.</p>",
examples:[["The phone is ringing. I'll answer it.","O telefone está tocando. Eu atendo. (decisão agora)"],["We bought the tickets. We're going to travel in July.","Compramos as passagens. Vamos viajar em julho. (já decidido)"],["I'm meeting my dentist tomorrow at ten.","Tenho dentista amanhã às dez. (compromisso marcado)"],["Watch out! That glass is going to fall.","Cuidado! Aquele copo vai cair. (prova visível)"]],
questions:[["Você vê um senhor com sacolas pesadas e se oferece na hora: '___ carry those for you.'",["I'll","I'm meeting","I carry yesterday"],0,"Oferta decidida no momento da fala pede will: I'll carry..."],
["'Look at the sky! It ___ rain.' (nuvens pretas)",["will to","is going to","meets"],1,"Previsão com prova visível usa be going to."],
["Qual frase soa como compromisso de agenda?",["I think I'll travel one day.","I'm seeing the doctor on Friday at nine.","Maybe I will see a doctor."],1,"Horário marcado com outra pessoa: present continuous."],
["Qual está correta?",["She will to call you.","She is going call you.","She will call you tonight."],2,"Depois de will, verbo puro, sem to. Going to exige o to."]],
vocabUse:[["will (decisão agora)","I'm tired. I'll go to bed early.","Estou cansado. Vou dormir cedo."],["be going to (já decidido)","He is going to study medicine next year.","Ele vai estudar medicina no ano que vem."],["present continuous (agenda)","We are having dinner with Ana on Sunday.","Vamos jantar com a Ana no domingo."],["I think + will","I think prices will go up next month.","Acho que os preços vão subir no mês que vem."]],
dialogue:[["Leo","Oh no, I forgot my wallet at home.","Ah não, esqueci minha carteira em casa."],["Mia","Don't worry, I'll pay for lunch today.","Não se preocupe, eu pago o almoço hoje."],["Leo","Thanks! I'm going to buy a new bag with a zip this weekend.","Obrigado! Vou comprar uma bolsa nova com zíper neste fim de semana."],["Mia","Good idea. I'm meeting my sister at the mall on Saturday — come with us.","Boa ideia. Vou encontrar minha irmã no shopping no sábado — vem com a gente."]]},
// U3 A3
{explain:"<p><b>May</b> e <b>might</b> falam de possibilidade, não de plano. A estrutura é simples: <b>may/might + verbo puro</b>, sem <i>to</i> e sem mudar com a pessoa: <i>she might come, they might come</i>. Entre os dois, a diferença é de grau e de registro: <b>may</b> sugere chance um pouco maior e soa levemente mais formal; <b>might</b> é o mais comum na conversa e sugere chance menor ou mais dúvida. Na prática, para o futuro, os dois são quase intercambiáveis: <i>It may rain</i> e <i>It might rain</i> dizem 'pode ser que chova'.</p><p>O erro clássico do brasileiro é montar 'talvez eu vá' como <i>Maybe I will go</i> para tudo, ou pior, <i>I will maybe go</i>. <b>Maybe</b> é advérbio e vai no início, mas o inglês natural põe a dúvida dentro do verbo: <i>I might go</i>. Outro erro é somar dúvida com certeza: <i>He might will come</i> é impossível, porque só cabe um auxiliar modal antes do verbo. Para negar, use <b>might not / may not</b>: <i>She might not come</i> (talvez ela não venha) — atenção, isso não é proibição. E para probabilidade alta, suba a escada: <i>might</i> (talvez), <i>probably will</i> (provavelmente), <i>will certainly</i> (certamente). Note a posição de <b>probably</b>: depois de will — <i>It will probably rain</i> — ou antes do verbo principal sem will: <i>It probably rains a lot there</i>.</p>",
examples:[["Take an umbrella. It might rain later.","Leve um guarda-chuva. Talvez chova mais tarde."],["She may not come to the party because of work.","Talvez ela não venha à festa por causa do trabalho."],["He will probably accept the job in São Paulo.","Ele provavelmente vai aceitar o emprego em São Paulo."],["We might move next year, but we aren't sure yet.","Talvez a gente se mude no ano que vem, mas ainda não temos certeza."]],
questions:[["Complete: 'I'm not sure. I ___ go to the beach tomorrow.'",["might","will to","am go"],0,"Dúvida sobre o futuro: might + verbo puro."],
["Qual frase está errada?",["She might not call tonight.","He may arrive late.","They might will help us."],2,"Não cabem dois modais: might will é impossível. Use might help."],
["'It will probably snow' significa:",["talvez neve, pouca chance","provavelmente vai nevar","é proibido nevar"],1,"Probably indica chance alta."],
["Para dizer 'talvez ela não venha', o certo é:",["She might not come.","She doesn't might come.","She might doesn't come."],0,"A negação de might é might not + verbo puro."]],
vocabUse:[["might","We might visit you in December.","Talvez a gente te visite em dezembro."],["may not","The shop may not open on Sunday.","Talvez a loja não abra no domingo."],["probably","Dinner will probably be ready at eight.","O jantar provavelmente fica pronto às oito."],["I'm not sure","I'm not sure if he might change his mind.","Não tenho certeza se ele pode mudar de ideia."]],
dialogue:[["Ava","Are you going to the festival on Saturday?","Você vai ao festival no sábado?"],["Ben","I might go, but it may rain all day.","Talvez eu vá, mas pode chover o dia todo."],["Ava","The weather app says it will probably be sunny in the afternoon.","O aplicativo do tempo diz que provavelmente fará sol à tarde."],["Ben","Then I might not stay home. Let's decide on Friday.","Então talvez eu não fique em casa. Vamos decidir na sexta."]]},
// U3 A4
{explain:"<p>Perguntar sobre planos exige escolher o futuro certo também na pergunta. Para plano já decidido, pergunte <b>What are you going to do...?</b> — a estrutura inverte o <i>be</i>: <i>Are you going to travel?</i> Para agenda, o continuous: <i>What are you doing this weekend?</i> é a pergunta mais comum da vida real e não pergunta o que você faz agora, e sim o que está marcado. Para previsão ou opinião sobre o futuro, <b>will</b>: <i>Do you think it will rain?</i> Repare que a dúvida entra com <i>Do you think</i> e o <i>will</i> fica na segunda parte, sem inverter de novo.</p><p>As respostas curtas seguem o auxiliar da pergunta: <i>Are you going to study? — Yes, I am / No, I'm not.</i> E <i>Will you help me? — Yes, I will.</i> O erro do brasileiro é responder com o verbo principal: <i>Yes, I go</i> para pergunta com will. Outro ponto: <b>When are you leaving?</b> pergunta data de partida já marcada; <b>When will you leave?</b> soa mais como cobrança ou decisão em aberto. Para convite e sugestão, use <b>Shall we...?</b> ou <b>Would you like to...?</b>, e para oferecer ajuda, <b>Shall I...?</b> ou <i>I'll...</i>. Feche com perguntas de acompanhamento que mantêm a conversa: <i>Where are you staying? How long are you going to stay? Who are you going with?</i> — note a preposição <b>with</b> no fim, normalíssima em inglês.</p>",
examples:[["What are you doing this weekend? — I'm visiting my parents.","O que você vai fazer neste fim de semana? — Vou visitar meus pais."],["Do you think prices will go down next year?","Você acha que os preços vão cair no ano que vem?"],["Are you going to apply for that job? — Yes, I am.","Você vai se candidatar àquele emprego? — Vou, sim."],["How long are you going to stay in Recife?","Quanto tempo você vai ficar em Recife?"]],
questions:[["Pergunta natural sobre planos do fim de semana:",["What do you do yesterday?","What are you doing this weekend?","What you will doing?"],1,"Present continuous pergunta compromisso/planos marcados."],
["'Will you help me tomorrow?' — resposta curta certa:",["Yes, I help.","Yes, I will.","Yes, I'm help."],1,"A resposta curta repete o auxiliar will."],
["Complete: 'Do you think it ___ be cold tomorrow?'",["will","does","is go"],0,"Depois de Do you think, previsão usa will."],
["'Who are you going with?' significa:",["Quem vai com você?","Para quem você vai?","Quem você está indo?"],0,"With no fim indica companhia: com quem."]],
vocabUse:[["What are you doing...?","What are you doing on Friday night?","O que você vai fazer na sexta à noite?"],["Do you think... will...?","Do you think she will pass the exam?","Você acha que ela vai passar na prova?"],["How long...?","How long are you going to stay there?","Quanto tempo você vai ficar lá?"],["Shall we...?","Shall we meet at the station at six?","Vamos nos encontrar na estação às seis?"]],
dialogue:[["Sara","What are you doing during your holidays in January?","O que você vai fazer nas férias em janeiro?"],["Tom","I'm going to visit my brother, and we're travelling to the mountains.","Vou visitar meu irmão, e vamos viajar para as montanhas."],["Sara","Nice! How long are you going to stay there?","Que legal! Quanto tempo você vai ficar lá?"],["Tom","About a week. Do you think it will be very cold?","Cerca de uma semana. Você acha que vai estar muito frio?"]]},
// U3 A5
{explain:"<p>Listening de previsão do tempo tem vocabulário próprio e previsível, o que ajuda: <b>forecast</b> (previsão), <b>sunny, cloudy, rainy, windy, storm</b> (tempestade), <b>degrees</b> (graus) e expressões como <b>later today</b> (mais tarde hoje) e <b>by the weekend</b> (até o fim de semana). O truque é ouvir a escada de certeza: <i>will</i> para o que o meteorologista afirma, <i>might/may</i> para o que é só possibilidade e <i>probably</i> no meio. Se você ouve <i>It might rain in the afternoon</i>, não cancele o passeio ainda; se ouve <i>It will rain all day</i>, cancele.</p><p>Preste atenção em três peças que mudam o sentido. <b>Clear up</b> significa o tempo abrir depois da chuva. <b>Drop</b> e <b>rise</b> falam de temperatura caindo e subindo: <i>Temperatures will drop to 15 degrees</i>. E <b>instead</b> (em vez disso) anuncia plano B: <i>We won't go to the beach; we'll watch a film instead</i>. O erro de compreensão do brasileiro é ouvir <i>won't</i> como <i>want</i>: <b>won't</b> é <i>will not</i> com som fechado, e <b>want</b> tem som de 'uânt'. Treine o ouvido com pares: <i>It won't rain</i> (não vai chover) contra <i>I want rain for the plants</i> (quero chuva). Ao ouvir planos, anote só três coisas: dia, lugar e forma do futuro usada — isso revela se é agenda, decisão ou dúvida.</p>",
examples:[["The forecast says it will be sunny tomorrow morning.","A previsão diz que fará sol amanhã de manhã."],["It might storm later, so take a jacket.","Talvez tenha tempestade mais tarde, então leve uma jaqueta."],["Temperatures will drop to twelve degrees tonight.","As temperaturas vão cair para doze graus esta noite."],["If it rains, we'll stay home instead.","Se chover, ficaremos em casa em vez disso."]],
questions:[["Você ouve: 'It might rain in the afternoon.' Isso quer dizer:",["vai chover com certeza à tarde","talvez chova à tarde","não vai chover à tarde"],1,"Might indica possibilidade, não certeza."],
["'The sky will clear up by noon' significa:",["o céu vai abrir até o meio-dia","vai chover até o meio-dia","o céu vai escurecer ao meio-dia"],0,"Clear up = o tempo abrir, limpar."],
["Qual frase usa won't corretamente?",["I won't go out if it storms.","I won't to go out.","Won't you want coffee?"],0,"Won't = will not + verbo puro."],
["'Temperatures will rise' quer dizer que a temperatura vai:",["cair","subir","ficar igual"],1,"Rise = subir; drop = cair."]],
vocabUse:[["forecast","According to the forecast, Saturday will be windy.","Segundo a previsão, sábado será ventoso."],["clear up","It will probably clear up after lunch.","Provavelmente o tempo abre depois do almoço."],["instead","The park is wet, so we'll play inside instead.","O parque está molhado, então vamos brincar dentro em vez disso."],["drop to","It might drop to ten degrees tonight.","Pode cair para dez graus esta noite."]],
dialogue:[["Ana","Did you hear the forecast for tomorrow?","Você ouviu a previsão para amanhã?"],["Nina","Yes. It will be cloudy in the morning and it might rain later.","Ouvi. Estará nublado de manhã e talvez chova mais tarde."],["Ana","Then our picnic might not happen. Shall we meet at my house instead?","Então nosso piquenique talvez não aconteça. Vamos nos encontrar na minha casa em vez disso?"],["Nina","Good plan. If it clears up, we'll go to the park after lunch.","Bom plano. Se o tempo abrir, vamos ao parque depois do almoço."]]},
// U3 A6
{explain:"<p>Artigo de previsões mistura fato, opinião e condição, e sua tarefa de leitura é separar os três. Fato vem no presente: <i>Cities are growing fast</i>. Previsão vem com <b>will</b> ou <b>be likely to</b> (provavelmente vai): <i>More people are likely to work from home</i>. Possibilidade vem com <b>may/might/could</b>: <i>Offices might become smaller</i>. Quando o autor escreve <i>experts say</i> ou <i>according to a study</i>, ele está emprestando autoridade — repare em quem diz, não só no que é dito.</p><p>A peça mais importante do texto é a condição: <b>if + presente, will + verbo</b>, a first conditional. <i>If prices fall, more families will buy homes</i>: a parte do <i>if</i> fica no presente mesmo falando do futuro — erro clássico do brasileiro é escrever <i>If prices will fall</i>, traduzindo 'se os preços caírem' palavra por palavra. Em inglês, o futuro mora só na consequência. Leia procurando conectores de tempo: <b>in the next ten years, by 2030, soon</b>. <b>By</b> + data significa 'até, no máximo': <i>By 2030, half of cars will be electric</i> não promete o ano exato, promete o limite. Para entender sem traduzir tudo, sublinhe só os verbos de futuro e pergunte de cada um: certeza, probabilidade ou condição? Você vai perceber que textos de previsão raramente afirmam tudo — eles dosam a certeza, e é isso que você deve imitar ao escrever.</p>",
examples:[["According to experts, cities will grow faster in the next ten years.","Segundo especialistas, as cidades vão crescer mais rápido nos próximos dez anos."],["More people are likely to work from home by 2030.","É provável que mais pessoas trabalhem de casa até 2030."],["If rents fall, young families will move to the centre.","Se os aluguéis caírem, famílias jovens vão se mudar para o centro."],["Offices might become smaller, but they won't disappear.","Os escritórios talvez fiquem menores, mas não vão desaparecer."]],
questions:[["Qual frase está correta?",["If prices will fall, we will buy a house.","If prices fall, we will buy a house.","If prices falls, we will buy a house."],1,"Depois de if, presente simples; will só na consequência."],
["'By 2030' significa:",["em 2030 exatamente","até 2030, no máximo","depois de 2030"],1,"By + data marca limite: até aquela data."],
["'Are likely to' indica:",["probabilidade alta","certeza absoluta","proibição"],0,"Be likely to = provavelmente vai acontecer."],
["Num artigo, 'experts say' serve para:",["mostrar quem afirma aquilo","negar a previsão","fazer uma pergunta"],0,"É atribuição: o autor mostra a fonte da afirmação."]],
vocabUse:[["according to","According to the study, summers will get hotter.","Segundo o estudo, os verões vão ficar mais quentes."],["be likely to","She is likely to get the job.","É provável que ela consiga o emprego."],["by + year","By 2030, I will have my own house.","Até 2030, terei minha própria casa."],["disappear","Small shops might disappear from this street.","Lojinhas talvez desapareçam desta rua."]],
dialogue:[["Ella","I read an article about life in 2040. It was interesting.","Li um artigo sobre a vida em 2040. Foi interessante."],["Lia","What did it say? Will we all work from home?","O que dizia? Vamos todos trabalhar de casa?"],["Ella","Experts say many people are likely to, but offices won't disappear.","Especialistas dizem que muita gente provavelmente vai, mas os escritórios não vão desaparecer."],["Lia","And if transport gets cheaper, more people will live outside the city.","E se o transporte ficar mais barato, mais gente vai morar fora da cidade."]]},
// U3 A7
{explain:"<p>Speaking sobre possibilidades de vida pede três movimentos: abrir a possibilidade, pesar os lados e fechar com uma condição. Para abrir, use <b>One day, I might...</b> ou <b>I'm thinking of + verbo-ing</b>: <i>I'm thinking of moving to Portugal</i> mostra ideia em avaliação, nem decisão nem sonho distante. Repare: depois de <i>thinking of</i>, o verbo ganha <b>-ing</b>, porque <i>of</i> é preposição e preposição pede -ing. O erro comum é <i>thinking to move</i>.</p><p>Para pesar, contraste com <b>on the one hand / on the other hand</b> (por um lado / por outro) e pese com <b>advantage/disadvantage</b>. Para fechar, a first conditional amarra: <i>If I save enough money, I'll take a year to travel</i>. Fale também do que você <b>won't</b> fazer: <i>I won't quit my job without another plan</i> soa maduro e decidido. Fluência aqui não é falar rápido: é usar pausas com <b>well, actually, to be honest</b> enquanto pensa, em vez de travar em silêncio. E responda ao parceiro reagindo antes de falar de si: <i>That sounds exciting! What will you do if...?</i> Perguntar com <i>What will you do if...?</i> é a pergunta de ouro desta unidade, porque obriga o outro a montar condição + consequência na hora.</p>",
examples:[["I'm thinking of studying abroad next year.","Estou pensando em estudar no exterior no ano que vem."],["On the one hand, the city is exciting; on the other hand, it's expensive.","Por um lado, a cidade é empolgante; por outro, é cara."],["If I save enough money, I'll travel for three months.","Se eu economizar dinheiro suficiente, vou viajar por três meses."],["I won't change jobs without a clear plan.","Não vou mudar de emprego sem um plano claro."]],
questions:[["Complete: 'I'm thinking ___ moving to a smaller city.'",["to","of","for move"],1,"Thinking of + verbo-ing."],
["Pergunta que pede condição + consequência:",["What will you do if it rains on your trip?","Where is your house?","Did you travel last year?"],0,"What will you do if...? monta a first conditional."],
["'I won't quit my job' expressa:",["uma dúvida","uma decisão firme de não fazer","um pedido"],1,"Won't aqui é recusa/decisão firme."],
["Para ganhar tempo falando, o natural é dizer:",["Well, to be honest...","Silence please","I don't English"],0,"Well / to be honest são pausas naturais de quem pensa falando."]],
vocabUse:[["thinking of + -ing","She is thinking of opening a small café.","Ela está pensando em abrir um cafézinho."],["on the other hand","The job pays well. On the other hand, it's far from home.","O emprego paga bem. Por outro lado, é longe de casa."],["enough","If we have enough time, we'll visit the museum.","Se tivermos tempo suficiente, visitaremos o museu."],["without","Don't sign without reading everything.","Não assine sem ler tudo."]],
dialogue:[["Eva","I'm thinking of changing my career next year.","Estou pensando em mudar de carreira no ano que vem."],["Nora","That sounds exciting! What will you do if the new job pays less?","Parece empolgante! O que você vai fazer se o novo emprego pagar menos?"],["Eva","Well, to be honest, I won't quit before I save some money.","Bem, pra ser sincera, não vou pedir demissão antes de economizar um pouco."],["Nora","Smart. If you plan well, you'll feel much safer.","Esperta. Se você planejar bem, vai se sentir bem mais segura."]]},
// U3 A8
{explain:"<p>E-mail de planos tem esqueleto fixo e você deve usá-lo: abertura (<i>Hi Ana, I hope you're well</i>), notícia principal, detalhes com futuros variados, condição e fechamento (<i>Let me know what you think. Best, Leo</i>). O segredo da nota alta é variar o futuro conforme o sentido, como você aprendeu: agenda com continuous (<i>I'm arriving on Friday at six</i>), decisão com going to (<i>We're going to rent a car</i>), promessa com will (<i>I'll bring the documents</i>) e condição com first conditional (<i>If the weather is good, we'll have lunch outside</i>).</p><p>Na first conditional escrita, cuide da pontuação: quando a parte do <i>if</i> vem primeiro, vírgula depois dela; quando vem depois, sem vírgula: <i>We'll stay longer if you have space</i>. Introduza também <b>unless</b>, que significa 'a menos que / se não': <i>Unless it rains, we'll walk to the beach</i> equivale a <i>If it doesn't rain...</i>. Depois de unless, verbo afirmativo, porque a negação já está dentro da palavra — erro típico: <i>Unless it doesn't rain</i>. E <b>as soon as</b> (assim que) também pede presente falando de futuro: <i>As soon as I arrive, I'll call you</i>, nunca <i>as soon as I will arrive</i>. Antes de enviar, revise três coisas: cada futuro combina com o tipo de decisão? Depois de if/unless/as soon as está presente? A vírgula está no lugar?</p>",
examples:[["I'm arriving on Friday at six, and I'll call you as soon as I land.","Chego na sexta às seis e te ligo assim que pousar."],["We're going to rent a car unless it's too expensive.","Vamos alugar um carro, a menos que seja caro demais."],["If you have space, we'll stay until Sunday.","Se você tiver espaço, ficaremos até domingo."],["Let me know what you think. Best wishes, Leo","Me diga o que você acha. Abraços, Leo"]],
questions:[["Complete: 'I'll text you as soon as I ___ home.'",["will get","get","gets"],1,"Depois de as soon as, presente simples para futuro."],
["'Unless it rains, we'll walk' significa:",["Se chover, vamos andar","Se não chover, vamos andar","Quando chover, vamos andar"],1,"Unless = if not: a menos que chova."],
["Qual pontuação está certa?",["If you come, I'll cook dinner.","If you come I'll, cook dinner.","If, you come I'll cook dinner."],0,"If no início pede vírgula antes da consequência."],
["Fechamento educado de e-mail:",["Bye bye forever","Let me know what you think. Best, Ana","Answer now"],1,"Let me know + Best é o fechamento padrão e educado."]],
vocabUse:[["as soon as","As soon as the class ends, I'll go home.","Assim que a aula acabar, vou para casa."],["unless","We won't go unless you come with us.","Não vamos, a menos que você venha conosco."],["let me know","Let me know if you need anything.","Me avise se precisar de algo."],["I hope you're well","Hi Tom, I hope you're well. I have some news.","Oi, Tom, espero que esteja bem. Tenho novidades."]],
dialogue:[["Iris","I'm writing to my cousin about our trip. Can you check it?","Estou escrevendo para minha prima sobre nossa viagem. Pode conferir?"],["Rita","Sure. Did you say when we're arriving?","Claro. Você disse quando chegamos?"],["Iris","Yes: 'We're arriving on Saturday, and we'll call as soon as we land.'","Disse: 'Chegamos no sábado e ligamos assim que pousarmos.'"],["Rita","Perfect. Add: 'Unless it rains, we'll have lunch in the garden.'","Perfeito. Acrescente: 'A menos que chova, almoçaremos no jardim.'"]]},
// U3 A9
{explain:"<p>Missão integrada: decidir uma mudança de verdade — de cidade, de emprego ou de curso — usando tudo da unidade numa conversa só. O roteiro mental é: apresente as opções (<i>I have two options</i>), diga o que já decidiu (<i>I'm going to visit both cities</i>), o que está na agenda (<i>I'm meeting a teacher on Thursday</i>), as possibilidades (<i>I might live with my cousin</i>) e as condições que decidem (<i>If the rent is under a thousand, I'll move in June. Unless I find a job there, I won't go</i>).</p><p>A peça que amarra a missão é justificar com condição, não com desejo solto. Em vez de <i>I want to move because it's nice</i>, diga <i>If I move, I'll be closer to my family, and as soon as I find work, I'll rent my own place</i>. Note também o futuro de consequência negativa com <b>won't</b> e o plano B com <b>instead</b>: <i>If it doesn't work out, I'll come back and study here instead</i>. <b>Work out</b> aqui significa 'dar certo'. O erro a evitar na missão é misturar os tempos na condição: <i>If I will move</i> derruba a frase inteira. Checklist final antes de falar: duas opções nomeadas, um going to, um continuous de agenda, um might, um if, um unless ou as soon as, e um plano B. Se todos aparecerem com sentido, a missão está cumprida.</p>",
examples:[["I have two options: stay here or move to Curitiba.","Tenho duas opções: ficar aqui ou me mudar para Curitiba."],["If the rent is fair, I'll move in June.","Se o aluguel for justo, me mudo em junho."],["Unless I find a job there, I won't go.","A menos que eu encontre emprego lá, não vou."],["If it doesn't work out, I'll come back and study here instead.","Se não der certo, volto e estudo aqui em vez disso."]],
questions:[["Qual frase apresenta plano B?",["I'll move in June.","If it doesn't work out, I'll study here instead.","I might move one day."],1,"Instead marca a alternativa caso o plano A falhe."],
["Complete: '___ I find a job there, I won't move.'",["Unless","If will","As soon"],0,"Unless = a menos que; verbo afirmativo depois."],
["'It worked out' significa:",["deu certo","deu errado","acabou o trabalho"],0,"Work out, neste contexto, é dar certo."],
["Qual conjunto cumpre a missão?",["Só will em todas as frases","going to, agenda, might e condição com if","Só passado simples"],1,"A missão pede variedade de futuros com sentido."]],
vocabUse:[["work out","I hope everything works out for you.","Espero que tudo dê certo para você."],["fair (preço)","The price is fair for this neighbourhood.","O preço é justo para este bairro."],["closer to","If I move, I'll be closer to my family.","Se eu me mudar, ficarei mais perto da minha família."],["my own place","As soon as I save money, I'll rent my own place.","Assim que economizar, alugarei meu próprio lugar."]],
dialogue:[["Noah","I've decided: I'm going to visit both cities next month.","Decidi: vou visitar as duas cidades no mês que vem."],["Liam","When are you leaving?","Quando você parte?"],["Noah","I'm meeting a teacher in Curitiba on Thursday. If the course is good, I'll move there.","Tenho reunião com um professor em Curitiba na quinta. Se o curso for bom, me mudo para lá."],["Liam","And unless you find a cheap room, you might stay with your cousin, right?","E a menos que ache um quarto barato, talvez fique com seu primo, né?"]]},
// U3 A10
{explain:"<p>Revisão decisiva: <b>zero conditional</b> e <b>first conditional</b> parecem iguais, mas falam de mundos diferentes. Zero é lei da natureza ou fato sempre verdadeiro: <b>if + presente, presente</b> — <i>If you heat ice, it melts</i> (se aquecer gelo, ele derrete: sempre). First é situação real e possível no futuro: <b>if + presente, will</b> — <i>If it rains tomorrow, we'll stay home</i> (amanhã, uma vez, pode ou não acontecer). O teste é perguntar: isso acontece sempre ou é uma ocasião futura? Sempre pede presente dos dois lados; ocasião futura pede will na consequência.</p><p>Também revise as trocas: <b>when</b> no lugar de if afirma que vai acontecer — <i>When I arrive, I'll call you</i> (tenho certeza que chego) contra <i>If I arrive early, I'll call you</i> (talvez chegue cedo). E <b>unless</b> continua valendo 'se não'. Erros que a avaliação caça: <i>If it will rain</i> (will depois de if), <i>If you heat ice, it will melts</i> (will + verbo com s) e zero conditional com will em fato científico. Feche a unidade com o mapa completo: decisão agora <i>will</i>, já decidido <i>going to</i>, agenda <i>continuous</i>, dúvida <i>might</i>, condição futura <i>if + presente/will</i>, fato sempre <i>if + presente/presente</i>. Quem domina esse mapa não traduz futuro: escolhe futuro.</p>",
examples:[["If you mix blue and yellow, you get green.","Se misturar azul e amarelo, você obtém verde. (sempre)"],["If we miss the bus, we'll take a taxi.","Se perdermos o ônibus, pegaremos um táxi. (ocasião futura)"],["When I get home, I'll make dinner.","Quando eu chegar em casa, farei o jantar. (certeza)"],["Plants die if they don't get water.","Plantas morrem se não recebem água. (fato geral)"]],
questions:[["'If you freeze water, it ___ ice.' (fato sempre verdadeiro)",["becomes","will becomes","become yesterday"],0,"Zero conditional: presente dos dois lados."],
["'If she calls tonight, I ___ her the news.'",["tell always","will tell","tells"],1,"Ocasião futura possível: first conditional com will."],
["Qual frase está errada?",["If it rains, we'll stay in.","If it will rain, we'll stay in.","Unless it rains, we'll go out."],1,"Nunca will logo depois de if."],
["'When I arrive, I'll call' difere de 'If I arrive early...' porque when indica:",["dúvida total","certeza de que vai acontecer","passado"],1,"When afirma; if deixa em aberto."]],
vocabUse:[["zero conditional","If you heat water to 100 degrees, it boils.","Se aquecer a água a 100 graus, ela ferve."],["first conditional","If I pass, I'll celebrate with my family.","Se eu passar, vou comemorar com minha família."],["miss the bus","If we miss the bus, we'll be late.","Se perdermos o ônibus, chegaremos atrasados."],["when (certeza)","When the film ends, we'll go for pizza.","Quando o filme acabar, vamos comer pizza."]],
dialogue:[["Kai","Quick test: if you don't water plants, what happens?","Teste rápido: se você não rega as plantas, o que acontece?"],["Max","They die. That's always true, so present and present.","Elas morrem. Isso é sempre verdade, então presente e presente."],["Kai","And if it rains tomorrow?","E se chover amanhã?"],["Max","We'll cancel the game. One future occasion, so will.","Cancelaremos o jogo. Uma ocasião futura, então will."]]},
],
[
// U4 A1
{explain:"<p>Opinião em inglês tem vocabulário de força, e usar a palavra certa evita soar agressivo ou vago. <b>Opinion</b> é opinião; <b>view</b> e <b>point of view</b> são ponto de vista; <b>argument</b> aqui não é briga — é o raciocínio que sustenta uma ideia, embora <i>have an argument</i> possa ser discutir. <b>Agree</b> e <b>disagree</b> são verbos: <i>I agree with you</i>, nunca <i>I am agree</i>, erro clássico de quem traduz 'estou de acordo'. A preposição é <b>with</b> para pessoa e <b>about/on</b> para tema: <i>agree with Ana about the plan</i>.</p><p>Separe também <b>fact</b> (fato comprovável) de <b>opinion</b> (julgamento): <i>The city has two million people</i> é fato; <i>The city is too crowded</i> é opinião, e o <b>too</b> entrega o julgamento. Para graduar: <b>strongly agree</b> (concordo totalmente), <b>partly agree</b> (em parte), <b>totally disagree</b>. Palavras de debate que você vai ouvir: <b>issue</b> (questão/tema polêmico), <b>advantage/disadvantage</b>, <b>benefit</b> (benefício), <b>drawback</b> (desvantagem, mais formal) e <b>solution</b>. E guarde <b>discuss</b>: discute-se algo diretamente, sem <i>about</i> — <i>discuss the problem</i>, não <i>discuss about the problem</i>. Com esse mapa, você já diz: <i>In my opinion, traffic is the main issue, but I partly agree that buses are improving.</i></p>",
examples:[["In my opinion, public transport is the main issue in this city.","Na minha opinião, o transporte público é a principal questão desta cidade."],["I agree with you about the price, but not about the quality.","Concordo com você sobre o preço, mas não sobre a qualidade."],["That's a fact, not an opinion: the shop opens at nine.","Isso é fato, não opinião: a loja abre às nove."],["We need to discuss the advantages and disadvantages first.","Precisamos discutir as vantagens e desvantagens primeiro."]],
questions:[["Qual frase está correta?",["I agree with you.","I am agree with you.","I agree you with."],0,"Agree é verbo: I agree, sem am."],
["'Discuss the problem' está certo porque discuss:",["pede about depois","não usa about; vai direto ao objeto","é substantivo"],1,"Discuss + objeto direto, sem about."],
["Qual é opinião, não fato?",["The film lasts two hours.","The cinema has 200 seats.","The film is too long and boring."],2,"Too long and boring é julgamento pessoal."],
["'Drawback' significa:",["benefício","desvantagem","solução"],1,"Drawback é desvantagem, em registro mais formal."]],
vocabUse:[["point of view","From my point of view, cycling is safer here.","Do meu ponto de vista, pedalar é mais seguro aqui."],["issue","Housing is a serious issue for young people.","Moradia é uma questão séria para os jovens."],["partly agree","I partly agree: phones help, but they also distract.","Concordo em parte: celulares ajudam, mas também distraem."],["benefit","One benefit of buses is less traffic.","Um benefício dos ônibus é menos trânsito."]],
dialogue:[["Sam","What's your opinion about working from home?","Qual é sua opinião sobre trabalhar de casa?"],["Alex","In my opinion, it's a benefit for families, but I partly agree it can be lonely.","Na minha opinião, é um benefício para as famílias, mas concordo em parte que pode ser solitário."],["Sam","I agree with you about that. The main issue is discipline.","Concordo com você nisso. A questão principal é disciplina."],["Alex","Let's discuss the advantages and disadvantages for our team.","Vamos discutir as vantagens e desvantagens para nossa equipe."]]},
// U4 A2
{explain:"<p>Opinião sem razão soa teimosia; com razão, vira argumento. As frases de posição (<b>stance phrases</b>) abrem: <b>I think...</b> (neutro, o mais usado), <b>In my opinion...</b> (um pouco mais formal), <b>As far as I know...</b> (pelo que eu sei — protege você quando não tem certeza do fato), <b>It seems to me that...</b> (parece-me que). Depois vem a razão com <b>because + frase completa</b>: <i>I think buses are better because they carry more people</i>. Note que because pede sujeito e verbo depois dele.</p><p>Para consequência, inverta a direção: <b>so</b> e <b>that's why</b> apontam para o resultado — <i>The rent is high, so many students share flats. That's why I live with friends</i>. O erro do brasileiro é usar <i>because</i> onde cabe <i>so</i>, traduzindo 'por isso' como because. Teste: because responde 'por quê?' e vem antes da causa; so/that's why responde 'e então?' e vem antes do resultado. Outro cuidado: começar frase escrita com <i>Because...</i> solto é fragmento; na fala até passa, na escrita junte as duas partes. E <b>as far as I know</b> não é opinião, é limite de conhecimento: use quando o fato pode estar desatualizado — <i>As far as I know, the museum is free on Sundays</i>. Estrutura completa: posição + razão + resultado. <i>I think the library should open later because students study at night, so more people would use it.</i></p>",
examples:[["I think the park needs more lights because people walk there at night.","Acho que o parque precisa de mais luzes porque as pessoas andam lá à noite."],["The course is online, so students from small towns can join.","O curso é online, então alunos de cidades pequenas podem participar."],["As far as I know, the museum is free on Sundays.","Pelo que eu sei, o museu é gratuito aos domingos."],["Traffic is terrible here. That's why I cycle to work.","O trânsito é terrível aqui. É por isso que vou de bicicleta ao trabalho."]],
questions:[["Complete: 'I like this neighbourhood ___ it's quiet and safe.'",["because","so","that's why"],0,"Because introduz a causa: por que você gosta."],
["'It was raining, ___ we stayed home.'",["because","as far as","so"],2,"So introduz o resultado/consequência."],
["'As far as I know' serve para:",["afirmar certeza absoluta","mostrar limite do que você sabe","discordar com raiva"],1,"Protege quando o fato pode estar desatualizado."],
["Qual frase está completa e correta?",["Because students study at night.","I think it should open later because students study at night.","Because of students study at night, I think."],1,"Because precisa de frase principal junto."]],
vocabUse:[["I think... because...","I think uniforms are good because everyone looks equal.","Acho uniformes bons porque todos parecem iguais."],["that's why","She loves animals. That's why she became a vet.","Ela ama animais. É por isso que virou veterinária."],["as far as I know","As far as I know, he still lives in Bahia.","Pelo que eu sei, ele ainda mora na Bahia."],["it seems to me","It seems to me that prices are rising too fast.","Parece-me que os preços estão subindo rápido demais."]],
dialogue:[["Jordan","I think our school should start later.","Acho que nossa escola deveria começar mais tarde."],["Ravi","Why do you think that?","Por que você acha isso?"],["Jordan","Because teenagers sleep late, so they arrive tired every morning.","Porque adolescentes dormem tarde, então chegam cansados toda manhã."],["Ravi","That makes sense. That's why the first class is always quiet.","Faz sentido. É por isso que a primeira aula é sempre silenciosa."]]},
// U4 A3
{explain:"<p>Contraste tem duas ferramentas com gramáticas opostas, e confundi-las é o erro que a prova caça. <b>However</b> (no entanto) liga duas frases completas e pede pontuação forte: ponto ou ponto e vírgula antes, vírgula depois — <i>The job pays well. However, it's far from home.</i> Escrever <i>The job pays well, however it's far</i> com uma vírgula só é o erro de pontuação clássico, porque however não é conjunção como <i>but</i>. <b>Although</b> (embora) faz o contrário: entra na mesma frase, grudado na ideia que ele enfraquece — <i>Although the job pays well, it's far from home</i> — e dispensa o but: <i>Although it rained, but we went</i> tem contraste dobrado e está errado.</p><p>Some <b>on the other hand</b> para o segundo lado de um tema, e <b>despite / in spite of</b> seguidos de substantivo ou -ing: <i>Despite the rain, we went out</i> — nunca <i>despite it rained</i>, porque despite não aceita frase completa; quem aceita é although. O mapa fica: ideia completa + however + ideia completa; although + ideia completa, ideia principal; despite + substantivo/-ing. Na fala, <i>but</i> resolve quase tudo; however e although são a sua roupa formal para escrita e debate. Escolha pela estrutura que vem depois, não pela tradução: se depois vem frase inteira com verbo, although ou however; se vem só um nome, despite.</p>",
examples:[["The flat is small. However, it's near my work.","O apartamento é pequeno. No entanto, é perto do meu trabalho."],["Although the flat is small, it's near my work.","Embora o apartamento seja pequeno, é perto do meu trabalho."],["Despite the rain, the match continued.","Apesar da chuva, a partida continuou."],["Online classes are flexible. On the other hand, students miss their friends.","Aulas online são flexíveis. Por outro lado, os alunos sentem falta dos amigos."]],
questions:[["Qual pontuação está correta?",["It's cheap, however it's far.","It's cheap. However, it's far.","It's cheap however, it's far."],1,"However entre frases pede ponto antes e vírgula depois."],
["Complete: '___ he was tired, he finished the report.'",["Despite","Although","However"],1,"Although + frase completa na mesma sentença."],
["Qual frase está errada?",["Despite the noise, I slept well.","Although it was noisy, I slept well.","Despite it was noisy, I slept well."],2,"Despite não aceita frase completa; use although."],
["'Although it rained, but we went out' está errado porque:",["tem contraste dobrado: although já dispensa but","falta vírgula","rained está no passado"],0,"Although e but juntos duplicam o contraste."]],
vocabUse:[["however","He is rich. However, he isn't happy.","Ele é rico. No entanto, não é feliz."],["although","Although she studied a lot, the exam was hard.","Embora ela tenha estudado muito, a prova foi difícil."],["despite + noun","Despite the traffic, we arrived on time.","Apesar do trânsito, chegamos na hora."],["on the other hand","Cars are comfortable. On the other hand, they pollute.","Carros são confortáveis. Por outro lado, poluem."]],
dialogue:[["Maya","Although online shopping is easy, I miss going to real shops.","Embora comprar online seja fácil, sinto falta de ir a lojas de verdade."],["Leo","I understand. However, online prices are usually lower.","Entendo. No entanto, os preços online geralmente são mais baixos."],["Maya","True. Despite the delivery fee, it still saves money.","Verdade. Apesar da taxa de entrega, ainda economiza."],["Leo","On the other hand, small local shops need our support.","Por outro lado, lojinhas locais precisam do nosso apoio."]]},
// U4 A4
{explain:"<p>Discordar sem brigar é técnica, não só educação: reconheça, suavize, apresente. Primeiro reconheça o outro: <b>I see your point</b> (entendo seu ponto), <b>That's true, but...</b>, <b>You may be right, however...</b>. Depois suavize com <b>I'm not sure I agree</b> em vez do seco <i>I disagree</i>, ou <b>I see it differently</b>. Só então apresente sua razão com because. A ordem importa: quem começa com <i>No, you're wrong</i> fecha a conversa; quem começa reconhecendo mantém a porta aberta para ser ouvido.</p><p>Para concordar, varie a força: <b>Exactly!</b> e <b>Absolutely</b> para concordância total, <b>I agree up to a point</b> para parcial — e complete dizendo até onde: <i>I agree up to a point, but the price is still high</i>. Concordar com frase negativa pede cuidado: <i>I don't like it. — Neither do I</i> (eu também não), enquanto <i>So do I</i> serve para afirmativa: <i>I love it. — So do I</i>. O erro do brasileiro é responder <i>Me too</i> para tudo; funciona na conversa informal, mas <i>neither do I</i> é o que a avaliação espera. Feche discussões com ponte: <b>Can we agree that...?</b> ou <b>Let's look at it this way</b>. E lembre: <i>Actually</i> corrige informação com delicadeza — <i>Actually, the shop closes at eight</i> — não significa 'atualmente', que é <i>currently</i>.</p>",
examples:[["I see your point, but I think the price is still too high.","Entendo seu ponto, mas acho o preço ainda alto demais."],["I don't enjoy horror films. — Neither do I.","Não gosto de filmes de terror. — Eu também não."],["You may be right; however, we need more information.","Você pode estar certo; no entanto, precisamos de mais informações."],["Actually, the meeting starts at ten, not nine.","Na verdade, a reunião começa às dez, não às nove."]],
questions:[["Discordância educada é:",["No, you're completely wrong.","I see your point, but I see it differently.","Stop talking."],1,"Reconhecer antes de discordar mantém a conversa aberta."],
["'I don't like coffee.' Resposta 'eu também não':",["Neither do I.","So do I.","Me neither do."],0,"Com frase negativa, neither do I."],
["'Actually' significa:",["atualmente","infelizmente","na verdade"],2,"Actually = na verdade. Atualmente é currently."],
["'I agree up to a point' quer dizer:",["concordo totalmente","concordo em parte","discordo totalmente"],1,"Up to a point marca concordância parcial."]],
vocabUse:[["I see your point","I see your point, but buses are still slow here.","Entendo seu ponto, mas os ônibus ainda são lentos aqui."],["neither do I","I can't swim well. — Neither can I.","Não sei nadar bem. — Eu também não."],["up to a point","I agree up to a point; safety matters more.","Concordo em parte; segurança importa mais."],["actually","Actually, she lives in Salvador now.","Na verdade, ela mora em Salvador agora."]],
dialogue:[["Mia","I think children should have phones at school.","Acho que crianças deveriam ter celulares na escola."],["Ben","I see your point, but I'm not sure I agree. They distract a lot.","Entendo seu ponto, mas não sei se concordo. Eles distraem muito."],["Mia","That's true up to a point. However, parents need to contact them.","Isso é verdade em parte. No entanto, os pais precisam falar com elas."],["Ben","Can we agree that phones should stay in bags during class?","Podemos concordar que os celulares devem ficar nas mochilas durante a aula?"]]},
// U4 A5
{explain:"<p>Listening de debate curto tem sinais sonoros de posição: quem fala anuncia o lado com <b>I think, in my opinion</b>, concede com <b>that's true, but</b> e ataca com <b>however</b>. Sua tarefa não é entender cada palavra: é montar o mapa de quem defende o quê e com qual razão. Ouça primeiro os stance phrases e os linkers; o resto é detalhe que preenche o mapa. Se ouvir <i>on the other hand</i>, prepare-se: vem o lado oposto, muitas vezes da mesma pessoa pesando os dois lados.</p><p>Preste atenção em <b>because of</b> e <b>due to</b>, que introduzem causa com substantivo, sem verbo: <i>The match was cancelled because of the rain</i> e, mais formal, <i>due to the rain</i>. O erro de compreensão é esperar uma frase completa depois deles; não vem. Compare: <i>because it rained</i> (frase) contra <i>because of the rain</i> (nome). No debate, causas curtas assim aparecem muito: <i>because of traffic, due to high prices</i>. Outro sinal: <b>the main reason is...</b> anuncia o argumento central — anote esse. E quando alguém diz <b>for example</b>, vem prova, não opinião nova. Estratégia de prova: primeira escuta para o mapa (quem × posição), segunda para as razões (because/because of), terceira só para conferir um detalhe que faltou.</p>",
examples:[["The game was cancelled because of the heavy rain.","O jogo foi cancelado por causa da chuva forte."],["Due to high prices, fewer people are travelling.","Devido aos preços altos, menos pessoas estão viajando."],["The main reason is cost. For example, tickets doubled this year.","A razão principal é o custo. Por exemplo, as passagens dobraram este ano."],["That's true, but on the other hand, buses are getting faster.","Isso é verdade, mas, por outro lado, os ônibus estão ficando mais rápidos."]],
questions:[["Depois de because of vem:",["substantivo, sem verbo","frase completa com verbo","will + verbo"],0,"Because of + nome: because of the rain."],
["'Due to' é mais comum em:",["conversa bem informal","texto formal e notícias","perguntas"],1,"Due to tem registro mais formal que because of."],
["Ao ouvir 'the main reason is', você deve:",["ignorar o resto","anotar: vem o argumento central","esperar um exemplo"],1,"Anuncia a razão principal de quem fala."],
["Qual frase está correta?",["Because of it rained, we stayed in.","Due to it rained, we stayed in.","Because it rained, we stayed in."],2,"Because + frase; because of/due to + nome."]],
vocabUse:[["because of","We were late because of the traffic.","Chegamos atrasados por causa do trânsito."],["due to","The flight was delayed due to fog.","O voo atrasou devido à neblina."],["the main reason","The main reason I moved was my job.","A razão principal da minha mudança foi meu emprego."],["for example","Many sports are cheap, for example running.","Muitos esportes são baratos, por exemplo corrida."]],
dialogue:[["Ava","In my opinion, the city centre should close to cars.","Na minha opinião, o centro da cidade deveria fechar para carros."],["Tom","I see your point, but shops might lose customers because of that.","Entendo seu ponto, mas as lojas podem perder clientes por causa disso."],["Ava","That's true. However, due to pollution, the air is getting worse.","É verdade. No entanto, devido à poluição, o ar está piorando."],["Tom","The main reason I worry is buses: they are still too slow.","A razão principal da minha preocupação são os ônibus: ainda são lentos demais."]]},
// U4 A6
{explain:"<p>Texto de opinião bem escrito segue uma arquitetura que você pode enxergar: tese no primeiro parágrafo (<i>In my opinion, schools should teach cooking</i>), razões com exemplos no meio, concessão ao outro lado (<i>Although it takes time, ...</i>) e conclusão que retoma a tese com outras palavras (<i>For these reasons, ...</i>). Ler procurando essa arquitetura é mais rápido que traduzir linha a linha: sublinhe a tese, numere as razões e marque onde o autor concede algo ao adversário — é ali que ele parece justo e ganha confiança.</p><p>Nesta aula entra uma peça nova: <b>gerund como sujeito</b>, o verbo com -ing abrindo a frase como se fosse um nome: <i>Cooking at home saves money</i>, <i>Reading every day improves your English</i>. O brasileiro tende a abrir com infinitivo traduzido — <i>To cook at home saves money</i> até existe, mas soa formal e antigo; o inglês cotidiano prefere o -ing. Note que o verbo depois concorda no singular: <i>Swimming is good for you</i>, não <i>are</i>. O gerúndio também aparece depois de preposição e em expressões como <i>the advantage of living here</i>. Ao ler, quando uma frase começar com -ing, traduza como 'o ato de...': <i>Living in a small town has advantages</i> = morar numa cidade pequena tem vantagens. Essa leitura destrava parágrafos inteiros de opinião.</p>",
examples:[["Cooking at home saves money and is healthier.","Cozinhar em casa economiza dinheiro e é mais saudável."],["Although it takes time, learning an instrument is worth it.","Embora leve tempo, aprender um instrumento vale a pena."],["For these reasons, schools should teach basic cooking.","Por essas razões, as escolas deveriam ensinar culinária básica."],["Reading every day improves your vocabulary.","Ler todos os dias melhora seu vocabulário."]],
questions:[["Complete: '___ in a big city has advantages and disadvantages.'",["Living","Live","Lives"],0,"Gerúndio como sujeito: Living..."],
["'Swimming is good for you' usa is porque o sujeito com -ing é tratado como:",["plural","singular","passado"],1,"Gerúndio-sujeito concorda no singular."],
["Num texto de opinião, 'Although...' no meio geralmente:",["apresenta a tese","conclui o texto","concede um ponto ao outro lado"],2,"É a concessão que mostra equilíbrio."],
["'For these reasons' serve para:",["abrir o texto","introduzir a conclusão","dar um exemplo"],1,"Retoma as razões e fecha o argumento."]],
vocabUse:[["gerund as subject","Walking to work keeps me fit.","Ir a pé ao trabalho me mantém em forma."],["worth it","Studying English is hard, but it's worth it.","Estudar inglês é difícil, mas vale a pena."],["for these reasons","For these reasons, I support the new park.","Por essas razões, apoio o novo parque."],["the advantage of + -ing","The advantage of living here is the quiet streets.","A vantagem de morar aqui são as ruas tranquilas."]],
dialogue:[["Sara","I read an opinion text about school uniforms.","Li um texto de opinião sobre uniformes escolares."],["Nina","What was the writer's main point?","Qual era o ponto principal do autor?"],["Sara","Wearing uniforms saves money, although some students hate them.","Usar uniforme economiza dinheiro, embora alguns alunos odeiem."],["Nina","For these reasons, many parents support the idea, I guess.","Por essas razões, muitos pais apoiam a ideia, imagino."]]},
// U4 A7
{explain:"<p>Defender um ponto de vista falando é montar, em voz alta, a mesma arquitetura do texto: tese clara em uma frase, duas razões com <b>firstly / secondly</b> ou <b>one reason is... another reason is...</b>, um exemplo com <b>for example</b>, uma concessão curta e fechamento com <b>so, in my opinion...</b> retomando a tese. Quem improvisa sem esse esqueleto repete a mesma ideia com palavras diferentes; quem usa o esqueleto soa organizado mesmo com vocabulário simples.</p><p>Use o gerúndio como sujeito para abrir razões com força: <i>Living near work saves time. Cycling reduces pollution.</i> E defenda-se de interrupções com educação: <b>Let me finish, please</b> e <b>As I was saying...</b> (como eu estava dizendo). Para responder a uma objeção, a fórmula é concessão + volta: <i>That's true, but the main reason is...</i>. Evite o erro de encher a fala de <i>I think</i> em toda frase: diga uma vez na tese e depois afirme as razões diretamente, porque razão afirmada soa mais forte que razão com 'eu acho' repetido. Treine com relógio: um minuto, tese + duas razões + exemplo + fechamento. Se sobrar tempo, acrescente a concessão; se faltar, corte o exemplo, nunca a tese.</p>",
examples:[["Firstly, living near work saves time. Secondly, it saves money.","Primeiramente, morar perto do trabalho economiza tempo. Em segundo lugar, economiza dinheiro."],["One reason is safety; another reason is cost.","Uma razão é segurança; outra razão é custo."],["That's true, but the main reason is health.","Isso é verdade, mas a razão principal é a saúde."],["Let me finish, please. As I was saying, cycling reduces pollution.","Deixe-me terminar, por favor. Como eu estava dizendo, pedalar reduz a poluição."]],
questions:[["Ordem forte para defender um ponto:",["tese, razões, exemplo, fechamento","exemplo, tese, razão","só repetir I think"],0,"Tese primeiro organiza tudo que vem depois."],
["'As I was saying...' serve para:",["mudar de assunto","retomar sua fala após interrupção","pedir desculpas"],1,"Retoma o fio depois de ser interrompido."],
["Complete: '___ near the beach is wonderful, but expensive.'",["Live","Living","Lived"],1,"Gerúndio como sujeito abre a razão."],
["Repetir 'I think' em toda frase:",["fortalece o argumento","é obrigatório","enfraquece; afirme as razões diretamente"],2,"Diga na tese e afirme as razões."]],
vocabUse:[["firstly / secondly","Firstly, it's cheaper. Secondly, it's faster.","Primeiramente, é mais barato. Em segundo lugar, é mais rápido."],["another reason is","Another reason is that children need space to play.","Outra razão é que crianças precisam de espaço para brincar."],["let me finish","Let me finish, and then I'll answer your question.","Deixe-me terminar, e então respondo sua pergunta."],["in short","In short, I support building the new library.","Em resumo, apoio a construção da nova biblioteca."]],
dialogue:[["Ella","I believe our town needs a new library.","Acredito que nossa cidade precisa de uma nova biblioteca."],["Kai","Why? Everyone has a phone now.","Por quê? Todo mundo tem celular agora."],["Ella","Firstly, studying in a quiet place helps students. Secondly, not everyone has internet at home.","Primeiramente, estudar num lugar silencioso ajuda os alunos. Em segundo lugar, nem todo mundo tem internet em casa."],["Kai","That's true. I see your point now.","É verdade. Agora entendo seu ponto."]]},
// U4 A8
{explain:"<p>Parágrafo de opinião é uma unidade com começo, meio e fim, não um monte de frases. Comece com a <b>topic sentence</b>, a frase-tese: <i>In my opinion, teenagers should have part-time jobs</i>. Desenvolva com dois ou três apoios ligados por <b>firstly, also, for example, however</b> e feche retomando a tese sem repetir as mesmas palavras: <i>For these reasons, a small job can teach teenagers a lot</i>. Cada linker tem emprego fixo: <b>also</b> soma, <b>for example</b> prova, <b>however</b> contrasta, <b>as a result</b> conclui consequência.</p><p>Cuide dos três erros que mais tiram nota. Primeiro, however com vírgula só: escreva ponto antes e vírgula depois. Segundo, although com but na mesma frase: escolha um. Terceiro, because of seguido de frase: <i>because of teenagers need money</i> está errado; ou <i>because teenagers need money</i> ou <i>because of the cost of living</i>. Some o gerúndio-sujeito para variar o início das frases e fugir do <i>I think</i> repetido: <i>Working a few hours a week teaches responsibility</i>. Antes de entregar, leia só as primeiras palavras de cada frase: se forem todas <i>I</i>, varie; se houver linker em cada frase, corte metade — linker demais também soa artificial. Bom parágrafo respira: tese, apoio, exemplo, contraste curto, fechamento.</p>",
examples:[["In my opinion, teenagers should have part-time jobs.","Na minha opinião, adolescentes deveriam ter empregos de meio período."],["Working a few hours a week teaches responsibility.","Trabalhar algumas horas por semana ensina responsabilidade."],["However, school must always come first.","No entanto, a escola deve vir sempre em primeiro lugar."],["As a result, they learn to manage their own money.","Como resultado, eles aprendem a administrar o próprio dinheiro."]],
questions:[["A topic sentence é:",["a frase-tese que abre o parágrafo","o exemplo final","uma pergunta"],0,"Ela anuncia a posição que o parágrafo defende."],
["Qual frase está errada?",["Because of the cost, many students work.","Because students need money, many work.","Because of students need money, many work."],2,"Because of pede substantivo, não frase."],
["'As a result' introduz:",["contraste","consequência","exemplo"],1,"Marca o resultado do que foi dito."],
["Começar todas as frases com I think:",["é o ideal","deve ser variado, ex. com gerúndio-sujeito","é proibido por lei"],1,"Variar inícios melhora o texto."]],
vocabUse:[["topic sentence","In my opinion, homework should be shorter.","Na minha opinião, a lição de casa deveria ser mais curta."],["also","It saves money. Also, it gives students experience.","Economiza dinheiro. Além disso, dá experiência aos alunos."],["as a result","He practised daily. As a result, he passed easily.","Ele praticou todos os dias. Como resultado, passou com facilidade."],["come first","Health should come first, before money.","A saúde deve vir primeiro, antes do dinheiro."]],
dialogue:[["Lia","How do I start my opinion paragraph?","Como começo meu parágrafo de opinião?"],["Eva","With your thesis: 'In my opinion, homework should be shorter.'","Com sua tese: 'Na minha opinião, a lição deveria ser mais curta.'"],["Lia","Then reasons with firstly and for example, right?","Depois razões com firstly e for example, né?"],["Eva","Exactly. And close with 'For these reasons...' without repeating everything.","Exatamente. E feche com 'Por essas razões...' sem repetir tudo."]]},
// U4 A9
{explain:"<p>Missão: discussão completa sobre cidade ou tecnologia, do cumprimento à conclusão, usando o kit inteiro da unidade. Abra pedindo opinião — <b>What do you think about...?</b> —, apresente a sua com stance phrase e razão, ouça e reconheça (<i>I see your point</i>), contraste com however ou although, traga causa com because of, um gerúndio-sujeito para variar e feche buscando acordo parcial: <b>So we agree that..., but we disagree about...</b>. Essa frase final é a marca de discussão madura: nem vitória total, nem empate vazio.</p><p>Prepare argumentos dos dois lados antes de falar, porque quem só prepara o próprio lado trava na primeira objeção. Para tecnologia, pese <i>connecting people</i> contra <i>spending too much time on screens</i>; para cidade, <i>living near everything</i> contra <i>paying high rent because of the location</i>. Note como o gerúndio-sujeito e o because of aparecem naturalmente nesses blocos prontos. Durante a conversa, sinalize as viradas para o ouvinte não se perder: <i>On the other hand..., The main reason is..., For example...</i>. Erros que derrubam a missão: <i>I am agree</i>, <i>discuss about</i>, however com vírgula só na escrita e discordar sem reconhecer. Checklist: pergunta de abertura, tese com razão, reconhecimento, contraste, causa com because of, exemplo e fechamento de acordo parcial.</p>",
examples:[["What do you think about living in a big city?","O que você acha de morar numa cidade grande?"],["Spending too much time on screens can hurt your sleep.","Passar tempo demais nas telas pode prejudicar seu sono."],["We agree that technology helps, but we disagree about phones in class.","Concordamos que a tecnologia ajuda, mas discordamos sobre celulares na aula."],["Rent is high because of the location, although transport is excellent.","O aluguel é alto por causa da localização, embora o transporte seja excelente."]],
questions:[["Fechamento maduro de discussão:",["I win, you lose.","So we agree that it helps, but we disagree about the price.","Whatever."],1,"Acordo parcial mostra onde há consenso e onde não há."],
["Qual frase está correta?",["I am agree about technology.","Let's discuss about technology.","Let's discuss technology."],2,"Discuss sem about; agree sem am."],
["Preparar os dois lados serve para:",["falar mais alto","responder a objeções sem travar","evitar ouvir o outro"],1,"Quem prevê a objeção responde com calma."],
["Complete: '___ people online is easy, but real friendship needs time.'",["Connect","Connecting","Connects"],1,"Gerúndio como sujeito."]],
vocabUse:[["What do you think about...?","What do you think about electric cars?","O que você acha de carros elétricos?"],["we agree that...","We agree that parks are important for the city.","Concordamos que parques são importantes para a cidade."],["spending time on","Spending time on social media can be addictive.","Passar tempo nas redes sociais pode viciar."],["because of the location","This flat is expensive because of the location.","Este apartamento é caro por causa da localização."]],
dialogue:[["Max","What do you think about banning cars from the centre?","O que você acha de proibir carros no centro?"],["Nora","In my opinion, it's a good idea because the air would be cleaner.","Na minha opinião, é uma boa ideia porque o ar ficaria mais limpo."],["Max","I see your point. However, shops might lose customers because of the change.","Entendo seu ponto. No entanto, as lojas podem perder clientes por causa da mudança."],["Nora","True. So we agree about cleaner air, but we disagree about the shops.","Verdade. Então concordamos sobre ar mais limpo, mas discordamos sobre as lojas."]]},
// U4 A10
{explain:"<p>Revisão final da unidade: organize os linkers por função, não por tradução. <b>Soma:</b> also, in addition, moreover. <b>Contraste:</b> but (neutro), however (formal, entre frases), although (embora, mesma frase), on the other hand (outro lado), despite + nome. <b>Causa:</b> because + frase, because of/due to + nome. <b>Resultado:</b> so, that's why, as a result. <b>Exemplo:</b> for example, for instance. <b>Conclusão:</b> in short, for these reasons, in conclusion. Quem escolhe linker pela função não traduz 'mas' cinco vezes na mesma redação.</p><p>Revise também as stance phrases por força: <b>I'm sure that</b> (certeza), <b>I strongly believe</b> (convicção), <b>I think</b> (opinião comum), <b>It seems to me</b> (impressão), <b>As far as I know</b> (limite de conhecimento). E os três erros-assinatura do brasileiro nesta unidade: <i>I am agree</i> (agree é verbo), <i>discuss about</i> (discuss vai direto) e however com vírgula só. Some o gerúndio-sujeito — <i>Learning English takes time, but it opens doors</i> — e você tem o kit completo para opinar, discordar com educação e escrever um parágrafo que se sustenta. Teste final: pegue qualquer tema, monte tese, duas razões, um contraste e uma conclusão em voz alta, sem olhar. Se sair, a unidade é sua.</p>",
examples:[["In addition, cycling is cheap and healthy.","Além disso, pedalar é barato e saudável."],["Learning English takes time, but it opens doors.","Aprender inglês leva tempo, mas abre portas."],["In conclusion, the benefits are bigger than the problems.","Em conclusão, os benefícios são maiores que os problemas."],["I strongly believe that every child should learn to swim.","Acredito firmemente que toda criança deveria aprender a nadar."]],
questions:[["Qual linker soma ideia?",["however","in addition","although"],1,"In addition soma; however/although contrastam."],
["Qual frase está correta?",["I am agree with the plan.","We discussed about the plan.","I agree with the plan."],2,"Agree é verbo, sem am; discuss sem about."],
["'As far as I know' expressa:",["certeza total","limite do conhecimento","ordem"],1,"É a stance mais cautelosa do kit."],
["Complete: '___ a new language takes patience.'",["Learn","Learning","Learns"],1,"Gerúndio como sujeito."]],
vocabUse:[["in addition","In addition, the course is free for students.","Além disso, o curso é gratuito para alunos."],["in conclusion","In conclusion, I support the idea.","Em conclusão, apoio a ideia."],["strongly believe","I strongly believe in public education.","Acredito firmemente na educação pública."],["opens doors","Speaking English opens doors at work.","Falar inglês abre portas no trabalho."]],
dialogue:[["Sam","Quick review: how do you add an idea formally?","Revisão rápida: como você soma uma ideia formalmente?"],["Ravi","With in addition or moreover. And however contrasts between sentences.","Com in addition ou moreover. E however contrasta entre frases."],["Sam","And although?","E although?"],["Ravi","Although goes inside one sentence, and it doesn't need but after it.","Although vai dentro de uma frase só, e não precisa de but depois."]]}
]
];
const B1_DEEP_45=[
[
// UNIDADE 5 - Work, education and ambitions
// U5 A1
{explain:"<p>Para falar de trabalho em inglês, primeiro separe <b>job</b> de <b>work</b>. <b>Job</b> é o cargo contável: <i>I have a new job</i> (tenho um emprego novo), <i>two jobs</i>. <b>Work</b> é a atividade ou o lugar, sem artigo: <i>I go to work by bus</i>, <i>I have a lot of work today</i>. O erro típico brasileiro é dizer <i>I have a work</i>; o certo é <i>I have a job</i> ou <i>I have work to do</i>. A carreira ao longo da vida é <b>career</b>: <i>a career in education</i>. Quem contrata é o <b>employer</b>, quem é contratado é o <b>employee</b>, e o colega é <b>colleague</b>, palavra mais natural que <i>work friend</i> no ambiente profissional.</p><p>Depois vêm as condições: <b>full-time</b> (período integral), <b>part-time</b> (meio período), <b>shift</b> (turno), <b>salary</b> (salário mensal ou anual) e <b>promotion</b> (promoção). Para ambição, use <b>goal</b> para meta concreta e <b>ambition</b> para desejo de longo prazo: <i>My goal is to get a promotion this year. My ambition is to open my own school.</i> <b>Skills</b> são habilidades práticas e <b>experience</b> é experiência, normalmente incontável: diga <i>three years of experience</i>, não <i>experiences</i> nesse sentido. Monte a frase peça a peça: pessoa + <i>want to</i> + verbo para plano, ou <i>be good at</i> + verbo com <i>-ing</i> para habilidade: <i>I am good at solving problems, and I want to become a manager.</i> Assim você liga presente, capacidade e futuro sem traduzir palavra por palavra.</p>",
examples:[["I have a part-time job, but I want a full-time career in design.","Tenho um emprego de meio período, mas quero uma carreira de período integral em design."],["She has five years of experience and strong communication skills.","Ela tem cinco anos de experiência e fortes habilidades de comunicação."],["My colleague got a promotion because she solved a difficult problem.","Minha colega foi promovida porque resolveu um problema difícil."],["I am good at working with people, so I want to work in a hotel.","Sou bom em trabalhar com pessoas, então quero trabalhar em um hotel."]],
questions:[["Você quer dizer 'Tenho um emprego novo'. Qual frase está certa?",["I have a new work.","I have a new job.","I have new works."],1,"Job é o cargo contável; work é atividade e não leva a nesse sentido."],["Numa entrevista, qual frase soa natural?",["I have three experiences in sales.","I am experience in sales three years.","I have three years of experience in sales."],2,"Experience, como tempo de prática, é incontável: years of experience."],["Sua meta concreta para este ano é ser promovido. O que dizer?",["My goal is to get a promotion this year.","My ambition is a promotion yesterday.","My promotion is to goal this year."],0,"Goal é meta concreta; get a promotion é ser promovido."],["Qual frase fala de habilidade corretamente?",["I am good in solve problems.","I good at solve problems.","I am good at solving problems."],2,"A estrutura é be good at + verbo com -ing."]],
vocabUse:[["career","She wants a career in health, not just any job.","Ela quer uma carreira na saúde, não só qualquer emprego."],["colleague","My colleague helped me finish the report.","Meu colega me ajudou a terminar o relatório."],["salary","The salary is good, but the shifts are long.","O salário é bom, mas os turnos são longos."],["ambition","His ambition is to open his own bakery.","A ambição dele é abrir a própria padaria."]],
dialogue:[["Maya","Do you like your new job, Rafael?","Você gosta do seu emprego novo, Rafael?"],["Rafael","Yes. It is part-time now, but I want a full-time career there.","Sim. É meio período agora, mas quero uma carreira de período integral lá."],["Maya","What is your goal for this year?","Qual é sua meta para este ano?"],["Rafael","To get more experience and, one day, a promotion.","Ganhar mais experiência e, um dia, uma promoção."]]},
// U5 A2
{explain:"<p>Uma <b>defining relative clause</b> identifica exatamente de quem ou de quê estamos falando. Sem ela, a frase fica vaga. Para pessoas, use <b>who</b>: <i>The woman who interviewed me was friendly</i> (a mulher que me entrevistou...). Para coisas e animais, use <b>which</b>: <i>The course which starts in March is free</i>. <b>That</b> pode substituir os dois em frases definidoras, sobretudo na fala: <i>the job that I want</i>, <i>the teacher that helped me</i>. Como a informação é essencial para identificar, não usamos vírgulas. Compare: <i>Students who practise every day improve faster</i> fala só de um grupo de alunos; se tirarmos a parte com <i>who</i>, o sentido muda.</p><p>Monte em três peças: substantivo + pronome relativo + verbo ou frase. Se o pronome é sujeito, o verbo vem logo depois: <i>a manager who listens</i>. Se é objeto, vem sujeito depois: <i>the job that I applied for</i>. O erro brasileiro comum é repetir o pronome: <i>the man who he called me</i> está errado porque <i>who</i> já é o sujeito; o certo é <i>the man who called me</i>. Outro erro é usar <i>what</i> como relativo: <i>the thing what I need</i> não existe nesse uso; diga <i>the thing that I need</i>. Em entrevista, essa estrutura deixa sua fala precisa: <i>I am looking for a company that trains its employees</i> mostra critério, não só desejo solto.</p>",
examples:[["The manager who interviewed me asked about my experience.","A gerente que me entrevistou perguntou sobre minha experiência."],["This is the course which starts next Monday.","Este é o curso que começa na próxima segunda."],["I want a job that uses my English every day.","Quero um emprego que use meu inglês todos os dias."],["She is the colleague who helped me on my first day.","Ela é a colega que me ajudou no meu primeiro dia."]],
questions:[["Complete: 'The teacher ___ helped me was very patient.'",["who","which","what"],0,"Para pessoa como sujeito da relativa, usa-se who."],["Qual frase está correta?",["The man who he called me is my boss.","The man who called me is my boss.","The man what called me is my boss."],1,"Who já é o sujeito; não repita he, e what não é pronome relativo aqui."],["Você quer identificar um curso específico. Qual frase funciona?",["I chose the course, that starts in March.","I chose the course what starts in March.","I chose the course that starts in March."],2,"That identifica o curso, sem vírgula, em cláusula definidora."],["Numa entrevista, qual frase mostra critério?",["I want a company what train employees it.","I want a company that trains its employees.","I want company that it trains employees."],1,"Company + that + verbo: a empresa que treina seus funcionários."]],
vocabUse:[["who","I know a nurse who works at night.","Conheço uma enfermeira que trabalha à noite."],["which","The book which I bought is about careers.","O livro que comprei é sobre carreiras."],["that","This is the office that called me yesterday.","Este é o escritório que me ligou ontem."],["defining","Use a defining clause to say exactly which person you mean.","Use uma cláusula definidora para dizer exatamente de qual pessoa você fala."]],
dialogue:[["Leo","Who is the woman that called you?","Quem é a mulher que te ligou?"],["Mia","She is the manager who interviewed me last week.","Ela é a gerente que me entrevistou na semana passada."],["Leo","And what is the job which she offered you?","E qual é o emprego que ela te ofereceu?"],["Mia","A job that uses English and Spanish every day.","Um emprego que usa inglês e espanhol todos os dias."]]},
// U5 A3
{explain:"<p>Além de <i>who</i> e <i>which</i>, duas formas aparecem muito: <b>where</b> para lugar e <b>whose</b> para posse. <i>The office where I work is near the station</i> significa o escritório onde trabalho. Note que <i>where</i> já traz a ideia de <i>em que lugar</i>, então não diga <i>the office where I work there</i>; o <i>there</i> sobra. Com <b>whose</b>, sempre vem um substantivo depois: <i>a teacher whose classes are practical</i> (um professor cujas aulas são práticas). O erro típico é confundir com <i>who's</i>, que é <i>who is</i>: <i>whose bag</i> é posse, <i>who's coming</i> é quem está vindo.</p><p>A parte mais útil é saber quando omitir o pronome. Se ele é <b>objeto</b>, pode sumir: <i>the job (that) I applied for</i>, <i>the woman (who) I met</i>. Repare que depois do pronome omitido vem um sujeito (<i>I</i>). Se ele é <b>sujeito</b>, nunca some: <i>the woman who called me</i> não pode virar <i>the woman called me</i> com o mesmo sentido de identificação. Teste rápido: se logo depois vem verbo, o pronome é sujeito e fica; se vem pessoa ou pronome sujeito, ele é objeto e pode sair. Em fala natural, omitir é comum: <i>That's the course I took last year.</i> Entender isso ajuda tanto a falar quanto a reconhecer a estrutura ao ouvir, quando a palavra que você espera simplesmente não aparece.</p>",
examples:[["The school where I studied is in the city centre.","A escola onde estudei fica no centro da cidade."],["I met a designer whose work is famous online.","Conheci uma designer cujo trabalho é famoso na internet."],["That is the job I applied for yesterday.","Esse é o emprego para o qual me candidatei ontem."],["The woman who called me is the new manager.","A mulher que me ligou é a nova gerente."]],
questions:[["Complete: 'The hotel ___ I worked last summer was small.'",["where","whose","who"],0,"Where indica o lugar onde a ação acontece."],["Qual frase está correta?",["A teacher who's classes are practical helps a lot.","A teacher whose classes are practical helps a lot.","A teacher whose are practical classes helps a lot."],1,"Whose + substantivo indica posse; who's significa who is."],["Em qual frase o pronome pode ser omitido?",["The woman who called me is kind.","The course which starts today is free.","The job that I want is in London."],2,"That é objeto de want, com sujeito I depois; nos outros é sujeito."],["Qual frase tem palavra sobrando?",["The office where I work there is quiet.","The office where I work is quiet.","The office that I work in is quiet."],0,"Where já indica lugar; there repete a ideia."]],
vocabUse:[["where","This is the factory where my father worked.","Esta é a fábrica onde meu pai trabalhou."],["whose","He is a chef whose restaurant is always full.","Ele é um chef cujo restaurante está sempre cheio."],["omit","You can omit the pronoun when it is the object.","Você pode omitir o pronome quando ele é o objeto."],["apply for","I applied for the job I saw online.","Candidatei-me ao emprego que vi na internet."]],
dialogue:[["Ava","Is that the company where you worked before?","Essa é a empresa onde você trabalhava antes?"],["Ben","Yes, and that is the boss whose team I joined.","Sim, e aquele é o chefe em cuja equipe entrei."],["Ava","Is it the job you applied for in June?","É o emprego ao qual você se candidatou em junho?"],["Ben","Exactly. The woman who interviewed me called today.","Exatamente. A mulher que me entrevistou ligou hoje."]]},
// U5 A4
{explain:"<p>Perguntas de entrevista têm forma previsível, e reconhecer a peça inicial ajuda a responder sem travar. <b>Why do you want this job?</b> pede motivo: responda com <i>because</i> ou com propósito, <i>I want to work here to learn...</i>. <b>What experience do you have?</b> pede fatos: tempo + área, <i>I have two years of experience in shops</i>. <b>Tell me about yourself</b> não é pergunta, é convite: responda em três frases curtas — presente, experiência, objetivo. <b>What are your strengths?</b> pede pontos fortes com exemplo, não lista vazia: <i>I am organised. For example, I plan my week every Sunday.</i></p><p>Outras perguntas práticas: <b>Can you work at weekends?</b> (disponibilidade), <b>When can you start?</b> (data), <b>Do you have any questions?</b> (sempre tenha uma: <i>What training do you offer?</i>). Cuidado com o erro brasileiro de traduzir <i>Você pode me falar sobre...?</i> como <i>You can tell me about...?</i> sem inverter; em pergunta direta, o auxiliar vem antes do sujeito: <i>Can you tell me about the team?</i> E para fraqueza, <b>weakness</b>, escolha algo real e mostre ação: <i>I used to be shy, so I practised speaking in a group.</i> A estrutura resposta + exemplo + resultado faz você parecer preparado sem decorar texto robótico. Ouça a palavra-chave da pergunta — <i>why</i>, <i>when</i>, <i>can</i> — porque ela diz exatamente que tipo de informação entregar.</p>",
examples:[["Why do you want to work for this company?","Por que você quer trabalhar nesta empresa?"],["I have two years of experience in customer service.","Tenho dois anos de experiência em atendimento ao cliente."],["I am organised. For example, I plan my tasks every morning.","Sou organizado. Por exemplo, planejo minhas tarefas toda manhã."],["What training do you offer to new employees?","Que treinamento vocês oferecem aos novos funcionários?"]],
questions:[["O entrevistador pergunta 'When can you start?' O que ele quer saber?",["Seu salário ideal","A data em que você pode começar","Seu ponto fraco"],1,"When pede tempo/data: quando você pode começar."],["Qual resposta para 'What are your strengths?' é melhor?",["I am perfect at everything.","I have no strengths.","I am organised. For example, I plan my week every Sunday."],2,"Ponto forte + exemplo concreto soa preparado e honesto."],["Qual pergunta está na ordem certa?",["Can you tell me about the team?","You can tell me about the team?","Tell can you me about the team?"],0,"Em pergunta direta, o auxiliar can vem antes do sujeito you."],["Como responder bem sobre uma fraqueza?",["I have no weaknesses at all.","My weakness is that I am too perfect.","I used to be shy, so I practised speaking in a group."],2,"Fraqueza real + ação para melhorar mostra maturidade."]],
vocabUse:[["strength","My main strength is solving problems calmly.","Meu principal ponto forte é resolver problemas com calma."],["weakness","One weakness is that I speak too fast when I am nervous.","Um ponto fraco é que falo rápido demais quando estou nervoso."],["training","The company offers training in the first month.","A empresa oferece treinamento no primeiro mês."],["start","I can start next Monday morning.","Posso começar na próxima segunda de manhã."]],
dialogue:[["Sara","Why do you want this job, Tom?","Por que você quer este emprego, Tom?"],["Tom","Because I want to use my English and learn about hotels.","Porque quero usar meu inglês e aprender sobre hotéis."],["Sara","What experience do you have?","Que experiência você tem?"],["Tom","One year in a shop. I am organised and I can start on Monday.","Um ano em uma loja. Sou organizado e posso começar na segunda."]]},
// U5 A5
{explain:"<p>Ouvir uma entrevista em inglês exige caçar <b>palavras-chave</b>, não traduzir cada palavra. Antes de ouvir, preveja o tema: experiência, horário, salário, início. Durante a escuta, anote só números, datas e verbos principais. Se a entrevistadora diz <i>We need someone who can work two weekends a month</i>, o essencial é <i>two weekends a month</i>. Distratores comuns são informações corrigidas em seguida: <i>The shift starts at eight — sorry, at nine on Saturdays.</i> Quem anota o primeiro número sem ouvir a correção erra; por isso, espere a frase terminar antes de decidir.</p><p>Preste atenção em três sinais sonoros. Primeiro, <b>could</b> e <b>would</b> soam fracos e rápidos: <i>Could you start in June?</i> Segundo, negações curtas mudam tudo: <i>We don't offer parking</i> não é o mesmo que <i>We do offer parking</i>. Terceiro, relativos ligam a descrição: <i>a person who enjoys talking to customers</i> define o perfil procurado. Estratégia prática: primeira escuta para ideia geral (a vaga combina comigo?), segunda para detalhes (quando, quanto, onde). Se perder uma palavra, continue: a próxima frase costuma repetir a ideia de outro jeito. Em prova e na vida real, quem entende a estrutura da conversa — pergunta, resposta, detalhe, correção — entende mais que quem caça palavra isolada no dicionário mental.</p>",
examples:[["We need someone who can work two weekends a month.","Precisamos de alguém que possa trabalhar dois fins de semana por mês."],["The shift starts at eight, sorry, at nine on Saturdays.","O turno começa às oito, desculpe, às nove aos sábados."],["Could you start in June?","Você poderia começar em junho?"],["We don't offer parking, but the bus stop is near.","Não oferecemos estacionamento, mas o ponto de ônibus é perto."]],
questions:[["Você ouve: 'The shift starts at eight — sorry, at nine on Saturdays.' A que horas começa no sábado?",["Às nove","Às oito","Às dez"],0,"A correção final vale: nine on Saturdays."],["Qual é a melhor estratégia na primeira escuta?",["Traduzir cada palavra","Entender a ideia geral da conversa","Anotar só os adjetivos"],1,"Primeiro a ideia geral; detalhes vêm na segunda escuta."],["'We don't offer parking' significa o quê?",["Oferecemos estacionamento","O estacionamento é pago","Não oferecemos estacionamento"],2,"Don't nega o verbo: não oferecemos."],["Em 'someone who enjoys talking to customers', o que a empresa procura?",["Alguém que evita clientes","Alguém que gosta de falar com clientes","Um cliente que fala muito"],1,"Who enjoys... descreve o perfil da pessoa procurada."]],
vocabUse:[["shift","My shift finishes at six in the evening.","Meu turno termina às seis da noite."],["weekend","I can work one weekend a month.","Posso trabalhar um fim de semana por mês."],["offer","Do you offer training for new staff?","Vocês oferecem treinamento para funcionários novos?"],["customer","A good worker listens to the customer first.","Um bom funcionário ouve o cliente primeiro."]],
dialogue:[["Ana","We need someone who can work at weekends. Is that a problem?","Precisamos de alguém que possa trabalhar nos fins de semana. Isso é um problema?"],["Noah","No, I can work two weekends a month.","Não, posso trabalhar dois fins de semana por mês."],["Ana","The shift starts at nine, sorry, at eight on weekdays.","O turno começa às nove, desculpe, às oito nos dias de semana."],["Noah","That is fine. Could I start next Monday?","Tudo bem. Eu poderia começar na próxima segunda?"]]},
// U5 A6
{explain:"<p>Um anúncio de vaga em inglês tem blocos fixos, e ler por blocos economiza tempo. <b>Job title</b> e empresa vêm no topo. <b>Responsibilities</b> lista o que você fará: <i>answer emails, help customers, organise files</i>. <b>Requirements</b> ou <b>qualifications</b> lista o que você precisa ter: <i>good English, experience with computers</i>. A diferença entre <b>must have</b> e <b>desirable</b> é decisiva: <i>must have a driving licence</i> é obrigatório; <i>Spanish is desirable</i> é desejável, não elimina você. <b>Benefits</b> são vantagens, como <i>free lunch</i> ou <i>health insurance</i>, e <b>deadline</b> é o prazo final para se candidatar.</p><p>Leia procurando verbos de ação e números: horas, salário, prazo. Frases como <i>The ideal candidate is someone who...</i> descrevem o perfil com relativa definidora; compare esse perfil com você item a item. Cuidado com falsos amigos: <b>actually</b> significa na verdade, não atualmente; <b>pretend</b> é fingir, não pretender. Se o anúncio diz <i>We are looking for a person who enjoys teamwork</i>, sua carta deve mostrar um exemplo de trabalho em equipe, não só repetir a palavra. Leitura eficiente é isto: sublinhar requisitos obrigatórios, marcar o que você já tem, e decidir com evidência se vale se candidatar. Quem lê assim não perde vaga por medo nem perde tempo com vaga impossível.</p>",
examples:[["The ideal candidate is someone who enjoys teamwork.","O candidato ideal é alguém que gosta de trabalho em equipe."],["You must have a driving licence for this job.","Você precisa ter carteira de motorista para este emprego."],["Spanish is desirable, but it is not essential.","Espanhol é desejável, mas não é essencial."],["The deadline to apply is 15 March.","O prazo para se candidatar é 15 de março."]],
questions:[["Num anúncio, 'Spanish is desirable' significa:",["Espanhol é desejável, mas não obrigatório","Espanhol é obrigatório","Espanhol é proibido"],0,"Desirable é vantagem, não requisito eliminatório."],["Onde você encontra o que fará no trabalho?",["Em benefits","Em responsibilities","Em deadline"],1,"Responsibilities lista as tarefas do cargo."],["'Actually' em inglês significa:",["Atualmente","Atrasado","Na verdade"],2,"Actually é falso amigo: significa na verdade."],["Qual é a melhor forma de decidir se candidatar?",["Comparar os requisitos obrigatórios com o que você tem","Ler só o título","Candidatar-se a tudo sem ler"],0,"Requisitos obrigatórios decidem; compare item a item."]],
vocabUse:[["requirement","Good English is a requirement for this job.","Inglês bom é um requisito para este emprego."],["deadline","Send your CV before the deadline on Friday.","Envie seu currículo antes do prazo na sexta."],["benefit","One benefit is a free lunch every day.","Um benefício é almoço grátis todos os dias."],["candidate","The ideal candidate has experience with children.","O candidato ideal tem experiência com crianças."]],
dialogue:[["Nina","Look at this job. It says you must have good English.","Olha este emprego. Diz que precisa ter inglês bom."],["Liam","And Spanish is desirable. That is fine, I speak a little.","E espanhol é desejável. Tudo bem, falo um pouco."],["Nina","What are the responsibilities?","Quais são as responsabilidades?"],["Liam","Help customers and answer emails. The deadline is Friday.","Ajudar clientes e responder e-mails. O prazo é sexta."]]},
// U5 A7
{explain:"<p>Falar de objetivos pede três tempos bem separados. Presente para onde você está: <i>I work in a shop now</i>. Futuro próximo para plano com data: <i>I am going to take a course in July</i>. Longo prazo para ambição: <i>In five years, I hope to be a manager</i>. Os verbos que ligam você ao objetivo são <b>hope to</b>, <b>plan to</b>, <b>aim to</b> e <b>want to</b>, todos seguidos de infinitivo: <i>I plan to study nursing</i>. O erro brasileiro é <i>I hope study</i> ou <i>I want that I study</i>; em inglês, o mesmo sujeito usa <i>to</i> + verbo, sem <i>that</i>.</p><p>Para soar maduro, acrescente <b>porquê</b> e <b>passos</b>: <i>I aim to open a bakery because I love making bread. First, I need to save money and learn about business.</i> Use <b>be able to</b> para capacidade futura: <i>After the course, I will be able to work in a hospital</i> — note que <i>can</i> não tem futuro, por isso <i>will be able to</i> entra. E <b>could</b> fala de possibilidade ou passado de habilidade: <i>When I was ten, I could swim very well.</i> Estruture sua fala em escada: agora, próximo passo, objetivo final, motivo. Quem ouve entende sua direção, e você não fica preso em frases soltas como <i>I want money, I want success</i>, que soam vagas em qualquer idioma.</p>",
examples:[["In five years, I hope to be a nurse.","Daqui a cinco anos, espero ser enfermeira."],["I plan to take an English course in July.","Planejo fazer um curso de inglês em julho."],["After the course, I will be able to work in a hospital.","Depois do curso, serei capaz de trabalhar em um hospital."],["When I was ten, I could swim very well.","Quando eu tinha dez anos, eu sabia nadar muito bem."]],
questions:[["Qual frase está correta?",["I hope study nursing.","I hope to study nursing.","I hope that I to study nursing."],1,"Hope to + verbo, com o mesmo sujeito, sem that."],["Para capacidade no futuro, qual frase funciona?",["I will can work in a hospital.","I can to work in a hospital tomorrow will.","I will be able to work in a hospital."],2,"Can não tem futuro; usa-se will be able to."],["'When I was ten, I could swim' fala de:",["Uma habilidade no passado","Uma possibilidade amanhã","Uma obrigação"],0,"Could aqui é o passado de can: eu sabia/conseguia."],["Qual fala de objetivo soa mais madura?",["I want success and money.","I want that I bakery.","I aim to open a bakery because I love making bread. First, I need to save money."],2,"Objetivo + motivo + primeiro passo mostra direção clara."]],
vocabUse:[["aim to","I aim to finish the course this year.","Pretendo terminar o curso este ano."],["be able to","Soon I will be able to drive to work.","Logo serei capaz de dirigir até o trabalho."],["save money","I need to save money before I open a shop.","Preciso economizar dinheiro antes de abrir uma loja."],["in five years","In five years, I hope to live in another city.","Daqui a cinco anos, espero morar em outra cidade."]],
dialogue:[["Ella","What are your plans for the future, Kai?","Quais são seus planos para o futuro, Kai?"],["Kai","I plan to study computers and work for a big company.","Planejo estudar computação e trabalhar para uma empresa grande."],["Ella","Why computers?","Por que computação?"],["Kai","Because I enjoy solving problems. In five years, I hope to lead a small team.","Porque gosto de resolver problemas. Daqui a cinco anos, espero liderar uma equipe pequena."]]},
// U5 A8
{explain:"<p>Um e-mail de candidatura simples tem cinco peças na ordem certa. Primeiro, o <b>assunto</b> claro: <i>Application for Sales Assistant</i>. Segundo, a saudação: <i>Dear Ms Silva,</i> se souber o nome, ou <i>Dear Sir or Madam,</i> se não souber. Terceiro, o motivo na primeira frase: <i>I am writing to apply for the job of sales assistant.</i> Note <b>apply for</b> + cargo; o erro brasileiro é <i>apply to the job</i> ou esquecer o <i>for</i>. Quarto, evidência curta: experiência e habilidade ligadas ao anúncio, com relativa se ajudar: <i>I have two years of experience in a shop where I helped customers in English.</i></p><p>Quinto, o fechamento educado: <i>I have attached my CV. I look forward to hearing from you.</i> Cuidado: depois de <b>look forward to</b>, o verbo leva <i>-ing</i>: <i>to hearing</i>, não <i>to hear</i>, porque esse <i>to</i> é preposição. Termine com <i>Kind regards,</i> e seu nome completo. Evite traduzir <i>desde já agradeço</i> ao pé da letra e evite <i>I want this job very much please</i>, que soa desesperado. Um parágrafo de evidência vale mais que três de elogio a si mesmo. Antes de enviar, confira: assunto, cargo certo, nome da empresa certo, arquivo anexado de verdade. Metade das candidaturas boas morre em detalhe bobo de revisão.</p>",
examples:[["I am writing to apply for the job of sales assistant.","Escrevo para me candidatar ao cargo de assistente de vendas."],["I have attached my CV for your consideration.","Anexei meu currículo para sua avaliação."],["I look forward to hearing from you.","Aguardo seu retorno. (literalmente: espero ouvir de você)"],["Kind regards, Ana Costa","Atenciosamente, Ana Costa"]],
questions:[["Qual primeira frase de candidatura está certa?",["I am writing to apply for the job of receptionist.","I am writing to apply the job receptionist.","I apply me for job of receptionist writing."],0,"Apply for + cargo, com o motivo logo na primeira frase."],["Depois de 'I look forward to', o verbo fica:",["hear","hearing","to hear"],1,"Esse to é preposição, então o verbo leva -ing: to hearing."],["Qual assunto de e-mail é mais claro?",["Hello","Please read this","Application for Sales Assistant"],2,"Assunto claro diz o cargo e facilita a triagem."],["Antes de enviar, o que conferir?",["Só a cor do texto","Assunto, cargo, empresa e anexo","Nada, enviar rápido"],1,"Detalhes de revisão decidem candidaturas boas."]],
vocabUse:[["apply for","She applied for a job at the airport.","Ela se candidatou a um emprego no aeroporto."],["attached","I have attached my CV and a photo.","Anexei meu currículo e uma foto."],["Dear Ms Silva","Dear Ms Silva, I am writing about the vacancy.","Prezada Sra. Silva, escrevo sobre a vaga."],["Kind regards","Kind regards, and thank you for your time.","Atenciosamente, e obrigado pelo seu tempo."]],
dialogue:[["Lia","How do I start the email, Max?","Como começo o e-mail, Max?"],["Max","Write the subject first: Application for Receptionist.","Escreva o assunto primeiro: Candidatura para Recepcionista."],["Lia","Then 'I am writing to apply for the job'?","Depois 'Escrevo para me candidatar ao cargo'?"],["Max","Exactly. And finish with 'I look forward to hearing from you.'","Exatamente. E termine com 'Aguardo seu retorno.'"]]},
// U5 A9
{explain:"<p>Na missão da entrevista completa, junte as peças da unidade numa conversa só. Abra com apresentação curta: nome, presente, experiência. Use <b>relative clause</b> para se definir com precisão: <i>I am a teacher who works with children</i>. Use <b>propósito</b> com <i>to</i> ou <i>in order to</i>: <i>I took a course in order to improve my English</i> — <i>in order to</i> é mais formal e aparece bem em entrevista e escrita. Use <b>could</b> para possibilidade educada e <b>be able to</b> para capacidade: <i>I could start in June, and I am able to work at weekends.</i></p><p>Os padrões de verbo decidem a fluidez: <b>want to</b>, <b>decide to</b>, <b>hope to</b> levam infinitivo; <b>enjoy</b>, <b>finish</b>, <b>avoid</b> levam <i>-ing</i>. Diga <i>I enjoy helping customers</i>, nunca <i>I enjoy to help</i>. Se travar numa palavra, descreva com relativa: em vez de silêncio, <i>the place where people buy medicine</i> salva a conversa e mostra recurso. Feche com pergunta sua e agradecimento: <i>What training do you offer? Thank you for your time.</i> Entrevista não é prova de gramática perfeita; é prova de que você se comunica, tem direção e combina com a vaga. Prepare três histórias curtas — um problema resolvido, um trabalho em equipe, um aprendizado — e adapte cada uma à pergunta.</p>",
examples:[["I took a course in order to improve my English.","Fiz um curso a fim de melhorar meu inglês."],["I enjoy helping customers solve problems.","Gosto de ajudar clientes a resolver problemas."],["I decided to change careers last year.","Decidi mudar de carreira no ano passado."],["I am able to work at weekends and on holidays.","Sou capaz de trabalhar nos fins de semana e feriados."]],
questions:[["Qual frase está correta?",["I enjoy helping customers.","I enjoy to help customers.","I enjoy help customers to."],0,"Enjoy leva verbo com -ing."],["'In order to' serve para:",["Fazer pergunta","Mostrar propósito, de forma mais formal","Negar a frase"],1,"In order to + verbo indica finalidade formal."],["Você esqueceu a palavra 'pharmacy'. Qual recurso salva?",["Ficar em silêncio","Mudar para português","Dizer 'the place where people buy medicine'"],2,"Descrever com relativa mantém a conversa andando."],["Qual fechamento de entrevista é bom?",["What training do you offer? Thank you for your time.","Give me the job, please.","I have no questions and no time."],0,"Pergunta sua + agradecimento fecha com profissionalismo."]],
vocabUse:[["in order to","She saved money in order to study abroad.","Ela economizou dinheiro a fim de estudar no exterior."],["decide to","We decided to open the shop earlier.","Decidimos abrir a loja mais cedo."],["enjoy -ing","He enjoys working with numbers.","Ele gosta de trabalhar com números."],["able to","Are you able to start tomorrow?","Você consegue começar amanhã?"]],
dialogue:[["Eva","Tell me about yourself, Sam.","Fale-me sobre você, Sam."],["Sam","I am a shop assistant who enjoys helping customers.","Sou um assistente de loja que gosta de ajudar clientes."],["Eva","Why do you want to work here?","Por que você quer trabalhar aqui?"],["Sam","I took an English course in order to work with tourists, and I am able to start in June.","Fiz um curso de inglês a fim de trabalhar com turistas, e consigo começar em junho."]]},
// U5 A10
{explain:"<p>Revisão da unidade: relativa definidora identifica pessoa, coisa ou lugar. <b>Who</b> para pessoa, <b>which</b> para coisa, <b>that</b> para os dois, <b>where</b> para lugar e <b>whose</b> + substantivo para posse. Sem vírgulas, porque a informação é essencial. Pronome objeto pode sumir (<i>the job I want</i>); pronome sujeito nunca (<i>the woman who called</i>). Propósito usa <b>to</b> + verbo no dia a dia e <b>in order to</b> em contexto formal: <i>I study English to get a better job.</i> O erro clássico brasileiro é <i>for to study</i> ou <i>for study</i> com sujeito igual; o certo é só <i>to study</i>. <i>For</i> + substantivo existe (<i>for work</i>), mas finalidade com verbo pede <i>to</i>.</p><p>Complete o mapa de verbos: <i>want to, decide to, hope to, plan to</i> com infinitivo; <i>enjoy, finish, avoid, practise</i> com <i>-ing</i>. Modais: <i>could</i> para habilidade passada e possibilidade educada, <i>be able to</i> quando <i>can</i> não cabe, como no futuro <i>will be able to</i>. Teste-se montando uma frase com três peças: <i>I am a cook who enjoys creating new dishes, and I study English in order to work abroad.</i> Se você produz essa frase sem traduzir palavra por palavra, a unidade virou ferramenta. Avalie-se com honestidade: consegue se apresentar, descrever a vaga ideal e dizer seu próximo passo? Isso é o B1 funcionando na vida real.</p>",
examples:[["I study English to get a better job.","Estudo inglês para conseguir um emprego melhor."],["She is a cook who enjoys creating new dishes.","Ela é uma cozinheira que gosta de criar pratos novos."],["The office where she works is near her home.","O escritório onde ela trabalha é perto da casa dela."],["He decided to practise speaking every day.","Ele decidiu praticar fala todos os dias."]],
questions:[["Qual frase de propósito está certa?",["I study English for to get a job.","I study English to get a better job.","I study English for get a job."],1,"Finalidade com verbo usa to + verbo."],["Em qual frase o pronome relativo NÃO pode sumir?",["The job that I want is here.","The book which I read was good.","The woman who called me is kind."],2,"Who é sujeito de called; sujeito não se omite."],["Qual par está correto?",["want to / enjoy helping","want helping / enjoy to help","decide helping / hope helping"],0,"Want to + infinitivo; enjoy + -ing."],["'Next year I ___ work abroad' (capacidade futura):",["will can","could to","will be able to"],2,"Futuro de capacidade usa will be able to."]],
vocabUse:[["whose","I know a writer whose books are famous.","Conheço um escritor cujos livros são famosos."],["purpose","My purpose is to learn and grow.","Meu propósito é aprender e crescer."],["practise -ing","Practise speaking a little every day.","Pratique falar um pouco todos os dias."],["abroad","She wants to work abroad one day.","Ela quer trabalhar no exterior um dia."]],
dialogue:[["Nora","Can you describe your ideal job, Alex?","Você consegue descrever seu emprego ideal, Alex?"],["Alex","A job that uses English, in a place where people help each other.","Um emprego que usa inglês, num lugar onde as pessoas se ajudam."],["Nora","And why are you studying now?","E por que você está estudando agora?"],["Alex","In order to be able to apply next year.","A fim de conseguir me candidatar no ano que vem."]]}
],
[
// UNIDADE 6 - Travel and problem solving
// U6 A1
{explain:"<p>Viajar em inglês pede vocabulário de situação, não lista solta. No aeroporto: <b>flight</b> (voo), <b>boarding pass</b> (cartão de embarque), <b>gate</b> (portão), <b>luggage</b> ou <b>baggage</b> (bagagem, incontável: diga <i>two bags</i>, não <i>two luggages</i>). Problemas têm verbos próprios: voo <b>delayed</b> (atrasado) ou <b>cancelled</b> (cancelado), mala <b>lost</b> (perdida), quarto <b>noisy</b> (barulhento), chuveiro <b>broken</b> (quebrado). No hotel: <b>reservation</b> ou <b>booking</b>, <b>reception</b> (recepção), <b>check in</b> e <b>check out</b> como verbos, com hífen só no substantivo <i>check-in time</i>.</p><p>Dinheiro e solução fecham o kit: <b>refund</b> (reembolso), <b>charge</b> (cobrança; <i>extra charge</i> é taxa extra), <b>receipt</b> (recibo). Monte frases com estrutura de problema: <i>There is a problem with...</i> + coisa, ou <i>My flight was cancelled</i> na passiva, porque importa o fato, não quem cancelou. O erro brasileiro comum é <i>I lost my flight</i> para voo perdido por atraso; <i>miss</i> é perder o transporte (<i>I missed the bus</i>), <i>lose</i> é perder objeto (<i>I lost my passport</i>). Com essas peças, você nomeia o problema em uma frase e já prepara o pedido educado da próxima aula, em vez de apontar e gesticular no balcão.</p>",
examples:[["My flight was cancelled, so I need a hotel for tonight.","Meu voo foi cancelado, então preciso de um hotel para esta noite."],["There is a problem with the shower in my room.","Há um problema com o chuveiro do meu quarto."],["I missed the bus and lost my boarding pass.","Perdi o ônibus e perdi meu cartão de embarque."],["Is there an extra charge for breakfast?","Há uma taxa extra pelo café da manhã?"]],
questions:[["Você chegou tarde e o ônibus saiu. O que dizer?",["I missed the bus.","I lost the bus.","I cancelled the bus."],0,"Miss é perder transporte; lose é perder objeto."],["Qual frase está correta?",["I have two luggages.","I have two bags of luggage.","I have two luggage bags pieces."],1,"Luggage é incontável; contam-se as malas: two bags."],["Voo atrasado em inglês é:",["A broken flight","A noisy flight","A delayed flight"],2,"Delayed é atrasado; cancelled é cancelado."],["'Extra charge' significa:",["Reembolso total","Taxa extra","Recibo grátis"],1,"Charge é cobrança; extra charge é taxa adicional."]],
vocabUse:[["luggage","My luggage is still at the airport.","Minha bagagem ainda está no aeroporto."],["refund","Can I get a refund for the cancelled tour?","Posso receber reembolso pelo passeio cancelado?"],["noisy","Our room is noisy because it is near the lift.","Nosso quarto é barulhento porque fica perto do elevador."],["boarding pass","Show your boarding pass at the gate.","Mostre seu cartão de embarque no portão."]],
dialogue:[["Iris","Excuse me, there is a problem with my reservation.","Com licença, há um problema com minha reserva."],["Jordan","I am sorry. What is the problem?","Sinto muito. Qual é o problema?"],["Iris","My flight was delayed and I arrived after midnight.","Meu voo atrasou e cheguei depois da meia-noite."],["Jordan","No problem. Your room is still ready. Here is your key.","Sem problema. Seu quarto ainda está pronto. Aqui está sua chave."]]},
// U6 A2
{explain:"<p>Pedido educado em inglês troca ordem por pergunta com <b>could</b> ou <b>would</b>. <i>Open the window</i> é ordem; <i>Could you open the window, please?</i> é pedido. A estrutura é fixa: <i>Could you</i> + verbo na forma base + <i>please</i> no fim ou no meio. <b>Would you mind</b> é ainda mais formal e pede verbo com <i>-ing</i>: <i>Would you mind closing the door?</i> O erro brasileiro é <i>Would you mind to close</i>; depois de <i>mind</i>, sempre <i>-ing</i>, porque <i>mind</i> funciona como <i>enjoy</i> nesse padrão.</p><p>A resposta a <i>Would you mind...?</i> confunde porque a lógica inverte: <i>No, of course not</i> significa pode fechar, não me importo. Dizer só <i>Yes</i> soa como sim, eu me importo, ou seja, recusa. Para pedir permissão para você mesmo agir, use <i>Do you mind if I</i> + verbo: <i>Do you mind if I sit here?</i> E <i>Could I have...?</i> pede objeto: <i>Could I have the bill, please?</i> Repare no mapa: <i>Could you</i> pede ação do outro, <i>Could I</i> pede permissão ou objeto para mim. Com <i>please</i>, <i>thank you</i> e tom calmo, você resolve quase tudo em viagem sem soar rude, mesmo com vocabulário simples.</p>",
examples:[["Could you open the window, please?","Você poderia abrir a janela, por favor?"],["Would you mind closing the door?","Você se importaria de fechar a porta?"],["Do you mind if I sit here?","Você se importa se eu sentar aqui?"],["Could I have the bill, please?","Você poderia me trazer a conta, por favor?"]],
questions:[["Qual pedido está correto?",["Would you mind closing the door?","Would you mind to close the door?","Would you mind close the door to?"],0,"Depois de mind, o verbo leva -ing."],["Alguém pergunta 'Would you mind opening the window?' e você aceita. Responda:",["Yes, I mind.","No, of course not.","Yes, please mind."],1,"No, of course not significa não me importo, pode abrir."],["Para pedir a conta para você, diga:",["Could you have the bill?","Mind I the bill?","Could I have the bill, please?"],2,"Could I have... pede objeto para mim."],["Qual frase pede permissão para você agir?",["Do you mind if I sit here?","Do you mind sit here you?","Mind you if sit I here?"],0,"Do you mind if I + verbo pede permissão própria."]],
vocabUse:[["Could you...?","Could you call a taxi for me, please?","Você poderia chamar um táxi para mim, por favor?"],["Would you mind -ing","Would you mind waiting a moment?","Você se importaria de esperar um momento?"],["bill","Could I have the bill, please?","Você poderia me trazer a conta, por favor?"],["of course not","No, of course not. Please, sit down.","Não, claro que não. Por favor, sente-se."]],
dialogue:[["Rita","Excuse me, could you help me with my bag?","Com licença, você poderia me ajudar com minha mala?"],["Ravi","Of course. Would you mind waiting here a moment?","Claro. Você se importaria de esperar aqui um momento?"],["Rita","No, of course not. Thank you very much.","Não, claro que não. Muito obrigada."],["Ravi","You are welcome. Could I have your room number?","De nada. Você poderia me dizer o número do seu quarto?"]]},
// U6 A3
{explain:"<p>Pergunta indireta é o jeito educado de perguntar a estranhos, e o segredo está na ordem das palavras. Comece com uma moldura: <i>Could you tell me...</i>, <i>Do you know...</i>, <i>I would like to know...</i>. Depois dela, a frase volta à ordem afirmativa, sem inversão: <i>Could you tell me where the station is?</i> O erro típico brasileiro, e de quase todo aluno, é manter a ordem de pergunta: <i>where is the station</i> dentro da indireta. Pense assim: a pergunta de verdade já aconteceu na moldura (<i>Could you tell me</i>); o resto é só informação, então sujeito antes do verbo, como numa afirmação.</p><p>Com perguntas de sim ou não, entra <b>if</b> ou <b>whether</b>: <i>Do you know if the museum is open?</i> Sem <i>if</i>, a frase quebra. Com <i>what time</i>, <i>how much</i>, <i>which bus</i>, a mesma regra vale: <i>Could you tell me what time the train leaves?</i> — repare <i>leaves</i> com <i>s</i>, porque é afirmação escondida. Compare o par: direto e seco, <i>Where is the bank?</i>; indireto e educado, <i>Excuse me, could you tell me where the bank is?</i> Em viagem, essa moldura abre portas: a pessoa ouve educação antes de ouvir a pergunta, e você ganha tempo para montar o resto da frase sem pressa.</p>",
examples:[["Could you tell me where the station is?","Você poderia me dizer onde fica a estação?"],["Do you know if the museum is open today?","Você sabe se o museu está aberto hoje?"],["Could you tell me what time the train leaves?","Você poderia me dizer a que horas o trem sai?"],["I would like to know how much the ticket costs.","Eu gostaria de saber quanto custa a passagem."]],
questions:[["Qual pergunta indireta está correta?",["Could you tell me where is the station?","Could you tell me where the station is?","Could you tell me is where the station?"],1,"Depois da moldura, ordem afirmativa: the station is."],["Complete: 'Do you know ___ the shop is open?'",["what","where is","if"],2,"Pergunta de sim/não indireta usa if ou whether."],["Qual frase está certa?",["Could you tell me what time the train leaves?","Could you tell me what time leaves the train?","Could you tell me what time does the train leave?"],0,"Sujeito antes do verbo, sem does, na parte indireta."],["Por que usar pergunta indireta com estranhos?",["Porque é mais curta","Porque é obrigatória sempre","Porque soa mais educada"],2,"A moldura educada suaviza a pergunta direta."]],
vocabUse:[["Could you tell me...?","Could you tell me where the lift is?","Você poderia me dizer onde fica o elevador?"],["Do you know if...?","Do you know if breakfast is included?","Você sabe se o café da manhã está incluído?"],["whether","I asked whether the tour was full.","Perguntei se o passeio estava lotado."],["I would like to know","I would like to know when check-out is.","Eu gostaria de saber quando é o check-out."]],
dialogue:[["Maya","Excuse me, could you tell me where the bus stop is?","Com licença, você poderia me dizer onde fica o ponto de ônibus?"],["Tom","Of course. It is next to the bank.","Claro. Fica ao lado do banco."],["Maya","And do you know if the number 5 bus goes to the airport?","E você sabe se o ônibus número 5 vai para o aeroporto?"],["Tom","Yes, it does. It leaves every twenty minutes.","Sim, vai. Ele sai a cada vinte minutos."]]},
// U6 A4
{explain:"<p>Reclamar com educação é uma habilidade de estrutura, não de vocabulário difícil. Siga quatro passos. Um, abra suave: <i>Excuse me, I am sorry, but...</i> ou <i>I am afraid there is a problem</i> — aqui <i>I am afraid</i> não é medo, é fórmula educada para notícia ruim. Dois, descreva o fato sem acusar: <i>The shower is not working</i>, <i>Our room is very noisy</i>. Três, diga o que você esperava, se ajudar: <i>I was expecting a quiet room</i>. Quatro, peça uma solução concreta: <i>Could we change rooms?</i> ou <i>Would it be possible to fix it today?</i></p><p>Frases que amaciam: <i>There seems to be a mistake with the bill</i> (parece haver um erro) soa melhor que <i>You made a mistake</i>, porque <i>seems</i> deixa espaço para o outro corrigir sem perder a face. Compare serviços com calma quando negociar: <i>The other room was quieter</i>, <i>This hotel is more expensive than the last one, so I expected hot water.</i> O erro brasileiro é traduzir <i>quero falar com o gerente agora</i> em tom de ordem; em inglês, <i>Could I speak to the manager, please?</i> chega ao mesmo lugar sem fechar a porta. Quem reclama com fato + pedido claro costuma sair com quarto novo; quem grita, com desculpa vazia.</p>",
examples:[["I am afraid there is a problem with our room.","Receio que haja um problema com nosso quarto."],["There seems to be a mistake with the bill.","Parece haver um erro na conta."],["Could we change rooms? Ours is very noisy.","Poderíamos trocar de quarto? O nosso é muito barulhento."],["I was expecting a quiet room, as I asked in my email.","Eu esperava um quarto silencioso, como pedi no meu e-mail."]],
questions:[["'I am afraid there is a problem' aqui significa:",["Receio que haja um problema (fórmula educada)","Estou com medo do quarto","Tenho medo de você"],0,"I am afraid introduz notícia ruim com educação."],["Qual reclamação soa melhor?",["You made a mistake with the bill!","There seems to be a mistake with the bill.","Mistake bill you now!"],1,"Seems to be amacia e deixa o outro corrigir."],["Qual é a ordem eficaz da reclamação?",["Gritar, acusar, sair","Pedir desconto antes de explicar","Abertura suave, fato, pedido de solução"],2,"Suavizar, descrever o fato e pedir solução concreta."],["Para falar com o gerente com educação:",["Manager now!","Could I speak to the manager, please?","I want manager speak."],1,"Could I speak to... é o pedido educado padrão."]],
vocabUse:[["I am afraid","I am afraid the room is not clean.","Receio que o quarto não esteja limpo."],["seems to be","There seems to be no hot water.","Parece que não há água quente."],["change rooms","Could we change rooms tonight?","Poderíamos trocar de quarto esta noite?"],["expecting","I was expecting breakfast to be included.","Eu esperava que o café da manhã estivesse incluído."]],
dialogue:[["Sara","Excuse me, I am afraid there is a problem with our room.","Com licença, receio que haja um problema com nosso quarto."],["Ben","I am sorry to hear that. What is wrong?","Sinto muito ouvir isso. O que há de errado?"],["Sara","The shower is not working, and the room is very noisy.","O chuveiro não está funcionando, e o quarto é muito barulhento."],["Ben","Would you like to change rooms? We have a quieter one.","Você gostaria de trocar de quarto? Temos um mais silencioso."]]},
// U6 A5
{explain:"<p>Anúncio de aeroporto segue roteiro fixo, e conhecer o roteiro é metade da compreensão. Abertura: <i>Attention, please</i> ou <i>This is a final call for flight...</i>. Depois vêm destino, portão e mudança: <i>Passengers travelling to London, your flight is delayed until 6.30. Please go to gate 12.</i> As palavras que decidem sua vida são <b>delayed until</b> (atrasado até), <b>cancelled</b>, <b>boarding</b> (embarque), <b>final call</b> (última chamada) e <b>baggage claim</b> (retirada de bagagem). Números de voo e portão são ditos devagar, dígito a dígito: <i>gate one-two</i> pode ser portão 12.</p><p>Ouça em camadas: primeiro, é o meu voo? Depois, o que mudou: horário, portão ou cancelamento? Por fim, o que devo fazer: esperar, ir ao portão, procurar o balcão? Condicionais aparecem nas instruções: <i>If your flight is cancelled, please go to the information desk.</i> Não tente traduzir o anúncio inteiro; ele se repete, e a segunda vez confirma a primeira. Anote só voo, novo horário e portão. Se não entender, a pergunta indireta salva: <i>Excuse me, could you tell me if flight BA249 is delayed?</i> Entender anúncio é menos sobre ouvido perfeito e mais sobre saber onde a informação importante mora dentro da frase.</p>",
examples:[["This is a final call for flight BA249 to London.","Esta é a última chamada para o voo BA249 para Londres."],["Your flight is delayed until six thirty.","Seu voo está atrasado até as seis e meia."],["Please go to gate twelve for boarding.","Por favor, vá ao portão doze para o embarque."],["If your flight is cancelled, go to the information desk.","Se seu voo for cancelado, vá ao balcão de informações."]],
questions:[["Você ouve 'final call'. O que isso significa?",["Última chamada para embarcar","O voo foi cancelado","O portão mudou de cidade"],0,"Final call é a última chamada de embarque."],["'Delayed until 6.30' quer dizer:",["Cancelado às 6.30","Atrasado até as 6.30","Embarque às 6.30 em ponto sempre"],1,"Delayed until indica novo horário previsto."],["Qual é a ordem certa de escuta do anúncio?",["Traduzir tudo, depois agir","Anotar só os adjetivos","É meu voo? O que mudou? O que faço?"],2,"Identificar voo, mudança e ação necessária."],["Onde você retira a bagagem?",["At baggage claim","At the gate","At boarding"],0,"Baggage claim é a área de retirada de bagagem."]],
vocabUse:[["final call","This is the final call for passengers to Madrid.","Esta é a última chamada para passageiros para Madri."],["boarding","Boarding starts twenty minutes before the flight.","O embarque começa vinte minutos antes do voo."],["gate","Our gate changed from 5 to 9.","Nosso portão mudou do 5 para o 9."],["information desk","Ask at the information desk if you are lost.","Pergunte no balcão de informações se você estiver perdido."]],
dialogue:[["Ana","Attention, please. Flight BA249 to London is delayed until six thirty.","Atenção, por favor. O voo BA249 para Londres está atrasado até as seis e meia."],["Leo","Did she say gate twelve or gate two?","Ela disse portão doze ou portão dois?"],["Ana","Gate twelve. Boarding will start at six.","Portão doze. O embarque começará às seis."],["Leo","Good. If it is cancelled, we go to the information desk.","Ótimo. Se for cancelado, vamos ao balcão de informações."]]},
// U6 A6
{explain:"<p>E-mail de reserva guarda as informações que evitam problema na chegada. Procure quatro dados: <b>confirmation number</b> (número de confirmação), datas de <i>check-in</i> e <i>check-out</i>, horário limite de chegada e <b>cancellation policy</b> (política de cancelamento), que diz até quando você pode cancelar sem pagar. Frases como <i>Breakfast is included</i> e <i>Parking is available for an extra charge</i> decidem o custo real. <i>Please note that...</i> introduz aviso importante: <i>Please note that reception closes at 10 p.m.</i> Quem lê isso não chega à meia-noite esperando porta aberta.</p><p>Na resposta a uma reclamação, o hotel costuma seguir o roteiro: agradecer, pedir desculpas, explicar e oferecer algo. <i>Thank you for your email. We apologise for the noise. We would like to offer you a free breakfast.</i> Note <b>apologise for</b> + coisa, e <b>offer</b> + pessoa + coisa. Ao ler, separe fato de cortesia: a desculpa é cortesia; a oferta concreta — quarto novo, desconto, reembolso — é o fato que importa. Se a oferta não resolve, responda com o mesmo roteiro educado da aula anterior: fato, expectativa, pedido. Guardar e-mails de reserva numa pasta só, com número de confirmação no assunto, transforma leitura em proteção prática durante a viagem inteira.</p>",
examples:[["Your confirmation number is HTL4821.","Seu número de confirmação é HTL4821."],["Please note that reception closes at ten p.m.","Observe que a recepção fecha às dez da noite."],["We apologise for the noise during your stay.","Pedimos desculpas pelo barulho durante sua estadia."],["We would like to offer you a free breakfast.","Gostaríamos de oferecer a você um café da manhã grátis."]],
questions:[["Num e-mail de reserva, 'cancellation policy' diz:",["O cardápio do café","Até quando cancelar sem pagar","O número do quarto"],1,"A política de cancelamento define prazos e custos."],["'Please note that reception closes at 10 p.m.' é:",["Um elogio","Uma oferta","Um aviso importante"],2,"Please note that introduz aviso que exige atenção."],["Qual frase de desculpa está certa?",["We apologise for the noise.","We apologise the noise for.","We apologise to noise."],0,"Apologise for + a coisa pela qual se pede desculpa."],["Numa resposta a reclamação, o fato que importa é:",["O tamanho da assinatura","A cor do logotipo","A oferta concreta de solução"],2,"Separe cortesia de oferta concreta: quarto, desconto, reembolso."]],
vocabUse:[["confirmation number","Keep your confirmation number in your phone.","Guarde seu número de confirmação no celular."],["included","Breakfast is included in the price.","O café da manhã está incluído no preço."],["apologise for","They apologised for the delay.","Eles pediram desculpas pelo atraso."],["offer","The hotel offered us a bigger room.","O hotel nos ofereceu um quarto maior."]],
dialogue:[["Nina","Did the hotel reply to your email, Liam?","O hotel respondeu ao seu e-mail, Liam?"],["Liam","Yes. They apologised for the noise and offered a free breakfast.","Sim. Pediram desculpas pelo barulho e ofereceram café da manhã grátis."],["Nina","And what is our confirmation number for the next hotel?","E qual é nosso número de confirmação do próximo hotel?"],["Liam","HTL4821. Check-in is from two p.m.","HTL4821. O check-in é a partir das duas da tarde."]]},
// U6 A7
{explain:"<p>Resolver problema na recepção é uma conversa com começo, meio e fim. Começo: cumprimento e identificação. <i>Good evening. I am in room 204.</i> Meio: o fato, curto e claro. <i>There is no hot water, and the window does not close.</i> Depois, o pedido com alternativa, que mostra flexibilidade: <i>Could someone fix it tonight, or could we move to another room?</i> Oferecer duas saídas aumenta muito a chance de um sim, porque a pessoa escolhe a mais fácil para ela. Fim: agradecimento e confirmação do combinado: <i>Thank you. So someone will come at eight?</i></p><p>Comparações ajudam a negociar sem brigar: <i>This room is smaller and noisier than the one in the photos.</i> Use <i>than</i> depois do comparativo e lembre: adjetivo curto ganha <i>-er</i> (<i>quieter, cheaper</i>), adjetivo longo usa <i>more</i> (<i>more comfortable</i>), e <i>better/worse</i> são irregulares. O erro brasileiro é <i>more quieter</i>, dobrando a marca. Se a primeira resposta for não, suba um degrau com calma: <i>I understand. Is there anything else you could do?</i> Essa pergunta aberta convida a pessoa a inventar solução. E confirme nomes e horários repetindo: repetir não é desconfiança, é como adultos fecham acordo em qualquer idioma.</p>",
examples:[["Good evening. I am in room 204, and there is no hot water.","Boa noite. Estou no quarto 204, e não há água quente."],["Could someone fix it tonight, or could we move rooms?","Alguém poderia consertar esta noite, ou poderíamos mudar de quarto?"],["This room is noisier than the one in the photos.","Este quarto é mais barulhento que o das fotos."],["Is there anything else you could do?","Há mais alguma coisa que você poderia fazer?"]],
questions:[["Qual comparativo está correto?",["quieter","more quieter","most quieter than"],0,"Adjetivo curto usa -er, sem more: quieter."],["Por que oferecer duas soluções ajuda?",["Porque confunde a pessoa","Porque ela escolhe a mais fácil e diz sim","Porque é regra gramatical"],1,"Duas saídas aumentam a chance de acordo."],["Qual abertura na recepção funciona melhor?",["Room 204 problem now!","You hotel bad.","Good evening. I am in room 204."],2,"Cumprimento + identificação abre a conversa."],["'Better' e 'worse' são:",["Verbos no passado","Comparativos irregulares de good e bad","Nomes de quartos"],1,"Good vira better; bad vira worse."]],
vocabUse:[["fix","Can someone fix the shower today?","Alguém pode consertar o chuveiro hoje?"],["move rooms","We moved rooms because of the noise.","Mudamos de quarto por causa do barulho."],["quieter","This street is quieter at night.","Esta rua é mais silenciosa à noite."],["anything else","Is there anything else I can do for you?","Há mais alguma coisa que eu possa fazer por você?"]],
dialogue:[["Ella","Good evening. I am in room 204, and there is no hot water.","Boa noite. Estou no quarto 204, e não há água quente."],["Kai","I am very sorry. Could someone fix it tonight for you?","Sinto muito. Alguém poderia consertar esta noite para você?"],["Ella","That would be great, or we could move to a quieter room.","Seria ótimo, ou poderíamos mudar para um quarto mais silencioso."],["Kai","Room 310 is quieter and bigger. I will move you now.","O quarto 310 é mais silencioso e maior. Vou mudar vocês agora."]]},
// U6 A8
{explain:"<p>E-mail de reclamação educado segue a mesma lógica da conversa, mas por escrito cada peça fica registrada. Assunto específico: <i>Problem with room 204, 12-14 June</i>. Abertura com contexto: <i>Dear Sir or Madam, I stayed at your hotel from 12 to 14 June.</i> Fatos em ordem, sem exagero: <i>The shower did not work on the first night, and the room was very noisy.</i> Depois, o que você fez na hora: <i>I spoke to reception, and they promised to fix it.</i> Isso mostra que você deu chance de resolver antes de escrever.</p><p>Pedido claro e proporcional fecha o texto: <i>I would like a partial refund for the first night.</i> <b>I would like</b> é firme e educado; <i>I want</i> soa ordem. Dê prazo gentil: <i>I look forward to your reply within seven days.</i> Termine com <i>Kind regards</i> e dados de contato. Evite ameaças na primeira mensagem e evite <i>you people</i> ou insultos, que fazem o leitor parar de ajudar. Anexe recibo e número de confirmação: prova curta vale mais que adjetivo forte. Quem escreve fato, tentativa anterior e pedido proporcional costuma receber resposta; quem escreve raiva em caixa alta recebe silêncio educado.</p>",
examples:[["I stayed at your hotel from 12 to 14 June.","Fiquei no seu hotel de 12 a 14 de junho."],["I spoke to reception, and they promised to fix it.","Falei com a recepção, e eles prometeram consertar."],["I would like a partial refund for the first night.","Eu gostaria de um reembolso parcial pela primeira noite."],["I look forward to your reply within seven days.","Aguardo sua resposta dentro de sete dias."]],
questions:[["Qual pedido escrito soa firme e educado?",["I would like a partial refund for the first night.","I want money now!","Give refund or else."],0,"I would like + pedido proporcional é firme sem ser rude."],["Por que mencionar que você falou com a recepção?",["Para encher o texto","Para mostrar que deu chance de resolver","Para pedir desconto maior sempre"],1,"Mostra boa-fé e fortalece a reclamação."],["Qual assunto é melhor?",["BAD HOTEL!!!","Hello","Problem with room 204, 12-14 June"],2,"Assunto específico facilita identificar a reserva."],["O que anexar ao e-mail?",["Recibo e número de confirmação","Fotos de família","Nada nunca"],0,"Prova curta sustenta o pedido."]],
vocabUse:[["partial refund","They gave us a partial refund for the noise.","Eles nos deram um reembolso parcial pelo barulho."],["promise to","Reception promised to send someone at eight.","A recepção prometeu enviar alguém às oito."],["within seven days","Please reply within seven days.","Por favor, responda dentro de sete dias."],["stay at","We stayed at a small hotel near the beach.","Ficamos em um hotel pequeno perto da praia."]],
dialogue:[["Lia","How do I start the complaint email, Max?","Como começo o e-mail de reclamação, Max?"],["Max","With the facts: dates, room number, and the problem.","Com os fatos: datas, número do quarto e o problema."],["Lia","And I say I would like a partial refund?","E digo que gostaria de um reembolso parcial?"],["Max","Yes, and attach the receipt. Polite and clear wins.","Sim, e anexe o recibo. Educado e claro vence."]]},
// U6 A9
{explain:"<p>Na missão da viagem com imprevistos, os phrasal verbs fazem o trabalho pesado. <b>Check in</b> no hotel ou voo, <b>check out</b> ao sair, <b>get on</b> o ônibus, trem ou avião e <b>get off</b> ao descer — repare: <i>get on the bus</i>, mas <i>get in the car</i>, porque carro é espaço fechado pequeno. <b>Look for</b> é procurar: <i>I am looking for my passport</i>. <b>Pick up</b> é pegar alguém ou algo: <i>The taxi will pick us up at six.</i> Cada verbo com sua partícula forma uma unidade; trocar a partícula muda o sentido, como <i>look for</i> (procurar) contra <i>look after</i> (cuidar).</p><p>Imprevisto pede condicional de plano B: <i>If the train is late, we will take a taxi.</i> Estrutura: <i>if</i> + presente, <i>will</i> + verbo — sem <i>will</i> depois do <i>if</i>, erro comum de brasileiro. Junte tudo numa sequência real: voo atrasado, pergunta indireta no balcão, pedido educado, plano B com condicional, comparação de opções (<i>The train is cheaper but slower than the taxi</i>). Missão cumprida não é viagem sem problema; é problema resolvido em inglês, com calma, usando a peça certa em cada momento. Antes de viajar de verdade, ensaie essa sequência em voz alta duas vezes: a boca aprende o caminho antes do imprevisto.</p>",
examples:[["We checked in at the hotel and then looked for a restaurant.","Fizemos check-in no hotel e depois procuramos um restaurante."],["Get on the number 5 bus and get off at the museum.","Pegue o ônibus número 5 e desça no museu."],["If the train is late, we will take a taxi.","Se o trem atrasar, pegaremos um táxi."],["The train is cheaper but slower than the taxi.","O trem é mais barato, mas mais lento que o táxi."]],
questions:[["Qual frase está correta?",["Get on the car, please.","Get in the car, please.","Get off the car in."],1,"Carro usa get in; ônibus e trem usam get on."],["'I am looking for my passport' significa:",["Estou cuidando do passaporte","Estou olhando o passaporte","Estou procurando meu passaporte"],2,"Look for é procurar; look after é cuidar."],["Qual condicional está certa?",["If the train is late, we will take a taxi.","If the train will be late, we take taxi.","If late train, will we taxi take."],0,"If + presente, will + verbo no resultado."],["'Pick us up at six' significa:",["Nos deixar às seis","Nos acordar às seis","Nos pegar às seis"],2,"Pick up é pegar alguém em um lugar."]],
vocabUse:[["check in","We checked in online before the flight.","Fizemos check-in online antes do voo."],["get on / get off","Get on at Central and get off at the beach.","Suba na Central e desça na praia."],["look for","She is looking for a cheaper hotel.","Ela está procurando um hotel mais barato."],["pick up","The driver will pick you up at the airport.","O motorista vai pegar você no aeroporto."]],
dialogue:[["Eva","Our flight is delayed. If we miss the train, we will take a taxi.","Nosso voo está atrasado. Se perdermos o trem, pegaremos um táxi."],["Sam","Could you tell me where the taxi desk is?","Você poderia me dizer onde fica o balcão de táxis?"],["Eva","Over there. And I am still looking for my boarding pass.","Ali. E ainda estou procurando meu cartão de embarque."],["Sam","It is in your bag. Let us check in online first.","Está na sua bolsa. Vamos fazer check-in online primeiro."]]},
// U6 A10
{explain:"<p>Revisão da unidade: educação em inglês tem três ferramentas principais. Pedido direto amaciado: <i>Could you...?</i> e <i>Would you mind</i> + <i>-ing</i>, lembrando que <i>No, of course not</i> aceita o pedido. Permissão própria: <i>Do you mind if I...?</i> e <i>Could I have...?</i> Pergunta indireta: moldura educada + ordem afirmativa, com <i>if/whether</i> nas perguntas de sim ou não. O teste rápido continua valendo: se depois de <i>where/what/when</i> vem sujeito antes do verbo, você acertou; se vem <i>is/are/does</i> logo depois da palavra de pergunta, a ordem antiga vazou.</p><p>Some as peças de apoio: reclamação com <i>I am afraid</i>, <i>there seems to be</i>, fato e pedido concreto; comparativos para negociar (<i>quieter, cheaper, more comfortable, better, worse</i>, sempre com <i>than</i>); phrasal verbs de viagem (<i>check in, get on, look for, pick up</i>); e condicional de plano B (<i>If it rains, we will stay at the hotel</i>). Avalie-se numa cena completa: chegar, descobrir problema, perguntar indiretamente, reclamar com educação e fechar acordo repetindo o combinado. Se a cena sai sem traduzir do português frase a frase, você não decorou a unidade — você aprendeu a viajar nela.</p>",
examples:[["Would you mind waiting here for a moment?","Você se importaria de esperar aqui por um momento?"],["Could you tell me if breakfast is included?","Você poderia me dizer se o café da manhã está incluído?"],["This room is more comfortable than the last one.","Este quarto é mais confortável que o anterior."],["If it rains, we will stay at the hotel.","Se chover, ficaremos no hotel."]],
questions:[["Qual pergunta indireta está correta?",["Could you tell me where the lift is?","Could you tell me where is the lift?","Could you tell me is the lift where?"],0,"Ordem afirmativa depois da moldura: the lift is."],["Responder 'No, of course not' a 'Would you mind...?' significa:",["Recusa total","Aceita, não se importa","Não entendeu"],1,"Não me importo: pode fazer."],["Qual comparativo está certo?",["more cheaper than","cheapest than","cheaper than"],2,"Adjetivo curto: -er + than, sem more."],["Qual frase junta plano B corretamente?",["If it will rain, we stay.","If it rains, we will stay at the hotel.","If rains it, will stay we."],1,"If + presente, will + verbo."]],
vocabUse:[["Would you mind","Would you mind speaking more slowly?","Você se importaria de falar mais devagar?"],["more comfortable","The new room is more comfortable.","O quarto novo é mais confortável."],["check out","We check out at eleven tomorrow.","Fazemos check-out às onze amanhã."],["plan B","If the bus is full, our plan B is a taxi.","Se o ônibus estiver lotado, nosso plano B é um táxi."]],
dialogue:[["Nora","Excuse me, could you tell me where check-out is?","Com licença, você poderia me dizer onde é o check-out?"],["Alex","At reception, next to the lift.","Na recepção, ao lado do elevador."],["Nora","And would you mind calling a taxi for us?","E você se importaria de chamar um táxi para nós?"],["Alex","No, of course not. If traffic is bad, it will take thirty minutes.","Não, claro que não. Se o trânsito estiver ruim, levará trinta minutos."]]}
]
];
const B1_DEEP_67=[
 [
  {
   "explain": "<p>Antes de falar de mídia em inglês, separe três campos que o português mistura. <strong>Media</strong> é o conjunto dos meios de comunicação: TV, rádio, jornais, sites e redes sociais. <strong>Social media</strong> são só as plataformas sociais, como Instagram e TikTok. Já <strong>technology</strong> é a tecnologia em si: aparelhos, aplicativos e sistemas. Por isso dizemos <em>I saw it on social media</em> (vi nas redes sociais), mas <em>new technology changes how we work</em> (a tecnologia nova muda como trabalhamos). Repare na preposição: notícia, foto e vídeo aparecem <em>on</em> TV, <em>on</em> the internet, <em>on</em> Instagram, porque pensamos numa superfície ou plataforma. Jornal impresso e revista pedem <em>in</em>: <em>in the newspaper</em>. Errar isso é típico de brasileiro, que traduz 'na TV' e 'no jornal' com a mesma preposição.</p><p>Monte o vocabulário em blocos de uso, não solto. Quem produz: <em>journalist</em> (jornalista), <em>presenter</em> (apresentador), <em>editor</em> (editor). O que circula: <em>news</em> (notícia, incontável: nunca <em>a news</em>), <em>headline</em> (manchete), <em>article</em> (artigo/matéria), <em>advertisement</em> ou <em>ad</em> (anúncio). O que você faz: <em>post</em> (postar), <em>share</em> (compartilhar), <em>upload</em> (enviar arquivo), <em>download</em> (baixar), <em>stream</em> (assistir/ouvir online sem baixar). Quantificadores de uso entram aqui: <em>a lot of people</em>, <em>most teenagers</em>, <em>few newspapers</em>, <em>many apps</em>. <em>News</em> pede <em>much</em> ou <em>a lot of</em>, nunca <em>many news</em>. Frase completa: <em>Most teenagers get their news on social media, but few read a newspaper every day.</em> Você já ativou vocabulário, preposição e quantificador numa frase só, que é como a prova e a conversa real cobram.</p>",
   "examples": [
    [
     "I read the headline in the newspaper, then I watched the report on TV.",
     "Li a manchete no jornal e depois assisti à reportagem na TV."
    ],
    [
     "Most of my friends get their news on social media.",
     "A maioria dos meus amigos se informa pelas redes sociais."
    ],
    [
     "She posted a video and a lot of people shared it.",
     "Ela postou um vídeo e muita gente compartilhou."
    ],
    [
     "Few people download music now; they stream it.",
     "Poucas pessoas baixam música agora; elas ouvem online."
    ]
   ],
   "questions": [
    [
     "Where did you see that photo? — ___ Instagram.",
     [
      "In",
      "On",
      "At"
     ],
     1,
     "Plataforma usa on: on Instagram, on TV, on the internet."
    ],
    [
     "Qual frase está correta?",
     [
      "I heard many news yesterday.",
      "I heard some news yesterday.",
      "I heard a news yesterday."
     ],
     1,
     "News é incontável: some news / a lot of news, nunca a news nem many news."
    ],
    [
     "___ teenagers read a printed newspaper every day. (quase nenhum)",
     [
      "Most",
      "Few",
      "A lot of"
     ],
     1,
     "Few = poucos, quase nenhum, para contáveis no plural."
    ],
    [
     "The journalist wrote an ___ about the new app.",
     [
      "advertisement",
      "article",
      "headline"
     ],
     1,
     "Article é a matéria/artigo; headline é só a manchete."
    ]
   ],
   "vocabUse": [
    [
     "headline",
     "The headline was short but shocking.",
     "A manchete era curta, mas chocante."
    ],
    [
     "share",
     "Please share this post with your class.",
     "Por favor, compartilhe esta postagem com sua turma."
    ],
    [
     "stream",
     "We stream films instead of downloading them.",
     "Assistimos a filmes online em vez de baixá-los."
    ],
    [
     "editor",
     "The editor changed the title of the article.",
     "O editor mudou o título da matéria."
    ]
   ],
   "dialogue": [
    [
     "Maya",
     "Where do you get your news, Rafael?",
     "Onde você se informa, Rafael?"
    ],
    [
     "Rafael",
     "Mostly on social media, but I check the newspaper too.",
     "Principalmente nas redes sociais, mas também confiro o jornal."
    ],
    [
     "Maya",
     "Good idea. A lot of posts are not true.",
     "Boa ideia. Muitas postagens não são verdadeiras."
    ],
    [
     "Rafael",
     "Exactly. I always read the whole article, not only the headline.",
     "Exatamente. Eu sempre leio a matéria inteira, não só a manchete."
    ]
   ]
  },
  {
   "explain": "<p>A voz passiva no presente responde a uma pergunta simples: o que importa é <strong>quem faz</strong> ou <strong>o que recebe a ação</strong>? Quando o produto importa mais que o fabricante, o inglês coloca o produto na frente. A estrutura tem três peças obrigatórias: sujeito que recebe + <em>be</em> no presente (<em>is/are</em>) + particípio passado do verbo principal. Veja: <em>This phone is made in China.</em> Peça por peça: <em>this phone</em> recebe a ação, <em>is</em> marca presente e singular, <em>made</em> é o particípio de <em>make</em>. No plural, só o <em>be</em> muda: <em>These shoes are made in Brazil.</em> O particípio nunca muda.</p><p>O erro clássico do brasileiro é esquecer o <em>be</em> e dizer <em>this phone made in China</em>, que soa como passado ativo incompleto. Outro erro é usar o infinitivo: <em>is make</em>. Guarde particípios frequentes desta unidade: <em>made, used, sold, produced, written, spoken, built</em>. Uso real: descrever produtos, processos e regras. <em>English is spoken in many countries. This app is used by millions of people. The photos are stored online.</em> Compare com a ativa: <em>Millions of people use this app</em> foca nas pessoas; a passiva foca no app. Para negar, negue o <em>be</em>: <em>isn't made here</em>. Para perguntar, inverta: <em>Is it made of plastic?</em> Repare em <em>made of</em> para material visível e <em>made in</em> para lugar de fabricação: confundir os dois muda o sentido da frase inteira.</p>",
   "examples": [
    [
     "This app is used by millions of students.",
     "Este aplicativo é usado por milhões de estudantes."
    ],
    [
     "These T-shirts are made in Brazil.",
     "Estas camisetas são feitas no Brasil."
    ],
    [
     "English is spoken in Canada and Australia.",
     "Inglês é falado no Canadá e na Austrália."
    ],
    [
     "Is this bottle made of glass or plastic?",
     "Esta garrafa é feita de vidro ou de plástico?"
    ]
   ],
   "questions": [
    [
     "This car ___ in Japan.",
     [
      "is made",
      "makes",
      "is make"
     ],
     0,
     "Passiva presente: is + particípio made."
    ],
    [
     "The photos ___ online every day.",
     [
      "store",
      "are stored",
      "is stored"
     ],
     1,
     "Sujeito plural photos pede are + particípio."
    ],
    [
     "Qual pergunta está correta?",
     [
      "Is this cheese made in France?",
      "Does this cheese made in France?",
      "Is this cheese make in France?"
     ],
     0,
     "Pergunta passiva inverte o be: Is + sujeito + particípio?"
    ],
    [
     "Paper ___ from wood.",
     [
      "are produced",
      "produces",
      "is produced"
     ],
     2,
     "Paper é singular incontável: is produced."
    ]
   ],
   "vocabUse": [
    [
     "is made of",
     "This table is made of wood.",
     "Esta mesa é feita de madeira."
    ],
    [
     "is used for",
     "This button is used for recording videos.",
     "Este botão é usado para gravar vídeos."
    ],
    [
     "are sold",
     "Tickets are sold online only.",
     "Os ingressos são vendidos só online."
    ],
    [
     "is spoken",
     "Portuguese is spoken in Angola too.",
     "Português também é falado em Angola."
    ]
   ],
   "dialogue": [
    [
     "Leo",
     "Where is your phone made, Mia?",
     "Onde seu celular é fabricado, Mia?"
    ],
    [
     "Mia",
     "It is made in China, but the app is developed in Brazil.",
     "Ele é fabricado na China, mas o aplicativo é desenvolvido no Brasil."
    ],
    [
     "Leo",
     "Really? It is used by a lot of people here.",
     "Sério? Ele é usado por muita gente aqui."
    ],
    [
     "Mia",
     "Yes, and the updates are sent every month.",
     "Sim, e as atualizações são enviadas todo mês."
    ]
   ]
  },
  {
   "explain": "<p>A passiva no passado conta a história de invenções, prédios e descobertas quando o fato importa mais que a pessoa, ou quando nem sabemos quem fez. A estrutura é a mesma da aula anterior, só o <em>be</em> anda para o passado: <em>was</em> no singular, <em>were</em> no plural, sempre + particípio. <em>The bridge was built in 1960.</em> <em>The first computers were invented in the 1940s.</em> O particípio continua igual: quem carrega o tempo é o <em>be</em>, nunca o verbo principal. Por isso <em>was build</em> e <em>were invent</em> estão errados: falta o particípio <em>built/invented</em>.</p><p>Quando o autor importa, acrescente <em>by</em> + pessoa no fim: <em>The telephone was invented by Alexander Graham Bell.</em> Sem <em>by</em>, a frase foca no objeto; com <em>by</em>, você entrega o crédito. Não use <em>for</em> nem <em>of</em> para o autor: o brasileiro diz <em>invented for Bell</em> traduzindo 'por', mas o inglês exige <em>by</em>. Particípios irregulares que você vai usar muito: <em>build–built, write–written, send–sent, sell–sold, make–made, discover–discovered</em> (regular). Monte frases de museu e de notícia: <em>This house was built 100 years ago. The message was sent yesterday. The photos were taken at night.</em> Negativa e pergunta seguem o <em>be</em>: <em>wasn't built, Were they invented in the USA?</em> Se você domina <em>was/were + particípio</em>, já consegue narrar qualquer invenção sem travar no sujeito desconhecido.</p>",
   "examples": [
    [
     "The first smartphone was invented in the 1990s.",
     "O primeiro smartphone foi inventado nos anos 1990."
    ],
    [
     "These houses were built a hundred years ago.",
     "Estas casas foram construídas há cem anos."
    ],
    [
     "The book was written by a young journalist.",
     "O livro foi escrito por uma jovem jornalista."
    ],
    [
     "Were the photos taken with a phone?",
     "As fotos foram tiradas com um celular?"
    ]
   ],
   "questions": [
    [
     "The museum ___ in 1920.",
     [
      "is build",
      "was built",
      "were built"
     ],
     1,
     "Singular no passado: was + particípio built."
    ],
    [
     "The songs ___ by a Brazilian singer.",
     [
      "was recorded",
      "were recorded",
      "recorded was"
     ],
     1,
     "Songs é plural: were recorded."
    ],
    [
     "The radio was invented ___ Marconi.",
     [
      "of",
      "by",
      "for"
     ],
     1,
     "Autor da ação na passiva usa by."
    ],
    [
     "Qual frase está errada?",
     [
      "They were invented in Japan.",
      "The message was sent yesterday.",
      "The bridge was build in 1970."
     ],
     2,
     "Depois de was vem particípio: was built, não was build."
    ]
   ],
   "vocabUse": [
    [
     "was built",
     "Our school was built in 1985.",
     "Nossa escola foi construída em 1985."
    ],
    [
     "were invented",
     "Video games were invented in the 1950s.",
     "Os videogames foram inventados nos anos 1950."
    ],
    [
     "was written by",
     "This article was written by Ana.",
     "Esta matéria foi escrita pela Ana."
    ],
    [
     "were taken",
     "The pictures were taken at sunrise.",
     "As fotos foram tiradas ao nascer do sol."
    ]
   ],
   "dialogue": [
    [
     "Ben",
     "When was this bridge built, Sara?",
     "Quando esta ponte foi construída, Sara?"
    ],
    [
     "Sara",
     "It was built in 1960, by engineers from Brazil.",
     "Ela foi construída em 1960, por engenheiros do Brasil."
    ],
    [
     "Ben",
     "And those old machines?",
     "E aquelas máquinas antigas?"
    ],
    [
     "Sara",
     "They were invented in England and brought here by ship.",
     "Elas foram inventadas na Inglaterra e trazidas para cá de navio."
    ]
   ]
  },
  {
   "explain": "<p>Reported speech é contar o que outra pessoa disse sem repetir as aspas. No nível básico, você precisa de duas escolhas certas: <em>said</em> ou <em>told</em>, e o tempo verbal andando um passo para trás, o chamado backshift. <em>Said</em> não pede pessoa depois: <em>She said (that) she was tired.</em> <em>Told</em> exige a pessoa que ouviu: <em>She told me (that) she was tired.</em> O erro número um do brasileiro é <em>she said me</em> e <em>she told that...</em> sem pessoa. Guarde como bloco: <em>said (that)</em>, <em>told me/you/him/her/us/them (that)</em>.</p><p>O backshift simples funciona assim: presente vira passado, <em>will</em> vira <em>would</em>, <em>can</em> vira <em>could</em>. Direto: <em>'I am busy. I will call you.'</em> Reportado: <em>He said he was busy and he would call me.</em> Repare que os pronomes também mudam conforme quem conta: <em>I</em> vira <em>he</em>, <em>you</em> vira <em>me</em>. Não é decoreba: é lógica de ponto de vista. Se a frase original é um fato ainda verdadeiro, o presente pode ficar: <em>She said the earth is round</em> é aceitável, mas na prova do B1 o backshift é a escolha segura. Perguntas reportadas básicas usam <em>asked</em>: <em>He asked if I was ready</em>, sem inversão e sem ponto de interrogação. Treine transformando falas reais do seu dia: cada <em>ele disse que...</em> em português vira <em>he said/told me that...</em> com o verbo um passo atrás.</p>",
   "examples": [
    [
     "Maya said that she was busy.",
     "A Maya disse que estava ocupada."
    ],
    [
     "Tom told me that he would call later.",
     "O Tom me disse que ligaria depois."
    ],
    [
     "She said she could help us.",
     "Ela disse que podia nos ajudar."
    ],
    [
     "He asked if I was ready.",
     "Ele perguntou se eu estava pronto."
    ]
   ],
   "questions": [
    [
     "Ana ___ me that the app was free.",
     [
      "said",
      "told",
      "spoke"
     ],
     1,
     "Told pede a pessoa: told me."
    ],
    [
     "'I am tired.' → He said he ___ tired.",
     [
      "was",
      "be",
      "is"
     ],
     0,
     "Backshift: am/is vira was."
    ],
    [
     "'I will help you.' → She told me she ___ help me.",
     [
      "can",
      "will",
      "would"
     ],
     2,
     "Will vira would no reported speech."
    ],
    [
     "Qual frase está correta?",
     [
      "He said me the news.",
      "He told that he was late.",
      "He told us that he was late."
     ],
     2,
     "Told + pessoa (us) + that. Said não leva pessoa."
    ]
   ],
   "vocabUse": [
    [
     "said that",
     "The presenter said that the show was live.",
     "O apresentador disse que o programa era ao vivo."
    ],
    [
     "told me",
     "My brother told me he had a new phone.",
     "Meu irmão me disse que tinha um celular novo."
    ],
    [
     "would",
     "She said she would send the link.",
     "Ela disse que enviaria o link."
    ],
    [
     "asked if",
     "He asked if the video was ready.",
     "Ele perguntou se o vídeo estava pronto."
    ]
   ],
   "dialogue": [
    [
     "Tom",
     "What did Ana say about the meeting?",
     "O que a Ana disse sobre a reunião?"
    ],
    [
     "Nina",
     "She said it was cancelled.",
     "Ela disse que foi cancelada."
    ],
    [
     "Tom",
     "Did she tell you why?",
     "Ela te disse o porquê?"
    ],
    [
     "Nina",
     "She told me the manager was ill and would call us tomorrow.",
     "Ela me disse que o gerente estava doente e nos ligaria amanhã."
    ]
   ]
  },
  {
   "explain": "<p>Listening de notícia curta tem um truque: a informação principal vem nas primeiras frases, e a passiva aparece o tempo todo porque a notícia foca no fato, não no autor. Treine ouvir em camadas. Primeira escuta: só o assunto geral, sem pausar. Segunda: números, nomes e datas, que são os detalhes que a prova cobra. Terceira: os verbos na passiva, como <em>was launched, were sold, is used</em>, que entregam o que aconteceu com cada coisa. Se você tentar traduzir palavra por palavra, perde o fio; quem ouve bem caça blocos: <em>a new app was launched yesterday</em> é um bloco só, 'um app novo foi lançado ontem'.</p><p>Prepare o ouvido para sons que o brasileiro confunde. <em>Was</em> e <em>were</em> em fala rápida ficam fracos, quase um sussurro antes do particípio: o que você realmente ouve é <em>built, launched, invented</em>. Então, ao ouvir um particípio solto, reconstrua a passiva na cabeça. Números grandes também enganam: <em>fifteen</em> (15) tem força no fim, <em>fifty</em> (50) no começo. Anote só palavras-chave, nunca frases inteiras, porque escrever tudo rouba atenção do próximo trecho. Depois de ouvir, resuma em voz alta com reported speech: <em>The presenter said that a new app was launched and that it would be free.</em> Esse resumo fecha o ciclo: você ouviu, entendeu e reproduziu com as estruturas da unidade, que é exatamente a habilidade que o B1 avalia.</p>",
   "examples": [
    [
     "A new app was launched yesterday.",
     "Um novo aplicativo foi lançado ontem."
    ],
    [
     "The presenter said that prices would fall.",
     "O apresentador disse que os preços cairiam."
    ],
    [
     "More than fifty thousand phones were sold in a week.",
     "Mais de cinquenta mil celulares foram vendidos em uma semana."
    ],
    [
     "The report was recorded in São Paulo.",
     "A reportagem foi gravada em São Paulo."
    ]
   ],
   "questions": [
    [
     "Você ouve: 'A new bridge was opened today.' O que aconteceu?",
     [
      "Engenheiros abriram uma loja hoje.",
      "A ponte foi fechada hoje.",
      "Uma ponte nova foi inaugurada hoje."
     ],
     2,
     "Was opened = foi inaugurada/aberta."
    ],
    [
     "Na notícia, 'fifteen thousand' significa:",
     [
      "5 mil",
      "50 mil",
      "15 mil"
     ],
     2,
     "Fifteen = 15; fifty = 50."
    ],
    [
     "Qual resumo usa reported speech corretamente?",
     [
      "The presenter said prices will fall.",
      "The presenter said that prices would fall.",
      "The presenter told that prices would fall."
     ],
     1,
     "Said that + would (backshift de will)."
    ],
    [
     "Ao ouvir só '...were sold...', você conclui que:",
     [
      "algo foi vendido (plural, passado)",
      "algo é vendido todo dia",
      "alguém vendeu algo no futuro"
     ],
     0,
     "Were + particípio = passiva no passado, sujeito plural."
    ]
   ],
   "vocabUse": [
    [
     "was launched",
     "The game was launched last Friday.",
     "O jogo foi lançado na última sexta."
    ],
    [
     "were sold",
     "All the tickets were sold in one hour.",
     "Todos os ingressos foram vendidos em uma hora."
    ],
    [
     "breaking news",
     "Breaking news: the bridge is open again.",
     "Notícia urgente: a ponte está aberta de novo."
    ],
    [
     "according to",
     "According to the report, sales grew fast.",
     "Segundo a reportagem, as vendas cresceram rápido."
    ]
   ],
   "dialogue": [
    [
     "Ella",
     "Did you hear the news about the new app?",
     "Você ouviu a notícia sobre o novo aplicativo?"
    ],
    [
     "Liam",
     "Yes. The presenter said it was launched yesterday.",
     "Sim. O apresentador disse que ele foi lançado ontem."
    ],
    [
     "Ella",
     "And a lot of people downloaded it already.",
     "E muita gente já baixou."
    ],
    [
     "Liam",
     "Fifteen thousand in one day, she said.",
     "Quinze mil em um dia, ela disse."
    ]
   ]
  },
  {
   "explain": "<p>Ler notícia de tecnologia em inglês fica fácil quando você conhece a arquitetura do texto. A <em>headline</em> resume tudo em poucas palavras, muitas vezes sem verbo completo: <em>New app helps blind users</em>. O primeiro parágrafo responde quem, o quê, quando e onde. Os parágrafos do meio trazem detalhes e falas reportadas: <em>The company said the app would be free.</em> O fim traz números e o que vem depois. Lendo nessa ordem, você sabe onde procurar cada resposta em vez de reler o texto inteiro a cada pergunta.</p><p>Use duas estratégias. Primeiro, <em>skimming</em>: passe os olhos por título, primeiro parágrafo e palavras repetidas para pegar o assunto em trinta segundos. Depois, <em>scanning</em>: procure só o dado pedido, como uma data ou um número, sem ler o resto. Palavras desconhecidas raramente bloqueiam: <em>device</em> ao lado de <em>phone</em> e <em>screen</em> só pode ser aparelho. A passiva é sua aliada na leitura: <em>The data is stored safely</em> diz o que acontece com os dados sem você precisar saber quem guarda. Cuidado com falsos amigos: <em>actually</em> é 'na verdade', não 'atualmente'; <em>eventually</em> é 'por fim', não 'eventualmente'. Quantificadores ajudam a interpretar gráficos do texto: <em>most users</em> é maioria, <em>a few users</em> é um grupinho, <em>hardly any</em> é quase ninguém. No fim, feche o texto e diga em português, em duas frases, o que a notícia anunciou e o que a empresa disse que faria: se você consegue, leu de verdade.</p>",
   "examples": [
    [
     "According to the article, most users are teenagers.",
     "Segundo a matéria, a maioria dos usuários é adolescente."
    ],
    [
     "The data is stored on safe servers.",
     "Os dados são guardados em servidores seguros."
    ],
    [
     "The company said the update would arrive in June.",
     "A empresa disse que a atualização chegaria em junho."
    ],
    [
     "Hardly any people read the full article.",
     "Quase ninguém lê a matéria inteira."
    ]
   ],
   "questions": [
    [
     "Numa notícia, onde fica a informação principal?",
     [
      "Nas falas do meio",
      "No último parágrafo",
      "Na manchete e no primeiro parágrafo"
     ],
     2,
     "Manchete + primeiro parágrafo trazem o essencial."
    ],
    [
     "'Actually, the app is free' significa:",
     [
      "Atualmente, o app é grátis.",
      "Na verdade, o app é grátis.",
      "Eventualmente, o app é grátis."
     ],
     1,
     "Actually = na verdade (falso amigo)."
    ],
    [
     "'Most users' quer dizer:",
     [
      "quase nenhum usuário",
      "a maioria dos usuários",
      "poucos usuários"
     ],
     1,
     "Most = a maioria."
    ],
    [
     "Para achar uma data no texto rápido, você usa:",
     [
      "leitura em voz alta",
      "scanning",
      "tradução palavra por palavra"
     ],
     1,
     "Scanning é procurar só o dado pedido."
    ]
   ],
   "vocabUse": [
    [
     "device",
     "This device helps blind people read.",
     "Este aparelho ajuda pessoas cegas a ler."
    ],
    [
     "according to",
     "According to the article, sales doubled.",
     "Segundo a matéria, as vendas dobraram."
    ],
    [
     "update",
     "The update was released this morning.",
     "A atualização foi lançada esta manhã."
    ],
    [
     "hardly any",
     "Hardly any students bought the printed book.",
     "Quase nenhum aluno comprou o livro impresso."
    ]
   ],
   "dialogue": [
    [
     "Kai",
     "Did you read the article about the reading app?",
     "Você leu a matéria sobre o aplicativo de leitura?"
    ],
    [
     "Lia",
     "Yes. It said the app was made for blind users.",
     "Sim. Dizia que o aplicativo foi feito para usuários cegos."
    ],
    [
     "Kai",
     "And the company told reporters it would be free.",
     "E a empresa disse aos repórteres que ele seria gratuito."
    ],
    [
     "Lia",
     "Great. Most people in my class already downloaded it.",
     "Ótimo. A maioria das pessoas da minha turma já baixou."
    ]
   ]
  },
  {
   "explain": "<p>Discutir redes sociais em inglês pede opinião com estrutura, não só <em>I like it</em>. Monte sua fala em três movimentos: posição, razão e exemplo. Posição: <em>In my opinion, social media is useful, but it takes too much time.</em> Razão com <em>because</em>: <em>because we can talk to friends far away</em>. Exemplo concreto: <em>For example, my cousin in Portugal sends me photos every day.</em> Quem ouve entende sua ideia inteira sem você precisar de vocabulário difícil.</p><p>Para concordar e discordar sem soar rude, use amortecedores: <em>I agree with you, but...</em>, <em>That's true, however...</em>, <em>I see your point.</em> Discordar direto com <em>You're wrong</em> fecha a conversa; o inglês prefere <em>I'm not sure about that</em>. Quantificadores deixam sua opinião precisa: em vez de <em>people use phones a lot</em>, diga <em>most teenagers spend hours online, but few check if the news is true</em>. Traga a passiva para soar mais avançado: <em>A lot of fake news is shared every day.</em> E o reported speech para citar outros: <em>My teacher said that phones would be banned in class.</em> Erro típico: traduzir 'eu acho que sim' como <em>I think yes</em>; o certo é <em>I think so</em>, e 'acho que não' é <em>I don't think so</em>. Feche com pergunta ao parceiro, <em>What do you think?</em>, porque speaking é troca, não monólogo decorado.</p>",
   "examples": [
    [
     "In my opinion, social media takes too much of our time.",
     "Na minha opinião, as redes sociais tomam tempo demais da gente."
    ],
    [
     "A lot of fake news is shared every day.",
     "Muita notícia falsa é compartilhada todos os dias."
    ],
    [
     "I agree with you, but phones also help us study.",
     "Concordo com você, mas os celulares também nos ajudam a estudar."
    ],
    [
     "My teacher said phones would be banned in class.",
     "Minha professora disse que os celulares seriam proibidos na aula."
    ]
   ],
   "questions": [
    [
     "'Eu acho que sim' em inglês é:",
     [
      "I think yes.",
      "I think so.",
      "I think that yes."
     ],
     1,
     "I think so / I don't think so são os blocos fixos."
    ],
    [
     "Qual frase discorda com educação?",
     [
      "I'm not sure about that.",
      "No, stop talking.",
      "You're wrong."
     ],
     0,
     "I'm not sure about that amortece a discordância."
    ],
    [
     "Complete: ___ fake news is shared online.",
     [
      "Few",
      "A lot of",
      "Many"
     ],
     1,
     "News é incontável: a lot of fake news."
    ],
    [
     "Para dar um exemplo, você diz:",
     [
      "However",
      "For example",
      "In my opinion"
     ],
     1,
     "For example introduz o exemplo concreto."
    ]
   ],
   "vocabUse": [
    [
     "in my opinion",
     "In my opinion, videos are better than photos.",
     "Na minha opinião, vídeos são melhores que fotos."
    ],
    [
     "fake news",
     "We must check fake news before sharing it.",
     "Precisamos conferir notícias falsas antes de compartilhá-las."
    ],
    [
     "I agree",
     "I agree, but we need limits.",
     "Concordo, mas precisamos de limites."
    ],
    [
     "spend time",
     "Teenagers spend hours online every day.",
     "Adolescentes passam horas online todos os dias."
    ]
   ],
   "dialogue": [
    [
     "Eva",
     "What do you think about social media, Noah?",
     "O que você acha das redes sociais, Noah?"
    ],
    [
     "Noah",
     "In my opinion, it is useful, but a lot of fake news is shared.",
     "Na minha opinião, é útil, mas muita notícia falsa é compartilhada."
    ],
    [
     "Eva",
     "I agree. Few people check the source.",
     "Concordo. Poucas pessoas conferem a fonte."
    ],
    [
     "Noah",
     "Exactly. My sister said she would delete her account.",
     "Exatamente. Minha irmã disse que apagaria a conta dela."
    ]
   ]
  },
  {
   "explain": "<p>Resumir uma notícia por escrito é selecionar, não copiar. Um bom resumo B1 tem quatro ou cinco frases: o fato principal, um detalhe com número, uma fala reportada e a consequência. Comece pelo fato na passiva, porque notícia vive de passiva: <em>A new recycling app was launched in Recife yesterday.</em> Depois o detalhe: <em>It was downloaded by ten thousand people in one day.</em> Em seguida, a voz de alguém com reported speech: <em>The creator said the app would help families recycle more.</em> Feche com o futuro: <em>It will be tested in schools next month.</em></p><p>Três cuidados separam resumo bom de cópia traduzida. Primeiro, troque as palavras do original por sinônimos seus: <em>launched</em> pode virar <em>presented</em>, <em>a lot of people</em> pode virar <em>many users</em>. Segundo, conecte as frases com <em>first, then, also, however, finally</em>, para o texto fluir em vez de virar lista. Terceiro, confira os tempos: fato passado pede <em>was/were + particípio</em>, fala reportada pede backshift, plano futuro pede <em>will</em>. Erro comum é misturar tudo no presente porque o português aceita 'foi lançado ontem e vai ser testado' sem marcar tanto; em inglês cada tempo precisa estar visível no <em>be</em> ou no auxiliar. Antes de entregar, releia só os verbos, um por um: se cada frase tem seu tempo claro, seu resumo está gramaticalmente de pé.</p>",
   "examples": [
    [
     "A new app was launched yesterday and downloaded by thousands.",
     "Um novo aplicativo foi lançado ontem e baixado por milhares de pessoas."
    ],
    [
     "The creator said it would help families recycle.",
     "O criador disse que ele ajudaria as famílias a reciclar."
    ],
    [
     "However, few schools have tested it yet.",
     "No entanto, poucas escolas o testaram até agora."
    ],
    [
     "Finally, it will be presented in other cities.",
     "Por fim, ele será apresentado em outras cidades."
    ]
   ],
   "questions": [
    [
     "Num resumo, a fala de alguém entra com:",
     [
      "reported speech",
      "só o nome da pessoa",
      "aspas copiadas"
     ],
     0,
     "Resumo usa reported speech: said/told + backshift."
    ],
    [
     "Qual frase serve para o fato principal?",
     [
      "Apps are nice, you know?",
      "A new app was launched yesterday.",
      "I like apps very much."
     ],
     1,
     "Fato na passiva passada abre o resumo."
    ],
    [
     "'However' serve para:",
     [
      "adicionar ideia igual",
      "mostrar contraste",
      "fechar o texto"
     ],
     1,
     "However = no entanto, contraste."
    ],
    [
     "Qual revisão está correta?",
     [
      "It was downloaded by many people.",
      "It downloaded was by many people.",
      "It was download by many people."
     ],
     0,
     "Was + particípio downloaded."
    ]
   ],
   "vocabUse": [
    [
     "was launched",
     "The campaign was launched on Monday.",
     "A campanha foi lançada na segunda-feira."
    ],
    [
     "however",
     "The app is free; however, it has ads.",
     "O aplicativo é grátis; no entanto, tem anúncios."
    ],
    [
     "finally",
     "Finally, the winners were announced.",
     "Por fim, os vencedores foram anunciados."
    ],
    [
     "was tested",
     "The system was tested in ten schools.",
     "O sistema foi testado em dez escolas."
    ]
   ],
   "dialogue": [
    [
     "Nora",
     "How do I start my news summary, Sam?",
     "Como começo meu resumo da notícia, Sam?"
    ],
    [
     "Sam",
     "Start with the main fact in the passive.",
     "Comece com o fato principal na passiva."
    ],
    [
     "Nora",
     "Like: a new app was launched yesterday?",
     "Tipo: um novo aplicativo foi lançado ontem?"
    ],
    [
     "Sam",
     "Perfect. Then add what the creator said.",
     "Perfeito. Depois acrescente o que o criador disse."
    ]
   ]
  },
  {
   "explain": "<p>A missão desta unidade é apresentar uma invenção ou aplicativo como se você estivesse numa feira de tecnologia. A apresentação tem roteiro fixo de cinco partes, e cada parte usa uma estrutura que você já aprendeu. Abertura: <em>Today I'm going to present an app called EcoPoints.</em> Problema: <em>A lot of plastic is thrown away every day.</em> Solução na passiva presente: <em>Points are given when you recycle a bottle.</em> História na passiva passada: <em>It was created by two students in 2024.</em> Fechamento com fala reportada ou futuro: <em>Users said it changed their habits, and it will be launched in other cities.</em></p><p>Prepare-se como quem monta um quebra-cabeça: escreva uma frase para cada parte, leia em voz alta três vezes e só então tente sem ler. Números dão credibilidade: <em>ten thousand users, fifty schools, most families</em>. Se esquecer uma palavra no meio, não pare: troque por uma descrição simples, <em>the thing you use for...</em>, e siga. Quem avalia no B1 quer comunicação completa, não perfeição. Erro que derruba a apresentação é falar tudo na ativa com <em>we made, we give, we created</em> sem variar; a passiva mostra que você domina o foco no produto, que é a linguagem real de tecnologia. Termine agradecendo e abrindo para perguntas: <em>Thank you. Does anyone have a question?</em> Essa frase final, simples e educada, fecha qualquer apresentação com profissionalismo.</p>",
   "examples": [
    [
     "Today I'm going to present an app called EcoPoints.",
     "Hoje vou apresentar um aplicativo chamado EcoPoints."
    ],
    [
     "Points are given when you recycle a bottle.",
     "Pontos são dados quando você recicla uma garrafa."
    ],
    [
     "It was created by two students in 2024.",
     "Ele foi criado por dois estudantes em 2024."
    ],
    [
     "Users said it changed their habits.",
     "Os usuários disseram que ele mudou os hábitos deles."
    ]
   ],
   "questions": [
    [
     "Na apresentação, a solução combina com:",
     [
      "perguntas sem resposta",
      "passiva presente: points are given",
      "só passado simples"
     ],
     1,
     "Como o app funciona: presente passivo."
    ],
    [
     "'It was created by two students' foca em:",
     [
      "os estudantes apenas",
      "o app, com crédito aos criadores",
      "o futuro do app"
     ],
     1,
     "Passiva foca no produto; by dá o crédito."
    ],
    [
     "Se esquecer uma palavra, o melhor é:",
     [
      "descrever com palavras simples e seguir",
      "falar em português",
      "parar a apresentação"
     ],
     0,
     "Parafrasear mantém a comunicação."
    ],
    [
     "Fechamento educado da apresentação:",
     [
      "I finished, ok?",
      "That's it, bye.",
      "Thank you. Does anyone have a question?"
     ],
     2,
     "Agradecer e abrir para perguntas fecha com profissionalismo."
    ]
   ],
   "vocabUse": [
    [
     "I'm going to present",
     "I'm going to present a water-saving device.",
     "Vou apresentar um aparelho que economiza água."
    ],
    [
     "are given",
     "Rewards are given for good habits.",
     "Recompensas são dadas por bons hábitos."
    ],
    [
     "was created by",
     "The game was created by my cousin.",
     "O jogo foi criado pelo meu primo."
    ],
    [
     "users",
     "Most users open the app every morning.",
     "A maioria dos usuários abre o app toda manhã."
    ]
   ],
   "dialogue": [
    [
     "Alex",
     "Today I'm going to present my recycling app.",
     "Hoje vou apresentar meu aplicativo de reciclagem."
    ],
    [
     "Iris",
     "Interesting! When was it created?",
     "Interessante! Quando ele foi criado?"
    ],
    [
     "Alex",
     "It was created last year, and points are given for each bottle.",
     "Ele foi criado no ano passado, e pontos são dados por cada garrafa."
    ],
    [
     "Iris",
     "Great idea. Users will love it.",
     "Ótima ideia. Os usuários vão adorar."
    ]
   ]
  },
  {
   "explain": "<p>Revisão da unidade: a decisão central é ativa ou passiva, e ela depende do foco, não de gosto. Use a ativa quando o autor importa ou é o assunto: <em>Two students created the app.</em> Use a passiva quando o objeto importa, o autor é desconhecido, óbvio ou irrelevante: <em>The app was created in 2024.</em> Jornalismo e tecnologia vivem de passiva porque o fato vem antes da pessoa. Pergunte-se sempre: quem recebe a ação pode virar sujeito? Se sim e se isso melhora o foco, passiva é o caminho.</p><p>Confira seu domínio peça por peça. Passiva presente: <em>is/are + particípio</em> para produtos e processos de hoje. Passiva passada: <em>was/were + particípio</em> para invenções e fatos, com <em>by</em> só quando o crédito importa. Reported speech: <em>said (that)</em> sem pessoa, <em>told + pessoa</em>, e backshift presente→passado, <em>will→would, can→could</em>. Vocabulário: <em>headline, article, share, stream, device, update</em>, com <em>on</em> para plataformas e <em>in</em> para jornal. Quantificadores: <em>most, a lot of, few, hardly any</em>, lembrando que <em>news</em> é incontável. Erro de revisão mais comum é acertar a estrutura e esquecer o <em>be</em>: sem <em>is/was</em>, não há passiva. Faça o teste final mental: transforme <em>People share fake news</em> em passiva, reporte <em>'I will help'</em> e descreva seu celular com <em>is made/is used</em>. Se as três saem sem travar, a unidade está sua.</p>",
   "examples": [
    [
     "Fake news is shared by careless users.",
     "Notícias falsas são compartilhadas por usuários descuidados."
    ],
    [
     "The first website was created in 1991.",
     "O primeiro site foi criado em 1991."
    ],
    [
     "She told me she would send the article.",
     "Ela me disse que enviaria a matéria."
    ],
    [
     "Most students read news on their phones.",
     "A maioria dos estudantes lê notícias no celular."
    ]
   ],
   "questions": [
    [
     "Transforme: People use this app. → This app ___ by people.",
     [
      "is used",
      "uses",
      "is use"
     ],
     0,
     "Passiva presente: is + particípio used."
    ],
    [
     "'I can help.' → He said he ___ help.",
     [
      "could",
      "will",
      "can"
     ],
     0,
     "Can vira could no backshift."
    ],
    [
     "Quando a passiva é a melhor escolha?",
     [
      "Sempre, em toda frase",
      "Quando o autor é o assunto",
      "Quando o objeto importa mais que o autor"
     ],
     2,
     "Foco no objeto ou autor desconhecido pede passiva."
    ],
    [
     "Qual frase está completa e correta?",
     [
      "The bridge built in 1960.",
      "The bridge was built in 1960.",
      "The bridge was build in 1960."
     ],
     1,
     "Was + particípio built, sem esquecer o be."
    ]
   ],
   "vocabUse": [
    [
     "is shared",
     "The video is shared thousands of times.",
     "O vídeo é compartilhado milhares de vezes."
    ],
    [
     "was created",
     "The channel was created two years ago.",
     "O canal foi criado há dois anos."
    ],
    [
     "told me",
     "He told me the news was false.",
     "Ele me disse que a notícia era falsa."
    ],
    [
     "most",
     "Most readers prefer short articles.",
     "A maioria dos leitores prefere matérias curtas."
    ]
   ],
   "dialogue": [
    [
     "Rita",
     "Quick test: how do you say 'o app foi criado em 2024'?",
     "Teste rápido: como se diz 'o app foi criado em 2024'?"
    ],
    [
     "Max",
     "The app was created in 2024.",
     "O app foi criado em 2024."
    ],
    [
     "Rita",
     "And 'ela disse que ajudaria'?",
     "E 'ela disse que ajudaria'?"
    ],
    [
     "Max",
     "She said she would help. I think I'm ready!",
     "Ela disse que ajudaria. Acho que estou pronto!"
    ]
   ]
  }
 ],
 [
  {
   "explain": "<p>Saúde e meio ambiente compartilham vocabulário porque um afeta o outro: ar poluído adoece, rio sujo traz doença. Organize as palavras em três gavetas. Corpo e saúde: <em>healthy</em> (saudável), <em>ill/sick</em> (doente), <em>disease</em> (doença), <em>exercise</em> (exercício), <em>diet</em> (alimentação, não só regime), <em>sleep</em> (sono). Ambiente: <em>pollution</em> (poluição), <em>waste</em> (lixo/resíduo), <em>recycle</em> (reciclar), <em>forest</em> (floresta), <em>climate</em> (clima), <em>energy</em> (energia). Ações: <em>protect</em> (proteger), <em>reduce</em> (reduzir), <em>save water</em> (economizar água), <em>plant trees</em> (plantar árvores).</p><p>Repare nos blocos que o brasileiro erra. <em>Health</em> é o substantivo saúde, <em>healthy</em> é o adjetivo: <em>good health, healthy food</em>. Dizer <em>I am with health</em> não existe; é <em>I am healthy</em>. <em>Pollution</em> é incontável: <em>a lot of pollution</em>, nunca <em>pollutions</em>. Quantificadores de medida entram aqui e voltam a unidade inteira: <em>too much sugar</em> (açúcar demais, incontável), <em>too many cars</em> (carros demais, contável), <em>enough sleep</em> (sono suficiente). A posição muda tudo: <em>enough</em> vem antes de substantivo, <em>enough water</em>, mas depois de adjetivo, <em>clean enough</em>. Frase de ativação completa: <em>There is too much pollution in big cities, and people don't get enough exercise.</em> Você já juntou ambiente, saúde e quantidade numa frase que qualquer campanha usaria.</p>",
   "examples": [
    [
     "There is too much pollution in big cities.",
     "Há poluição demais nas grandes cidades."
    ],
    [
     "Children need enough sleep to learn well.",
     "As crianças precisam de sono suficiente para aprender bem."
    ],
    [
     "We should recycle waste and plant more trees.",
     "Devemos reciclar o lixo e plantar mais árvores."
    ],
    [
     "Healthy food gives you energy for the day.",
     "Comida saudável te dá energia para o dia."
    ]
   ],
   "questions": [
    [
     "Too ___ sugar is bad for your teeth.",
     [
      "much",
      "enough",
      "many"
     ],
     0,
     "Sugar é incontável: too much."
    ],
    [
     "Qual frase está correta?",
     [
      "I have healthy.",
      "I am with health.",
      "I am healthy."
     ],
     2,
     "Healthy é adjetivo: I am healthy."
    ],
    [
     "The river is not clean ___.",
     [
      "enough",
      "too",
      "much"
     ],
     0,
     "Enough depois do adjetivo: clean enough."
    ],
    [
     "'Pollution' na frase correta:",
     [
      "A lot of pollution exists here.",
      "A pollution exists here.",
      "Many pollutions exist here."
     ],
     0,
     "Pollution é incontável: a lot of pollution."
    ]
   ],
   "vocabUse": [
    [
     "pollution",
     "Air pollution makes children ill.",
     "A poluição do ar deixa as crianças doentes."
    ],
    [
     "enough sleep",
     "Teenagers rarely get enough sleep.",
     "Adolescentes raramente dormem o suficiente."
    ],
    [
     "recycle",
     "We recycle plastic, glass and paper.",
     "Reciclamos plástico, vidro e papel."
    ],
    [
     "healthy",
     "Walking is a healthy habit.",
     "Caminhar é um hábito saudável."
    ]
   ],
   "dialogue": [
    [
     "Sara",
     "You look tired, Leo. Did you sleep well?",
     "Você parece cansado, Leo. Dormiu bem?"
    ],
    [
     "Leo",
     "Not really. I never get enough sleep.",
     "Não muito. Nunca durmo o suficiente."
    ],
    [
     "Sara",
     "And you drink too much coffee.",
     "E você bebe café demais."
    ],
    [
     "Leo",
     "True. I need a healthier routine.",
     "Verdade. Preciso de uma rotina mais saudável."
    ]
   ]
  },
  {
   "explain": "<p>Conselho em inglês tem escada de força, e escolher o degrau errado soa rude ou fraco demais. <em>Should</em> é o conselho comum, amigável: <em>You should sleep more.</em> <em>Ought to</em> significa quase o mesmo, um pouco mais formal, e sempre carrega o <em>to</em>: <em>You ought to see a doctor.</em> <em>Had better</em> é o degrau do aviso: há consequência ruim se você não fizer. <em>You'd better rest, or you'll get worse.</em> Repare que <em>had better</em> fala do presente/futuro apesar do <em>had</em>: é forma fixa, não passado.</p><p>A gramática dos três é parecida e simples: depois deles vem o verbo puro, sem <em>to</em> (exceto <em>ought to</em>) e sem <em>-s</em> na terceira pessoa. <em>She should rest</em>, nunca <em>she should rests</em> nem <em>should to rest</em>. Negativa: <em>shouldn't, ought not to, had better not</em> — atenção, o <em>not</em> do <em>had better</em> vem depois: <em>You'd better not smoke.</em> O brasileiro confunde <em>should</em> com obrigação forte de <em>must</em> e traduz tudo como 'deve'; em inglês, <em>must</em> é regra ou ordem, <em>should</em> é recomendação. Pergunta de conselho clássica: <em>Should I see a doctor?</em> E a resposta curta: <em>Yes, you should.</em> Escolha o degrau pelo risco: dica leve, <em>should</em>; dever moral ou formal, <em>ought to</em>; perigo à vista, <em>had better</em>.</p>",
   "examples": [
    [
     "You should drink more water.",
     "Você deveria beber mais água."
    ],
    [
     "We ought to protect the forest.",
     "Devemos proteger a floresta."
    ],
    [
     "You'd better rest, or you'll get worse.",
     "É melhor você descansar, ou vai piorar."
    ],
    [
     "You'd better not smoke near children.",
     "É melhor você não fumar perto de crianças."
    ]
   ],
   "questions": [
    [
     "Aviso com consequência: 'You ___ take your medicine, or you'll stay ill.'",
     [
      "ought",
      "should to",
      "had better"
     ],
     2,
     "Had better = aviso com consequência."
    ],
    [
     "Qual frase está correta?",
     [
      "She should rests.",
      "She should rest.",
      "She should to rest."
     ],
     1,
     "Should + verbo puro, sem -s e sem to."
    ],
    [
     "'Ought' sempre vem acompanhado de:",
     [
      "not to apenas",
      "-ing",
      "to"
     ],
     2,
     "Ought to é bloco fixo."
    ],
    [
     "Negativa correta de had better:",
     [
      "had better don't smoke",
      "had not better smoke",
      "had better not smoke"
     ],
     2,
     "O not vem depois: had better not + verbo."
    ]
   ],
   "vocabUse": [
    [
     "should",
     "You should walk to school.",
     "Você deveria ir a pé para a escola."
    ],
    [
     "ought to",
     "We ought to save water.",
     "Devemos economizar água."
    ],
    [
     "had better",
     "We'd better leave now or we'll miss the bus.",
     "É melhor sairmos agora ou perderemos o ônibus."
    ],
    [
     "shouldn't",
     "You shouldn't eat too much sugar.",
     "Você não deveria comer açúcar demais."
    ]
   ],
   "dialogue": [
    [
     "Ana",
     "I have a headache and a fever, Tom.",
     "Estou com dor de cabeça e febre, Tom."
    ],
    [
     "Tom",
     "You should rest and drink water.",
     "Você deveria descansar e beber água."
    ],
    [
     "Ana",
     "Maybe I ought to see a doctor.",
     "Talvez eu deva ver um médico."
    ],
    [
     "Tom",
     "Yes, you'd better go today, or it may get worse.",
     "Sim, é melhor ir hoje, ou pode piorar."
    ]
   ]
  },
  {
   "explain": "<p>Causa e efeito é a espinha dorsal de qualquer texto sobre sociedade e ambiente: algo acontece <strong>porque</strong> outra coisa aconteceu, e <strong>por isso</strong> uma terceira acontece. O inglês separa causa e resultado com conectores diferentes, e misturar os dois é o erro que mais confunde. Causa: <em>because</em> + frase completa, <em>because of</em> + substantivo. <em>The river is dirty because people throw waste in it. The river is dirty because of waste.</em> Repare: depois de <em>because of</em> não vem verbo conjugado; quem coloca <em>because of people throw</em> quebra a frase.</p><p>Resultado: <em>so</em> liga duas frases numa só, <em>People throw waste in the river, so the water is dirty.</em> <em>As a result</em> é mais formal e abre frase nova: <em>As a result, fish are dying.</em> <em>Therefore</em> faz o mesmo papel em texto escrito. Monte a cadeia completa: causa com <em>because of</em>, fato, resultado com <em>as a result</em>. <em>Because of pollution, the air is dirty. As a result, more children get ill.</em> O brasileiro tende a usar <em>because</em> para tudo, traduzindo 'porque' e 'por isso' com a mesma palavra; em inglês, <em>because</em> olha para trás (causa) e <em>so/as a result</em> olham para frente (consequência). Teste rápido: se dá para trocar por 'por causa de', é <em>because of</em>; se dá para trocar por 'portanto', é <em>so</em> ou <em>as a result</em>.</p>",
   "examples": [
    [
     "The air is dirty because of pollution.",
     "O ar está sujo por causa da poluição."
    ],
    [
     "People use too many cars, so traffic is terrible.",
     "As pessoas usam carros demais, então o trânsito é terrível."
    ],
    [
     "As a result, more children get ill.",
     "Como resultado, mais crianças adoecem."
    ],
    [
     "The forest was cut because people needed wood.",
     "A floresta foi cortada porque as pessoas precisavam de madeira."
    ]
   ],
   "questions": [
    [
     "___ the rain, the streets are flooded.",
     [
      "Because of",
      "So",
      "As a result"
     ],
     0,
     "Because of + substantivo (the rain) indica causa."
    ],
    [
     "Qual frase está correta?",
     [
      "Because people throw waste, the river is dirty.",
      "So people throw waste, the river is dirty.",
      "Because of people throw waste, the river is dirty."
     ],
     0,
     "Because + frase com verbo; because of pede substantivo."
    ],
    [
     "'As a result' introduz:",
     [
      "um exemplo",
      "a causa",
      "o resultado"
     ],
     2,
     "As a result = como resultado, consequência."
    ],
    [
     "Complete: He was ill, ___ he stayed at home.",
     [
      "because of",
      "so",
      "because"
     ],
     1,
     "So liga causa e resultado na mesma frase."
    ]
   ],
   "vocabUse": [
    [
     "because of",
     "Because of the heat, we drink more water.",
     "Por causa do calor, bebemos mais água."
    ],
    [
     "so",
     "The park is clean, so families go there.",
     "O parque está limpo, então as famílias vão lá."
    ],
    [
     "as a result",
     "As a result, the city planted more trees.",
     "Como resultado, a cidade plantou mais árvores."
    ],
    [
     "because",
     "Fish die because the water is polluted.",
     "Os peixes morrem porque a água está poluída."
    ]
   ],
   "dialogue": [
    [
     "Mia",
     "Why is the river so dirty, Ben?",
     "Por que o rio está tão sujo, Ben?"
    ],
    [
     "Ben",
     "Because of waste from the factories.",
     "Por causa dos resíduos das fábricas."
    ],
    [
     "Mia",
     "So the fish are dying.",
     "Então os peixes estão morrendo."
    ],
    [
     "Ben",
     "Exactly. As a result, people can't swim there.",
     "Exatamente. Como resultado, as pessoas não podem nadar lá."
    ]
   ]
  },
  {
   "explain": "<p>Discutir hábitos e soluções junta tudo que a unidade trouxe: conselho com modais, causa e efeito, e a primeira condicional para propor o que muda se agirmos. A estrutura da proposta é: problema, causa, solução condicional. <em>People are getting ill because of pollution. If we plant more trees, the air will be cleaner.</em> Repare na condicional: <em>if</em> + presente simples, resultado com <em>will</em>. O erro clássico é colocar <em>will</em> dos dois lados, <em>if we will plant</em>; em inglês o <em>if</em> já carrega o futuro, então o verbo fica no presente.</p><p>Para interagir, você precisa de perguntas que abrem conversa e respostas que não encerram. Pergunte hábitos: <em>How often do you exercise? Do you recycle at home?</em> Reaja: <em>Really? That's great. Me too. I don't.</em> Proponha com modal: <em>We should use buses more. The city ought to build bike lanes.</em> E feche com condicional: <em>If more people cycle, traffic will get better.</em> Quantificadores dão precisão ao problema: <em>too many cars, not enough parks, too much waste</em>. Note <em>not enough</em> antes de substantivo: <em>not enough green areas</em>. Quem domina esse trio — pergunta de hábito, conselho com <em>should</em>, solução com <em>if... will</em> — consegue sustentar qualquer discussão de sociedade no B1 sem decorar texto.</p>",
   "examples": [
    [
     "If we plant more trees, the air will be cleaner.",
     "Se plantarmos mais árvores, o ar ficará mais limpo."
    ],
    [
     "We should use buses more often.",
     "Devemos usar ônibus com mais frequência."
    ],
    [
     "There are too many cars and not enough parks.",
     "Há carros demais e parques de menos."
    ],
    [
     "How often do you recycle at home?",
     "Com que frequência você recicla em casa?"
    ]
   ],
   "questions": [
    [
     "If more people cycle, traffic ___ better.",
     [
      "gets will",
      "would gets",
      "will get"
     ],
     2,
     "First conditional: if + presente, will + verbo."
    ],
    [
     "Qual frase está errada?",
     [
      "We should recycle more.",
      "If we will recycle, the city will be cleaner.",
      "If we recycle, the city will be cleaner."
     ],
     1,
     "Depois de if não vai will."
    ],
    [
     "'Not enough parks' significa:",
     [
      "parques demais",
      "parques de menos",
      "parques suficientes"
     ],
     1,
     "Not enough = insuficiente, de menos."
    ],
    [
     "Pergunta de hábito correta:",
     [
      "How many exercise you?",
      "Do you exercise often how?",
      "How often do you exercise?"
     ],
     2,
     "How often + do + sujeito + verbo."
    ]
   ],
   "vocabUse": [
    [
     "if we",
     "If we save water, the river will survive.",
     "Se economizarmos água, o rio sobreviverá."
    ],
    [
     "too many",
     "There are too many cars downtown.",
     "Há carros demais no centro."
    ],
    [
     "not enough",
     "There is not enough clean water.",
     "Não há água limpa suficiente."
    ],
    [
     "how often",
     "How often do you walk to work?",
     "Com que frequência você vai a pé ao trabalho?"
    ]
   ],
   "dialogue": [
    [
     "Jordan",
     "How often do you exercise, Eva?",
     "Com que frequência você se exercita, Eva?"
    ],
    [
     "Eva",
     "Twice a week. I should do more, though.",
     "Duas vezes por semana. Eu deveria fazer mais, porém."
    ],
    [
     "Jordan",
     "If we walk to school, we'll feel better.",
     "Se formos a pé para a escola, nos sentiremos melhor."
    ],
    [
     "Eva",
     "True. There are too many cars on our street anyway.",
     "Verdade. Há carros demais na nossa rua mesmo."
    ]
   ]
  },
  {
   "explain": "<p>Listening de campanha de saúde tem formato próprio: slogan repetido, conselhos com modais e números de impacto. Ouça primeiro pelo slogan, que resume a mensagem: <em>Move more, live longer.</em> Depois cace os modais, porque eles dizem a força de cada conselho: <em>you should walk thirty minutes a day</em> é recomendação, <em>you'd better stop smoking</em> é aviso sério. Quem distingue <em>should</em> de <em>had better</em> pelo ouvido entende a intenção da campanha, não só as palavras.</p><p>Prepare-se para os sons fracos: <em>should</em> em fala rápida soa quase 'shud', e <em>ought to</em> vira algo como 'otta'. Não espere a pronúncia do dicionário; espere o bloco inteiro <em>you should + verbo</em>. Números de campanha vêm em minutos, por cento e vezes por semana: <em>thirty minutes, five times a week, twenty percent</em>. Anote número + unidade, nada mais. Causa e efeito também aparecem: <em>because of stress, so sleep well</em>. Ao final, a prova costuma perguntar a mensagem principal e um detalhe; se você anotou slogan, dois conselhos e um número, tem tudo. Feche resumindo em voz alta com suas palavras: <em>The campaign says we should exercise more and that we'd better sleep enough.</em> Resumir ouvindo é a ponte entre listening e speaking.</p>",
   "examples": [
    [
     "You should walk thirty minutes a day.",
     "Você deveria caminhar trinta minutos por dia."
    ],
    [
     "You'd better stop smoking now.",
     "É melhor você parar de fumar agora."
    ],
    [
     "Because of stress, many people sleep badly.",
     "Por causa do estresse, muitas pessoas dormem mal."
    ],
    [
     "Move more, live longer.",
     "Mexa-se mais, viva mais."
    ]
   ],
   "questions": [
    [
     "Numa campanha, 'you'd better stop smoking' é:",
     [
      "uma pergunta",
      "uma dica leve",
      "um aviso sério"
     ],
     2,
     "Had better carrega aviso com consequência."
    ],
    [
     "Você ouve 'five times a week'. Isso é:",
     [
      "5 minutos por dia",
      "5 vezes por semana",
      "15 vezes por semana"
     ],
     1,
     "Times a week = vezes por semana."
    ],
    [
     "O slogan da campanha serve para:",
     [
      "listar números",
      "contar uma história",
      "resumir a mensagem principal"
     ],
     2,
     "Slogan resume a mensagem."
    ],
    [
     "Resumo correto do que você ouviu:",
     [
      "The campaign said should we exercise.",
      "The campaign says we should exercise more.",
      "The campaign told exercise more we."
     ],
     1,
     "Says + we should + verbo resume o conselho."
    ]
   ],
   "vocabUse": [
    [
     "thirty minutes",
     "Walk thirty minutes every day.",
     "Caminhe trinta minutos todos os dias."
    ],
    [
     "stop smoking",
     "You'd better stop smoking this year.",
     "É melhor você parar de fumar este ano."
    ],
    [
     "stress",
     "Stress makes people ill.",
     "O estresse deixa as pessoas doentes."
    ],
    [
     "live longer",
     "Healthy people live longer.",
     "Pessoas saudáveis vivem mais."
    ]
   ],
   "dialogue": [
    [
     "Nina",
     "Did you hear the health campaign on the radio?",
     "Você ouviu a campanha de saúde no rádio?"
    ],
    [
     "Kai",
     "Yes. It said we should walk thirty minutes a day.",
     "Sim. Dizia que devemos caminhar trinta minutos por dia."
    ],
    [
     "Nina",
     "And smokers had better stop now.",
     "E os fumantes é melhor pararem agora."
    ],
    [
     "Kai",
     "Move more, live longer. I liked the slogan.",
     "Mexa-se mais, viva mais. Gostei do slogan."
    ]
   ]
  },
  {
   "explain": "<p>Texto de meio ambiente mistura fato, problema e solução, e a passiva é a voz do problema: <em>Forests are cut every year. Plastic is thrown into the sea. Rivers are polluted by factories.</em> Repare que o autor some ou vem no fim com <em>by</em>, porque o foco é o dano. Ao ler, sublinhe mentalmente cada passiva e pergunte: o que recebe a ação? Essa pergunta organiza o texto inteiro na sua cabeça: floresta cortada, plástico jogado, rio poluído.</p><p>A estrutura típica é problema no primeiro parágrafo, causas no segundo com <em>because of</em>, consequências no terceiro com <em>as a result</em>, e soluções no fim com <em>should</em> e condicional: <em>If governments protect forests, animals will survive.</em> Sabendo onde cada parte mora, você acha respostas sem reler tudo. Vocabulário que se repete: <em>environment</em> (meio ambiente), <em>wildlife</em> (vida selvagem), <em>species</em> (espécie, igual no plural), <em>destroy</em> (destruir), <em>protect</em> (proteger). Cuidado com <em>actually</em> (na verdade) e com números em porcentagem, que costumam ser a pergunta de detalhe. Quantificadores mostram tamanho do problema: <em>too much plastic, not enough clean water, most species</em>. Termine a leitura dizendo em português o problema, uma causa e uma solução do texto: três itens, nessa ordem, provam compreensão de verdade.</p>",
   "examples": [
    [
     "Forests are cut every year.",
     "Florestas são cortadas todos os anos."
    ],
    [
     "Rivers are polluted by factories.",
     "Os rios são poluídos pelas fábricas."
    ],
    [
     "As a result, many species are dying.",
     "Como resultado, muitas espécies estão morrendo."
    ],
    [
     "If we protect wildlife, nature will recover.",
     "Se protegermos a vida selvagem, a natureza se recuperará."
    ]
   ],
   "questions": [
    [
     "'Plastic is thrown into the sea' foca em:",
     [
      "quem joga o plástico",
      "o plástico que recebe a ação",
      "o mar como autor"
     ],
     1,
     "Passiva foca no que recebe a ação."
    ],
    [
     "Num texto ambiental, as soluções costumam vir:",
     [
      "no fim, com should e condicional",
      "antes do problema",
      "na manchete"
     ],
     0,
     "Estrutura: problema, causas, consequências, soluções."
    ],
    [
     "'Species' no plural é:",
     [
      "specie",
      "specieses",
      "species"
     ],
     2,
     "Species não muda no plural."
    ],
    [
     "Complete: Because of ___, animals lose their homes.",
     [
      "deforestation",
      "animals die",
      "forests cut"
     ],
     0,
     "Because of + substantivo."
    ]
   ],
   "vocabUse": [
    [
     "environment",
     "We must protect the environment.",
     "Precisamos proteger o meio ambiente."
    ],
    [
     "wildlife",
     "The park is home to rich wildlife.",
     "O parque abriga uma rica vida selvagem."
    ],
    [
     "are polluted",
     "Beaches are polluted by plastic.",
     "As praias são poluídas pelo plástico."
    ],
    [
     "destroy",
     "Fire can destroy a forest in a day.",
     "O fogo pode destruir uma floresta em um dia."
    ]
   ],
   "dialogue": [
    [
     "Lia",
     "The article says forests are cut every year.",
     "A matéria diz que florestas são cortadas todos os anos."
    ],
    [
     "Ravi",
     "As a result, wildlife loses its home.",
     "Como resultado, a vida selvagem perde seu lar."
    ],
    [
     "Lia",
     "We ought to plant trees in our school.",
     "Devemos plantar árvores na nossa escola."
    ],
    [
     "Ravi",
     "If every class plants one, the street will be greener.",
     "Se cada turma plantar uma, a rua ficará mais verde."
    ]
   ]
  },
  {
   "explain": "<p>Propor soluções para a cidade é speaking com propósito: você não descreve, você convence. Monte cada proposta em três frases curtas. Problema com quantificador: <em>There is too much traffic downtown.</em> Proposta com modal: <em>The city should build more bike lanes.</em> Benefício com condicional: <em>If people cycle more, the air will be cleaner.</em> Esse trio, repetido para dois ou três problemas, sustenta dois minutos de fala sem travar e sem repetir a mesma estrutura de frase.</p><p>Varie os modais para mostrar domínio: <em>should</em> para recomendação geral, <em>ought to</em> para dever da prefeitura, <em>had better</em> para urgência real: <em>We'd better clean the river now, or fish will die.</em> Conecte com causa e efeito: <em>Because of pollution, children get ill. As a result, hospitals are full.</em> Para interagir, convide o parceiro: <em>What do you think? Do you agree?</em> E reaja ao que ele propõe: <em>Good idea. That would help. I'm not sure, because...</em> Erro que enfraquece a fala é propor sem benefício: <em>we should plant trees</em> sozinho é desejo; com <em>if we plant trees, the streets will be cooler</em> vira argumento. Feche priorizando: <em>First, we should clean the river. Then, we ought to build parks.</em> Ordem e prioridade são o que separam lista de ideias de proposta de verdade.</p>",
   "examples": [
    [
     "There is too much traffic downtown.",
     "Há trânsito demais no centro."
    ],
    [
     "The city ought to build more bike lanes.",
     "A cidade deve construir mais ciclovias."
    ],
    [
     "If people cycle more, the air will be cleaner.",
     "Se as pessoas pedalarem mais, o ar ficará mais limpo."
    ],
    [
     "We'd better clean the river now.",
     "É melhor limparmos o rio agora."
    ]
   ],
   "questions": [
    [
     "Proposta completa tem:",
     [
      "problema, proposta e benefício",
      "só uma pergunta",
      "só o problema"
     ],
     0,
     "Problema + modal + condicional de benefício."
    ],
    [
     "Urgência real pede:",
     [
      "ought to apenas",
      "should",
      "had better"
     ],
     2,
     "Had better marca aviso e urgência."
    ],
    [
     "Complete: If we build parks, families ___ happier.",
     [
      "will be",
      "are will",
      "would be will"
     ],
     0,
     "First conditional: will + verbo."
    ],
    [
     "Para convidar o parceiro a opinar:",
     [
      "Stop talking.",
      "I finished.",
      "What do you think?"
     ],
     2,
     "What do you think? abre a troca."
    ]
   ],
   "vocabUse": [
    [
     "bike lanes",
     "Bike lanes make cycling safer.",
     "Ciclovias tornam pedalar mais seguro."
    ],
    [
     "downtown",
     "Downtown needs more trees.",
     "O centro precisa de mais árvores."
    ],
    [
     "cleaner air",
     "Cleaner air means healthier children.",
     "Ar mais limpo significa crianças mais saudáveis."
    ],
    [
     "first, then",
     "First, clean the river. Then, build parks.",
     "Primeiro, limpar o rio. Depois, construir parques."
    ]
   ],
   "dialogue": [
    [
     "Max",
     "Our city has too much traffic, Iris.",
     "Nossa cidade tem trânsito demais, Iris."
    ],
    [
     "Iris",
     "The city should build bike lanes downtown.",
     "A cidade deveria construir ciclovias no centro."
    ],
    [
     "Max",
     "If people cycle, the air will be cleaner.",
     "Se as pessoas pedalarem, o ar ficará mais limpo."
    ],
    [
     "Iris",
     "And we'd better plant trees along the streets too.",
     "E é melhor plantarmos árvores nas ruas também."
    ]
   ]
  },
  {
   "explain": "<p>Texto problema-solução é o gênero escrito mais cobrado no B1, e ele tem esqueleto fixo de quatro parágrafos curtos. Parágrafo um, o problema na passiva ou com quantificador: <em>Too much plastic is thrown away in our city.</em> Parágrafo dois, causas e consequências com conectores: <em>Because of this waste, rivers are polluted. As a result, fish die.</em> Parágrafo três, soluções com modais e condicional: <em>People should recycle more. If shops stop using plastic bags, waste will fall.</em> Parágrafo quatro, fechamento com opinião: <em>In my opinion, small actions can change the city.</em></p><p>Duas regras de ouro. Primeira: cada parágrafo, uma ideia; misturar problema e solução no mesmo bloco confunde quem lê. Segunda: varie as estruturas de propósito, um modal, uma passiva, uma condicional, um conector de causa e um de resultado por texto. É essa variedade controlada que mostra nível B1, não palavras raras. Erros que custam nota: <em>because of</em> com verbo, <em>will</em> depois de <em>if</em>, <em>should to</em>, e <em>too much</em> com contável (<em>too much cars</em> é errado; é <em>too many cars</em>). Antes de entregar, faça a revisão em três passadas: verbos, conectores, quantificadores. Quem revisa por camadas acha o erro; quem relê tudo de uma vez não acha nada.</p>",
   "examples": [
    [
     "Too much plastic is thrown away in our city.",
     "Plástico demais é jogado fora na nossa cidade."
    ],
    [
     "Because of this waste, rivers are polluted.",
     "Por causa desse lixo, os rios são poluídos."
    ],
    [
     "If shops stop using plastic bags, waste will fall.",
     "Se as lojas pararem de usar sacolas plásticas, o lixo diminuirá."
    ],
    [
     "In my opinion, small actions can change the city.",
     "Na minha opinião, pequenas ações podem mudar a cidade."
    ]
   ],
   "questions": [
    [
     "No texto problema-solução, as causas vêm:",
     [
      "no fechamento",
      "no parágrafo do problema apenas",
      "depois do problema, com because of"
     ],
     2,
     "Problema, causas/consequências, soluções, opinião."
    ],
    [
     "Qual frase está errada?",
     [
      "Too many cars pollute the air.",
      "Too much cars pollute the air.",
      "Too much pollution harms children."
     ],
     1,
     "Cars é contável: too many cars."
    ],
    [
     "Solução bem escrita:",
     [
      "People should recycle more.",
      "People should recycles more.",
      "People should to recycle."
     ],
     0,
     "Should + verbo puro."
    ],
    [
     "Revisão por camadas significa conferir:",
     [
      "só a ortografia",
      "tudo de uma vez",
      "verbos, depois conectores, depois quantificadores"
     ],
     2,
     "Camadas separadas acham mais erros."
    ]
   ],
   "vocabUse": [
    [
     "is thrown away",
     "Food is thrown away every day.",
     "Comida é jogada fora todos os dias."
    ],
    [
     "waste will fall",
     "If we recycle, waste will fall.",
     "Se reciclarmos, o lixo diminuirá."
    ],
    [
     "small actions",
     "Small actions change big cities.",
     "Pequenas ações mudam grandes cidades."
    ],
    [
     "in my opinion",
     "In my opinion, parks are essential.",
     "Na minha opinião, parques são essenciais."
    ]
   ],
   "dialogue": [
    [
     "Ella",
     "How do I organize my problem-solution text, Sam?",
     "Como organizo meu texto problema-solução, Sam?"
    ],
    [
     "Sam",
     "First the problem, then causes and results.",
     "Primeiro o problema, depois causas e resultados."
    ],
    [
     "Ella",
     "And solutions with should and if?",
     "E soluções com should e if?"
    ],
    [
     "Sam",
     "Exactly. Finish with your opinion.",
     "Exatamente. Termine com sua opinião."
    ]
   ]
  },
  {
   "explain": "<p>A missão é criar uma campanha da comunidade, juntando saúde e ambiente num produto que poderia ir para a parede da escola. Toda campanha forte tem quatro peças: nome curto, slogan, três conselhos e uma promessa condicional. Nome: <em>Clean Street, Healthy Life.</em> Slogan no imperativo, curto e ritmado: <em>Plant a tree, breathe free.</em> Conselhos com modais em escada: <em>You should recycle. We ought to save water. We'd better stop burning waste.</em> Promessa: <em>If everyone helps, our street will be cleaner and healthier.</em></p><p>Escolha um problema real do seu bairro, porque campanha genérica não convence ninguém: lixo na esquina, rio sujo, falta de árvores, fumantes na porta da escola. Use números e quantificadores para dar tamanho ao problema: <em>too much waste, not enough bins, most families</em>. A passiva aparece no diagnóstico: <em>Waste is left on the sidewalk every day.</em> E causa-efeito amarra o argumento: <em>Because of this, children get ill. As a result, the street smells bad.</em> Apresente a campanha em um minuto: problema, slogan, conselhos, promessa. Se a turma lembrar do slogan no fim, sua campanha funcionou; slogan que ninguém repete é só frase bonita. Termine com convite, não com ordem: <em>Join us this Saturday!</em> Campanha boa chama para agir junto.</p>",
   "examples": [
    [
     "Clean street, healthy life.",
     "Rua limpa, vida saudável."
    ],
    [
     "Waste is left on the sidewalk every day.",
     "Lixo é deixado na calçada todos os dias."
    ],
    [
     "If everyone helps, our street will be cleaner.",
     "Se todo mundo ajudar, nossa rua ficará mais limpa."
    ],
    [
     "Join us this Saturday!",
     "Junte-se a nós neste sábado!"
    ]
   ],
   "questions": [
    [
     "Um slogan de campanha deve ser:",
     [
      "longo e detalhado",
      "curto, no imperativo e fácil de repetir",
      "uma pergunta sem resposta"
     ],
     1,
     "Slogan curto e ritmado gruda na memória."
    ],
    [
     "Diagnóstico com passiva:",
     [
      "Leave waste now.",
      "Waste leaves people.",
      "Waste is left on the sidewalk."
     ],
     2,
     "Is left = é deixado, foco no lixo."
    ],
    [
     "A promessa da campanha usa:",
     [
      "só imperativos",
      "passado simples",
      "first conditional: if... will"
     ],
     2,
     "If everyone helps, the street will be cleaner."
    ],
    [
     "Fechamento que convida a agir:",
     [
      "That's all.",
      "Join us this Saturday!",
      "Campaigns are boring."
     ],
     1,
     "Convite chama para agir junto."
    ]
   ],
   "vocabUse": [
    [
     "sidewalk",
     "Don't leave waste on the sidewalk.",
     "Não deixe lixo na calçada."
    ],
    [
     "bins",
     "We need more bins on this street.",
     "Precisamos de mais lixeiras nesta rua."
    ],
    [
     "join us",
     "Join us and plant a tree.",
     "Junte-se a nós e plante uma árvore."
    ],
    [
     "healthier",
     "A cleaner street means a healthier life.",
     "Uma rua mais limpa significa uma vida mais saudável."
    ]
   ],
   "dialogue": [
    [
     "Rita",
     "Our campaign is called Clean Street, Healthy Life.",
     "Nossa campanha se chama Rua Limpa, Vida Saudável."
    ],
    [
     "Noah",
     "Nice slogan! What is the problem?",
     "Bom slogan! Qual é o problema?"
    ],
    [
     "Rita",
     "Too much waste is left on the sidewalk.",
     "Lixo demais é deixado na calçada."
    ],
    [
     "Noah",
     "If everyone helps, the street will be cleaner. I'm in!",
     "Se todo mundo ajudar, a rua ficará mais limpa. Tô dentro!"
    ]
   ]
  },
  {
   "explain": "<p>Revisão da unidade: você agora tem três ferramentas para falar de problemas e soluções, e a prova quer ver as três trabalhando juntas. Modais de conselho em escada: <em>should</em> recomenda, <em>ought to</em> formaliza o dever, <em>had better</em> avisa com consequência, todos seguidos de verbo puro. Primeira condicional para soluções: <em>if</em> + presente, <em>will</em> no resultado, nunca <em>will</em> depois do <em>if</em>. Causa e efeito: <em>because</em> + frase, <em>because of</em> + substantivo, <em>so</em> e <em>as a result</em> para a consequência.</p><p>Some a passiva do diagnóstico, <em>rivers are polluted, waste is thrown away</em>, e os quantificadores de medida, <em>too much</em> para incontável, <em>too many</em> para contável, <em>enough</em> antes de substantivo e depois de adjetivo. O teste final é montar um parágrafo completo sem olhar: problema com passiva e quantificador, causa com <em>because of</em>, conselho com <em>should</em>, aviso com <em>had better</em> e solução com <em>if... will</em>. Exemplo de referência: <em>Too much waste is left in the park because of careless visitors. People should use the bins, and we had better clean it this week. If everyone helps, the park will be beautiful again.</em> Se o seu parágrafo tem essas cinco peças com os verbos certos, você fechou o B1 destas duas unidades pronto para usar, não só para reconhecer.</p>",
   "examples": [
    [
     "People should use the bins in the park.",
     "As pessoas deveriam usar as lixeiras do parque."
    ],
    [
     "We had better clean the river this week.",
     "É melhor limparmos o rio esta semana."
    ],
    [
     "If everyone helps, the park will be beautiful again.",
     "Se todo mundo ajudar, o parque ficará bonito de novo."
    ],
    [
     "Because of careless visitors, waste is left everywhere.",
     "Por causa de visitantes descuidados, lixo é deixado em todo lugar."
    ]
   ],
   "questions": [
    [
     "Conselho comum e amigável:",
     [
      "should",
      "had better sempre",
      "must"
     ],
     0,
     "Should é a recomendação do dia a dia."
    ],
    [
     "Qual condicional está correta?",
     [
      "If we help, the park improves will.",
      "If we will help, the park will improve.",
      "If we help, the park will improve."
     ],
     2,
     "If + presente, will no resultado."
    ],
    [
     "Complete: There is ___ pollution and ___ parks.",
     [
      "too much / not enough",
      "too many / not enough",
      "too much / too many"
     ],
     0,
     "Pollution incontável: too much; parks de menos: not enough."
    ],
    [
     "'Because of the rain' pode ser seguido de:",
     [
      "people throw waste",
      "so we stayed",
      "the streets flooded"
     ],
     2,
     "Because of + substantivo, depois a frase principal."
    ]
   ],
   "vocabUse": [
    [
     "had better",
     "You had better see a doctor today.",
     "É melhor você ver um médico hoje."
    ],
    [
     "if everyone helps",
     "If everyone helps, the beach will be clean.",
     "Se todo mundo ajudar, a praia ficará limpa."
    ],
    [
     "too much waste",
     "There is too much waste in the river.",
     "Há lixo demais no rio."
    ],
    [
     "ought to",
     "We ought to protect our parks.",
     "Devemos proteger nossos parques."
    ]
   ],
   "dialogue": [
    [
     "Maya",
     "Final test: give me a problem and a solution, Rafael.",
     "Teste final: me dê um problema e uma solução, Rafael."
    ],
    [
     "Rafael",
     "Too much waste is left in the park because of visitors.",
     "Lixo demais é deixado no parque por causa dos visitantes."
    ],
    [
     "Maya",
     "And the solution?",
     "E a solução?"
    ],
    [
     "Rafael",
     "People should use the bins. If everyone helps, the park will be beautiful again.",
     "As pessoas deveriam usar as lixeiras. Se todo mundo ajudar, o parque ficará bonito de novo."
    ]
   ]
  }
 ]
];
const B1_DEEP_89=[
 [
  {
   "explain": "<p>Para ler e escrever textos mais longos, primeiro você precisa nomear o que está lendo. <b>Article</b> é artigo de jornal, revista ou site; <b>review</b> é resenha, texto que avalia filme, livro ou produto; <b>essay</b> é redação argumentativa, comum na escola; <b>report</b> relata fatos e resultados; <b>blog post</b> é postagem pessoal ou temática. Não são sinônimos: cada gênero promete algo ao leitor. Num <i>review</i>, você espera opinião; num <i>report</i>, espera dados. Reconhecer o gênero antes de ler já orienta o que procurar e evita cobrar opinião de um texto que só informa.</p><p>Também precisamos das peças internas: <b>headline/title</b> (título), <b>introduction</b> (abertura que apresenta o tema), <b>paragraph</b> (parágrafo, bloco de ideias ligadas), <b>conclusion</b> (fechamento) e <b>main idea</b> (ideia central). <b>Author</b> é quem escreve; <b>reader</b>, quem lê; <b>audience</b> é o público pensado. Repare: <i>The article argues that cities need more trees</i> usa <b>argue</b> no sentido de defender uma posição, não de brigar — erro típico de brasileiro que traduz palavra por palavra.</p><p>Contraste: certo, <i>I read an interesting article about sleep</i>; errado, <i>I read an interesting text about sleep</i> quando você quer dizer artigo publicado — <i>text</i> é genérico demais e soa como texto qualquer. Ativação prática: antes de ler, diga em voz alta o gênero, o público provável e o que você espera encontrar; depois confira. Esse hábito transforma leitura passiva em leitura com propósito, base de toda esta unidade.</p>",
   "examples": [
    [
     "This article argues that working from home saves time.",
     "Este artigo defende que trabalhar de casa economiza tempo."
    ],
    [
     "The review praises the acting but criticizes the ending.",
     "A resenha elogia a atuação, mas critica o final."
    ],
    [
     "Her essay has a clear introduction and a strong conclusion.",
     "A redação dela tem uma introdução clara e uma conclusão forte."
    ],
    [
     "The report is aimed at parents of young children.",
     "O relatório é voltado para pais de crianças pequenas."
    ]
   ],
   "questions": [
    [
     "You want opinions about a new film before watching it. What do you read?",
     [
      "a report on ticket prices",
      "the film's title",
      "a review of the film"
     ],
     2,
     "Review avalia e opina; report traz fatos e title é só o nome."
    ],
    [
     "In 'The article argues that buses should be free', 'argues' means:",
     [
      "defends a position",
      "fights with someone",
      "asks a question"
     ],
     0,
     "Argue aqui é defender uma ideia com razões, não brigar."
    ],
    [
     "Which sentence sounds natural about a newspaper piece?",
     [
      "I read a paragraph about the new bridge yesterday in the newspaper.",
      "I read an article about the new bridge.",
      "I read an audience about the new bridge."
     ],
     1,
     "Article é o texto publicado; paragraph é só um bloco e audience é o público."
    ],
    [
     "The people a text is written for are its:",
     [
      "audience",
      "headlines",
      "authors"
     ],
     0,
     "Audience é o público-alvo; author escreve e headline é o título."
    ]
   ],
   "vocabUse": [
    [
     "article",
     "The article explains why teenagers sleep late.",
     "O artigo explica por que adolescentes dormem tarde."
    ],
    [
     "review",
     "His review convinced me to read the novel.",
     "A resenha dele me convenceu a ler o romance."
    ],
    [
     "main idea",
     "The main idea is that practice matters more than talent.",
     "A ideia central é que prática importa mais que talento."
    ],
    [
     "audience",
     "The blog's audience is mostly young travelers.",
     "O público do blog é, em sua maioria, de jovens viajantes."
    ]
   ],
   "dialogue": [
    [
     "Maya",
     "What are you reading? It looks long.",
     "O que você está lendo? Parece longo."
    ],
    [
     "Rafael",
     "It's an article about how cities are planting more trees.",
     "É um artigo sobre como as cidades estão plantando mais árvores."
    ],
    [
     "Maya",
     "Is it a report or an opinion piece?",
     "É um relatório ou um texto de opinião?"
    ],
    [
     "Rafael",
     "A bit of both: data first, then the author's argument.",
     "Um pouco dos dois: dados primeiro, depois o argumento do autor."
    ]
   ]
  },
  {
   "explain": "<p>Um parágrafo bom não é um monte de frases sobre o mesmo assunto: é uma ideia central sustentada. A <b>topic sentence</b> abre o parágrafo dizendo essa ideia; as frases seguintes apoiam com razões, exemplos ou detalhes; uma frase final pode fechar ou ligar ao próximo parágrafo. Exemplo: <i>Learning English online has one big advantage: flexibility.</i> Depois você prova: aulas a qualquer hora, revisão quando quiser, ritmo próprio. Se a topic sentence promete flexibilidade, cada apoio precisa falar de flexibilidade — não de preço nem de professores famosos.</p><p>Monte peça a peça: primeiro decida a ideia em uma frase curta e específica. <i>Exercise is good</i> é vaga demais; <i>Walking to work improves both health and mood</i> já orienta o parágrafo inteiro. Em seguida, escolha dois ou três apoios diferentes: uma razão (<i>because</i>), um exemplo (<i>for example</i>) e um resultado (<i>as a result</i>). Cada apoio ganha sua frase; não enfie três ideias numa frase só com vírgulas, erro comum de quem escreve como fala.</p><p>Contraste: certo, topic sentence + apoios que provam a mesma ideia; errado, começar com exemplo solto (<i>My cousin walks every day</i>) e só no fim revelar o tema — o leitor fica perdido. Teste rápido: sublinhe a topic sentence e pergunte de cada frase seguinte: 'isso prova a ideia?' Se não prova, corte ou mude de parágrafo. Parágrafo é unidade de pensamento, não de tamanho: quatro frases ligadas valem mais que dez frases soltas.</p>",
   "examples": [
    [
     "Walking to work improves both health and mood. It burns calories, and it gives you time to think.",
     "Ir a pé para o trabalho melhora a saúde e o humor. Queima calorias e dá tempo para pensar."
    ],
    [
     "Online courses are flexible. For example, you can watch lessons at midnight.",
     "Cursos online são flexíveis. Por exemplo, você pode assistir às aulas à meia-noite."
    ],
    [
     "The town needs a new library because the old one is too small for students.",
     "A cidade precisa de uma nova biblioteca porque a antiga é pequena demais para os estudantes."
    ],
    [
     "As a result, more people started cycling to work.",
     "Como resultado, mais pessoas começaram a ir de bicicleta ao trabalho."
    ]
   ],
   "questions": [
    [
     "Which is the best topic sentence for a paragraph about saving money by cooking?",
     [
      "My grandmother cooks very well.",
      "Food is important for everyone.",
      "Cooking at home is one of the easiest ways to save money."
     ],
     2,
     "É específica e anuncia exatamente o que o parágrafo vai provar."
    ],
    [
     "Topic sentence: 'Dogs make great companions for older people.' Which support fits?",
     [
      "Dogs need regular walks and food.",
      "They reduce loneliness and encourage daily walks.",
      "Cats sleep for many hours a day."
     ],
     1,
     "Apoio precisa provar companhia para idosos, não mudar de assunto."
    ],
    [
     "A paragraph feels confusing mainly when:",
     [
      "it has four sentences",
      "its sentences support different ideas",
      "it starts with a topic sentence"
     ],
     1,
     "Confusão nasce de ideias misturadas sem ideia central única."
    ],
    [
     "Which phrase introduces an example?",
     [
      "As a result",
      "In conclusion",
      "For example"
     ],
     2,
     "For example apresenta caso concreto; as a result mostra consequência."
    ]
   ],
   "vocabUse": [
    [
     "topic sentence",
     "A clear topic sentence helps the reader follow your argument.",
     "Uma frase-tema clara ajuda o leitor a acompanhar seu argumento."
    ],
    [
     "support",
     "Give two reasons to support your opinion.",
     "Dê duas razões para sustentar sua opinião."
    ],
    [
     "flexible",
     "Her schedule is flexible, so she studies in the morning.",
     "O horário dela é flexível, então ela estuda de manhã."
    ],
    [
     "as a result",
     "He practiced daily; as a result, he passed the exam.",
     "Ele praticou todos os dias; como resultado, passou no exame."
    ]
   ],
   "dialogue": [
    [
     "Leo",
     "My paragraph feels messy. Where do I start?",
     "Meu parágrafo parece bagunçado. Por onde começo?"
    ],
    [
     "Mia",
     "Write one topic sentence first. What is your main idea?",
     "Escreva primeiro uma frase-tema. Qual é sua ideia central?"
    ],
    [
     "Leo",
     "That learning online is flexible.",
     "Que aprender online é flexível."
    ],
    [
     "Mia",
     "Good. Now every sentence must prove flexibility, nothing else.",
     "Ótimo. Agora cada frase precisa provar flexibilidade, nada além disso."
    ]
   ]
  },
  {
   "explain": "<p><b>Linkers</b> são as placas de sinalização do texto: dizem ao leitor se você está ordenando, somando, contrastando ou concluindo. Sequência: <b>firstly</b> (primeiramente), <b>secondly</b>, <b>then/next</b> (depois), <b>finally</b> (por fim). Adição: <b>moreover</b> e <b>furthermore</b> (além disso, formais), <b>also</b> e <b>in addition</b>. Contraste: <b>however</b> (no entanto), <b>on the other hand</b>. Conclusão: <b>in conclusion</b>, <b>to sum up</b>. Cada um tem função própria; trocar um por outro muda a lógica, não só o estilo.</p><p>Posição e pontuação importam. Linker no início da frase vem seguido de vírgula: <i>Firstly, the course is cheap. Moreover, it is online.</i> <b>However</b> no meio pede ponto e vírgula antes ou ponto final: <i>It is cheap; however, it takes time.</i> Erro típico de brasileiro: usar <i>moreover</i> para qualquer 'também' falado — em conversa soa livro antigo; na fala, prefira <i>also</i> ou <i>and</i>. Outro erro: <i>finally</i> não significa 'finalmente, até que enfim' em todo contexto; em texto organizado, marca o último item da lista.</p><p>Contraste: certo, <i>Firstly, rent is high. Secondly, transport is slow. In conclusion, the city needs investment.</i> Errado: empilhar <i>moreover, furthermore, in addition</i> em frases seguidas para parecer avançado — vira enfeite e cansa. Regra prática: um linker por relação lógica, e só quando a relação não está óbvia. Leia o parágrafo sem os linkers: se a ordem continua clara, talvez você tenha linker demais; se vira lista solta, falta sinalização.</p>",
   "examples": [
    [
     "Firstly, the hotel is central. Secondly, breakfast is included.",
     "Primeiramente, o hotel é central. Em segundo lugar, o café da manhã está incluído."
    ],
    [
     "The job is interesting. Moreover, the salary is good.",
     "O trabalho é interessante. Além disso, o salário é bom."
    ],
    [
     "It rained all day; however, we still enjoyed the trip.",
     "Choveu o dia todo; no entanto, ainda aproveitamos a viagem."
    ],
    [
     "In conclusion, regular practice is the key to fluency.",
     "Em conclusão, a prática regular é a chave para a fluência."
    ]
   ],
   "questions": [
    [
     "Choose the linker: 'The flat is small. ___, it is very expensive.' (adding a second problem)",
     [
      "Moreover",
      "However",
      "Firstly"
     ],
     0,
     "Moreover soma um problema ao anterior; however contrastaria."
    ],
    [
     "Which punctuation is correct?",
     [
      "Firstly the course is cheap.",
      "Firstly, the course is cheap.",
      "Firstly; the course is cheap."
     ],
     1,
     "Linker inicial de sequência pede vírgula depois."
    ],
    [
     "In a formal essay conclusion, the natural opener is:",
     [
      "In conclusion,",
      "And that's it, guys.",
      "By the way,"
     ],
     0,
     "In conclusion fecha formalmente; as outras são informais ou mudam de assunto."
    ],
    [
     "'Finally' in 'Firstly... Secondly... Finally...' means:",
     [
      "at last, after waiting",
      "in the end of the film",
      "the last point in the list"
     ],
     2,
     "Na sequência de argumentos, finally marca o último item."
    ]
   ],
   "vocabUse": [
    [
     "moreover",
     "The town is quiet; moreover, the people are friendly.",
     "A cidade é tranquila; além disso, as pessoas são simpáticas."
    ],
    [
     "however",
     "She studied hard; however, the test was difficult.",
     "Ela estudou muito; no entanto, a prova foi difícil."
    ],
    [
     "in addition",
     "In addition to English, he speaks Spanish.",
     "Além de inglês, ele fala espanhol."
    ],
    [
     "to sum up",
     "To sum up, we need more time and a bigger team.",
     "Resumindo, precisamos de mais tempo e de uma equipe maior."
    ]
   ],
   "dialogue": [
    [
     "Ava",
     "How do I organize my three reasons?",
     "Como organizo minhas três razões?"
    ],
    [
     "Ben",
     "Use firstly, secondly and finally. It guides the reader.",
     "Use firstly, secondly e finally. Isso guia o leitor."
    ],
    [
     "Ava",
     "And to add a stronger point?",
     "E para acrescentar um ponto mais forte?"
    ],
    [
     "Ben",
     "Moreover works well in an essay, but also is better in speech.",
     "Moreover funciona bem numa redação, mas also é melhor na fala."
    ]
   ]
  },
  {
   "explain": "<p>Resumir não é copiar frases curtas do original: é dizer a mesma ideia com suas palavras, mais curto. A técnica se chama <b>paraphrasing</b> e tem três movimentos: trocar palavras por sinônimos, mudar a estrutura da frase e manter só a ideia essencial. Original: <i>The company decided to close the factory because sales had fallen for three years.</i> Paráfrase: <i>After three years of falling sales, the company chose to shut the factory.</i> Mesma informação, outra arquitetura.</p><p>Monte assim: leia o trecho, feche o texto e diga a ideia em voz alta como explicaria a um amigo; só então escreva. Troque voz ativa por passiva quando ajudar (<i>people recycle plastic</i> → <i>plastic is recycled</i>), mude a ordem (causa antes do efeito) e substitua palavras-chave (<i>decided→chose, close→shut</i>), mas preserve termos técnicos e números exatos. Erro típico: trocar duas palavrinhas e manter a frase idêntica — isso continua sendo cópia disfarçada e, em trabalho escolar, conta como plágio.</p><p>Um bom resumo responde: quem, o quê, por quê — sem exemplos secundários nem sua opinião. Contraste: certo, <i>The article says exercise improves memory</i>; errado, acrescentar <i>and I totally agree because I run every day</i> dentro do resumo. Opinião tem lugar próprio, depois. Ao citar a fonte, use <i>according to the author</i> ou <i>the text states that</i>. Se sua versão tem quase o mesmo tamanho do original, você reescreveu, não resumiu: corte detalhes até sobrar o esqueleto da ideia.</p>",
   "examples": [
    [
     "According to the author, sleep helps the brain store memories.",
     "Segundo o autor, o sono ajuda o cérebro a guardar memórias."
    ],
    [
     "After years of falling sales, the company shut the factory.",
     "Depois de anos de vendas em queda, a empresa fechou a fábrica."
    ],
    [
     "The text states that plastic is recycled in most cities.",
     "O texto afirma que o plástico é reciclado na maioria das cidades."
    ],
    [
     "In short, the plan failed because it cost too much.",
     "Em resumo, o plano fracassou porque custou caro demais."
    ]
   ],
   "questions": [
    [
     "Original: 'The city built a new park to give children a safe place to play.' Best paraphrase?",
     [
      "The city built a new park to give kids a safe place to play.",
      "Children play in parks and cities build them.",
      "A new park was built so that children would have somewhere safe to play."
     ],
     2,
     "Muda estrutura e palavras mantendo a ideia; a primeira só troca uma palavra."
    ],
    [
     "In a summary, you should NOT include:",
     [
      "your personal opinion",
      "the main idea",
      "the author's conclusion"
     ],
     0,
     "Resumo relata o texto; opinião pessoal fica fora."
    ],
    [
     "'According to the author' is used to:",
     [
      "disagree with the author",
      "show the idea comes from the source",
      "start a new paragraph"
     ],
     1,
     "Atribui a ideia à fonte, sem virar sua opinião."
    ],
    [
     "Your summary is almost as long as the original. The problem is:",
     [
      "you rewrote instead of selecting the essential ideas",
      "you copied the title",
      "you used synonyms"
     ],
     0,
     "Resumir exige cortar detalhes e ficar com o essencial."
    ]
   ],
   "vocabUse": [
    [
     "according to",
     "According to the report, prices rose last year.",
     "Segundo o relatório, os preços subiram no ano passado."
    ],
    [
     "in short",
     "In short, we cannot afford the trip this year.",
     "Em resumo, não temos condições de pagar a viagem este ano."
    ],
    [
     "state",
     "The article states that demand is growing.",
     "O artigo afirma que a demanda está crescendo."
    ],
    [
     "shut",
     "They shut the shop early on Sundays.",
     "Eles fecham a loja cedo aos domingos."
    ]
   ],
   "dialogue": [
    [
     "Sara",
     "Can I just copy the best sentences for my summary?",
     "Posso só copiar as melhores frases para meu resumo?"
    ],
    [
     "Tom",
     "No, that is copying. Read, close the text, then say it your way.",
     "Não, isso é copiar. Leia, feche o texto e diga do seu jeito."
    ],
    [
     "Sara",
     "So I keep the idea but change the structure?",
     "Então mantenho a ideia, mas mudo a estrutura?"
    ],
    [
     "Tom",
     "Exactly. And cut examples that are not essential.",
     "Exatamente. E corte exemplos que não são essenciais."
    ]
   ]
  },
  {
   "explain": "<p>Numa palestra curta em inglês, você não precisa entender cada palavra: precisa capturar a estrutura. Palestrantes sinalizam o caminho com frases como <i>Today I'd like to talk about...</i> (hoje vou falar sobre), <i>First, let's look at...</i>, <i>Moving on to...</i> (passando para) e <i>To sum up...</i>. Quem reconhece essas placas sabe quando um ponto terminou e outro começou, mesmo perdendo uma palavra no meio. Anote só palavras-chave e números, não frases inteiras: escrever tudo faz você perder o que vem depois.</p><p>Técnica de notas: divida a folha em blocos por seção, use abreviações (<i>e.g.</i> para exemplo, seta para causa e resultado) e sublinhe o que o palestrante repete ou enfatiza com a voz — repetição costuma marcar o que cai na prova ou importa na reunião. Palavras como <i>importantly</i>, <i>the main point is</i> e <i>for example</i> avisam: vem ideia central ou ilustração. Erro típico de brasileiro: travar numa palavra desconhecida e perder os próximos dez segundos; anote um ponto de interrogação e siga, o contexto costuma resolver depois.</p><p>Depois de ouvir, reconstrua: com suas notas, diga em voz alta a ideia de cada bloco em uma frase. Se um bloco ficou vazio, ouça de novo só aquele trecho. Contraste: certo, nota 'sleep → memory ↑, e.g. students'; errado, transcrever <i>the speaker said that sleep is very important for...</i> palavra por palavra. Nota boa é mapa, não cópia. Em prova de listening, as perguntas geralmente seguem a ordem da palestra, então notas em ordem viram respostas em ordem.</p>",
   "examples": [
    [
     "Today I'd like to talk about the benefits of walking.",
     "Hoje eu gostaria de falar sobre os benefícios de caminhar."
    ],
    [
     "Moving on to my second point, let's look at costs.",
     "Passando ao meu segundo ponto, vamos olhar os custos."
    ],
    [
     "The main point is that small habits create big changes.",
     "O ponto principal é que pequenos hábitos criam grandes mudanças."
    ],
    [
     "To sum up, sleep, exercise and routine all matter.",
     "Resumindo, sono, exercício e rotina importam."
    ]
   ],
   "questions": [
    [
     "The speaker says 'Moving on to...' You should:",
     [
      "stop taking notes",
      "write the conclusion",
      "start a new section in your notes"
     ],
     2,
     "É sinal de troca de seção; abra um novo bloco nas notas."
    ],
    [
     "The best notes during a lecture are:",
     [
      "full sentences copied exactly",
      "keywords, numbers and arrows",
      "only the words you don't know"
     ],
     1,
     "Palavras-chave mantêm você ouvindo; transcrever faz perder o seguinte."
    ],
    [
     "A speaker repeats an idea twice, more slowly. That probably means:",
     [
      "she forgot she said it",
      "the idea is important",
      "the lecture is ending"
     ],
     1,
     "Repetição com ênfase marca ponto central."
    ],
    [
     "You miss an unknown word. The best strategy is:",
     [
      "stop and think about it for a minute",
      "ask the speaker to restart",
      "mark it and keep listening"
     ],
     2,
     "Travar faz perder o resto; o contexto costuma esclarecer depois."
    ]
   ],
   "vocabUse": [
    [
     "lecture",
     "The lecture lasted forty minutes.",
     "A palestra durou quarenta minutos."
    ],
    [
     "main point",
     "What was the main point of her talk?",
     "Qual foi o ponto principal da fala dela?"
    ],
    [
     "notes",
     "I took notes during the whole presentation.",
     "Fiz anotações durante toda a apresentação."
    ],
    [
     "benefit",
     "One benefit of cycling is saving money.",
     "Um benefício de andar de bicicleta é economizar dinheiro."
    ]
   ],
   "dialogue": [
    [
     "Ana",
     "I try to write every word and I get lost.",
     "Tento escrever cada palavra e me perco."
    ],
    [
     "Max",
     "Write keywords only. The speaker signals each new point.",
     "Escreva só palavras-chave. O palestrante sinaliza cada ponto novo."
    ],
    [
     "Ana",
     "Like 'moving on to' and 'to sum up'?",
     "Como 'moving on to' e 'to sum up'?"
    ],
    [
     "Max",
     "Exactly. Your notes become a map of the talk.",
     "Exatamente. Suas notas viram um mapa da palestra."
    ]
   ]
  },
  {
   "explain": "<p>Artigo longo se lê em camadas. Primeiro <b>skimming</b>: título, subtítulos, primeira frase de cada parágrafo, conclusão — em dois minutos você sabe o mapa. Depois leitura focada nos trechos que importam. A habilidade nova do B1 é <b>inference</b>: concluir o que o texto sugere sem dizer diretamente. Se o autor escreve <i>The minister smiled and changed the subject</i>, ele não afirma que o ministro evitou a pergunta, mas você infere. Inferência boa nasce de pista no texto, não de imaginação livre.</p><p>Como inferir com segurança: pergunte 'que palavras me fazem pensar isso?' Tom ajuda: adjetivos como <i>surprisingly, unfortunately, clearly</i> revelam a posição do autor. Conectores também: <i>however</i> anuncia virada, <i>as a result</i> anuncia consequência. Relative clauses conectam informações sem repetir substantivos: <i>The scientist who led the study</i> (que liderou), <i>the city where she was born</i> (onde nasceu). Reconhecê-las evita ler cada frase como ilha e perder quem fez o quê.</p><p>Erro típico: responder pergunta de compreensão com conhecimento de mundo em vez do texto — 'todo mundo sabe que...' não vale se o artigo diz outra coisa. Contraste: certo, <i>The author probably doubts the plan, because she calls it 'ambitious and risky'</i>; errado, <i>The author hates the plan</i> sem pista que sustente força tão grande. Inferência tem grau: <i>probably, seems, suggests</i> mostram cautela. Em prova, elimine alternativas exageradas com <i>always, never, all</i>: textos reais raramente afirmam absolutos.</p>",
   "examples": [
    [
     "The scientist who led the study works in São Paulo.",
     "A cientista que liderou o estudo trabalha em São Paulo."
    ],
    [
     "Unfortunately, the plan that seemed perfect failed.",
     "Infelizmente, o plano que parecia perfeito fracassou."
    ],
    [
     "The author suggests that the policy may not work.",
     "O autor sugere que a política pode não funcionar."
    ],
    [
     "She changed the subject, which made everyone suspicious.",
     "Ela mudou de assunto, o que deixou todo mundo desconfiado."
    ]
   ],
   "questions": [
    [
     "Text: 'The director smiled, praised the question, and talked about the weather.' We can infer she:",
     [
      "avoided answering it",
      "loved the question",
      "did not hear it"
     ],
     0,
     "Elogiar e mudar de assunto sugere fuga da resposta."
    ],
    [
     "Skimming a long article means first reading:",
     [
      "every word slowly",
      "title, headings and first sentences",
      "only the last paragraph"
     ],
     1,
     "Skimming mapeia o texto antes da leitura detalhada."
    ],
    [
     "'Surprisingly, sales fell in December.' The adverb shows the author:",
     [
      "expected the opposite",
      "is reporting a price",
      "is concluding the text"
     ],
     0,
     "Surprisingly revela expectativa contrariada do autor."
    ],
    [
     "Which answer is the safest inference?",
     [
      "The author certainly hates the plan.",
      "The author wrote the plan.",
      "The author probably doubts the plan."
     ],
     2,
     "Probably marca cautela; certainly exagera sem prova."
    ]
   ],
   "vocabUse": [
    [
     "suggest",
     "The results suggest that the treatment works.",
     "Os resultados sugerem que o tratamento funciona."
    ],
    [
     "heading",
     "Read the headings before you start the article.",
     "Leia os subtítulos antes de começar o artigo."
    ],
    [
     "policy",
     "The new policy starts next month.",
     "A nova política começa no próximo mês."
    ],
    [
     "doubt",
     "I doubt that he will arrive on time.",
     "Duvido que ele chegue no horário."
    ]
   ],
   "dialogue": [
    [
     "Ella",
     "This article is six pages. I feel lost.",
     "Este artigo tem seis páginas. Estou perdida."
    ],
    [
     "Ben",
     "Skim first: headings and first sentences. Then read closely.",
     "Faça uma leitura rápida primeiro: subtítulos e primeiras frases. Depois leia com atenção."
    ],
    [
     "Ella",
     "The author never says she dislikes the plan.",
     "A autora nunca diz que não gosta do plano."
    ],
    [
     "Ben",
     "But she calls it risky twice. That suggests doubt.",
     "Mas ela o chama de arriscado duas vezes. Isso sugere dúvida."
    ]
   ]
  },
  {
   "explain": "<p>Apresentação organizada é texto falado com sinalização audível. Estrutura em três atos: abertura que diz o tema e o roteiro (<i>Today I'm going to talk about X. First..., then..., finally...</i>), desenvolvimento com um ponto por vez, e fechamento que retoma a ideia central (<i>So, to sum up...</i>) antes de abrir para perguntas (<i>Thank you. Any questions?</i>). Ouvinte não pode voltar a página: se você não sinaliza, ele se perde mesmo entendendo seu inglês.</p><p>Frases-ponte fazem o trabalho pesado: <i>Let's start with...</i> (vamos começar com), <i>Another important point is...</i>, <i>For example...</i>, <i>As I mentioned earlier...</i> (como mencionei antes), <i>That brings me to...</i> (isso me leva a). Relative clauses deixam a fala mais conectada sem frases picadas: <i>The app that we tested</i>, <i>the town where I grew up</i>. Prepare cartões com palavras-chave, não o texto inteiro decorado: ler slide de costas para o público é o erro clássico, e decorar palavra por palavra faz qualquer esquecimento virar silêncio total.</p><p>Contraste: certo, olhar para o público, frase curta, pausa entre pontos; errado, falar rápido para 'acabar logo', sem pausas, lendo o slide. Pausa não é falha: é onde o ouvinte digere. Se esquecer uma palavra, reformule com palavras simples em vez de travar — <i>the thing you use to open bottles</i> salva qualquer apresentação. Ensaie em voz alta cronometrando: apresentação de três minutos escrita vira cinco falada se você não testar. Organização se ouve antes de se ver.</p>",
   "examples": [
    [
     "Today I'm going to talk about my hometown.",
     "Hoje vou falar sobre minha cidade natal."
    ],
    [
     "Let's start with the town where I grew up.",
     "Vamos começar com a cidade onde cresci."
    ],
    [
     "That brings me to my final point: the future.",
     "Isso me leva ao meu ponto final: o futuro."
    ],
    [
     "Thank you for listening. Any questions?",
     "Obrigado por ouvirem. Alguma pergunta?"
    ]
   ],
   "questions": [
    [
     "A good presentation opening:",
     [
      "apologizes for your English",
      "reads the first slide word by word",
      "states the topic and the plan"
     ],
     2,
     "Abertura anuncia tema e roteiro para o ouvinte se situar."
    ],
    [
     "'As I mentioned earlier' is used to:",
     [
      "connect back to a previous point",
      "introduce a brand-new topic",
      "end the presentation"
     ],
     0,
     "Retoma algo já dito, ligando as partes."
    ],
    [
     "You forget the word 'bottle opener' mid-talk. Best move?",
     [
      "Stop and stay silent",
      "Say 'the thing you use to open bottles'",
      "Switch to Portuguese"
     ],
     1,
     "Reformular com palavras simples mantém a fala fluindo."
    ],
    [
     "Notes for presenting should contain:",
     [
      "keywords for each point",
      "the full text to read aloud",
      "only the title"
     ],
     0,
     "Palavras-chave guiam sem transformar fala em leitura."
    ]
   ],
   "vocabUse": [
    [
     "hometown",
     "My hometown is famous for its beaches.",
     "Minha cidade natal é famosa por suas praias."
    ],
    [
     "point",
     "My second point is about money.",
     "Meu segundo ponto é sobre dinheiro."
    ],
    [
     "mention",
     "She mentioned the problem twice.",
     "Ela mencionou o problema duas vezes."
    ],
    [
     "audience",
     "The audience asked great questions.",
     "O público fez ótimas perguntas."
    ]
   ],
   "dialogue": [
    [
     "Eva",
     "I'm nervous about presenting in English.",
     "Estou nervosa para apresentar em inglês."
    ],
    [
     "Noah",
     "Organize it: topic, three points, conclusion. Signal each part.",
     "Organize: tema, três pontos, conclusão. Sinalize cada parte."
    ],
    [
     "Eva",
     "And if I forget a word?",
     "E se eu esquecer uma palavra?"
    ],
    [
     "Noah",
     "Describe it with simple words and keep going. Pauses are fine.",
     "Descreva com palavras simples e continue. Pausas são normais."
    ]
   ]
  },
  {
   "explain": "<p>Ensaio curto de três parágrafos é a forma mínima completa: introdução apresenta tema e posição, desenvolvimento prova com razões e exemplos, conclusão retoma sem repetir igual. A frase mais importante é a <b>thesis</b> na introdução: <i>School uniforms should be optional because they limit self-expression.</i> Ela promete um argumento; o parágrafo do meio cumpre a promessa. Sem thesis, o texto vira lista de opiniões soltas e o leitor não sabe onde você quer chegar.</p><p>Monte o meio com a estrutura da aula 2: topic sentence, razão com <i>because</i>, exemplo com <i>for example</i>, reforço com <i>moreover</i>. Use relative clauses para conectar em vez de repetir: <i>Students who choose their clothes feel more confident</i> soa melhor que duas frases picadas. Mantenha <b>tense consistency</b>: se o ensaio fala de fatos gerais no presente, não pule para passado sem motivo. Erro típico de brasileiro: começar <i>Uniforms are...</i> e no meio escrever <i>students felt...</i> falando do mesmo presente geral.</p><p>Conclusão não traz ideia nova: retoma a thesis com outras palavras e fecha com consequência ou recomendação (<i>For these reasons, schools should let students choose</i>). Contraste: certo, três parágrafos com funções claras; errado, introdução de dez linhas e conclusão de uma frase jogada. Antes de entregar, releia só a primeira frase de cada parágrafo: juntas, elas devem contar o ensaio inteiro em miniatura. Se não contam, algum parágrafo perdeu o rumo — corrija a topic sentence, não o texto todo.</p>",
   "examples": [
    [
     "School uniforms should be optional because they limit self-expression.",
     "Uniformes escolares deveriam ser opcionais porque limitam a expressão pessoal."
    ],
    [
     "Students who choose their clothes often feel more confident.",
     "Alunos que escolhem suas roupas muitas vezes se sentem mais confiantes."
    ],
    [
     "For these reasons, schools should let students decide.",
     "Por essas razões, as escolas deveriam deixar os alunos decidirem."
    ],
    [
     "Moreover, uniforms can be expensive for poor families.",
     "Além disso, uniformes podem ser caros para famílias pobres."
    ]
   ],
   "questions": [
    [
     "The thesis sentence of an essay:",
     [
      "lists every example",
      "ends the conclusion",
      "states your position and direction"
     ],
     2,
     "Thesis anuncia posição e orienta o desenvolvimento."
    ],
    [
     "Which conclusion is correct for an essay about uniforms?",
     [
      "Also, homework should be abolished.",
      "For these reasons, uniforms should be optional.",
      "Uniforms were invented long ago."
     ],
     1,
     "Conclusão retoma a posição sem ideia nova."
    ],
    [
     "Tense consistency means:",
     [
      "using only past tense",
      "not switching tenses without a reason",
      "using many different tenses"
     ],
     1,
     "Troca de tempo precisa de motivo claro no sentido."
    ],
    [
     "Reading only the first sentence of each paragraph should:",
     [
      "be impossible",
      "reveal all the examples",
      "show the whole essay in miniature"
     ],
     2,
     "Topic sentences juntas resumem o caminho do texto."
    ]
   ],
   "vocabUse": [
    [
     "optional",
     "The course is optional, but I recommend it.",
     "O curso é opcional, mas eu recomendo."
    ],
    [
     "confident",
     "She feels confident speaking English now.",
     "Ela se sente confiante falando inglês agora."
    ],
    [
     "reason",
     "Give one reason for your opinion.",
     "Dê uma razão para sua opinião."
    ],
    [
     "limit",
     "Rules should not limit creativity.",
     "Regras não deveriam limitar a criatividade."
    ]
   ],
   "dialogue": [
    [
     "Nora",
     "My essay is just opinions in a row.",
     "Minha redação é só opiniões em sequência."
    ],
    [
     "Liam",
     "Start with a thesis: your position in one sentence.",
     "Comece com uma tese: sua posição em uma frase."
    ],
    [
     "Nora",
     "Then reasons and examples in the middle?",
     "Depois razões e exemplos no meio?"
    ],
    [
     "Liam",
     "Yes, and a conclusion that restates, without new ideas.",
     "Sim, e uma conclusão que retoma, sem ideias novas."
    ]
   ]
  },
  {
   "explain": "<p>Missão: escrever uma resenha de filme ou livro em três parágrafos, juntando tudo da unidade. Parágrafo 1 apresenta a obra sem spoiler: título, gênero, diretor ou autor, e a ideia geral com relative clause — <i>It is a drama about a girl who moves to a big city.</i> Parágrafo 2 avalia: atuação, história, ritmo, com linkers de contraste (<i>however</i>) e adição (<i>moreover</i>). Parágrafo 3 recomenda para quem e fecha com nota ou veredito: <i>I would recommend it to anyone who loves...</i></p><p>Vocabulário de resenha eleva o texto: <b>plot</b> (enredo), <b>character</b> (personagem — atenção, não é 'caráter'), <b>scene</b> (cena), <b>ending</b> (final), <b>moving</b> (emocionante), <b>predictable</b> (previsível), <b>well acted</b> (bem atuado). Tempos verbais: presente para falar da obra (<i>the film tells the story of...</i>), passado para sua experiência (<i>I watched it last week</i>). Misturar sem critério é o erro que mais denuncia texto de aluno: <i>The movie was about a man who lives...</i> pode funcionar, mas escolha um tempo-base para a obra e fique nele.</p><p>Contraste: certo, <i>Although the plot is simple, the acting is excellent</i> — crítica equilibrada com concessão; errado, só contar a história inteira sem avaliar nada, ou só dizer <i>very good, very nice, very interesting</i>. Adjetivo genérico não convence; adjetivo específico com exemplo convence: <i>The final scene, where she returns home, made me cry.</i> Antes de entregar, confira: tem topic sentence por parágrafo? Linkers variados sem exagero? Recomendação clara no fim? Se sim, sua resenha já lê como texto publicado.</p>",
   "examples": [
    [
     "It is a drama about a girl who moves to a big city.",
     "É um drama sobre uma garota que se muda para uma cidade grande."
    ],
    [
     "Although the plot is simple, the acting is excellent.",
     "Embora o enredo seja simples, a atuação é excelente."
    ],
    [
     "The final scene, where she returns home, made me cry.",
     "A cena final, em que ela volta para casa, me fez chorar."
    ],
    [
     "I would recommend it to anyone who loves family stories.",
     "Eu o recomendaria a qualquer pessoa que ama histórias de família."
    ]
   ],
   "questions": [
    [
     "In a review, 'character' means:",
     [
      "a person in the story",
      "personality in real life only",
      "the letters of the alphabet"
     ],
     0,
     "Character é personagem da obra."
    ],
    [
     "Best sentence for paragraph 1 of a review?",
     [
      "The ending surprised me, so read it.",
      "It is a comedy about two brothers who open a restaurant.",
      "I give it five stars."
     ],
     1,
     "Apresenta obra e ideia geral sem spoiler nem veredito precoce."
    ],
    [
     "'The plot was predictable' means:",
     [
      "you could guess what would happen",
      "the film was very long",
      "the actors were famous"
     ],
     0,
     "Predictable: dá para adivinhar o que vai acontecer."
    ],
    [
     "A strong review mainly:",
     [
      "retells the whole story",
      "uses 'very good' many times",
      "evaluates with specific examples"
     ],
     2,
     "Avaliar com exemplos específicos convence o leitor."
    ]
   ],
   "vocabUse": [
    [
     "plot",
     "The plot has a surprising twist at the end.",
     "O enredo tem uma reviravolta surpreendente no final."
    ],
    [
     "moving",
     "It was a moving story about friendship.",
     "Foi uma história emocionante sobre amizade."
    ],
    [
     "recommend",
     "I recommend this book to beginners.",
     "Recomendo este livro para iniciantes."
    ],
    [
     "scene",
     "My favorite scene happens on the train.",
     "Minha cena favorita acontece no trem."
    ]
   ],
   "dialogue": [
    [
     "Iris",
     "I wrote my film review, but it only tells the story.",
     "Escrevi minha resenha do filme, mas ela só conta a história."
    ],
    [
     "Kai",
     "Add evaluation: acting, plot, and who should watch it.",
     "Acrescente avaliação: atuação, enredo e quem deveria assistir."
    ],
    [
     "Iris",
     "And avoid spoilers in the first paragraph?",
     "E evitar spoilers no primeiro parágrafo?"
    ],
    [
     "Kai",
     "Yes. Present first, judge second, recommend last.",
     "Sim. Apresente primeiro, julgue depois, recomende por último."
    ]
   ]
  },
  {
   "explain": "<p>Revisão da unidade: coesão é o texto costurado, não frases empilhadas. Três costuras você aprendeu: linkers que sinalizam lógica (<i>firstly, moreover, however, in conclusion</i>), relative clauses que conectam informações (<i>the book that changed my life, the city where I was born</i>) e pronomes que retomam sem repetir (<i>it, they, this</i>). Texto coeso pode ser lido em voz alta sem o leitor perguntar 'mas por que isso agora?' a cada frase.</p><p>A segunda revisão é <b>tense consistency</b>, consistência de tempo. Regra: escolha o tempo-base conforme o tipo de texto e só mude com motivo. Resumo e resenha da obra: presente. História que aconteceu: passado, com past perfect para o que veio antes. Erro típico: <i>Yesterday I go to the cinema and the film is great and I cried</i> — três tempos brigando. Corrija decidindo a âncora: <i>Yesterday I went to the cinema. The film was great and I cried.</i> Mudança legítima existe: <i>I watched it yesterday; it is still my favorite</i> — passado do evento, presente da opinião atual.</p><p>Checklist final antes de entregar qualquer texto: cada parágrafo tem topic sentence? Os linkers mostram sequência, adição, contraste e conclusão sem exagero? Relative clauses estão com <i>who</i> para pessoa, <i>which/that</i> para coisa, <i>where</i> para lugar? O tempo-base se mantém? Contraste rápido: <i>the man which called</i> está errado — pessoa pede <i>who</i>. Faça essa conferência em voz alta, frase por frase: ouvido pega o que olho acostumado deixa passar. Coesão é hábito de revisão, não talento.</p>",
   "examples": [
    [
     "The book that changed my life is about the sea.",
     "O livro que mudou minha vida é sobre o mar."
    ],
    [
     "Yesterday I went to the cinema and the film was great.",
     "Ontem fui ao cinema e o filme foi ótimo."
    ],
    [
     "I watched it last year; it is still my favorite.",
     "Assisti no ano passado; ainda é meu favorito."
    ],
    [
     "The city where I was born is small but beautiful.",
     "A cidade onde nasci é pequena, mas bonita."
    ]
   ],
   "questions": [
    [
     "Choose the correct relative pronoun: 'The woman ___ wrote the article is Brazilian.'",
     [
      "which",
      "where",
      "who"
     ],
     2,
     "Pessoa pede who; which é para coisas e where para lugares."
    ],
    [
     "Fix the tense problem: 'Yesterday we go to the beach and swam all day.'",
     [
      "Yesterday we went to the beach and swam all day.",
      "Yesterday we go to the beach and swim all day.",
      "Yesterday we went to the beach and swim all day."
     ],
     0,
     "Âncora no passado: went e swam combinam."
    ],
    [
     "Which linker shows contrast?",
     [
      "moreover",
      "however",
      "firstly"
     ],
     1,
     "However marca contraste; moreover soma e firstly ordena."
    ],
    [
     "A cohesive text is one where:",
     [
      "sentences connect logically",
      "every sentence is long",
      "there are many adjectives"
     ],
     0,
     "Coesão é ligação lógica entre frases e parágrafos."
    ]
   ],
   "vocabUse": [
    [
     "still",
     "She still lives in the same house.",
     "Ela ainda mora na mesma casa."
    ],
    [
     "favorite",
     "This is my favorite song of the year.",
     "Esta é minha música favorita do ano."
    ],
    [
     "connect",
     "Use linkers to connect your ideas.",
     "Use conectores para ligar suas ideias."
    ],
    [
     "check",
     "Check your text before you send it.",
     "Confira seu texto antes de enviá-lo."
    ]
   ],
   "dialogue": [
    [
     "Rita",
     "How do I know if my text is cohesive?",
     "Como sei se meu texto está coeso?"
    ],
    [
     "Max",
     "Read it aloud. Each sentence should follow logically.",
     "Leia em voz alta. Cada frase deve seguir logicamente."
    ],
    [
     "Rita",
     "And the tenses keep changing in mine.",
     "E os tempos ficam mudando no meu."
    ],
    [
     "Max",
     "Pick one base tense and change only with a reason.",
     "Escolha um tempo-base e mude só com motivo."
    ]
   ]
  }
 ],
 [
  {
   "explain": "<p>Comunicação independente não é nunca travar: é saber se recuperar quando trava. Estratégias de reparo são frases prontas para ganhar tempo e clareza: <i>Sorry, could you repeat that?</i> (pode repetir?), <i>Could you speak more slowly, please?</i>, <i>What do you mean by 'deadline'?</i> (o que você quer dizer com...?), <i>How do you say 'saudade' in English?</i> e <i>Let me think...</i> enquanto organiza a ideia. Quem usa reparo continua na conversa; quem finge que entendeu, sai dela.</p><p>Monte cada pedido com educação e precisão. <i>Repeat!</i> sozinho soa ordem; <i>Could you repeat that, please?</i> soa pedido. Para confirmar entendimento, reformule: <i>So you mean the meeting is on Friday?</i> — você devolve o que entendeu e o outro confirma ou corrige. Para palavra que falta, descreva: <i>It's a thing you use for...</i> ou <i>It's like a...</i>. Erro típico de brasileiro: dizer <i>repeat please</i> traduzindo o português, ou responder <i>yes, yes</i> sem entender e depois não saber o que foi combinado.</p><p>Também vale checar o outro lado: <i>Do you know what I mean?</i> e <i>Am I making sense?</i> mostram cuidado com quem ouve. Contraste: certo, <i>Sorry, I didn't catch that. Could you say it again?</i> — <i>catch</i> aqui é 'pegar/entender o que foi dito'; errado, <i>I didn't listen you</i>, que mistura <i>listen to</i> e soa como acusação. Em prova oral do B1, pedir repetição não tira ponto: mostra estratégia de comunicação, que é exatamente o que o nível avalia.</p>",
   "examples": [
    [
     "Sorry, could you repeat that, please?",
     "Desculpe, você poderia repetir isso, por favor?"
    ],
    [
     "What do you mean by 'deadline'?",
     "O que você quer dizer com 'deadline' (prazo)?"
    ],
    [
     "So you mean the meeting is on Friday?",
     "Então você quer dizer que a reunião é na sexta?"
    ],
    [
     "I didn't catch that. Could you say it again more slowly?",
     "Não peguei isso. Você poderia dizer de novo mais devagar?"
    ]
   ],
   "questions": [
    [
     "You didn't understand a word. The polite, clear move is:",
     [
      "Yes, yes, of course.",
      "Repeat!",
      "Sorry, what do you mean by that word?"
     ],
     2,
     "Pedir o significado mantém a conversa e soa educado."
    ],
    [
     "'I didn't catch that' means:",
     [
      "I didn't grab the object",
      "I didn't hear/understand what was said",
      "I arrived late"
     ],
     1,
     "Catch aqui é entender o que foi falado."
    ],
    [
     "To confirm you understood, you say:",
     [
      "How do you say 'six'?",
      "So you mean we leave at six?",
      "Let me think about six."
     ],
     1,
     "Reformular e pedir confirmação é estratégia de reparo."
    ],
    [
     "You forget the word 'scissors'. Best strategy?",
     [
      "Stay silent",
      "Say it in Portuguese and stop",
      "It's the thing you use to cut paper"
     ],
     2,
     "Descrever a função salva a comunicação."
    ]
   ],
   "vocabUse": [
    [
     "repeat",
     "Could you repeat the address, please?",
     "Você poderia repetir o endereço, por favor?"
    ],
    [
     "mean",
     "What does this sign mean?",
     "O que esta placa significa?"
    ],
    [
     "slowly",
     "Please speak slowly; I'm still learning.",
     "Por favor, fale devagar; ainda estou aprendendo."
    ],
    [
     "catch",
     "Sorry, I didn't catch your name.",
     "Desculpe, não peguei seu nome."
    ]
   ],
   "dialogue": [
    [
     "Sam",
     "The deadline is Thursday, so send the draft by Wednesday.",
     "O prazo é quinta, então envie o rascunho até quarta."
    ],
    [
     "Alex",
     "Sorry, what do you mean by 'draft'?",
     "Desculpe, o que você quer dizer com 'draft'?"
    ],
    [
     "Sam",
     "The first version of your text, before corrections.",
     "A primeira versão do seu texto, antes das correções."
    ],
    [
     "Alex",
     "Got it. So you mean Wednesday is the last day to send it?",
     "Entendi. Então você quer dizer que quarta é o último dia para enviar?"
    ]
   ]
  },
  {
   "explain": "<p>Revisão de tempos com função, não com lista decorada. Tempos narrativos contam o que aconteceu: <b>past simple</b> para eventos concluídos em sequência (<i>We arrived, checked in and went out</i>), <b>past continuous</b> para cena de fundo em andamento (<i>It was raining when we arrived</i>), <b>past perfect</b> para o que já tinha acontecido antes (<i>The train had left</i>). Juntos, eles montam história com começo, cenário e ordem clara.</p><p><b>Present perfect</b> (<i>have/has + particípio</i>) liga passado ao presente: experiência de vida (<i>I have visited Lisbon twice</i>), resultado visível agora (<i>I've lost my keys</i> — e continuo sem elas), período não terminado (<i>this week, today</i>). O contraste decisivo é com marcador de tempo fechado: <i>I visited Lisbon in 2022</i> pede past simple; <i>I have visited Lisbon in 2022</i> está errado, porque 2022 acabou. Erro número um do brasileiro é esse, por influência do português, onde o perfeito composto funciona diferente.</p><p>Teste de decisão: a frase responde 'quando exatamente, num tempo fechado?' Use past simple. Responde 'já aconteceu alguma vez / qual o resultado agora?' Use present perfect, com <i>ever, never, already, yet, just, since, for</i>. Contraste: <i>She has just arrived</i> (acabou de chegar, está aqui) contra <i>She arrived an hour ago</i> (hora marcada, passado fechado). <i>Ago</i> nunca combina com present perfect. Na narrativa, volte ao trio: fundo em continuous, eventos em simple, anterior em perfect — história ganha profundidade sem você pensar em regra a cada frase.</p>",
   "examples": [
    [
     "It was raining when we arrived at the hotel.",
     "Estava chovendo quando chegamos ao hotel."
    ],
    [
     "The train had already left when we got to the station.",
     "O trem já tinha partido quando chegamos à estação."
    ],
    [
     "I have visited Lisbon twice, but never in winter.",
     "Visitei Lisboa duas vezes, mas nunca no inverno."
    ],
    [
     "She arrived an hour ago and went straight to bed.",
     "Ela chegou há uma hora e foi direto para a cama."
    ]
   ],
   "questions": [
    [
     "Choose: 'I ___ this film in 2023.'",
     [
      "saw",
      "have seen",
      "have saw"
     ],
     0,
     "Ano fechado pede past simple; present perfect não aceita data encerrada."
    ],
    [
     "'I've lost my keys' suggests:",
     [
      "I lost them long ago and found them",
      "the keys are still missing now",
      "I lose keys every day"
     ],
     1,
     "Present perfect mostra resultado presente: continuo sem as chaves."
    ],
    [
     "'When we arrived, the film ___ already ___.'",
     [
      "had / started",
      "has / started",
      "starts / already"
     ],
     0,
     "Past perfect marca o que aconteceu antes de outro passado."
    ],
    [
     "Which sentence is correct?",
     [
      "She just has arrive.",
      "She has arrived an hour ago.",
      "She has just arrived."
     ],
     2,
     "Just combina com present perfect; ago pede past simple."
    ]
   ],
   "vocabUse": [
    [
     "already",
     "We have already finished the report.",
     "Já terminamos o relatório."
    ],
    [
     "yet",
     "Have you eaten yet?",
     "Você já comeu?"
    ],
    [
     "since",
     "I have lived here since 2020.",
     "Moro aqui desde 2020."
    ],
    [
     "ago",
     "He called me two days ago.",
     "Ele me ligou há dois dias."
    ]
   ],
   "dialogue": [
    [
     "Jordan",
     "Have you ever tried surfing?",
     "Você já tentou surfar alguma vez?"
    ],
    [
     "Ravi",
     "Yes, I tried it in Bahia last summer.",
     "Sim, tentei na Bahia no verão passado."
    ],
    [
     "Jordan",
     "Was it difficult?",
     "Foi difícil?"
    ],
    [
     "Ravi",
     "At first, yes. I had never stood on a board before.",
     "No começo, sim. Eu nunca tinha ficado em pé numa prancha antes."
    ]
   ]
  },
  {
   "explain": "<p>Futuro em inglês é escolha de intenção. <b>Will</b> para decisão no momento e promessa (<i>I'll help you</i>), <b>going to</b> para plano já decidido e previsão com evidência (<i>Look at the clouds — it's going to rain</i>), <b>present continuous</b> para compromisso marcado (<i>I'm meeting Ana at six</i>). Trocar um por outro raramente quebra a frase, mas muda o recado: <i>I'll call him</i> decide agora; <i>I'm going to call him</i> já estava nos planos.</p><p>Condicionais ligam condição e resultado. <b>Zero</b> para fato geral: <i>If you heat ice, it melts.</i> <b>First</b> para futuro real possível: <i>If it rains tomorrow, we'll stay home</i> — repare, depois do <i>if</i> vai presente, não <i>will</i>; esse é o erro clássico. <b>Second</b> para hipótese improvável ou imaginada: <i>If I had more money, I would travel</i> — passado na condição, <i>would</i> no resultado. <i>If I were you</i> é a forma fixa para conselho, mesmo com <i>I</i>.</p><p>Contraste de sentido: <i>If I win the prize, I'll celebrate</i> (chance real) contra <i>If I won the prize, I would buy a house</i> (sonho distante). A forma verbal denuncia sua avaliação da probabilidade. Erro típico: <i>If I would have money...</i> — <i>would</i> não entra na parte do <i>if</i> nessas estruturas. Monte sempre em duas metades e confira cada uma: condição de um lado, resultado do outro, tempo combinando com o tipo. Em prova e conversa, condicional bem usado mostra exatamente o salto do B1: falar do que não é fato.</p>",
   "examples": [
    [
     "Look at those clouds. It's going to rain.",
     "Olhe aquelas nuvens. Vai chover."
    ],
    [
     "If it rains tomorrow, we'll stay at home.",
     "Se chover amanhã, ficaremos em casa."
    ],
    [
     "If I had more time, I would learn the piano.",
     "Se eu tivesse mais tempo, aprenderia piano."
    ],
    [
     "I'm meeting Ana at six, so I can't stay long.",
     "Vou me encontrar com a Ana às seis, então não posso ficar muito."
    ]
   ],
   "questions": [
    [
     "Choose: 'If you study tonight, you ___ the test.'",
     [
      "passed",
      "would pass",
      "will pass"
     ],
     2,
     "First conditional: if + presente, will no resultado."
    ],
    [
     "'If I were you, I would rest.' This is:",
     [
      "advice about an imagined situation",
      "a real future plan",
      "a general fact"
     ],
     0,
     "Second conditional com were fixo serve para conselho hipotético."
    ],
    [
     "Dark clouds and thunder. Natural prediction:",
     [
      "It will rain yesterday.",
      "It's going to rain.",
      "It rains tomorrow last week."
     ],
     1,
     "Evidência presente pede going to."
    ],
    [
     "Which sentence is wrong?",
     [
      "If I would have a car, I would drive to work.",
      "If I had a car, I would drive to work.",
      "If I have time, I will call you."
     ],
     0,
     "Would não entra na parte do if."
    ]
   ],
   "vocabUse": [
    [
     "promise",
     "I promise I will call you tonight.",
     "Prometo que vou te ligar hoje à noite."
    ],
    [
     "plan",
     "We are going to visit my parents in July.",
     "Vamos visitar meus pais em julho."
    ],
    [
     "advice",
     "If I were you, I would take the job.",
     "Se eu fosse você, aceitaria o emprego."
    ],
    [
     "prize",
     "She won first prize in the competition.",
     "Ela ganhou o primeiro prêmio na competição."
    ]
   ],
   "dialogue": [
    [
     "Maya",
     "What will you do if it rains on Saturday?",
     "O que você fará se chover no sábado?"
    ],
    [
     "Leo",
     "We'll watch films at home. And you?",
     "Assistiremos a filmes em casa. E você?"
    ],
    [
     "Maya",
     "If I had a car, I would drive to the mountains anyway.",
     "Se eu tivesse carro, eu iria de carro para as montanhas mesmo assim."
    ],
    [
     "Leo",
     "If I were you, I'd check the forecast first.",
     "Se eu fosse você, eu olharia a previsão primeiro."
    ]
   ]
  },
  {
   "explain": "<p>Manter conversa é habilidade separada de saber gramática. O motor são <b>follow-up questions</b>: perguntas que nascem da resposta do outro. Ele diz <i>I moved here last year</i>; você devolve <i>Oh really? Where did you live before?</i> ou <i>What brought you here?</i> Reagir também conta: <i>That sounds great</i>, <i>What a pity</i>, <i>No way!</i> mostram escuta. Conversa morre quando cada um só espera sua vez de falar sem ligar com o que ouviu.</p><p>Estrutura da pergunta de follow-up: pegue uma palavra da resposta e aprofunde com <i>why, how, what kind of, how long</i>. <i>I'm learning guitar</i> → <i>How long have you been learning?</i> (present perfect continuous aparece natural aqui) ou <i>What kind of music do you play?</i> Perguntas abertas rendem mais que sim/não: <i>Do you like it?</i> fecha; <i>What do you like about it?</i> abre. Erro típico: interrogatório de perguntas soltas sem reação entre elas — soa entrevista policial, não conversa.</p><p>Para mudar de assunto sem corte brusco, use pontes: <i>By the way...</i> (aliás), <i>Speaking of travel...</i> (falando em viagem). Para encerrar com educação: <i>It was great talking to you. I should get going.</i> Contraste: certo, reagir + perguntar + compartilhar algo seu na medida; errado, monólogo sobre si ou só perguntas. Equilíbrio é a regra não escrita: quem só pergunta cansa, quem só fala também. Em prova oral, follow-up bem feito demonstra interação real, critério central do B1.</p>",
   "examples": [
    [
     "Oh really? Where did you live before?",
     "Ah, é? Onde você morava antes?"
    ],
    [
     "What kind of music do you play?",
     "Que tipo de música você toca?"
    ],
    [
     "Speaking of travel, have you been to Peru?",
     "Falando em viagem, você já foi ao Peru?"
    ],
    [
     "It was great talking to you. I should get going.",
     "Foi ótimo conversar com você. Preciso ir."
    ]
   ],
   "questions": [
    [
     "He says: 'I started a new job last month.' Best follow-up?",
     [
      "Do you have a job?",
      "I also have a job. Anyway, bye.",
      "Oh, congratulations! What do you do there?"
     ],
     2,
     "Reage e aprofunda a partir da resposta dele."
    ],
    [
     "Which question opens conversation better?",
     [
      "Do you like your city?",
      "What do you like about your city?",
      "Is your city a city?"
     ],
     1,
     "Pergunta aberta pede mais que sim ou não."
    ],
    [
     "'By the way' is used to:",
     [
      "end a conversation rudely",
      "introduce a related new topic",
      "ask for repetition"
     ],
     1,
     "É ponte para assunto novo relacionado."
    ],
    [
     "A balanced conversation means:",
     [
      "asking questions non-stop",
      "talking only about yourself",
      "reacting, asking and sharing in turn"
     ],
     2,
     "Equilíbrio entre reagir, perguntar e compartilhar."
    ]
   ],
   "vocabUse": [
    [
     "really",
     "Oh really? Tell me more.",
     "Ah, é mesmo? Conte mais."
    ],
    [
     "kind",
     "What kind of films do you enjoy?",
     "Que tipo de filmes você gosta?"
    ],
    [
     "great",
     "That sounds great!",
     "Isso parece ótimo!"
    ],
    [
     "get going",
     "It's late; I should get going.",
     "Está tarde; preciso ir."
    ]
   ],
   "dialogue": [
    [
     "Mia",
     "I moved to this city last year.",
     "Me mudei para esta cidade no ano passado."
    ],
    [
     "Ben",
     "Oh really? Where did you live before?",
     "Ah, é? Onde você morava antes?"
    ],
    [
     "Mia",
     "In a small town near the mountains. I miss the quiet.",
     "Numa cidadezinha perto das montanhas. Sinto falta do silêncio."
    ],
    [
     "Ben",
     "What do you like about living here, then?",
     "O que você gosta em morar aqui, então?"
    ]
   ]
  },
  {
   "explain": "<p>Conversa real longa mistura tudo: interrupções leves, <i>well, actually, you know</i>, risadas, mudança de assunto. Seu trabalho no listening é seguir o fio: quem quer o quê, o que foi decidido, qual o tom entre eles. Palavras de enchimento como <i>well</i> no início de resposta muitas vezes anunciam discordância educada: <i>Well, I'm not sure...</i> não é certeza, é freio. <i>Actually</i> corrige ou surpreende: <i>Actually, I live here now.</i></p><p>Estratégia em três escutas mentais: primeira, ideia geral e relação entre falantes; segunda, detalhes que as perguntas pedem; terceira, conferir armadilhas. Armadilha clássica de prova: a primeira opção mencionada é recusada depois — <i>Let's meet Tuesday. Oh wait, I'm busy Tuesday. Wednesday?</i> A resposta é quarta, não terça. Outra: número parecido (<i>fifteen/fifty</i>) e negação no fim (<i>...but not on weekends</i>). Anote decisões com seta e risque o que foi cancelado.</p><p>Tom também é informação: voz subindo pode ser surpresa ou dúvida; <i>I'd love to, but...</i> quase sempre termina em recusa. Erro típico: traduzir palavra por palavra e perder a intenção — <i>We should get together sometime</i> pode ser gentileza vaga, não convite marcado. Contraste: certo, ouvir intenção + detalhe; errado, caçar cada palavra e montar frase que ninguém disse. Em conversa longa, quem entende o rumo entende mais que quem decorou vocabulário solto. Confiança vem de seguir decisões, não de perfeição.</p>",
   "examples": [
    [
     "Well, I'm not sure that's a good idea.",
     "Bom, não tenho certeza de que isso seja uma boa ideia."
    ],
    [
     "Actually, I live here now. I moved in March.",
     "Na verdade, moro aqui agora. Me mudei em março."
    ],
    [
     "I'd love to come, but I have to work late.",
     "Eu adoraria ir, mas tenho que trabalhar até tarde."
    ],
    [
     "Let's meet Wednesday instead, then.",
     "Vamos nos encontrar na quarta, então."
    ]
   ],
   "questions": [
    [
     "'Let's meet Tuesday. Oh wait, I'm busy. How about Wednesday?' They will meet:",
     [
      "Wednesday",
      "Tuesday",
      "never"
     ],
     0,
     "A primeira opção foi cancelada; vale a decisão final."
    ],
    [
     "'Well, I'm not sure...' usually signals:",
     [
      "total agreement",
      "polite doubt or disagreement",
      "the end of the conversation"
     ],
     1,
     "Well inicial freia e prepara discordância educada."
    ],
    [
     "'I'd love to, but I have to work' is:",
     [
      "a polite refusal",
      "an acceptance",
      "a question"
     ],
     0,
     "Elogio seguido de but anuncia recusa."
    ],
    [
     "In long listening, the best focus is:",
     [
      "every single word",
      "only the numbers",
      "decisions, intentions and tone"
     ],
     2,
     "Rumo e intenção valem mais que palavra isolada."
    ]
   ],
   "vocabUse": [
    [
     "actually",
     "Actually, the shop closes at nine.",
     "Na verdade, a loja fecha às nove."
    ],
    [
     "instead",
     "We took the bus instead of the car.",
     "Pegamos o ônibus em vez do carro."
    ],
    [
     "busy",
     "I'm busy on Tuesday, but free on Friday.",
     "Estou ocupado na terça, mas livre na sexta."
    ],
    [
     "sure",
     "Are you sure about the time?",
     "Você tem certeza do horário?"
    ]
   ],
   "dialogue": [
    [
     "Sara",
     "Shall we study at the library on Tuesday?",
     "Vamos estudar na biblioteca na terça?"
    ],
    [
     "Tom",
     "Well, I'm not sure. It gets very crowded then.",
     "Bom, não tenho certeza. Fica muito lotada nesse dia."
    ],
    [
     "Sara",
     "Actually, Wednesday morning is quieter.",
     "Na verdade, quarta de manhã é mais tranquilo."
    ],
    [
     "Tom",
     "Wednesday, then. Let's meet at nine instead.",
     "Quarta, então. Vamos nos encontrar às nove."
    ]
   ]
  },
  {
   "explain": "<p>Reading cumulativo mistura gêneros: anúncio, e-mail, artigo, resenha, instruções. Cada gênero pede leitura diferente. Anúncio: caçar preço, data, condição — leitura seletiva. E-mail: quem pede o quê, até quando. Artigo: ideia central e posição do autor. Instrução: ordem exata dos passos. Aplicar o mesmo ritmo lento a tudo desperdiça tempo de prova; primeiro identifique o gênero e a pergunta, depois leia com o objetivo certo.</p><p>Inferência continua valendo, agora com vocabulário de B1 inteiro: passive mostra foco no resultado (<i>The bridge was built in 1990</i>), reported speech mostra distância (<i>He claimed that...</i> sugere dúvida do autor, diferente de <i>he said</i> neutro), modal mostra grau de certeza (<i>must be</i> dedução forte, <i>might be</i> possibilidade fraca). Ler bem é perceber essas escolhas, não só os fatos. Relative clauses longas se desmontam achando o substantivo principal antes do <i>who/which/that</i>.</p><p>Erro típico em prova: escolher alternativa com palavras iguais às do texto, mas sentido trocado — distrator copia vocabulário para fisgar quem lê por palavra-chave. Contraste: certo, alternativa parafraseada que mantém o sentido; errado, frase idêntica ao texto respondendo outra pergunta. Método: responda com suas palavras antes de olhar as opções, depois procure a que combina com sua resposta. Se duas parecem certas, volte ao trecho exato e confira negação e quantificador (<i>some, most, few</i>): detalhe pequeno decide questão grande.</p>",
   "examples": [
    [
     "The bridge was built in 1990 and repaired last year.",
     "A ponte foi construída em 1990 e reformada no ano passado."
    ],
    [
     "He claimed that the plan would save money.",
     "Ele alegou que o plano economizaria dinheiro."
    ],
    [
     "She must be tired after such a long trip.",
     "Ela deve estar cansada depois de uma viagem tão longa."
    ],
    [
     "Most students, but not all, passed the test.",
     "A maioria dos alunos, mas não todos, passou na prova."
    ]
   ],
   "questions": [
    [
     "An advertisement question asks the price. Best strategy?",
     [
      "Read every word slowly",
      "Infer the author's feelings",
      "Scan for numbers and conditions"
     ],
     2,
     "Anúncio pede leitura seletiva atrás de dados."
    ],
    [
     "'He claimed that...' suggests the author:",
     [
      "may doubt what he said",
      "fully believes him",
      "is quoting a poem"
     ],
     0,
     "Claimed carrega distância e possível dúvida."
    ],
    [
     "'She might be at home' means:",
     [
      "she is certainly at home",
      "she is possibly at home",
      "she was at home yesterday"
     ],
     1,
     "Might marca possibilidade fraca."
    ],
    [
     "A distractor option often:",
     [
      "copies text words but changes the meaning",
      "uses different words, same meaning",
      "is always the longest"
     ],
     0,
     "Distrator fisga por palavra igual com sentido trocado."
    ]
   ],
   "vocabUse": [
    [
     "claim",
     "The company claims the product is natural.",
     "A empresa alega que o produto é natural."
    ],
    [
     "repair",
     "They repaired the roof last winter.",
     "Eles reformaram o telhado no inverno passado."
    ],
    [
     "most",
     "Most people here speak two languages.",
     "A maioria das pessoas aqui fala duas línguas."
    ],
    [
     "condition",
     "Read the conditions before you sign.",
     "Leia as condições antes de assinar."
    ]
   ],
   "dialogue": [
    [
     "Ana",
     "I read the whole advertisement three times.",
     "Li o anúncio inteiro três vezes."
    ],
    [
     "Kai",
     "Just scan for price and date. Save time for the article.",
     "Só procure preço e data. Economize tempo para o artigo."
    ],
    [
     "Ana",
     "And the options copy words from the text...",
     "E as alternativas copiam palavras do texto..."
    ],
    [
     "Kai",
     "Answer in your own words first, then match the option.",
     "Responda com suas palavras primeiro, depois combine com a alternativa."
    ]
   ]
  },
  {
   "explain": "<p>Prova oral simulada do B1 costuma ter três partes: perguntas pessoais, tarefa com imagem ou situação para comparar e decidir, e conversa sobre tema geral. O avaliador não caça erro isolado: mede se você sustenta fala, interage, usa tempos variados e se recupera de tropeços. Resposta de uma palavra reprova por falta de evidência, não por gramática. Cada resposta merece expansão: resposta + razão ou exemplo — <i>I prefer the countryside because it's quieter, and I can walk everywhere.</i></p><p>Na tarefa de comparar, estrutura salva: descreva brevemente cada opção, compare com <i>whereas, on the other hand, more... than</i>, decida e justifique. Na conversa geral, mostre repertório do nível: present perfect para experiência (<i>I've never tried...</i>), condicional para hipótese (<i>If I could, I would...</i>), modal para opinião (<i>People should...</i>). Não force tudo em cada frase; variedade natural ao longo da prova é o sinal de B1 sólido.</p><p>Erro típico: decorar discurso e desabar quando a pergunta muda uma palavra. Prepare ideias e frases-estrutura, não texto fechado. Se não entender, use reparo sem vergonha: <i>Sorry, could you repeat the question?</i> Se travar no meio, reformule mais simples e continue — fluência com erro pequeno vale mais que silêncio perfeito. Contraste: certo, <i>Well, let me think. In my opinion...</i> ganhando tempo em inglês; errado, silêncio longo olhando para baixo. Simule gravando sua voz: ouvir-se é o treino que mais corrige ritmo e clareza.</p>",
   "examples": [
    [
     "I prefer the countryside because it's quieter.",
     "Prefiro o interior porque é mais tranquilo."
    ],
    [
     "I've never tried skiing, but I would love to.",
     "Nunca tentei esquiar, mas adoraria."
    ],
    [
     "If I could live anywhere, I would choose a small coastal town.",
     "Se eu pudesse morar em qualquer lugar, escolheria uma cidadezinha no litoral."
    ],
    [
     "Well, let me think. In my opinion, both have advantages.",
     "Bom, deixe-me pensar. Na minha opinião, os dois têm vantagens."
    ]
   ],
   "questions": [
    [
     "In an oral exam, a one-word answer is weak because:",
     [
      "it is always wrong",
      "examiners dislike short words",
      "it gives no evidence of your ability"
     ],
     2,
     "Avaliador precisa de fala sustentada para julgar o nível."
    ],
    [
     "Best way to expand an answer?",
     [
      "Repeat the question",
      "Add a reason or an example",
      "Speak faster"
     ],
     1,
     "Razão ou exemplo transforma resposta curta em evidência."
    ],
    [
     "Comparing two photos, a useful structure is:",
     [
      "only describe one photo",
      "describe, compare, decide and justify",
      "memorize a speech"
     ],
     1,
     "Estrutura clara mostra organização e repertório."
    ],
    [
     "You don't understand the question. Best move?",
     [
      "Stay silent",
      "Answer a different question",
      "Sorry, could you repeat the question?"
     ],
     2,
     "Reparo educado é estratégia avaliada positivamente."
    ]
   ],
   "vocabUse": [
    [
     "prefer",
     "I prefer tea to coffee in the morning.",
     "Prefiro chá a café de manhã."
    ],
    [
     "advantage",
     "One advantage of buses is the low price.",
     "Uma vantagem dos ônibus é o preço baixo."
    ],
    [
     "opinion",
     "In my opinion, the city needs more parks.",
     "Na minha opinião, a cidade precisa de mais parques."
    ],
    [
     "coastal",
     "They live in a small coastal town.",
     "Eles moram numa cidadezinha litorânea."
    ]
   ],
   "dialogue": [
    [
     "Ella",
     "Do you prefer living in a city or in the countryside?",
     "Você prefere morar numa cidade ou no interior?"
    ],
    [
     "Noah",
     "The countryside, because it's quieter and I can walk everywhere.",
     "No interior, porque é mais tranquilo e posso ir a pé a todo lugar."
    ],
    [
     "Ella",
     "Have you ever lived in a big city?",
     "Você já morou numa cidade grande?"
    ],
    [
     "Noah",
     "Yes, for two years. If I could choose again, I would still pick the countryside.",
     "Sim, por dois anos. Se eu pudesse escolher de novo, ainda escolheria o interior."
    ]
   ]
  },
  {
   "explain": "<p>Writing final do B1 junta dois registros. E-mail: assunto claro, saudação adequada (<i>Dear Ms. Silva,</i> formal; <i>Hi Ana,</i> informal), abertura com propósito (<i>I'm writing to ask about...</i>), corpo em parágrafos curtos, fechamento com pedido ou agradecimento (<i>Please let me know</i>, <i>Thanks in advance</i>) e despedida combinando (<i>Best regards</i> formal, <i>Best</i> neutro). Texto conectado, como ensaio ou resenha, usa a coesão da unidade anterior: topic sentence, linkers, tempo consistente.</p><p>Reported speech e passive aparecem natural no e-mail de trabalho: <i>The meeting was moved to Friday</i> (passiva, foco no fato), <i>She said that the report was ready</i> (relato). Modais de educação suavizam pedidos: <i>Could you send me the file?</i> em vez de <i>Send me the file</i>; <i>Would it be possible to...?</i> para pedido maior. Erro típico de brasileiro: traduzir 'desde já agradeço' ao pé da letra ou abrir e-mail formal com <i>Hey!</i> — registro errado pesa mais que erro de gramática.</p><p>Antes de enviar, revisão em três passadas: sentido (cada parágrafo tem função?), registro (formalidade combina com destinatário?), forma (tempos, <i>since/for</i>, artigo antes de substantivo contável). Contraste: certo, <i>Dear Mr. Costa, I'm writing to confirm our meeting on Friday. Best regards, Lia</i>; errado, misturar <i>Hey</i> com <i>Best regards</i> e esquecer o propósito até o fim. E-mail bom pode ser lido em diagonal e ainda entregar: quem, o quê, quando, o que precisa de mim.</p>",
   "examples": [
    [
     "Dear Ms. Silva, I'm writing to ask about the course.",
     "Prezada Sra. Silva, escrevo para perguntar sobre o curso."
    ],
    [
     "The meeting was moved to Friday afternoon.",
     "A reunião foi transferida para sexta à tarde."
    ],
    [
     "Could you send me the file when you have time?",
     "Você poderia me enviar o arquivo quando tiver tempo?"
    ],
    [
     "Please let me know if this time works for you.",
     "Por favor, me avise se este horário funciona para você."
    ]
   ],
   "questions": [
    [
     "Formal e-mail to a manager should open:",
     [
      "Dear Mr. Costa,",
      "Hey!",
      "Yo, Costa,"
     ],
     0,
     "Registro formal pede Dear + sobrenome."
    ],
    [
     "'I'm writing to confirm...' tells the reader:",
     [
      "a joke",
      "the purpose of the e-mail",
      "the writer's age"
     ],
     1,
     "Abertura com propósito orienta a leitura."
    ],
    [
     "Polite request in an e-mail:",
     [
      "Could you send me the file, please?",
      "Send me the file now.",
      "File. Send."
     ],
     0,
     "Could you suaviza o pedido."
    ],
    [
     "'The meeting was moved' focuses on:",
     [
      "who moved it",
      "a future plan",
      "the fact/result, in passive voice"
     ],
     2,
     "Passiva destaca o fato, não o autor da ação."
    ]
   ],
   "vocabUse": [
    [
     "confirm",
     "I'm writing to confirm our appointment.",
     "Escrevo para confirmar nosso compromisso."
    ],
    [
     "regards",
     "Best regards, and thank you for your help.",
     "Atenciosamente, e obrigado pela sua ajuda."
    ],
    [
     "attach",
     "I attached the report to this e-mail.",
     "Anexei o relatório a este e-mail."
    ],
    [
     "possible",
     "Would it be possible to meet earlier?",
     "Seria possível nos encontrarmos mais cedo?"
    ]
   ],
   "dialogue": [
    [
     "Lia",
     "How do I start an e-mail to my teacher?",
     "Como começo um e-mail para minha professora?"
    ],
    [
     "Liam",
     "Dear Ms. Silva, then say why you're writing.",
     "Dear Ms. Silva, depois diga por que está escrevendo."
    ],
    [
     "Lia",
     "And to ask for more time, politely?",
     "E para pedir mais tempo, educadamente?"
    ],
    [
     "Liam",
     "Would it be possible to send it on Monday? That works.",
     "Would it be possible to send it on Monday? Isso funciona."
    ]
   ]
  },
  {
   "explain": "<p>Missão final: mediação. Mediar é pegar informação de uma pessoa ou texto e entregá-la a outra, com suas palavras, no tamanho certo. Situação completa: seu amigo não fala inglês, o hotel manda e-mail em inglês, você lê, resume em português o essencial e depois responde ao hotel em inglês com a decisão dele. Você vira ponte nos dois sentidos — habilidade real de quem usa idioma fora da sala de aula e critério explícito do B1.</p><p>Passos da mediação fiel: primeiro entenda a fonte inteira, depois selecione o que o destinatário precisa (datas, preços, o que deve fazer), reordene na lógica dele e sinalize a fonte (<i>O hotel disse que...</i>, <i>Segundo o e-mail...</i>). Não acrescente opinião como se fosse do texto, nem esconda condição importante: <i>cancelamento grátis até sexta</i> não pode virar <i>cancelamento grátis</i>. Reported speech sustenta a ponte: <i>They said the room would be ready at two.</i></p><p>Erro típico: traduzir palavra por palavra, incluindo detalhes que não importam, e perder o prazo que importa. Mediação boa é mais curta que a fonte e mais clara para quem recebe. Contraste: certo, <i>Resumindo: check-in às 14h, café incluído, cancelar grátis só até sexta</i>; errado, ler o e-mail inteiro traduzido em voz alta. Na situação completa, junte reparo (<i>Could you confirm...?</i>), condicional (<i>If we arrive late, will the room be held?</i>) e fechamento educado. Quem medeia bem já comunica de forma independente.</p>",
   "examples": [
    [
     "According to the e-mail, check-in starts at two.",
     "Segundo o e-mail, o check-in começa às duas."
    ],
    [
     "They said the room would be ready at two.",
     "Eles disseram que o quarto estaria pronto às duas."
    ],
    [
     "If we arrive late, will the room be held?",
     "Se chegarmos tarde, o quarto será mantido?"
    ],
    [
     "In short: breakfast is included, but parking is extra.",
     "Resumindo: o café da manhã está incluído, mas o estacionamento é à parte."
    ]
   ],
   "questions": [
    [
     "Good mediation means:",
     [
      "translating every word aloud",
      "adding your opinion as fact",
      "selecting what the person needs, in your words"
     ],
     2,
     "Mediar é selecionar e reformular para o destinatário."
    ],
    [
     "The e-mail says 'free cancellation until Friday'. Mediation must keep:",
     [
      "the deadline, Friday",
      "only 'free cancellation'",
      "nothing about cancelling"
     ],
     0,
     "Condição e prazo são essenciais; cortá-los distorce."
    ],
    [
     "'They said the room would be ready' is:",
     [
      "direct speech",
      "reported speech",
      "a conditional"
     ],
     1,
     "Relato com would no lugar de will."
    ],
    [
     "Signaling the source sounds like:",
     [
      "According to the e-mail, breakfast is included",
      "I think the hotel is great",
      "Breakfast is included, trust me"
     ],
     0,
     "According to atribui a informação à fonte."
    ]
   ],
   "vocabUse": [
    [
     "according to",
     "According to the hotel, parking is extra.",
     "Segundo o hotel, o estacionamento é à parte."
    ],
    [
     "included",
     "Breakfast is included in the price.",
     "O café da manhã está incluído no preço."
    ],
    [
     "confirm",
     "Could you confirm the check-in time?",
     "Você poderia confirmar o horário do check-in?"
    ],
    [
     "extra",
     "Parking costs extra at this hotel.",
     "O estacionamento custa à parte neste hotel."
    ]
   ],
   "dialogue": [
    [
     "Nora",
     "The hotel sent a long e-mail in English. What does it say?",
     "O hotel mandou um e-mail longo em inglês. O que diz?"
    ],
    [
     "Ravi",
     "In short: check-in at two, breakfast included, parking extra.",
     "Resumindo: check-in às duas, café incluído, estacionamento à parte."
    ],
    [
     "Nora",
     "And can we cancel for free?",
     "E podemos cancelar de graça?"
    ],
    [
     "Ravi",
     "Only until Friday, according to the e-mail. Shall I confirm?",
     "Só até sexta, segundo o e-mail. Confirmo?"
    ]
   ]
  },
  {
   "explain": "<p>Avaliação final do B1: você fecha o nível quando sustenta comunicação independente em situações conhecidas — conta história com tempos narrativos, fala de experiência com present perfect, projeta futuro e hipótese com condicionais, relata o que disseram, usa passiva quando o fato importa mais que o autor, conecta ideias com relative clauses e modais, e se recupera com reparo quando trava. Não é perfeição: é autonomia com erros que não bloqueiam o sentido.</p><p>Autoavaliação honesta por habilidade: listening — sigo conversa longa e pego decisões? Reading — infiro posição do autor e seleciono informação por gênero? Speaking — sustento apresentação e follow-up sem decorar? Writing — produzo e-mail e texto de três parágrafos coesos, com tempo consistente? Marque cada uma como forte, ok ou fraca e escolha uma fraca para atacar primeiro; plano bom tem prioridade única, não lista de dez desejos.</p><p>Caminho para o B2: ampliar vocabulário por temas (trabalho, sociedade, tecnologia), dominar condicionais mistas e reported speech completo, ler textos autênticos mais longos, escrever com registro formal e informal sob controle e falar com mais precisão e menos pausa. Erro típico ao terminar o B1: parar de usar o idioma esperando 'estar pronto' — fluência se mantém em uso semanal real: série com legenda em inglês, conversa, leitura curta diária. Contraste final: B1 pergunta 'consigo me virar?'; B2 pergunta 'consigo argumentar e nuançar?'. Você já se vira; agora é refinar.</p>",
   "examples": [
    [
     "I can tell a story and explain my plans in English.",
     "Consigo contar uma história e explicar meus planos em inglês."
    ],
    [
     "If I had practiced more, I would feel more confident now.",
     "Se eu tivesse praticado mais, me sentiria mais confiante agora."
    ],
    [
     "She told me that the course had already started.",
     "Ela me disse que o curso já tinha começado."
    ],
    [
     "My next goal is to argue my opinions more precisely.",
     "Meu próximo objetivo é argumentar minhas opiniões com mais precisão."
    ]
   ],
   "questions": [
    [
     "B1 independence means mainly:",
     [
      "never making mistakes",
      "knowing every word",
      "communicating and recovering when you get stuck"
     ],
     2,
     "Autonomia com reparo, não perfeição."
    ],
    [
     "Choose the reported speech: 'I am tired,' she said. →",
     [
      "She said she is tired yesterday.",
      "She said she was tired.",
      "She said I am tired."
     ],
     1,
     "Relato volta o tempo: am vira was."
    ],
    [
     "A good study plan after B1:",
     [
      "ten goals at once",
      "one priority skill, practiced weekly",
      "stop using English until B2"
     ],
     1,
     "Prioridade única com uso real mantém e avança."
    ],
    [
     "'The report was written by Ana' is:",
     [
      "active voice",
      "a conditional",
      "passive voice"
     ],
     2,
     "Was written marca a passiva com agente no by."
    ]
   ],
   "vocabUse": [
    [
     "goal",
     "My goal is to reach B2 this year.",
     "Meu objetivo é chegar ao B2 este ano."
    ],
    [
     "confident",
     "I feel confident travelling alone now.",
     "Sinto-me confiante viajando sozinho agora."
    ],
    [
     "precisely",
     "She explained the problem precisely.",
     "Ela explicou o problema com precisão."
    ],
    [
     "skill",
     "Speaking is my weakest skill.",
     "Falar é minha habilidade mais fraca."
    ]
   ],
   "dialogue": [
    [
     "Iris",
     "I finished B1. Am I fluent now?",
     "Terminei o B1. Já sou fluente?"
    ],
    [
     "Sam",
     "You can communicate independently. B2 is about nuance and precision.",
     "Você já se comunica de forma independente. O B2 é sobre nuance e precisão."
    ],
    [
     "Iris",
     "My listening is strong, but writing is weak.",
     "Meu listening é forte, mas minha escrita é fraca."
    ],
    [
     "Sam",
     "Then that's your priority: one short text every week.",
     "Então essa é sua prioridade: um texto curto toda semana."
    ]
   ]
  }
 ]
];

/* ===== v31 · chat flutuante removido + jogo por nível + FASE 3 (B1) ===== */
const B1_DEEP=[...B1_DEEP_01,...B1_DEEP_23,...B1_DEEP_45,...B1_DEEP_67,...B1_DEEP_89];
function b1Lesson(u,li){
 const d=B1_DATA[u],focus=A2_FOCUS[li],isReview=li===9;
 const qs=d.questions.map((q,i)=>d.questions[(i+li)%d.questions.length]).slice(0,4);
 const assessment=[...d.questions,
  ["Qual frase usa o conteúdo desta unidade corretamente?",[d.examples[0][0],d.rightWrong[0][2],d.rightWrong[1][2]],0,"Confira os exemplos da unidade."],
  ["Na avaliação, o que você deve fazer ao errar?",["Desistir","Ler a explicação e revisar a aula indicada","Chutar de novo sem ler"],1,"Erro com explicação vira revisão."]];
 const deep=(B1_DEEP[u]&&B1_DEEP[u][li])||null;
 const vocabUseHtml=deep&&deep.vocabUse?('<h4>Palavras em uso, em frase de verdade</h4>'+deep.vocabUse.map(v=>{const term=v[0],sentence=v.length>3?v[2]:v[1],tr=v.length>3?v[3]:v[2];return '<div class="example"><b>'+term+' — '+sentence+'</b><small>'+tr+'</small></div>'}).join('')):'';
 const lesson={title:d.topics[li],goal:focus[1]+" Tema: "+d.en+".",
  intro:deep?[deep.examples[0][0],deep.examples[0][1]]:[d.examples[li%d.examples.length][0],d.examples[li%d.examples.length][1]],
  vocab:d.vocab,explain:(deep?deep.explain:d.explain)+"<p><b>Foco desta aula:</b> "+focus[0]+". "+focus[1]+"</p>"+vocabUseHtml+A2_HOWTO[li],
  rightWrong:d.rightWrong,dialogue:deep?deep.dialogue:d.dialogue,examples:deep?deep.examples.map(e=>[e[0],e[1]]):d.examples,
  order:d.order,orderAnswer:d.orderAnswer,orderMeaning:d.orderMeaning,
  questions:deep?deep.questions:qs,oral:d.oral,
  next:isReview?"Unidade concluída: a aguinha desce pra próxima unidade do B1.":"Na próxima aula: "+d.topics[li+1]+"."};
 if(li>=6)lesson.production=d.production;
 if(isReview){lesson.review=true;lesson.assessment=assessment;lesson.passScore=8;}
 return lesson;
}
const B1_LESSONS=B1_DATA.map((d,u)=>d.topics.map((t,li)=>b1Lesson(u,li)));
B1_DATA.forEach(d=>units.push({title:d.title,desc:d.desc,color:d.color,topics:d.topics}));

/* Missões do B1 */
MISSIONS_BY_LEVEL.B1=[
 {id:'b1-experiencia',icon:'🌍',t:'Conte uma experiência',d:'Escolha a frase certa no present perfect.',type:'quiz',q:'Qual frase conta uma experiência corretamente?',opts:["I have been to Bahia last year.","I have been to Bahia twice.","I have went to Bahia."],a:1,why:"Sem data fechada, present perfect com been."},
 {id:'b1-condicao',icon:'🔀',t:'Monte a condição',d:'Ordene a frase com if.',type:'order',words:['rains','If','it','will','we','stay','home'],answer:"If it rains we will stay home",why:"If + presente, will no resultado."},
 {id:'b1-opiniao',icon:'💬',t:'Dê sua opinião',d:'Escreva uma frase de opinião com razão.',type:'write',need:['in my opinion','i think','i believe'],placeholder:'In my opinion, ... because...',why:'Posição + razão.'},
 {id:'b1-passiva',icon:'🏗️',t:'Foco no fato',d:'Qual frase está na passive?',type:'quiz',q:'Qual frase está na passive voice?',opts:["They built the bridge.","The bridge was built in 1990.","The bridge builds."],a:1,why:"Be + particípio: was built."},
 {id:'b1-indireta',icon:'🛎️',t:'Pergunte com educação',d:'No hotel, como perguntar onde é o café?',type:'quiz',q:'Qual pergunta indireta está certa?',opts:["Could you tell me where is breakfast?","Could you tell me where breakfast is?","Tell me where breakfast is it?"],a:1,why:"Sem inversão na indireta."},
 {id:'b1-ouvir',icon:'👂',t:'Ouça a experiência',d:'Ouça e escolha o que você ouviu: ever.',type:'listen',say:'ever',q:'Qual palavra você ouviu?',opts:['never','ever','every'],a:1,why:'Ever aparece em Have you ever...?'}
];

/* ---------- Nível, progressão e trava com B1 ---------- */
function a2Complete(){for(let u=10;u<20;u++)for(let l=0;l<10;l++)if(!state.done.includes(u+'-'+l))return false;return true}
function b1Unlocked(){return ['B1','B2','C1','C2'].includes(state.level)||a2Complete()}
levelRange=function(){return ['B1','B2','C1','C2'].includes(state.level)?[20,29]:state.level==='A2'?[10,19]:[0,9]};
firstUndone=function(){const [a,b]=levelRange();for(let u=a;u<=b;u++)for(let l=0;l<10;l++)if(!state.done.includes(u+'-'+l))return{u,l};return null};
lessonUnlocked=function(u,l){
 if(state.done.includes(u+'-'+l))return true;
 if(u>=20&&!b1Unlocked())return false;
 if(u>=10&&u<20&&!a2Unlocked())return false;
 const [a,b]=levelRange();
 if(u<a||u>b)return l===0;
 let n=firstUndone();if(!n)return true;
 return u<n.u||(u===n.u&&l<=n.l);
};
unitUnlocked=function(u){for(let l=0;l<10;l++)if(lessonUnlocked(u,l))return true;return false};
activeDetailedLessons=function(){
 if(currentUnit>=20)return B1_LESSONS[currentUnit-20];
 if(currentUnit>=10)return A2_LESSONS[currentUnit-10];
 return currentUnit===9?directionsLessons:currentUnit===8?continuousLessons:currentUnit===7?abilityLessons:currentUnit===6?foodLessons:currentUnit===5?questionLessons:currentUnit===4?routineLessons:currentUnit===3?timeLessons:currentUnit===2?houseLessons:currentUnit===1?familyLessons:detailedLessons;
};

/* Aprender: seletor A1/A2/B1 */
learn=function(){
 const lvl=['B1','B2','C1','C2'].includes(state.level)?'B1':state.level==='A2'?'A2':'A1';
 const [a,b]=levelRange();
 const intro=lvl==='B1'?['EXPERIÊNCIAS, HISTÓRIAS E OPINIÕES','Autonomia de verdade: <em>conte, discuta, resolva.</em>']:lvl==='A2'?['DO PASSADO AOS PLANOS','Do passado aos planos: <em>inglês da vida real.</em>']:['DE UM PRIMEIRO HELLO','De um primeiro <em>hello</em> a conversas reais.'];
 let html=heading('O PERCURSO · NÍVEL '+lvl,'Aprender','Uma trilha progressiva. Avance por etapas e veja seu caminho ganhar forma.')
 +`<div class="level-tabs" role="tablist">
   <button class="level-tab ${lvl==='A1'?'active':''}" data-level-go="A1"><b>A1</b><span>Iniciante</span></button>
   <button class="level-tab ${lvl==='A2'?'active':''}" data-level-go="A2" ${a2Unlocked()?'':'disabled title="Termine o A1 para liberar"'}><b>A2</b><span>${a2Unlocked()?'Básico · fase 2':'🔒 Termine o A1'}</span></button>
   <button class="level-tab ${lvl==='B1'?'active':''}" data-level-go="B1" ${b1Unlocked()?'':'disabled title="Termine o A2 para liberar"'}><b>B1</b><span>${b1Unlocked()?'Intermediário · fase 3':'🔒 Termine o A2'}</span></button>
   <span class="level-tab soon"><b>B2</b><span>em breve</span></span></div>`
 +`<section class="learning-intro"><div><span class="showcase-kicker">SEU MAPA · ${lvl}</span><h2>${intro[1]}</h2><p>Dez unidades, cem aulas. Uma libera a próxima — sem pular fases.</p></div></section><div class="learning-road">`;
 for(let i=a;i<=b;i++){const u=units[i],n=i-a+1;let count=state.done.filter(x=>x.startsWith(i+'-')).length;
  let locked=!unitUnlocked(i);let status=count===10?'Concluída':locked?'🔒 Bloqueada':count?'Em andamento':n===1?'Comece por aqui':'Liberada';
  html+=`<article class="road-unit ${n%2?'':'road-right'} ${count?'has-progress':''}" style="--unit-color:${u.color}"><div class="road-marker"><span>${String(n).padStart(2,'0')}</span></div><div class="road-card"><div class="road-card-top"><span>${lvl} · UNIDADE ${String(n).padStart(2,'0')}</span><span class="road-status">${status}</span></div><h3>${u.title}</h3><p>${u.desc}</p><div class="road-progress"><span><i style="width:${count*10}%"></i></span><small>${count}/10 aulas</small></div><div class="road-footer"><span>${locked?'Libera ao concluir a unidade anterior':count+'/10 aulas concluídas'}</span><button class="btn ${locked?'btn-soft':'btn-primary'}" data-action="unit" data-unit="${i}" ${locked?'disabled':''}>${locked?'🔒 Termine a anterior':(count?'Continuar':'Começar unidade')}</button></div></div></article>`}
 html+=`</div>`;$('#pageContent').innerHTML=html;bindActions();
 $$('[data-level-go]').forEach(btn=>btn.addEventListener('click',()=>{state.level=btn.dataset.levelGo;save();updateShell();learn();toast('Você está no nível '+state.level+'.')}));
};

/* Aula detalhada com rótulo B1 */
renderDetailedLesson=function(){
 let u=units[currentUnit],list=activeDetailedLessons(),d=list[currentLesson];
 const lvl=currentUnit>=20?'B1':currentUnit>=10?'A2':'A1',n=(currentUnit%10)+1;
 let doneInUnit=state.done.filter(x=>x.startsWith(currentUnit+'-')).length;
 let html=`<div class="page-heading"><div><div class="eyebrow">${lvl} · UNIDADE ${n} · ${u.title.toUpperCase()}</div><h1>${d.title}</h1><p>Aula ${currentLesson+1} de 10</p></div><button class="btn" data-action="back-units">Todas as unidades</button></div>
 <div class="lesson-layout"><aside class="panel lesson-sidebar"><h3>Conteúdo da unidade</h3><p class="panel-sub">${doneInUnit}/10 aulas concluídas</p><div class="lesson-list">${u.topics.map((t,i)=>{let lk=!lessonUnlocked(currentUnit,i);return `<button class="lesson-link ${i===currentLesson?'active':''} ${lk?'locked':''}" data-action="lesson" data-lesson="${i}" ${lk?'disabled':''}><span>${state.done.includes(currentUnit+'-'+i)?'✓':lk?'🔒':String(i+1).padStart(2,'0')}</span>${t}${lk?'<small class="coming-soon">Termine a anterior</small>':''}</button>`}).join('')}</div></aside>
 <div class="lesson-content"><div class="lesson-hero"><div class="eyebrow">APRENDA · ENTENDA · PRATIQUE · USE</div><h2>${d.title}</h2><p>${d.goal}</p></div>
 ${detailedLessonMarkup(d)}
 <div class="lesson-actions"><button class="btn" data-action="prev-lesson" ${currentLesson===0?'disabled':''}>← Aula anterior</button>
 <button class="btn btn-primary" data-action="complete-lesson">${state.done.includes(currentUnit+'-'+currentLesson)?'Concluída ✓ Continuar':'Concluir aula'}</button></div>
 </div></div>`;
 $('#pageContent').innerHTML=html;bindActions();bindDetailedQuiz();bindReviewAssessment();bindOrderBuilder();bindProduction();bindAudio();
 if(typeof enhanceLesson==='function')enhanceLesson();
};
renderLesson=function(){renderDetailedLesson()};

/* Concluir aula + liberar B1 ao fechar o A2 */
completeLesson=function(){
 const u=currentUnit,l=currentLesson,wasDone=state.done.includes(u+'-'+l);
 if(wasDone){if(l===9)unitComplete31(u);else openUnit(u,l+1);return}
 let oral=$('#oralDone');let d=activeDetailedLessons()[l];
 let orderDone=$('.order-builder')?.dataset.passed==='1';
 if(l===9){let assessment=$('[data-review-assessment]');if(assessment&&assessment.dataset.passed!=='1'){toast('Alcance pelo menos '+(d.passScore||8)+' de '+(d.assessment?d.assessment.length:10)+' na avaliação antes de concluir.');return}}
 else{let qs=$$('.detailed-question');if(qs.length&&!qs.every(q=>q.dataset.passed==='1')){toast('Conclua corretamente as questões antes de avançar.');return}}
 if(d.production&&$('[data-production]')?.dataset.passed!=='1'){toast('Aprove a produção pelos critérios antes de concluir.');return}
 if(!orderDone){toast('Monte e confira a frase antes de concluir.');return}
 if(!oral?.checked){toast('Faça a prática oral e marque a confirmação.');return}
 let key=u+'-'+l;
 if(!state.done.includes(key)){state.done.push(key);state.completionLog=state.completionLog||[];state.completionLog.push({key,at:Date.now()});[1,3,7,30].forEach(day=>state.reviews.push({key,next:Date.now()+day*86400000,interval:day}))}
 if(l===9){let assessment=$('[data-review-assessment]');if(assessment?.dataset.score!==undefined){state.unitScores=state.unitScores||{};state.unitScores[u]=Number(assessment.dataset.score)}}
 const finishedA1=(u===9&&l===9&&a1Complete()&&state.level==='A1');
 const finishedA2=(u===19&&l===9&&a2Complete()&&state.level==='A2');
 if(finishedA1)state.level='A2';
 if(finishedA2)state.level='B1';
 save();updateShell();
 if(l===9){unitComplete31(u);if(!wasDone)setTimeout(()=>showUnitCelebration(u%10),350);return}
 toast('Aula concluída! Revisões programadas.');
 openUnit(u,l+1);
};
function unitComplete31(u){
 currentPage='aprender';const lvl=u>=20?'B1':u>=10?'A2':'A1',n=(u%10)+1,unit=units[u];
 const next=u===9?'Você fechou o <b>A1</b> e a aguinha desceu: o <b>A2 (fase 2)</b> já está liberado na sua trilha!':u===19?'Você fechou o <b>A2</b> e a aguinha desceu: o <b>B1 (fase 3)</b> já está liberado na sua trilha!':u===29?'Você concluiu o <b>B1</b> inteiro. O B2 é a próxima fase, em breve.':'A próxima unidade é <b>'+units[u+1].title+'</b>.';
 $('#crumb').textContent=unit.title;
 let score=(state.unitScores||{})[u];
 $('#pageContent').innerHTML=heading(lvl+' · UNIDADE '+n+' · '+unit.title.toUpperCase(),unit.title+' concluída!','Great work! '+unit.desc)
 +`<section class="lesson-block unit-complete"><p><b>Excelente trabalho!</b> Você demonstrou o conteúdo desta unidade nas questões, na frase montada, na produção e na prática oral.</p>
 ${score!==undefined?`<p class="unit-score">Avaliação final: <strong>${score}/10</strong></p>`:''}
 <p>Progresso salvo e revisões agendadas para 1, 3, 7 e 30 dias. ${next}</p>
 <button class="btn btn-primary btn-large" data-action="back-units">Voltar para a trilha</button></section>`;
 bindActions();window.scrollTo({top:0,behavior:'smooth'});
}

/* Home com nível B1 */
const _home31=home;
home=function(){_home31();
 const lvl=['B1','B2','C1','C2'].includes(state.level)?'B1':state.level==='A2'?'A2':'A1';
 const kick=document.querySelector('.showcase-kicker');if(kick)kick.textContent='TRILHA AO INGLÊS · '+lvl;
 const n=firstUndone();const h3=document.querySelector('.home-next h3');
 if(h3&&n)h3.textContent=lvl+' · Unidade '+(n.u%10+1)+' · Aula '+(n.l+1);
 const stats=$$('.stat-value');if(stats[0])stats[0].innerHTML=levelDoneCount()+'<small style="font:500 13px \'DM Sans\';color:var(--muted)"> / 100</small>';
 const np=document.querySelector('.next-progress');if(np){const sm=np.querySelectorAll('small');if(sm[1])sm[1].textContent=levelDoneCount()+' de 100 aulas do '+lvl+' concluídas';const bar=np.querySelector('.tiny-track i');if(bar)bar.style.width=percent()+'%'}
};

/* Configurações: B1 liberável */
const _settings31=settings;
settings=function(){_settings31();
 const sel=$('#levelSetting');if(!sel)return;
 const old=document.querySelector('.level-picker');if(old)old.remove();
 const cards=[['A1','Iniciante','Primeiras palavras, rotina, perguntas e o dia a dia.','🌱',true],
              ['A2','Básico · fase 2','Passado, planos, comparações, conselhos e viagens.',a2Unlocked()?'🚀':'🔒',a2Unlocked()],
              ['B1','Intermediário · fase 3','Experiências, histórias, opiniões e autonomia.',b1Unlocked()?'🌍':'🔒',b1Unlocked()]];
 const wrap=document.createElement('div');wrap.className='level-picker';
 wrap.innerHTML=cards.map(c=>`<button type="button" class="level-card ${state.level===c[0]?'selected':''}" data-level-pick="${c[0]}" ${c[4]?'':'disabled'}>
   <span class="level-card-ico">${c[3]}</span><b>${c[0]}</b><small>${c[1]}</small><p>${c[0]==='A2'&&!a2Unlocked()?'Termine o A1 para liberar a fase 2.':c[0]==='B1'&&!b1Unlocked()?'Termine o A2 para liberar a fase 3.':c[2]}</p>
   <span class="level-card-check">${state.level===c[0]?'✓ seu nível':''}</span></button>`).join('');
 sel.style.display='none';sel.parentNode.insertBefore(wrap,sel);
 wrap.querySelectorAll('[data-level-pick]').forEach(b=>b.addEventListener('click',()=>{
   state.level=b.dataset.levelPick;sel.value=state.level;save();updateShell();settings();
   toast('Nível atualizado para '+state.level+'. Sua trilha já mudou.');}));
};
updateShell();


