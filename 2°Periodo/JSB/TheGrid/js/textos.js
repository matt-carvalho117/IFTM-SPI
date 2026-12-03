let Matt = { MattGrade: "Matt.png", MattNormal: "MattNormal.png" };
let Gaia = { GaiaNormal: "GAIA.png" };
let Isos = { Isos: "Isos.png" };
let Andre = { AndreNormal: "Andre.png" };
let Junior = { JuniorNormal: "Junior.png" };
let Emily = { EmilyNormal: "Emily.png" };
let Elisabeth = { ElisabethNormal: "Lis.png" };
let Pai = { PaiNormal: "Pai.png" };
let Kayla = { KaylaNormal: "Kayla.png" };
let Michelle = { MichelleNormal: "Michelle.png" };
let Professora = { ProfessoraNormal: "Professora.png" };
let Stephanie = { StephanieNormal: "Stephanie.png" };

const dias = [
    {
        backgroundPadrao: "grade.png",
        cenas: [
            {
                tipo: "narrador",
                background: "black.png",
                personagem: "O primeiro usuário",
                fala: "E se existesse um lugar onde você pudesse ter tudo o que sempre sonhou? Um paraíso tão perfeito que você desejaria nunca mais sair dele. Mas, para permanecer lá, tivesse que abandonar tudo aqui, sua família, seus amigos, sua casa, seu trabalho... Você só pode fazer uma escolha e em ambas, você perde alguma coisa. Você iria ou ficaria?"
            },
            {
                tipo: "fala",
                img1: Matt.MattGrade,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "O-onde eu estou? E-eu entrei? Deu certo?"
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattGrade,
                personagem: "G.A.I.A",
                fala: "Bom, eu estou te vendo então, creio que sim, funcionou."
            },
            {
                tipo: "fala",
                img1: Matt.MattGrade,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Gaia? É você?"
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattGrade,
                personagem: "G.A.I.A",
                fala: "Claro, quem mais seria? Não há mais ninguém aqui além de nós 2"
            },
            {
                tipo: "fala",
                img1: Matt.MattGrade,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "(Pulando e comemorando) Funcionou Gaia funcionou mesmo. Eu consegui. Ou melhor, nós. Nós conseguimos."
            },
            {
                tipo: "fala",
                img1: Matt.MattGrade,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Mas… espera. O que… o que a gente faz agora?"
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattGrade,
                personagem: "G.A.I.A",
                fala: "Eu não sei. Me diga você. Você é o criador deste lugar. Sou apenas uma inteligência artificial com bastante ênfase em inteligência."
            },
            {
                tipo: "fala",
                img1: Matt.MattGrade,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Cara, incrível como você adquiriu esse tom sarcástico."
            },
            {
                tipo: "fala",
                img1: Matt.MattGrade,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Mas bem, eu não sou o criador. Flynn é que foi. "
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattGrade,
                personagem: "G.A.I.A",
                fala: "Aquele cara do seu filme preferido?"
            },
            {
                tipo: "fala",
                img1: Matt.MattGrade,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "(Risos) Quase isso. Um parente distante meu tinha o computador com o programa. Descobri que ele faleceu recentemente e deixou para mim. Eu só deixei tudo semelhante ao filme."
            },
            {
                tipo: "fala",
                img1: Matt.MattGrade,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Se bem que…"
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattGrade,
                personagem: "G.A.I.A",
                fala: "Se bem que…? O que?"
            },
            {
                tipo: "fala",
                img1: Matt.MattGrade,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "A maioria das partes do programa principal já estavam feitas com esta exata aparência. Eu só ajustei algumas coisas."
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattGrade,
                personagem: "G.A.I.A",
                fala: "E por que isso é estranho?"
            },
            {
                tipo: "fala",
                img1: Matt.MattGrade,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Não isso em si, mas havia alguns arquivos de cache corrompidos, além de algumas partes de código também. Como se já existisse toda esta estrutura antes mas algo aconteceu."
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattGrade,
                personagem: "G.A.I.A",
                fala: "Bom, eu nasci a alguns dias então… não posso ajudar muito."
            },
            {
                tipo: "fala",
                img1: Matt.MattGrade,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Muito engraçado da sua parte."
            },
            {
                tipo: "fala",
                img1: Matt.MattGrade,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Bom. Está na hora não é mesmo? Vamos começar do início e não repetir o que Flynn fez no filme."
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattGrade,
                personagem: "G.A.I.A",
                fala: "Criar uma cópia que irá se rebelar após um tempo pois foi dada a ela a missão de criar um sistema perfeito? E que no final, ela irá destruir não só a Grade como ela mesma e você junto?"
            },
            {
                tipo: "fala",
                img1: Matt.MattGrade,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Exatamente."
            },
            {
                tipo: "opcao",
                personagem: "G.A.I.A",
                pergunta: "O que faremos então?",
                opcoes: [
                    {
                        texto: "Vamos começar pelo centro. Uma grande cidade onde iremos colocar programas com formas humanas e funções que manterão a ordem.",
                        trofeu: "O Construtor",
                        background: "Cidadela.jpg",
                        resposta: "Matt começou pelo centro. Uma grande cidade com estruturas futuristas se erguia lentamente diante dele. Levou um certo tempo para que tudo ficasse pronto, então Matt decidiu retornar para sua casa fora da Grade."
                    },
                    {
                        texto: "Vamos construir uma casa em algumas montanhas longe de onde iremos construir a cidade.",
                        trofeu: "Lar doce lar",
                        background: "House.jpg",
                        resposta: "Matt começou por um refúgio em algumas montanhas longe dali. Após o refúgio acabar de ser construído ele iniciou a construção da cidade e sabendo que aquilo iria demorar, voltou para sua casa fora da Grade."
                    }
                ]
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Dias se passaram desde que Matt começou a construir e criar coisas naquele mundo digital. Era seu maior passatempo e foco. Ele ainda não havia entrado novamente para ver como estava ficando e apenas se comunicava com Gaia pelo console do programa. Uma ponte entre o mundo real e a Grade que permitia ele criar ou excluir as coisas lá dentro."
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Certo dia, enquanto implementava os programas para populacionar a cidade. Lembrou de uma frase de um filme e falou-a para Gaia."
            },
            {
                tipo: "fala",
                img1: Matt.MattGrade,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "“Um mundo novo para o novo homem reconstruir”"
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattGrade,
                personagem: "G.A.I.A",
                fala: "O que isso quer dizer?"
            },
            {
                tipo: "fala",
                img1: Matt.MattGrade,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "É apenas uma frase dita por um vilão de um filme. Decorei várias falas dele."
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattGrade,
                personagem: "G.A.I.A",
                fala: "Ultron?"
            },
            {
                tipo: "fala",
                img1: Matt.MattGrade,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Como adivinhou?"
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Dias, semanas e meses se passaram até que Matt conseguiu concluir tudo o que queria naquele “novo mundo”. Ele criou programas com forma humana que começaram a interagir uns com os outros."
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Funções de proteção que chamou de Guardiões assim como existia na Grade de Flynn."
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Com o tempo. Todo aquele sistema se ajustava. Os programas passariam a ter uma rotina, começariam a pensar por si só e por incrível que pareça alguns começariam a dar defeitos."
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Matt não tinha percebido, mas ele tinha criado vida naquele lugar. E um belo dia, iriam aparecer os ISOs ou algoritmos isomórficos. E no dia em que eles apareceram ele estava lá para vê-los."
            }
        ]
    },
    {
        backgroundPadrao: "grade.png",
        cenas: [
            {
                tipo: "fala",
                img1: Matt.MattGrade,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Gaia. Veja. O que são aqueles programas?"
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Matt ficou intrigado com aqueles novos programas que não eram bem programas. Era uma nova forma de vida criada não por ele, mas pela própria Grade de uma forma que Matt nunca iria imaginar como. "
            },
            {
                tipo: "fala",
                img1: Matt.MattGrade,
                img2: Isos.Isos,
                personagem: "Matt",
                fala: "Podem entrar. A Grade é de vocês também. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Matt acolheu as novas formas de vida na cidade e com o passar do tempo, o sistema da Grade estava tão complexo que nem mesmo Matt conseguia entender tudo o que estava acontecendo. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                background: "House.jpg",
                fala: "Naquele dia, Matt estava tão intrigado e eufórico com tudo o que havia acontecido que não quis voltar para sua realidade e como o tempo passava diferente na Grade ele podia ficar bastante lá sem que sentissem sua ausência. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Ele havia voltado para seu refúgio nas montanhas ao longe. Gostava daquele lugar, gostava da Grade, gostava até mesmo de Gaia, que às vezes era um pé no saco. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Matt estava deitado em um divã enquanto Gaia flutuava e girava no ar ao seu redor. Eles estavam conversando sobre vários assuntos diferentes quando algo aconteceu. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "As luzes piscaram e apagaram. Matt ainda enxergava, já que Gaia emitia luz própria e uma luz forte vinha de um corredor não muito longe de onde estavam. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Eles se entreolharam e Matt pegou imediatamente seu disco de identificação que estava na mesinha de centro. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Ambos seguiram aquela luz e conforme chegavam perto escutavam vários barulhos que não conseguiam distinguir. Alguns pareciam conversas e risos e outros barulhos de construções e carros. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Quando chegaram perto. Viram uma porta que nunca tinham visto nem percebido antes. Não era bem uma porta pois era apenas luz branca com um formato de porta. "
            },
            {
                tipo: "fala",
                img1: Matt.MattGrade,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Acha que a gente entra?"
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattGrade,
                personagem: "Gaia",
                fala: "E por que você pergunta isso pra mim? Não tenho a mínima ideia de onde isso vai dar e meus sensores estão todos embaralhados. "
            },
            {
                tipo: "fala",
                img1: Matt.MattGrade,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Ah que notícia boa. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Matt e Gaia, relutantes assim mesmo, decidiram adentrar aquele portal, mesmo sem saber o que aconteceria a eles. "
            },
        ]
    },
    {
        backgroundPadrao: "CasaMatt.jpg",
        cenas: [
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Gaia? Onde a gente tá?"
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "E eu sei?"
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Deveria saber. Você que é a “inteligência artificial com ênfase em inteligência aqui”."
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Falou o criador de um mundo digital altamente avançado com novas formas de vida que evoluem constantemente. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Cara, é incrível como eu ainda não tirei esse seu senso de humor sarcástico."
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Ora, você não viveria um único dia sem ele. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Muito engraçado."
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Ao adentrarem, o portal se fechou. Matt e Gaia estavam em uma espécie de casa feita com containers. Estavam bem no meio dela onde era possível ver a cozinha à esquerda. A sala à direita e uma porta de vidro grande bem a frente com vista para uma espécie de lago ou rio e uma ponte à alguns metros dali onde carros passavam. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Mas que diacho de lugar é esse Gaia? Como nunca viemos aqui antes? Só falta ser alguma backroom que eu nem sabia que existia na Grade. "
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Estou tão surpresa quanto você Matt. Meus sensores ainda continuam embaralhados mas já estou conseguindo estabilizar e captar algumas leituras. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Ótimo. O que suas leituras indicam?"
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Quer mesmo ouvir?"
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Quando você fala assim raramente é alguma coisa boa. "
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Bom, de fato, esta é uma situação bem esquisita. Meus sensores indicam que ainda estamos na Grade, mas ao mesmo tempo estamos em outro lugar. "
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Consegui uma conexão instável com esta espécie de portal. Assim que estabilizar conseguirei abri-lo novamente. É como se ele fosse o mesmo portal que você usa para voltar para sua casa. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Tá bom, realmente, é muito estranho. A gente ainda continua na Grade mas ao mesmo tempo não?"
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Exatamente. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Mas se este lugar estava nela, como a gente nunca viu antes? Eu teria visto alguma parte de código diferente ou mesmo se não fosse da Grade e fosse de qualquer outro lugar eu teria visto. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Gaia observava o lugar ao redor desde que entraram por aquele estranho portal. Quando olhou para Matt novamente ela teve uma surpresa. "
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "É… Matt… você olhou para suas roupas?"
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "O que que tem elas?"
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Gaia projetou uma espécie de espelho em frente a Matt. E foi quando ele viu que suas roupas haviam mudado. Ele não usava mais os trajes que costumava usar na Grade. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Ele estava usando uma jaqueta de couro preta com capuz, uma blusa bege/marrom e calça jeans escura. Seu disco de identificação ainda permanecia em sua mão."
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Mas o que é isso? "
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "E eu sei? Pelo menos conseguimos trazer coisas da Grade para este, estranho e peculiar, lugar desconhecido."
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Pelo menos uma coisa boa né?!"
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "O que acha que a gente deve fazer?"
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Bom, meus sensores estão estabilizando, e consegui acessar a Internet deste estranho lugar. Poderíamos talvez, sair para eu conseguir mais leituras e acessar mais coisas. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "E acha que sair é seguro?"
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Bom, aparentemente não estamos em outro planeta e a atmosfera parece respirável. Além disso, não ouço sons preocupantes. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Bom, vamos lá então. Mas, a gente vai até onde? Só lá fora da casa ou andar por aí?"
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Bom, quanto mais distante nós estivermos mais dados eu conseguir coletar sobre este local e teremos maior noção sobre o que é isto tudo. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Bom, a conexão com o portal está estável?"
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Sim, está quase estável. Podemos nos afastar sem perdê-la. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Bom, vamos lá então. Mas, espera um segundo."
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "O que foi?"
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Você disse que conseguimos trazer coisas da Grade para aqui certo? Já que meu disco ainda continua aqui. Acha que podemos construir algo usando a Grade aqui?"
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Bom, é uma boa pergunta. Posso tentar. Mas não por agora. Ainda estou zonza com esta transição."
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Matt caminhava pela casa observando tudo e reparou em uma moto preta perto da sala e do portão de entrada/garagem. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Hm… estranho. Sempre me imaginei em uma moto parecida com esta."
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Bom, temos uma moto esportiva e um capacete, então…"
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Não é uma má ideia. Vamos tentar."
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Matt subiu na moto e colocou o capacete. Gaia conseguia ficar invisível e se integrar aos óculos de Matt, permitindo com que eles se falassem discretamente. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Matt deu partida e a moto não fez absolutamente nenhum barulho já que era elétrica. Ele abriu o portão e saiu. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Matt percorreu quarteirões e ruas. Observava aquele lugar com extrema curiosidade. As casas se assemelhavam às casas dos Estados Unidos. Sem portões e com grandes gramados na frente."
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "As ruas eram cheias de árvores e tudo era bem calmo. Apenas algumas pessoas andando e alguns veículos. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Matt reparou nos nomes das ruas e em algumas conversas que ouvia ao passar por um ou outro lugar movimentado. As ruas tinham nomes em inglês mas as pessoas daquele estranho lugar conversavam em português. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Ao entrar em uma rua bem longa Matt observava as casas e pessoas quando avistou não muito longe alguém que ele talvez conhecesse. "
            },
        ]
    },
    {
        backgroundPadrao: "Rua.jpg",
        cenas: [
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Não, não pode ser. "
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "O que foi Matt?"
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "É ela Gaia. Aquela atriz que te falei várias vezes dela. Tenho certeza disso."
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Aquela que você tem uma paixão platônica não correspondida?"
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Haha. Muito engraçado. Mas sim, é ela mesma. Nem deve saber que eu existo."
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Gaia analisou a garota pelos óculos de Matt e constatou que era realmente quem ele dizia que ela era. "
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Bem, ela é de fato, bem bonita mesmo Matt. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Eu não disse?"
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Matt observava a garota junto das 3 amigas caminhando em uma calçada e parando em frente a uma casa. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Matt não tinha percebido mas logo a frente um pai ensinava o filho a dirigir o carro que estava estacionado em frente a casa onde as garotas haviam parado para conversar com alguém. Quando o garoto acelerou demais e o carro virou de repente, Matt já estava muito perto. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Gaia conseguiu controlar a moto e ela freio tão forte e de repente que Matt, distraído, só percebeu quando estava passando sobre o capô do carro e caindo no chão a frente."
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Matt perdeu a consciência por breves segundos e ouvia apenas o barulho do tumulto. O pai do garoto perguntava se Matt estava bem e o garoto se desculpava tanto para Matt quanto para seu pai."
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Quando Matt voltou a si e recobrou totalmente sua consciência, foi no mesmo instante em que ele percebeu que tudo ali era muito mais estranho do que imaginava. "
            },
            {
                tipo: "fala",
                img1: Pai.PaiNormal,
                img2: Matt.MattNormal,
                personagem: "Pai",
                fala: "Ei, garoto, você está bem? Precisa de ajuda para levantar?"
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Pai.PaiNormal,
                personagem: "Matt",
                fala: "Não, não. Está tudo bem. Estou bem"
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Matt olhava ao redor e as pessoas se juntavam cada vez mais perto dele. Ele se levantou rapidamente. Sua moto ainda estava de pé, parada a alguns centímetros do carro. Gaia trouxe ela para perto dele, fazendo ela andar sozinha e desviar do carro."
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Todos olhavam impressionados com aquela cena. Inclusive as garotas que estavam em frente a casa que antes conversavam e agora apenas olhavam toda aquela situação sem entender. "
            },
            {
                tipo: "fala",
                img1: Pai.PaiNormal,
                img2: Matt.MattNormal,
                personagem: "Pai",
                fala: "Garoto melhor ficar sentado talvez tenha quebrado algo. Podemos te levar ao hospital."
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Pai.PaiNormal,
                personagem: "Matt",
                fala: "Não, não eu estou bem não se preocupem."
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Matt continuava insistindo que estava bem enquanto subia em sua moto. Ele subitamente acelerou e saiu daquele lugar o mais rápido que conseguiu."
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Gaia, mas o diacho foi isso?"
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "De nada. Se não fosse por mim você teria feito um estrago bem maior naquele carro."
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Eles retornaram para casa e Matt estava tão eufórico e inquieto com toda aquela situação que não conseguia parar quieto em um lugar mesmo sentindo algumas dores. "
            },
            ]
    },
    {
        backgroundPadrao: "CasaMatt.jpg",
        cenas: [
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Matt, o que tem de tão estranho no que aconteceu que você está quase furando o chão de tanto andar?"
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Gaia, não percebe? Todas aquelas pessoas eram atores e atrizes de Hollywood. Já vi vários filmes de todos eles. "
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Fora aquela garota."
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Fora ela e as amigas."
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Tá legal, é realmente estranho. Mas não é tão esquisito. Talvez eles estavam se reunindo pra alguma festa ou confraternização ou sei lá o que."
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Todos juntos? Assim como em um filme? Não faz sentido Gaia. A garota nunca chegou a fazer um filme junto com eles e ela estava conversando com algumas pessoas que eram do mesmo filme daquele pai e filho. "
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Tá legal. É realmente estranho. Mas preciso que você pare de tentar furar o chão. E me deixe te analisar para ver se não quebrou nada. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Gaia escaneou Matt, que por mais incrível que pareça não havia sofrido nenhuma fratura, apenas alguns hematomas e arranhões"
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Viu? Estou bem. Agora, precisamos tentar entender tudo o que está acontecendo aqui. Conseguiu algum dado ou algo assim? "
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Bom, consegui. E todo este lugar é tão estranho quanto pensávamos."
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "O que quer dizer com isso? Estamos em uma subdivisão da Grade? Ou na minha realidade?"
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Bem, um pouco dos 2. Pelos dados que consegui obter através de alguns dispositivos, da Internet e do mapeamento que fizemos ao andar por aqui percebi que estamos aparentemente em algum lugar semelhante aos Estados Unidos."
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Ora, não me diga."
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Digo isso e mais. Aparentemente você possui um registro de cidadão aqui. E está inclusive matriculado em uma escola não muito longe daqui."
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "É que? É sério isso? Mas como…"
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Nem ouse me perguntar como, pois nem eu sei explicar tudo. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Tá legal. Deixa eu ver se entendi certo, estamos em uma “cópia” da minha realidade onde eu tenho uma casa, uma moto e aparentemente terei de frequentar uma escola?"
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Exato."
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Não podemos esquecer do pessoal que te atropelou, ou melhor, você se distraiu e quase atravessou o carro deles.  "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Não esqueci. E não, eu não estava distraído. Só olhei para a garota por alguns segundos, pois você sabe bem o motivo. Mas isso ainda é o mais estranho. Consegue acessar algum banco de dados e buscar eles?"
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Já fiz isso. E é aí que fica mais estranho."
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Ora, e não já está?"
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Por mais que aqui se assemelhe a sua realidade, tudo é bem diferente. Tomei como base as descrições da sua realidade que você havia feito para mim e percebi que várias coisas ou não existem ou não possuem o mesmo nome. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "É, só piora a situação. Mas até que gostei daqui. Parece ser bem legal. Lugar calmo, pessoal acolhedor. Talvez possamos ficar um tempo aqui ao invés da Grade. Como está a conexão com aquele portal? "
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Estável. Creio que não irá se alterar, qualquer mudança avisarei você. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Tá legal. Acho que vou tomar um banho, comer alguma coisa e descansar. Estou bem dolorido. "
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Irei analisar outros dados e verificar seu horários de amanhã. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Horários de amanhã? Como assim?"
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Bom, pelo calendário que acessei na Internet hoje é domingo. Logo, amanhã é segunda, logo…"
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Logo tenho aula? Não tem o menor sentido tudo isso. "
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Digo o mesmo, mas a matrícula na escola é recente. E se a gente ir, posso analisar e obter mais dados sobre como são as pessoas daqui. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Maravilha. Vamos pra escola amanhã."
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "E nosso caminho de volta para a Grade?"
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Consegui estabilizar a conexão. Quando quiser posso abrir e nós voltamos. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Legal, legal. É isso então. Dia maluco não?"
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Nem me fale. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Matt subiu para o segundo andar à procura de um banheiro. Observou toda a casa e seus detalhes. Assim que achou o banheiro tomou um banho e foi para o quarto se trocar."
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Ao retornar para o primeiro andar, Gaia estava voando por toda a casa. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Tá fazendo o que?"
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Sei lá. Apenas, voando."
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Todo este lugar não é magnífico? Espaçoso, estilo loft industrial. E temos uma boa vista desta janela/porta. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Realmente. É bem legal aqui mesmo. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Bom, o que vamos comer? Isso se tiver algo aqui. "
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Como você não sabe se tem comida na sua própria casa?"
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Ha ha. Muito engraçado. "
            },
            {
                tipo: "opcao",
                "pergunta": "O que comer?",
                "opcoes": [
                    {
                        "texto": "Um pedaço de pizza que está na geladeira, aparentemente ainda bom.",
                        "trofeu": "Saímos da dieta",
                        "resposta": "Matt escolheu um pedaço de pizza que estava na geladeira e esquentou no micro-ondas. Após comer, sentou-se de frente para a porta de vidro e ficou olhando a paisagem. Os carros passando na ponte, as árvores balançando com o vento. "
                    },
                    {
                        "texto": "Fazer um macarrão alho e óleo. Preciso ganhar massa.",
                        "trofeu": "Bulking",
                        "resposta": "Matt preparou um macarrão ao alho e óleo. Ele sentou-se de frente para a porta e enquanto comia, observava a paisagem do lado de fora. Carros na ponte, árvores balançando. "
                    }
                ]
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Matt levantou-se e lavou a louça. Quando ele virou para se sentar novamente apos lavar a louça ele percebeu que aquela casa tinha algo estranho. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Sabe Gaia. Olhando agora, esta casa não me é estranha. Parece muito com a casa do Sam Flynn do filme Tron. "
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Puxa, realmente. Eu nem tinha percebido isso também. Acho que isso só torna tudo mais estranho. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Com certeza."
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Matt ficou um tempo sentado no sofá observando a paisagem e refletindo sobre tudo aquilo que havia acontecido. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Aquele lugar, aquelas pessoas. Onde ele estava? Por que várias daquelas coisas se assemelhavam a filmes que ele assistiu e coisas que ele gosta? E o mais importante, o que era aquele lugar e como ele nunca havia prestado atenção nele?"
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Cansado e ainda dolorido daquele dia estranho, Matt resolveu dormir. Colocou o disco ao lado da cama e ficou olhando para ele por alguns instantes."
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Melhor tomarmos cuidado com ele amanhã. Não é seguro deixar aqui e também não podemos perdê-lo na escola. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Não me diga. Sei bem o que acontece se perder ele. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Boa noite Gaia. "
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Boa noite Matt, até amanhã cedo. Não se atrase para irmos para a escola."
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Muito engraçado. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "No dia seguinte. Matt acordou cedo. Gaia estava olhando diretamente para ele com seu único olho enquanto tocava um som de despertador. "
            },
        ]
    },
    {
        backgroundPadrao: "CasaMatt.jpg",
        cenas: [
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Hora de acordar Matt."
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Qual a necessidade de ficar a milímetros da minha cara?"
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "É para ter certeza que você acordou."
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Matt levantou, arrumou a cama, tomou um banho assim que se trocou Gaia surgiu na sua frente. "
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Tenho uma surpresa para você que tenho certeza que vai gostar. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Lá vem."
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Matt desceu as escadas e assim que chegou no último degrau avistou um carro ao lado da moto perto do portão. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Gaia, por que a gente tem um Audi R8 aqui dentro?"
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Bem, enquanto você dormia, eu consegui abrir um canal de comunicação com a Grade e usar suas funções de criação para gerar este belo veículo."
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Achei que fosse gostar já que parece bastante com o do Homem de Ferro. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Caraca, eu adorei. É realmente incrível. Acha que consegue construir outras coisas?"
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Talvez sim. Mas Matt, durante a noite estive pensando em uma coisa e devo informá-lo sobre isso. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "O tempo?"
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Como sabia?"
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Estive pensando sobre ele também. Na Grade são ciclos e eu posso ficar bastante nela sem me preocupar quando voltar. Mas aqui eu não tenho certeza. "
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Bom, podemos ficar mais 1 dia e obter mais dados. Aí voltamos e analisamos."
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Se você diz. Confio em você. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Matt tomou seu café da manhã e chegou a hora de decidir como ele iria para a escola. "
            },
            {
                tipo: "opcao",
                "pergunta": "O que escolher?",
                "opcoes": [
                    {
                        "texto": "Moto. Discreta porém exposta. Talvez o pessoal de ontem me reconheça.",
                        "resposta": "Matt escolheu a moto e pilotou em direção a escola. Ao chegar, alguns alunos ficaram olhando para ele, já que nunca o viram ali antes. Ao estacionar, avistou a mesma garota que havia visto no dia anterior."
                    },
                    {
                        "texto": "Carro. Chamativo mas privativo. Muito improvável que me reconheçam, mas pelo fato dele chamar atenção talvez me vejam, só espero que não me reconheçam. ",
                        "resposta": "Matt decidiu ir de carro. Ao chegar, quase todos observavam aquele belo veículo. Ao estacionar vários alunos elogiaram o carro. Ao descer, avistou ao longe a mesma garota do dia anterior. "
                    }
                ]
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Gaia? Consegue me ouvir?"
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Não só ouvir como ver o que você vê. E antes que fale alguma coisa, sim eu reparei quem está logo ali. Por que não vai falar com ela?"
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Bom, já está quase na hora não é mesmo? Não vou me atrasar no meu “primeiro dia”."
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Medroso."
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Sem comentários sobre o seu comentário. Pode me informar o meu horário e sala?"
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Bom, temos aula de linguagens na sala 114. Consegue achar?"
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Eu me viro. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Matt demorou um pouco mas conseguiu achar a sala perguntando para alguns funcionários e professores. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Ao chegar, seu pior pesadelo havia se concretizado bem ali na sua frente. Tanto a garota quanto as amigas e várias outras celebridades estavam ali, alem do garoto que havia atropelado ele. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "A primeira coisa que veio a mente de Matt foi…"
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Puta que pariu. "
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Olha a boca."
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "O que que eu faço? "
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Aja normalmente, ora. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Matt sentou-se perto da janela a algumas carteiras da mesa da professora. Após algum tempo, todos os alunos chegaram e a professora começou a falar."
            },
            {
                tipo: "fala",
                img1: Professora.ProfessoraNormal,
                img2: Matt.MattNormal,
                personagem: "Professora",
                fala: "Muito bom dia queridos alunos. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Professora.ProfessoraNormal,
                personagem: "Alunos",
                fala: "Bom dia professora. "
            },
            {
                tipo: "fala",
                img1: Professora.ProfessoraNormal,
                img2: Matt.MattNormal,
                personagem: "Professora",
                fala: "Animados para a festa de final de ano?"
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Professora.ProfessoraNormal,
                personagem: "Alunos",
                fala: "Siiim."
            },
            {
                tipo: "fala",
                img1: Professora.ProfessoraNormal,
                img2: Matt.MattNormal,
                personagem: " Professora",
                fala: "Que bom. Vejamos, parece que temos um aluno novo aqui conosco. Quer se apresentar querido?"
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Nessa hora, Matt sentiu o coração pular para fora. Todos olhavam para ele e aguardavam sua resposta. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Professora.ProfessoraNormal,
                personagem: "Matt",
                fala: "É… bem… claro, claro. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Matt se levantou e quando ia comecar a se apresentar no lugar onde estava a professora disse."
            },
            {
                tipo: "fala",
                img1: Professora.ProfessoraNormal,
                img2: Matt.MattNormal,
                personagem: "Professora",
                fala: "Venha aqui para frente querido, não seja tímido. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Matt já estava se borrando, mas quando a professora disse isso tudo piorou. Ele foi até a frente da sala e a professora perguntou. "
            },
            {
                tipo: "fala",
                img1: Professora.ProfessoraNormal,
                img2: Matt.MattNormal,
                personagem: "Professora",
                fala: "Deixe-me ver aqui… Matt certo? Nos conte de onde você é e algumas coisas sobre você Matt. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Professora.ProfessoraNormal,
                personagem: "Matt",
                fala: "Bom, eu… venho do Brasil e…"
            },
            {
                tipo: "fala",
                img1: Professora.ProfessoraNormal,
                img2: Matt.MattNormal,
                personagem: "Professora",
                fala: "Olha só, temos um estudante estrangeiro turma. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Professora.ProfessoraNormal,
                personagem: "Matt",
                fala: "Bem, é… eu me mudei recentemente para cá é ainda estou me adaptando com tudo por aqui. "
            },
            {
                tipo: "fala",
                img1: Professora.ProfessoraNormal,
                img2: Matt.MattNormal,
                personagem: "Professora",
                fala: "Que legal Matt. Seja bem vindo a escola e a cidade e aproveite bastante. Mais alguma coisa que queira nos contar sobre você?"
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Professora.ProfessoraNormal,
                personagem: "Matt",
                fala: "Não, não. Só isso mesmo."
            },
            {
                tipo: "fala",
                img1: Professora.ProfessoraNormal,
                img2: Matt.MattNormal,
                personagem: "Professora ",
                fala: "Uma salva de palmas para nosso novo aluno. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Matt se sentou, contendo ao máximo sua tremedeira e desconforto. "
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Parabéns. Para uma primeira apresentação você foi bem. Não sei se reparou mas aquela garota de ontem te observou. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Quieta Gaia."
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Um aluno olhou para Matt assim que ele falou. Matt tentou pigarrear mas não adiantou muito. "
            },
            {
                tipo: "fala",
                img1: Junior.JuniorNormal,
                img2: Matt.MattNormal,
                personagem: "Junior",
                fala: "Muito prazer Matt. Sou Júnior. É muito legal ter alguém de outro pais aqui. "
            },
            {
                tipo: "opcao",
                "pergunta": "Como responder?",
                "opcoes": [
                    {
                        "texto": "Opa, o prazer é meu. Aqui parece bem legal. Pretendo ficar um tempo por aqui. ",
                        "resposta": "Matt e Júnior passaram boa parte da aula trocando ideias e conversando sobre vários assuntos enquanto prestavam atenção na aula. "
                    },
                    {
                        "texto": "Opa, e ai? Pois é. Até que gostei daqui mas não pretendo ficar muito.  ",
                        "resposta": "Matt demonstrou ser mais reservado. Mas mesmo assim, ele e Júnior conversaram bastante durante a aula revezando a atenção entre a conversa e a aula. "
                    }
                ]
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Matt e Júnior conversaram bastante durante a aula, não deixando de prestar atenção nela. Eles perceberam que tinham vários gostos em comum. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Junior.JuniorNormal,
                personagem: "Junior",
                fala: "Cara, ficou sabendo do que aconteceu com o Andre?"
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Junior.JuniorNormal,
                personagem: "Matt",
                fala: "Não, o que aconteceu com ele? Ainda não conheci todo mundo. "
            },
            {
                tipo: "fala",
                img1: Elisabeth.ElisabethNormal,
                img2: Junior.JuniorNormal,
                personagem: " Aluna desconhecida",
                fala: "Junior você não consegue esquecer esse assunto não é?"
            },
            {
                tipo: "fala",
                img1: Junior.JuniorNormal,
                img2: Elisabeth.ElisabethNormal,
                personagem: "Júnior",
                fala: "Poxa Elisabeth, não é toda vez que um motoqueiro misterioso aparece na cidade. "
            },
            {
                tipo: "fala",
                img1: Elisabeth.ElisabethNormal,
                img2: Junior.JuniorNormal,
                personagem: "Elisabeth",
                fala: "Eu me esqueci que você é fissurado em ficção científica. Você acha mesmo que esse motoqueiro seja de outro planeta?"
            },
            {
                tipo: "fala",
                img1: Junior.JuniorNormal,
                img2: Elisabeth.ElisabethNormal,
                personagem: "Junior",
                fala: "Com toda certeza. Pela descrição do André e das outras testemunhas a tecnologia dele é surpreendente. "
            },
            {
                tipo: "fala",
                img1: Elisabeth.ElisabethNormal,
                img2: Junior.JuniorNormal,
                personagem: "Elisabeth",
                fala: "Não parou para pensar que ele pode ser um doido varrido ou algum assassino de aluguel muito perigoso?"
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Elisabeth.ElisabethNormal,
                personagem: "Matt",
                fala: "Ou ele pode ser um simples cara que entende de tecnologia e construiu a própria moto."
            },
            {
                tipo: "fala",
                img1: Junior.JuniorNormal,
                img2: Matt.MattNormal,
                personagem: "Junior",
                fala: "Isso seria irado. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "A aula terminou e a professora começou a chamada. A cada nome que ela falava Matt percebia que aquele lugar só ficava mais estranho. Todos lá tinham nomes diferentes dos que Matt conhecia. Mas quando a professora disse Emily e a garota que Matt tinha visto no dia anterior levantou a mão, foi aí que ele viu que tudo aquilo era completamente anormal. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Na hora do almoço, Matt sentou-se junto com Júnior e Elisabeth. Matt percebeu que o jeito com que eles se falavam e principalmente, o jeito com que Júnior olhava para ela, que eles não eram simplesmente amigos."
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Quando Elisabeth saiu para ir ao banheiro. Matt decidiu tirar a limpo. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Junior.JuniorNormal,
                personagem: "Matt",
                fala: "Ai Júnior. Você e a Elisabeth… vocês são…? "
            },
            {
                tipo: "fala",
                img1: Junior.JuniorNormal,
                img2: Matt.MattNormal,
                personagem: "Junior",
                fala: "Ah não, não. Somos só amigos. Por mais que ache ela engraçada, charmosa, linda, fofa…"
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Junior.JuniorNormal,
                personagem: "Matt",
                fala: "Tá legal. Saquei o que você quis dizer. E por que você não fala com ela ou sei lá oque?"
            },
            {
                tipo: "fala",
                img1: Junior.JuniorNormal,
                img2: Matt.MattNormal,
                personagem: "Junior",
                fala: "Ah… bom… é que…"
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Junior.JuniorNormal,
                personagem: "Matt",
                fala: "Eu entendi. Não se preocupe. Tentarei te ajudar, caro amigo."
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Quando Elisabeth voltou, ela não estava sozinha. Trouxe com ela 4 garotas. "
            },
            {
                tipo: "fala",
                img1: Elisabeth.ElisabethNormal,
                img2: Matt.MattNormal,
                personagem: "Elisabeth ",
                fala: "Aí nerds, trouxe um pessoal para almoçar com a gente. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Matt estava de cabeça baixa, procurando seu disco de identificação na mochila. Pois havia colocado ele ali antes de ir para a escola. Quando ele levantou a cabeça ao ouvir uma doce voz dizer olá, ele voltou a sentir a mesma sensação de antes. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Era o mesmo grupo de garotas que Matt havia visto ontem. E a que ele mais havia olhado durante a aula e a que segundo Gaia teria sido a causadora do acidente de ontem, estava bem ali na sua frente. "
            },
            {
                tipo: "fala",
                img1: Emily.EmilyNormal,
                img2: Matt.MattNormal,
                personagem: "Desconhecida",
                fala: "É, Matt não é?"
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Emily.EmilyNormal,
                personagem: "Matt",
                fala: "É… isso, isso. Matt. E você, ou melhor, vocês são…?"
            },
            {
                tipo: "fala",
                img1: Emily.EmilyNormal,
                img2: Matt.MattNormal,
                personagem: "Emily",
                fala: "Eu sou Emily. Estas aqui são Kayla, Michelle e Stephanie. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Todas se sentaram e passaram o almoço conversando sobre diversos assuntos."
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Quando Kayla perguntou para Matt se ele era realmente de outro pais, ele resolveu brincar um pouco. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Emily.EmilyNormal,
                personagem: "Matt",
                fala: "Na verdade eu venho de outra dimensão. Mais precisamente de um “mundo entre mundos”. E eu vim parar aqui através de um portal luminoso e a única forma de voltar para a minha dimensão é através de um disco que eu carrego na mochila. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Todos na mesa riram. Mas não sabiam que, mesmo em tom de brincadeira, Matt estava falando a verdade. "
            },
            {
                tipo: "fala",
                img1: Emily.EmilyNormal,
                img2: Matt.MattNormal,
                personagem: "Emily",
                fala: "Tá legal viajante interdimensional. Você poderia nos mostrar esse disco?"
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Emily.EmilyNormal,
                personagem: "Matt",
                fala: "Hmm… eu poderia, mas infelizmente está tecnologia está anos à frente. Pode ser demais para vocês, meros mortais. "
            },
            {
                tipo: "fala",
                img1: Stephanie.StephanieNormal,
                img2: Matt.MattNormal,
                personagem: "Stephanie",
                fala: "Esse novato é hilário. Mas mudando de assunto um pouquinho, vocês vão na minha festa no lago sexta não vão?"
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Stephanie.StephanieNormal,
                personagem: "Matt",
                fala: "Festa? Que festa?"
            },
            {
                tipo: "fala",
                img1: Kayla.KaylaNormal,
                img2: Matt.MattNormal,
                personagem: "Kayla",
                fala: "A Stephanie aqui vai dar uma de suas famosas festas. Todos da escola vão. "
            },
            {
                tipo: "fala",
                img1: Stephanie.StephanieNormal,
                img2: Kayla.KaylaNormal,
                personagem: "Stephanie",
                fala: "Corrigindo, da cidade."
            },
            {
                tipo: "fala",
                img1: Emily.EmilyNormal,
                img2: Matt.MattNormal,
                personagem: "Emily",
                fala: "Vai ser bem legal pra você conhecer o pessoal e a cidade Matt. "
            },
            {
                tipo: "fala",
                img1: Junior.JuniorNormal,
                img2: Matt.MattNormal,
                personagem: "Junior",
                fala: "Bom, acho que infelizmente não vou poder ir pessoal. Meus pais vão viajar e tenho que cuidar da casa. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Junior.JuniorNormal,
                personagem: "Matt",
                fala: "Tô com o Júnior. Se ele não vai eu não vou. Ficaremos de guarda a noite toda. "
            },
            {
                tipo: "fala",
                img1: Elisabeth.ElisabethNormal,
                img2: Junior.JuniorNormal,
                personagem: "Elisabeth",
                fala: "Ohhh que fofinho, eles se conheceram hoje e já são melhores amigos inseparáveis. "
            },
            {
                tipo: "fala",
                img1: Stephanie.StephanieNormal,
                img2: Elisabeth.ElisabethNormal,
                personagem: "Stephanie",
                fala: "Qual é gente. Junior, até a Elisabeth vai. E olha que ela é quase uma nerd que nem vocês dois. "
            },
            {
                tipo: "fala",
                img1: Elisabeth.ElisabethNormal,
                img2: Stephanie.StephanieNormal,
                personagem: "Elisabeth",
                fala: "Ei!"
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Aquela conversa ainda iria demorar longos minutos. Após muito tempo, as garotas conseguiram convencer Júnior a ir a festa e consequentemente Matt, que não era nem um pouco de eventos daquele tipo. Mas sabíamos o verdadeiro motivo"
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "O sinal tocou, indicando que o almoço havia acabado. Todos foram para as salas. As outras aulas de Matt foram bem interessantes, mas só algumas. O tempo passou voando e quando Matt percebeu, já estava na hora de ir. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Matt se despediu de todos e foi caminhando pelo estacionamento junto com Júnior. Eles trocaram contato e se despediram. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "No caminho de volta, Matt prestou ainda mais atenção nos detalhes daquela  cidade. Como tudo ali parecia uma mistura de todos os filmes e séries que ele viu. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Ao chegar em casa. Gaia apareceu novamente, girando e planando em sua frente. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Olha só quem resolveu aparecer. "
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Estive coletando e analisando dados. E não quis atrapalhar suas interações sociais. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Que isso, você nunca atrapalha. Só quando eu tenho que dizer para você quietar em plena aula. "
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Nossa, tá legal. Não falo mais nada quando estivermos fora. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Haha, essa foi boa. O dia que isso acontecer eu mudo de nome. "
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Não vai duvidando não hein?!"
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "O que conseguiu com os dados? "
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Bem…"
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Deixa eu adivinhar, mais provas de que este lugar é tão estranho quanto parece. "
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Exatamente. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Acho que dispenso o relatório. Já entendi que este lugar não é o que parece ser. Acha que devemos voltar?"
            },
            {
                tipo: "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                personagem: "Gaia",
                fala: "Bom, ainda não atravessamos o portal de volta desde ontem. Mas os dados e a conexão indicam que está tudo certo do outro lado. Se quiser, posso eu mesma voltar para ter realmente certeza. "
            },
            {
                tipo: "opcao",
                "pergunta": "O que G.A.I.A irá fazer?",
                "opcoes": [
                    {
                        "texto": "Volte e dê uma olhada apenas para ter certeza de que tudo está certo. ",
                        "resposta": "Matt pediu para Gaia abrir o portal e atravessar para certificar-se de que tudo estava certo do outro lado. Ao retornar, ela confirmou o que os dados diziam. Tudo estava certo e em ordem e não havia se passado muito tempo desde que entraram naquele portal. "
                    },
                    {
                        "texto": "Não precisamos nos preocupar. Se este lugar for uma subdivisão da Grade, o tempo deve passar relativamente igual. E se os dados indicam que está tudo bem então está. ",
                        "resposta": "Gaia permaneceu naquele lugar e não retornou a Grade para confirmar os dados. "
                    }
                ]
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Não demorou muito para anoitecer, e Matt passou boa parte do tempo pensando em tudo o que havia acontecido nesses últimos dias. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Aquele era realmente um novo mundo que haviam descoberto, e Matt, não podia deixar de pensar que a garota com quem sempre fora apaixonado estava bem ali. Só não tinha o mesmo nome e nem era a mesma pessoa. "
            },
        ]
    },
    {
        backgroundPadrao: "CasaMatt.jpg",
        cenas: [
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "A semana passou rápido. Amizades foram formadas. Pessoas antes desconhecidas agora eram amigos. Não demorou muito para descobrirem que Matt era o motoqueiro que havia sido atropelado a alguns dias atrás. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "O garoto que causou o acidente logo veio se desculpar e Matt disse que não foi culpa dele. Ambos viraram amigos também. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Conforme os dias passavam, Matt se aproximava cada vez mais de Emily. Não demorou muito para que algumas pessoas percebessem que ali havia algo além de amizade. E o primeiro a notar foi Júnior. "
            },
            {
                tipo: "fala",
                img1: Junior.JuniorNormal,
                img2: Matt.MattNormal,
                personagem: "Junior",
                fala: "Cara, você conheceu a Emily não tem nem uma semana. Como você já esta gostando dela?"
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Junior.JuniorNormal,
                personagem: "Matt",
                fala: "Eu? Gostando dela? Quem que te falou isso? Eu disse isso? Nah, somos só amigos. Assim como você e a Elisabeth. "
            },
            {
                tipo: "fala",
                img1: Junior.JuniorNormal,
                img2: Matt.MattNormal,
                personagem: "Junior",
                fala: "Tá legal, tá legal. Não precisa apelar também. Mas eu conheço a Lis já tem bastante tempo. E você e a Emily tem apenas alguns dias. Mas tá na cara que rola um clima entre vocês. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Junior.JuniorNormal,
                personagem: "Matt",
                fala: "É… talvez."
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Quando chegou o dia da festa, Matt foi tomado por um pensamento excruciante: seria tudo aquilo que ele estava vivendo, apenas um programa de computador? Seria aquela nova, agradável e perfeita realidade uma mentira? Só havia um jeito de testar. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "O disco que Matt possuia, era a peça central da Grade. Sem ele, não poderia abrir o portal de volta para sua realidade e nem mesmo fazer as coisas que ele havia feito dentro da Grade. Mas o disco possuia mais que esta função de chave. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Assim como no filme preferido de Matt, o disco feito por ele poderia ser usado como arma. Apertando e segurando uma de suas partes, um arco de luz formavasse em volta dele. Dessa forma, Matt poderia apagar programas que causassem algum problema para o funcionamento da Grade. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Matt, tomado por aquele pensamento de que nada lá poderia ser real, decidiu lançar o disco em um móvel para testar sua teoria."
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Mas, antes que pudesse realizar tal feito. Alguém bateu a porta. Era Júnior, havia chegado a hora de ir para a festa."
            },
            {
                tipo: "fala",
                img1: Junior.JuniorNormal,
                img2: Matt.MattNormal,
                personagem: "Junior",
                fala: "Eai cara. Gostei da sua casa. Acho que nunca vim aqui antes. Bora lá? A gente vai se atrasar. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Junior.JuniorNormal,
                personagem: "Matt",
                fala: "Vamos, vamos sim. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Júnior percebeu que havia algo errado com o amigo e decidiu perguntar. "
            },
            {
                tipo: "fala",
                img1: Junior.JuniorNormal,
                img2: Matt.MattNormal,
                personagem: "Junior",
                fala: "Cara, tudo bem? Nunca te vi para baixo desse jeito."
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Matt, conhecia bem e confiava muito no amigo. Ele decidiu contar a verdade sobre tudo aquilo. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Ele mostrou o disco, mostrou Gaia e ate mesmo o portal. Apenas escondeu que tudo aquilo poderia ser uma criação da Grade ou pior, algo da sua própria cabeça que, de alguma forma, havia se tornado real. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "O amigo ficou muito surpreso e maravilhado com tudo que havia escutado. Tão maravilhado que passou vários minutos fazendo os mais diversos tipos de perguntas."
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Matt pediu para que ele guardasse segredo sobre tudo, pelo menos por agora. Como bom amigo ele assentiu. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Após conversarem por alguns minutos, Matt conseguiu se acalmar e ambos seguiram para a festa. Matt perguntou se Gaia queria ir, mas ela decidiu ficar e “atualizar seu sistema operacional”."
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Matt deixou Júnior dirigir seu carro e ao chegarem muitos olharam para Júnior, que normalmente era quieto e reservado, sair de um R8 com seu amigo. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Os amigos avistaram o grupo das garotas e seguiram em direção a elas. "
            },
            {
                tipo: "fala",
                img1: Stephanie.StephanieNormal,
                img2: Junior.JuniorNormal,
                personagem: "Stephanie",
                fala: "Olha só quem resolveu aparecer. E chegou em grande estilo."
            },
            {
                tipo: "fala",
                img1: Elisabeth.ElisabethNormal,
                img2: Matt.MattNormal,
                personagem: "Elisabeth",
                fala: "Achei que os nerds ficassem entocados no quarto fazendo coisas de nerd, mas pelo visto eles tem vida social."
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Junior.JuniorNormal,
                personagem: "Matt",
                fala: "Cara, que recepção calorosa essa. "
            },
            {
                tipo: "fala",
                img1: Junior.JuniorNormal,
                img2: Elisabeth.ElisabethNormal,
                personagem: "Junior",
                fala: "Pelo menos a gente veio. "
            },
            {
                tipo: "fala",
                img1: Emily.EmilyNormal,
                img2: Matt.MattNormal,
                personagem: "Emily",
                fala: "Sentem aqui com a gente. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Os dois amigos sentaram-se na mesa de madeira junto com as garotas e tudo foi extremamente calculado. Matt sentou-se ao lado de Emily e Júnior de Elisabeth. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "O grupo conversou, se divertiu, comeram e beberam e nem viram o tempo passar. E quando se deram conta, já estava anoitecendo. Todos estavam sentados ao redor de uma fogueira conversando sobre seus filmes preferidos. "
            },
            {
                tipo: "fala",
                img1: Emily.EmilyNormal,
                img2: Matt.MattNormal,
                personagem: "Emily",
                fala: "Tá legal, Matt, sua vez. Qual seu filme preferido. "
            },
            {
                tipo: "fala",
                img1: Stephanie.StephanieNormal,
                img2: Emily.EmilyNormal,
                personagem: "Stephanie",
                fala: "Tenho certeza que deve ser alguma coisa beeeem nerd. "
            },
            {
                tipo: "fala",
                img1: Kayla.KaylaNormal,
                img2: Stephanie.StephanieNormal,
                personagem: "Kayla",
                fala: "Eu concordo com a Steph.\n"
            },
            {
                tipo: "fala",
                img1: Michelle.MichelleNormal,
                img2: Kayla.KaylaNormal,
                personagem: "Michelle",
                fala: "Assino em baixo. "
            },
            {
                tipo: "fala",
                img1: Emily.EmilyNormal,
                img2: Matt.MattNormal,
                personagem: "Emily",
                fala: "Quietas deixem ele falar. Anda Matt, fale logo antes que elas continuem. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Emily.EmilyNormal,
                personagem: "Matt",
                fala: "Bom, o meu filme preferido é Tron: o Legado, e sim, é um filme de ficção científica. "
            },
            {
                tipo: "fala",
                img1: Elisabeth.ElisabethNormal,
                img2: Matt.MattNormal,
                personagem: "Elisabeth",
                fala: "Tron? Esse nunca vi. Deixa eu pesquisar aqui."
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Elisabeth.ElisabethNormal,
                personagem: "Matt",
                fala: "Ah, não precisa, muito improvável que vá achar. É um filme do lugar de onde eu venho. "
            },
            {
                tipo: "fala",
                img1: Elisabeth.ElisabethNormal,
                img2: Matt.MattNormal,
                personagem: "Elisabeth",
                fala: "Hm, que estranho, não achei nada mesmo."
            },
            {
                tipo: "fala",
                img1: Emily.EmilyNormal,
                img2: Matt.MattNormal,
                personagem: "Emily",
                fala: "Qual a história dele? "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                personagem: "Matt",
                fala: "Ah, é sobre um garoto que o pai desapareceu em um mundo digital que ele mesmo criou. O portal de entrada e saída daquele mundo consumia muita energia. Ai, alguns programas se voltaram contra ele e ele não conseguiu sair. Passou cerca de 20 anos. "
            },
            {
                tipo: "fala",
                img1: Emily.EmilyNormal,
                img2: Matt.MattNormal,
                personagem: "Emily",
                fala: "Nossa, é bem triste. "
            },
            {
                tipo: "fala",
                img1: Matt.MattNormal,
                img2: Emily.EmilyNormal,
                personagem: "Matt",
                fala: "Um pouco."
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Ninguém ali, somente Júnior, tinha entendido que Matt estava descrevendo um pouco sobre sua realidade. Tirando a parte de ficar preso e os programas rebeldes. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Após um tempo o celular de Matt tocou. Ele achou muito estranho pois ninguém ligava para ele. Ele pediu licença e afastou-se do grupo. "
            },
            {
                tipo: "narrador",
                personagem: "Narrador",
                fala: "Ele atendeu. Era Gaia. E o que ela iria dizer, iria mudar tudo. "
            },
            {
                "tipo": "fala",
                "img1": Gaia.GaiaNormal,
                "img2": Matt.MattNormal,
                "personagem": "Gaia",
                "fala": "Matt, não tenho boas notícias. Tem algo muito errado com o sistema da Grade. Preciso de você aqui o mais rápido que puder. "
            },
            {
                "tipo": "fala",
                "img1": Matt.MattNormal,
                "img2": Gaia.GaiaNormal,
                "personagem": "Matt",
                "fala": "O que é Gaia?"
            },
            {
                "tipo": "fala",
                "img1": Gaia.GaiaNormal,
                "img2": Matt.MattNormal,
                "personagem": "Gaia",
                "fala": "Ainda não sei, preciso da sua ajuda para analisar os dados. "
            },
            {
                "tipo": "fala",
                "img1": Matt.MattNormal,
                "img2": Gaia.GaiaNormal,
                "personagem": "Matt",
                "fala": "Já estou indo Gaia."
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Matt retornou ao grupo e todos perceberam que ele estava diferente."
            },
            {
                "tipo": "fala",
                img1: Emily.EmilyNormal,
                img2: Matt.MattNormal,
                "personagem": "Emily",
                "fala": "Matt, tudo bem? Você parece inquieto."
            },
            {
                "tipo": "fala",
                img1: Matt.MattNormal,
                img2: Emily.EmilyNormal,
                "personagem": "Matt",
                "fala": "Ah, claro, claro só uns probleminhas lá em casa. Problema de mudança, nada grave.\nJúnior, se importaria de pegar carona com alguém?"
            },
            {
                "tipo": "fala",
                img1: Junior.JuniorNormal,
                img2: Matt.MattNormal,
                "personagem": "Junior",
                "fala": "Não, não Matt, tranquilo eu me viro. "
            },
            {
                "tipo": "fala",
                img1: Junior.JuniorNormal,
                img2: Elisabeth.ElisabethNormal,
                "personagem": "Elisabeth",
                "fala": "Eu te levo, sem problemas. "
            },
            {
                "tipo": "fala",
                img1: Junior.JuniorNormal,
                img2: Matt.MattNormal,
                "personagem": "Junior",
                "fala": "Valeu Lis. Você tá bem Matt? Precisa de alguma ajuda?"
            },
            {
                "tipo": "fala",
                img1: Matt.MattNormal,
                img2: Junior.JuniorNormal,
                "personagem": "Matt",
                "fala": "Não, tudo certo irmão. Não se preocupe. "
            },
            {
                "tipo": "fala",
                img1: Emily.EmilyNormal,
                img2: Matt.MattNormal,
                "personagem": "Emily",
                "fala": "Tem certeza?"
            },
            {
                "tipo": "fala",
                img1: Matt.MattNormal,
                img2: Emily.EmilyNormal,
                "personagem": "Matt",
                "fala": "Tenho sim. Valeu pela tarde gente. Até mais."
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Matt se despediu e partiu. Ninguém ali havia percebido, exceto Júnior e Emily, que havia algo errado com o amigo. "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Matt se apressou o máximo que conseguiu e chegou em casa poucos minutos depois da ligação de Gaia. "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Quando entrou e viu várias projeções holográficas por toda a sala e cozinha Matt logo perguntou. "
            },
            {
                "tipo": "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                "personagem": "Matt",
                "fala": "Gaia? Gaia? O que foi? O que aconteceu com a Grade. "
            },
            {
                "tipo": "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                "personagem": "Gaia",
                "fala": "Matt, eu não sei. Os dados indicam erros graves no sistema de gerenciamento central. Não consigo abrir o portal de volta para a Grade. Os erros não param de aparecer e eu estou começando a ficar com medo."
            },
            {
                "tipo": "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                "personagem": "Matt",
                "fala": "Ai caramba. Isso não é nada bom. Mas a gente precisa se acalmar e resolver. Qual o principal erro?"
            },
            {
                "tipo": "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                "personagem": "Gaia",
                "fala": "Não tem um erro principal. São vários, inúmeros. Talvez tenha tido uma queda de energia na sua realidade ou alguém derramou água no computador eu não sei. "
            },
            {
                "tipo": "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                "personagem": "Matt",
                "fala": "Tá legal, tá legal. Ao trabalho então. Acha que consegue reiniciar o sistema daqui? Talvez resolva. "
            },
            {
                "tipo": "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                "personagem": "Gaia",
                "fala": "É bem arriscado. A conexão é instável e fraca e posso perdê-la. Mas talvez resolva. "
            },
            {
                "tipo": "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                "personagem": "Matt",
                "fala": "Isole está esta subdivisão ou seja lá o que for este lugar do sistema principal da Grade e redirecione uma parte da energia para ela. Depois reinicie o sistema de gerenciamento central da Grade. "
            },
            {
                "tipo": "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                "personagem": "Gaia",
                "fala": "Certo, lá vamos nós. "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Gaia inicou os procedimentos e após alguns bipes aqui e ali os erros começaram a sumir. Tudo se apagou e ao voltar aparentava estar tudo certo. "
            },
            {
                "tipo": "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                "personagem": "Matt",
                "fala": "Funcionou?"
            },
            {
                "tipo": "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                "personagem": "Gaia",
                "fala": "Eu… eu não sei. Talvez. Os erros sumiram, por enquanto. Não consigo rodar um diagnóstico completo daqui. "
            },
            {
                "tipo": "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                "personagem": "Matt",
                "fala": "Consegue abrir o portal de volta?"
            },
            {
                "tipo": "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                "personagem": "Gaia",
                "fala": "…"
            },
            {
                "tipo": "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                "personagem": "Matt",
                "fala": "Gaia?"
            },
            {
                "tipo": "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                "personagem": "Gaia",
                "fala": "Não."
            },
            {
                "tipo": "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                "personagem": "Matt",
                "fala": "Então nós…?"
            },
            {
                "tipo": "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                "personagem": "Gaia",
                "fala": "Sim. Por enquanto pelo menos."
            },
            {
                "tipo": "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                "personagem": "Matt",
                "fala": "Que maravilha. Tá, não vamos nos precipitar. Só temos que esperar certo? Talvez ainda esteja reiniciando algumas partes. "
            },
            {
                "tipo": "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                "personagem": "Gaia",
                "fala": "Talvez. Mas estamos seguros por aqui. "
            },
            {
                "tipo": "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                "personagem": "Matt",
                "fala": "Bom, o que nós resta é esperar então. "
            },
        ]
    },
    {
        backgroundPadrao: "CasaMatt.jpg",
        cenas: [
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "E assim fizeram. Horas viraram dias, dias viraram semanas e semanas meses. "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Matt tentava fazer algo para solucionar aquele problema. \n"
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Mas nada adiantava. Virava noites e dias. "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Nada."
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Naquele meio tempo ele tentava aproveitar aquele novo mundo. Saia com os amigos. Conheceu pessoas e lugares. Atores, que ali naquele mundo eram simples pessoas, e Matt sempre sonhou em conhecer viraram seus amigos."
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "E tudo estava melhorando naquele lugar. E logo, iria melhorar ainda mais, tornando aquele lugar, o lugar perfeito para se viver. "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Matt já havia sentido algo por Emily assim que a viu naquele dia onde quase atravessou um carro. Mas quanto mais o tempo passava, mais aquele sentimento crescia não só em Matt como também em Emily."
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Um belo dia, Matt juntou todas as suas forças e convidou ela para fazerem algo juntos. "
            },
            {
                "tipo": "fala",
                img1: Matt.MattNormal,
                img2: Emily.EmilyNormal,
                "personagem": "Matt",
                "fala": "É… Emily… por um acaso você teria algum compromisso para o final de semana a noite?"
            },
            {
                "tipo": "fala",
                img1: Emily.EmilyNormal,
                img2: Matt.MattNormal,
                "personagem": "Emily",
                "fala": "Às 19. "
            },
            {
                "tipo": "fala",
                img1: Matt.MattNormal,
                img2: Emily.EmilyNormal,
                "personagem": "Matt",
                "fala": "O que?"
            },
            {
                "tipo": "fala",
                img1: Emily.EmilyNormal,
                img2: Matt.MattNormal,
                "personagem": "Emily",
                "fala": "Me encontra na minha casa às 19. No sábado. Não se atrase."
            },
            {
                "tipo": "fala",
                img1: Matt.MattNormal,
                img2: Emily.EmilyNormal,
                "personagem": "Matt",
                "fala": "É… tá legal. Estarei pontualmente às 19. "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "E assim ele fez. "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Matt estava pontualmente na casa de Emily às 19 horas de sábado. "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Quando ela saiu pela porta, Matt ficou tão maravilhado que não conseguiu nem cumprimentar a garota direito. "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Eles foram a vários lugares, jantaram, se divertiram, riram e esqueceram do tempo. "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Quando voltaram, não estava muito tarde. Emily prometeu voltar cedo e assim Matt a fez cumprir. "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Ao se despedirem, Emily o abraçou longa e carinhosamente. Matt sentiu o cheiro do seu cabelo e de seu perfume, jamais iria esquecer aquele dia, aquela sensação e aqueles cheiros. "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Matt achava que até ali estava sendo o melhor dia de sua vida, até que Emily lhe deu um beijo em sua bochecha. "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Matt corou e ficou sem reação. Tudo o que ele sempre sonhou em ter, principalmente a garota com quem sempre imaginou estar junto, estava bem ali na sua frente e acabara de lhe dar um beijo."
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Os dias que sucederam aquele, ficavam cada vez melhores. Matt conheceu boa parte da cidade e seus habitantes. Ficou até famoso por alguns favores que prestou. "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Os dias passaram e havia chegado o dia da festa de final de ano da escola. Matt já tinha certeza de quem iria convidar para ir com ele, assim como seu amigo Júnior também sabia quem seria seu par. "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "A festa estava festejante. Iluminação, decoração, petiscos, música e tudo mais. Júnior tomou coragem e chamou Lis para dançar. Matt não poderia deixar de fazer o mesmo."
            },
            {
                "tipo": "fala",
                img1: Matt.MattNormal,
                img2: Emily.EmilyNormal,
                "personagem": "Matt",
                "fala": "Gostaria de…?"
            },
            {
                "tipo": "fala",
                img1: Emily.EmilyNormal,
                img2: Matt.MattNormal,
                "personagem": "Emily",
                "fala": "É claro. "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Matt pegou carinhosamente a mão de Emily e a levou para a pista de dança."
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "A música era calma. Matt estava tão perto de Emily que ambos conseguiam sentir a respiração um do outro. "
            },
            {
                "tipo": "fala",
                img1: Matt.MattNormal,
                img2: Emily.EmilyNormal,
                "personagem": "Matt",
                "fala": "Olha, não imaginava que você poderia ficar mais linda do que já é."
            },
            {
                "tipo": "fala",
                img1: Emily.EmilyNormal,
                img2: Matt.MattNormal,
                "personagem": "Emily",
                "fala": "Digo o mesmo de você. Nunca te vi tão arrumado. "
            },
            {
                "tipo": "fala",
                img1: Matt.MattNormal,
                img2: Emily.EmilyNormal,
                "personagem": "Matt",
                "fala": "Haha, essa foi boa. "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Tudo naquele exato momento estava perfeito: a música, a iluminação, o jeito que Emily havia amarrado o cabelo, seu vestido, seu batom, seus brincos."
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Matt não podia perder aquela perfeita oportunidade de dizer o quanto amava Emily e de finalmente, beijá-la. Pois tudo estava perfeito. Pelo menos, até então…"
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "O telefone de Matt toca. "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Ao pegá-lo e ler o nome escrito na tela seu mundo começava a desmoronar. "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Ele sabia que Gaia não ligava em seu celular a não ser por motivos muito graves. E desta vez, seria o mais grave de todos. "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Emily percebeu a preocupação e o medo em Matt e logo perguntou. "
            },
            {
                "tipo": "fala",
                img1: Emily.EmilyNormal,
                img2: Matt.MattNormal,
                "personagem": "Emily",
                "fala": "Matt? Tudo bem? O que houve?"
            },
            {
                "tipo": "fala",
                img1: Matt.MattNormal,
                img2: Emily.EmilyNormal,
                "personagem": "Matt",
                "fala": "Eu… eu preciso atender. Mas aqui está muito barulhento. "
            },
            {
                "tipo": "fala",
                img1: Emily.EmilyNormal,
                img2: Matt.MattNormal,
                "personagem": "Emily",
                "fala": "Podemos ir lá pra fora. Eu vou com você. "
            },
            {
                "tipo": "fala",
                img1: Matt.MattNormal,
                img2: Emily.EmilyNormal,
                "personagem": "Matt",
                "fala": "Não precisa Emily, sério. "
            },
            {
                "tipo": "fala",
                img1: Emily.EmilyNormal,
                img2: Matt.MattNormal,
                "personagem": "Emily",
                "fala": "Precisa sim, vamos. "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Ambos saíram para um local com menos barulho no corredor da escola. "
            },
            {
                "tipo": "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                "personagem": "Matt",
                "fala": "Gaia. Sou eu. Pode falar. "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Não demorou muito para que o restante dos amigos de Matt e Emily se juntassem a eles."
            },
            {
                "tipo": "fala",
                img1: Elisabeth.ElisabethNormal,
                img2: Emily.EmilyNormal,
                "personagem": "Elisabeth",
                "fala": "Emily, por que você e o Matt saíram correndo desse jeito? Está tudo bem?"
            },
            {
                "tipo": "fala",
                img1: Emily.EmilyNormal,
                img2: Elisabeth.ElisabethNormal,
                "personagem": "Emily",
                "fala": "Não sei, Matt recebeu uma ligação assim como naquele dia da festa no lago a alguns meses. "
            },
            {
                "tipo": "fala",
                img1: Junior.JuniorNormal,
                img2: Matt.MattNormal,
                "personagem": "Junior",
                "fala": "Ah não. "
            },
            {
                "tipo": "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                "personagem": "Gaia",
                "fala": "Matt… ?"
            },
            {
                "tipo": "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                "personagem": "Gaia",
                "fala": "Matt? Você me ouve?"
            },
            {
                "tipo": "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                "personagem": "Matt",
                "fala": "Sim, sim. Estou ouvindo, com bastante chiado, mas ouço. "
            },
            {
                "tipo": "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                "personagem": "Gaia",
                "fala": "Está tudo desmoronando Matt…"
            },
            {
                "tipo": "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                "personagem": "Gaia",
                "fala": "Tudo… "
            },
            {
                "tipo": "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                "personagem": "Gaia",
                "fala": "e eu não… "
            },
            {
                "tipo": "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                "personagem": "Gaia",
                "fala": "pude… prever… "
            },
            {
                "tipo": "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                "personagem": "Gaia",
                "fala": "me desculpe."
            },
            {
                "tipo": "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                "personagem": "Gaia",
                "fala": "Gaia, o que está desmoronando? "
            },
            {
                "tipo": "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                "personagem": "Matt",
                "fala": "Gaia?"
            },
            {
                "tipo": "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                "personagem": "Matt",
                "fala": "Gaia!"
            },
            {
                "tipo": "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                "personagem": "Gaia",
                "fala": "A"
            },
            {
                "tipo": "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                "personagem": "Gaia",
                "fala": "Grade"
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Essas foram as últimas palavras que Matt ouviu. Após elas veio um silêncio e a ligação caiu. "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Matt virou-se para os amigos e disse que precisava voltar imediatamente para casa. Todos ali presentes: Júnior, Elisabeth, Emily, Stephanie, Kayla, Michelle e até mesmo André que havia se tornado um grande amigo de todos ali, puderam perceber a aflição e desespero de Matt. "
            },
            {
                "tipo": "fala",
                img1: Emily.EmilyNormal,
                img2: Matt.MattNormal,
                "personagem": "Emily",
                "fala": "A gente vai com você."
            },
            {
                "tipo": "fala",
                img1: Matt.MattNormal,
                img2: Emily.EmilyNormal,
                "personagem": "Matt",
                "fala": "Não, não. É arriscado."
            },
            {
                "tipo": "fala",
                img1: Junior.JuniorNormal,
                img2: Matt.MattNormal,
                "personagem": "Matt",
                "fala": "Cara, a gente não vai deixar você ir sozinho. "
            },
            {
                "tipo": "fala",
                img1: Emily.EmilyNormal,
                img2: Matt.MattNormal,
                "personagem": "Emily",
                "fala": "Nem adianta tentar fazer a gente mudar de ideia. "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Matt, relutante com toda a situação, não podia perder tempo."
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Assim todos foram juntos para a casa de Matt. "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Ao chegar as luzes estavam apagadas e apenas uma luz muito forte iluminava boa parte da casa. "
            },
            {
                "tipo": "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                "personagem": "Matt",
                "fala": "Gaia? Gaia! Onde você está? "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Matt olhou pela casa mas não achou Gaia. Então decidiu entrar pelo portal, que emitia um ruído um tanto quanto alto. Ele sabia que era o único lugar onde Gaia podia estar. "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Todos ali estavam impressionados com aquele portal branco e luminoso. Matt ficou receoso dos amigos entrarem ali junto com ele, mas não iria adiantar ele falar nada.  "
            },
            {
                "tipo": "fala",
                img1: Matt.MattNormal,
                img2: Emily.EmilyNormal,
                "personagem": "Matt",
                "fala": "Pessoal, não acho que seja seguro vocês entrarem. Por favor, fiquem aqui. "
            },
            {
                "tipo": "fala",
                img1: Emily.EmilyNormal,
                img2: Matt.MattNormal,
                "personagem": "Emily",
                "fala": "Matt, a gente não vai ficar aqui enquanto você entra por esse portal misterioso. E se você não voltar?"
            },
            {
                "tipo": "fala",
                img1: Matt.MattNormal,
                img2: Emily.EmilyNormal,
                "personagem": "Matt",
                "fala": "Não é só disso que eu tenho medo. Mas eu preciso. "
            },
            {
                "tipo": "fala",
                img1: Emily.EmilyNormal,
                img2: Matt.MattNormal,
                "personagem": "Emily",
                "fala": "Nós vamos com você então. "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Por mais que Matt quisesse proteger os amigos, eles estavam obstinados a irem com ele. "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Ao atravessarem, Gaia estava no meio da sala cercada de diversos hologramas vermelhos. "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "A cidade, vista da grande janela, estava entrando em colapso. "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Prédios caindo, programas tentando fugir e sendo apagados para sempre. \n"
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "O chão tremia algumas vezes e as luzes piscavam constantemente. "
            },
            {
                "tipo": "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                "personagem": "Matt",
                "fala": "Gaia, o que está acontecendo?"
            },
            {
                "tipo": "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                "personagem": "Gaia",
                "fala": "Matt está tudo desmoronando. Eu não pude prever. Eu não consegui evitar. O sistema está todo bagunçado. "
            },
            {
                "tipo": "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                "personagem": "Matt",
                "fala": "A gente dá um jeito Gaia, sempre damos. "
            },
            {
                "tipo": "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                "personagem": "Gaia",
                "fala": "Matt, não é tão simples. O tempo esta se esgotando. A cada segundo que passamos aqui neste estado mais o tempo passa na sua realidade. Precisamos apagar a Grade. Não temos escolha. Se permanecer assim, não sei quanto tempo irá se passar. "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Matt sabia que teria que tomar uma decisão. Todos os seus amigos observavam aquele lugar intrigados e preocupados. Principalmente Emily. "
            },
            {
                "tipo": "fala",
                img1: Emily.EmilyNormal,
                img2: Matt.MattNormal,
                "personagem": "Emily",
                "fala": "Então era verdade? Você é mesmo de outra realidade. "
            },
            {
                "tipo": "fala",
                img1: Matt.MattNormal,
                img2: Emily.EmilyNormal,
                "personagem": "Matt",
                "fala": "Sim. Mas o mais grave não é isso. "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Matt, mesmo sem tempo, explicou sobre tudo. Principalmente o fato de que eles poderiam não ser reais e apenas programas dentro de um computador. Mas foi quando Matt explicou que tudo poderia ter saído da mente dele e que eles existiam na sua realidade, toda a situação piorou. "
            },
            {
                "tipo": "fala",
                img1: Stephanie.StephanieNormal,
                img2: Matt.MattNormal,
                "personagem": "Stephanie",
                "fala": "Todos ficaram com raiva, tristes e alguns choraram. Exceto Júnior que ainda acreditava ser real, e Emily que ainda amava e confiava em Matt."
            },
            {
                "tipo": "fala",
                img1: Matt.MattNormal,
                img2: Junior.JuniorNormal,
                "personagem": "Matt",
                "fala": "Vocês precisam ir embora, agora. Não é seguro. Ficarei aqui e tentarei consertar o sistema. "
            },
            {
                "tipo": "fala",
                img1: Matt.MattNormal,
                img2: Junior.JuniorNormal,
                "personagem": "Matt",
                "fala": "Junior, fique com isto. Para se lembrar de mim, caso aconteça alguma coisa. "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Matt segurou o seu disco com as duas mãos e criou uma cópia dele para Júnior. Ele entregou, agradeceu o amigo e se despediu.  "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Matt olhou para Emily. Ele sabia que se despedir dela não seria fácil. Eles se olharam e Matt sentiu um profundo aperto em seu peito vendo as lágrimas de Emily escorrendo pelo seu rosto. \n"
            },
            {
                "tipo": "fala",
                img1: Stephanie.StephanieNormal,
                img2: Matt.MattNormal,
                "personagem": "Stephanie",
                "fala": "Vamos pessoal. Deixem ele. "
            },
            {
                "tipo": "fala",
                img1: Junior.JuniorNormal,
                img2: Matt.MattNormal,
                "personagem": "Junior",
                "fala": "Não. Eu não vou deixar meu melhor amigo e não, eu não acredito que eu seja um mero programa. Matt, você me explicou que o disco consegue ferir e apagar programas na Grade, certo?"
            },
            {
                "tipo": "fala",
                img1: Matt.MattNormal,
                img2: Junior.JuniorNormal,
                "personagem": "Matt",
                "fala": "Júnior, nem ouse…"
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Era tarde. Júnior ativou o disco e passou aquele feixe de luz em sua mão. "
            },
            {
                "tipo": "narrador",
                "personagem": "Narrador",
                "fala": "Ele não se transformou em pequenos cubos de pixels, como deveria acontecer aos programas quando eram deletados. Junior teve apenas um longo corte na mão. "
            },
            {
                "tipo": "fala",
                img1: Junior.JuniorNormal,
                img2: Matt.MattNormal,
                "personagem": "Junior",
                "fala": "Viu? Eu não disse? Nós somos reais. "
            },
            {
                "tipo": "fala",
                img1: Gaia.GaiaNormal,
                img2: Matt.MattNormal,
                "personagem": "Gaia",
                "fala": "Isso é… impressionante. "
            },
            {
                "tipo": "fala",
                img1: Matt.MattNormal,
                img2: Gaia.GaiaNormal,
                "personagem": "Matt",
                "fala": "Matt, talvez ainda haja uma chance, eu consegui estabilizar as conexões de ambos os lados. Mas ela não irá se sustentar por muito tempo. Precisa decidir o que fazer"
            },
        ]
    },
    {
        backgroundPadrao: "House.jpg",
        cenas: [
            {
                "tipo": "opcao",
                "pergunta": "Ir embora ou ficar?",
                "opcoes": [
                    {
                        "texto": "Voltar para sua realidade.",
                        background: "House.jpg",
                        final: "finalRenegade",
                        "resposta": "O chão tremia cada vez mais. Matt pediu para que todos voltassem para sua realidade pois ele não pertencia aquele lugar e precisava voltar para sua casa. Eles obedeceram e Matt se despediu de Júnior e principalmente de Emily. Ele correu até o portal de volta para sua realidade enquanto toda a Grade se despedaçava."
                    },
                    {
                        "texto": "Ficar com seus amigos.",
                        background: "House.jpg",
                        final: "finalCruelSummer",
                        "resposta": "Matt decidiu ficar com seus amigos naquele novo mundo. Ao atravessarem o portal de volta, ele se fechou de uma vez por todas. Gaia ainda permaneceu com eles e ali, Matt, Gaia e Emily iriam ficara por toda a sua vida."
                    }
                ]
            }
        ]
    }
];

