const background1 = "background1.png"

const dias = [
    {
        cenas: [
            {
                tipo: "fala",
                background: background1,
                background: background1,
                img1: "Matt.png",
                img2: "GAIA.png",
                personagem: "Matt",
                fala: "O-onde eu estou? E-eu entrei? Deu certo?"
            },
            {
                tipo: "fala",
                background: background1,
                background: background1,
                img1: "GAIA.png",
                img2: "Matt.png",
                personagem: "G.A.I.A",
                fala: "Bom, eu estou te vendo então, creio que sim, funcionou."
            },
            {
                tipo: "fala",
                background: background1,
                background: background1,
                img1: "Matt.png",
                img2: "GAIA.png",
                personagem: "Matt",
                fala: "Gaia? É você?"
            },
            {
                tipo: "fala",
                background: background1,
                background: background1,
                img1: "GAIA.png",
                img2: "Matt.png",
                personagem: "G.A.I.A",
                fala: "Claro, quem mais seria? Não há mais ninguém aqui além de nós 2"
            },
            {
                tipo: "fala",
                background: background1,
                background: background1,
                img1: "Matt.png",
                img2: "GAIA.png",
                personagem: "Matt",
                fala: "(Pulando e comemorando) Funcionou Gaia funcionou mesmo. Eu consegui. Ou melhor, nós. Nós conseguimos."
            },
            {
                tipo: "fala",
                background: background1,
                img1: "Matt.png",
                img2: "GAIA.png",
                personagem: "Matt",
                fala: "Mas… espera. O que… o que a gente faz agora?"
            },
            {
                tipo: "fala",
                background: background1,
                img1: "GAIA.png",
                img2: "Matt.png",
                personagem: "G.A.I.A",
                fala: "Eu não sei. Me diga você. Você é o criador deste lugar. Sou apenas uma inteligência artificial com bastante ênfase em inteligência."
            },
            {
                tipo: "fala",
                background: background1,
                img1: "Matt.png",
                img2: "GAIA.png",
                personagem: "Matt",
                fala: "Cara, incrível como você adquiriu esse tom sarcástico."
            },
            {
                tipo: "fala",
                background: background1,
                img1: "Matt.png",
                img2: "GAIA.png",
                personagem: "Matt",
                fala: "Mas bem, eu não sou o criador. Flynn é que foi. "
            },
            {
                tipo: "fala",
                background: background1,
                img1: "GAIA.png",
                img2: "Matt.png",
                personagem: "G.A.I.A",
                fala: "Aquele cara do seu filme preferido?"
            },
            {
                tipo: "fala",
                background: background1,
                img1: "Matt.png",
                img2: "GAIA.png",
                personagem: "Matt",
                fala: "(Risos) Quase isso. Um parente distante meu tinha o computador com o programa. Descobri que ele faleceu recentemente e deixou para mim. Eu só deixei tudo semelhante ao filme."
            },
            {
                tipo: "fala",
                background: background1,
                img1: "Matt.png",
                img2: "GAIA.png",
                personagem: "Matt",
                fala: "Se bem que…"
            },
            {
                tipo: "fala",
                background: background1,
                img1: "GAIA.png",
                img2: "Matt.png",
                personagem: "G.A.I.A",
                fala: "Se bem que…? O que?"
            },
            {
                tipo: "fala",
                background: background1,
                img1: "Matt.png",
                img2: "GAIA.png",
                personagem: "Matt",
                fala: "A maioria das partes do programa principal já estavam feitas com esta exata aparência. Eu só ajustei algumas coisas."
            },
            {
                tipo: "fala",
                background: background1,
                img1: "GAIA.png",
                img2: "Matt.png",
                personagem: "G.A.I.A",
                fala: "E por que isso é estranho?"
            },
            {
                tipo: "fala",
                background: background1,
                img1: "Matt.png",
                img2: "GAIA.png",
                personagem: "Matt",
                fala: "Não isso em si, mas havia alguns arquivos de cache corrompidos, além de algumas partes de código também. Como se já existisse toda esta estrutura antes mas algo aconteceu."
            },
            {
                tipo: "fala",
                background: background1,
                img1: "GAIA.png",
                img2: "Matt.png",
                personagem: "G.A.I.A",
                fala: "Bom, eu nasci a alguns dias então… não posso ajudar muito."
            },
            {
                tipo: "fala",
                background: background1,
                img1: "Matt.png",
                img2: "GAIA.png",
                personagem: "Matt",
                fala: "Muito engraçado da sua parte."
            },
            {
                tipo: "fala",
                background: background1,
                img1: "Matt.png",
                img2: "GAIA.png",
                personagem: "Matt",
                fala: "Bom. Está na hora não é mesmo? Vamos começar do início e não repetir o que Flynn fez no filme."
            },
            {
                tipo: "fala",
                background: background1,
                img1: "GAIA.png",
                img2: "Matt.png",
                personagem: "G.A.I.A",
                fala: "Criar uma cópia que irá se rebelar após um tempo pois foi dada a ela a missão de criar um sistema perfeito? E que no final, ela irá destruir não só a Grade como ela mesma e você junto?"
            },
            {
                tipo: "fala",
                background: background1,
                img1: "Matt.png",
                img2: "GAIA.png",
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
                        background: "background2.png",
                        resposta: "Matt começou pelo centro. Uma grande cidade com estruturas futuristas se erguia lentamente diante dele. Levou um certo tempo para que tudo ficasse pronto, então Matt decidiu retornar para sua casa fora da Grade."
                    },
                    {
                        texto: "Vamos construir uma casa em algumas montanhas longe de onde iremos construir a cidade.",
                        trofeu: "Lar doce lar",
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
                background: background1,
                img1: "Matt.png",
                img2: "GAIA.png",
                personagem: "Matt",
                fala: "“Um mundo novo para o novo homem reconstruir”"
            },
            {
                tipo: "fala",
                background: background1,
                img1: "GAIA.png",
                img2: "Matt.png",
                personagem: "G.A.I.A",
                fala: "O que isso quer dizer?"
            },
            {
                tipo: "fala",
                background: background1,
                img1: "Matt.png",
                img2: "GAIA.png",
                personagem: "Matt",
                fala: "É apenas uma frase dita por um vilão de um filme. Decorei várias falas dele."
            },
            {
                tipo: "fala",
                background: background1,
                img1: "GAIA.png",
                img2: "Matt.png",
                personagem: "G.A.I.A",
                fala: "Ultron?"
            },
            {
                tipo: "fala",
                background: background1,
                img1: "Matt.png",
                img2: "GAIA.png",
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
            },
        ]
    },
    {
        cenas: [
            {
                tipo: "fala",
                background: background1,
                personagem: "Matt",
                fala: "O-onde eu estou? E-eu entrei? Deu certo?2"
            },
            {
                tipo: "fala",
                background: background1,
                personagem: "G.A.I.A",
                fala: "Bom, eu estou de vendo então, creio que sim, funcionou."
            },
            {
                tipo: "fala",
                background: background1,
                personagem: "Matt",
                fala: "Bom, não há nada por aqui. Acho que devemos construir algo. O que acha?"
            },
            {
                tipo: "opcao",
                pergunta: "O que vamos construir?",
                opcoes: [
                    {
                        texto: "Uma cidade",
                        trofeu: "Arquiteto"
                    },
                    {
                        texto: "Um refugio para nós",
                        trofeu: "Lar doce lar"
                    }
                ]
            }
        ]
    }

];

export default dias;