const finalRenegade = [
    "Matt era um garoto simples. Vivia em uma cidade grande em Minas Gerais. Tinha uma vida normal, com amigos, faculdade e familia. Morava com sua mãe. Ela sabia da Grade e que Matt sempre entrava lá para fazer alguma coisa. Quando os dias foram passando e o filho não retornou, ela começou a se preocupar. Dias e semanas se passaram e o garoto continuava sumido. Sem ligaçoes, noticias, nada. Matt foi dado como desaparecido alguns meses depois. Sua mãe chorava quase todas as noites por não saber onde o filho estava. Tudo isso por que ele decidiu ficar em uma realidade que não era a sua. Tudo isso por que eu escolhi uma realidade que achava ser melhor. Tudo... por minha culpa.",

    "The Grid - Renegade",

    "Elenco",

    "Matt — ???",
    "GAIA — Saguira (Destiny 2)",
    "Júnior — Jacob Batalon",
    "Elisabeth — Jenna Ortega",
    "Emily — Madison Pettis",
    "Kayla — Piper Curda",
    "Michelle — Natasha Behnam",
    "Stephanie — Lizzie Broadway",
    "André — Nadji Jeter",
    "Pai — Chris Rock",
    "Narrador — ???",

    "Soundtrack",

    "Renegade — Axwell / Ingrosso",
    "Cruel Summer — Crystal Skies",
    "End of Line — Daft Punk",
    "The Grid — Daft Punk",

    "Directed by Matheus 'Matt' Carvalho",
    "Written by Matheus 'Matt' Carvalho",
    "Produced by Matheus 'Matt' Carvalho",

    "Flynn Lives"
];

const finalCruelSummer = [
    "Matt era um garoto simples. Vivia em uma cidade grande em Minas Gerais. Tinha uma vida normal, com amigos, faculdade e familia. Morava com sua mãe. Ela sabia da Grade e que Matt sempre entrava lá para fazer alguma coisa. Quando Matt retornou da Grade após alguns dias, ele nunca mais foi o mesmo. Passou dias e noites tentando voltar para lá e consertar as coisas. Mas nada do que fazia dava certo. Dias e meses se passaram e Matt mudou tanto que ninguem o reconhecia. Ele só falava de uma coisa: consertar a Grade. Aquele, foi realmente, um longo e cruel verão para mim.",
    "The Grid - Cruel Summer",

    "Elenco",

    "Matt — ???",
    "GAIA — Saguira (Destiny 2)",
    "Júnior — Jacob Batalon",
    "Elisabeth — Jenna Ortega",
    "Emily — Madison Pettis",
    "Kayla — Piper Curda",
    "Michelle — Natasha Behnam",
    "Stephanie — Lizzie Broadway",
    "André — Nadji Jeter",
    "Pai — Chris Rock",
    "Narrador — ???",

    "Soundtrack",

    "Renegade — Axwell / Ingrosso",
    "Cruel Summer — Crystal Skies",
    "End of Line — Daft Punk",
    "The Grid — Daft Punk",

    "Directed by Matheus 'Matt' Carvalho",
    "Written by Matheus 'Matt' Carvalho",
    "Produced by Matheus 'Matt' Carvalho",

    "Flynn Lives"
];

export default {
    dias,
    finalRenegade,
    finalCruelSummer
};