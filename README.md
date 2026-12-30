# Sinuca 3D

Jogo de sinuca em 3D que roda direto no navegador, no computador, no celular ou no console. É bola 8: lisas contra listradas, e a preta por último. No Boteco, dá para jogar [dama](#dama-no-boteco) na mesa do canto enquanto a sinuca rola. Com amigos, dá para jogar em [duplas](#duplas-até-quatro-pessoas), com até quatro pessoas na mesma mesa.

## Colocar no ar com o GitHub Pages

1. Crie um repositório público no GitHub, por exemplo `sinuca-3d`.
2. Em **Add file > Upload files**, envie todos os arquivos para a raiz da branch `main`, sem colocar em pastas, e confirme em **Commit changes**.
3. Abra **Settings > Pages**.
4. Em **Source**, escolha **Deploy from a branch**. Em **Branch**, escolha `main` e a pasta `/ (root)`, e clique em **Save**.
5. Espere alguns minutos e abra `https://SEU-USUARIO.github.io/sinuca-3d/`.

## Como jogar

| Ação | Toque ou mouse | Teclado |
| --- | --- | --- |
| Mirar | Deslize o lado direito da tela, ou arraste com o mouse | Setas para os lados |
| Ajuste fino | Botões ◀ ▶ | Shift + setas |
| Dar a tacada | Puxe a barra de força e solte | Segure e solte espaço |
| Dar efeito | Toque na bola branca grande, ao lado dos botões | |
| Saltar por cima de uma bola | Botão do salto | P |
| Trocar a câmera | Botão da câmera | C |
| Andar pela sala | Deslize o polegar no lado esquerdo da tela | W, A, S e D |
| Olhar em volta, andando | Deslize o lado direito da tela, ou arraste com o mouse | Setas |
| Voltar à mira, depois de andar | Botão **Voltar à mira** | Espaço |
| Jogar dama, no Boteco | Botão **Dama**, ao lado dos botões da jogada | E |
| Ligar e desligar a música | **Ajustes > Música da sala** | M |
| Falar com os amigos, em Online com amigos | Botão do microfone, ao lado do placar | V |
| Pausar | Botão de pausa, no canto de cima | Esc |

Para jogar com um ou dois controles, veja [Jogar com controle](#jogar-com-controle).

No jogo, a tela **Como jogar** abre do menu e da pausa, e tem três abas:

- **Como jogar:** dez assuntos, do objetivo às partidas online e às duplas. Cada um tem uma demonstração em movimento, feita com a mesma física da mesa e as mesmas regras da dama. Os textos mudam conforme você joga com mouse, toque ou controle.
- **Atalhos:** o teclado e o mouse, a tela do celular ou o controle, com o que cada parte faz. O jogo mostra primeiro o que você está usando.
- **Sobre o jogo:** a versão, as novidades, o que fica guardado no aparelho e os créditos.

Quem ativou a redução de movimento no aparelho vê as demonstrações paradas.

## Linha de mira

A linha mostra o caminho da branca e da bola acertada. No online, ela é combinada antes da partida e vale para todos até o fim:

- **Em Jogar**, você escolhe **Com linha** ou **Sem linha** antes de procurar, e o jogo junta você com quem fez a mesma escolha.
- **Em Online com amigos**, quem abre a sala escolhe em **Mira**, junto com a mesa. Entre uma partida e outra, dá para trocar em **Mudar a mesa**.
- **Sem linha**, ninguém consegue ligar. **Com linha**, todos têm; quem preferir esconde só a sua em **Ajustes > Linha de mira**.

A partida contra um bot segue a escolha que você fez antes de procurar.

O jogo guarda a sua escolha para o online. A chave **Ajustes > Linha de mira** é separada: ela vale contra o computador, em dois jogadores e no treino, a qualquer hora.

## Menu

Cada assunto tem a sua tela, e a bola branca é o cursor: ela rola até a opção em foco.

- **Menu principal:** procurar um adversário, contra o computador, online com amigos, dois jogadores ou treino livre. Embaixo ficam **Tacos**, **Ajustes**, **Controles**, **Como jogar** e **Instalar**.
- **Antes de começar:** você escolhe a sala, a dificuldade, as bolas, o pano e o taco. As fotos das salas mostram o pano e as bolas escolhidos.
- **Pausa:** traz só o que vale durante o jogo.

| Modo | Opções da pausa |
| --- | --- |
| Contra o computador e dois jogadores | Continuar, reiniciar a partida ou desistir dela |
| Treino | Continuar, reiniciar o treino ou sair dele |
| Online com amigos | Continuar, desistir da partida ou sair da sala |
| Jogar, com uma pessoa ou com um bot | Continuar, desistir da partida ou sair dela |

A sala, o pano e as bolas não mudam no meio da partida nem do treino. O taco pode ser trocado a qualquer hora. Para mudar de sala, termine a partida ou desista dela e toque em **Trocar de sala** no resultado. No treino, saia e comece outro.

Quando a sinuca já acabou e só falta a dama, a pausa mostra **Encerrar a partida** no lugar de desistir.

Quem desiste dá a vitória ao outro lado. No online com amigos, todos continuam na sala e podem jogar de novo. Nas duplas, a desistência vale para a dupla toda. O jogo pergunta antes de encerrar uma partida em andamento.

Os botões respondem como uma tacada: apertar uma opção recua a bola branca, e soltar atira a bola pela linha de mira. O botão principal de cada tela é uma mesa em miniatura, com o pano escolhido e a bola 8 rolando de um lado para o outro. As fotos das salas se inclinam para o mouse, e a bola branca marca a sala escolhida.

No teclado, as setas navegam, Enter escolhe e Esc volta. No Android, o botão Voltar do aparelho faz o mesmo que o Voltar do menu.

## Carregamento

Ao abrir, uma tela de carregamento prepara as quatro salas, os tacos e os efeitos. A foto de cada sala aparece quando ela fica pronta. Depois disso, começar a partida e trocar de sala é imediato.

- **Pouca memória:** em aparelhos com menos de 3 GB, ou se o navegador fechar a página por falta de memória, o jogo guarda na placa de vídeo só as imagens da sala em uso. Nesse caso, uma cobertura rápida aparece ao trocar de sala.
- **Música:** a de cada sala só é baixada quando você entra nela, para economizar internet.

## Sempre na horizontal

No celular e no tablet, o jogo fica sempre deitado.

- **Aparelho em pé:** a página é desenhada de lado. É só virar o aparelho. O nome e o código da sala usam um teclado do próprio jogo, porque o do aparelho sairia na vertical.
- **Android, em tela cheia:** a tela do aparelho passa sozinha para a horizontal.
- **iPhone e iPad:** o sistema não deixa a página virar a tela, então vale o primeiro jeito.
- **Computador:** continua como era.

## Andar pela sala

Dá para sair da mesa e passear pelos quatro ambientes, em primeira pessoa e sem personagem na tela.

- **Celular e tablet:** a tela é dividida ao meio.
  - **Lado esquerdo, movimentação:** o analógico aparece debaixo do polegar, com 90% de transparência, e some ao soltar.
  - **Lado direito, câmera:** olha em volta enquanto você anda e mira na sua vez. Enquanto as bolas rolam ou o outro joga, gira a câmera em volta da mesa. Os botões e a barra de força também ficam deste lado.
  - **Vista de cima:** a tela toda aponta a mira. Para andar a partir dela, deslize o dedo saindo do canto esquerdo de baixo.
- **Computador:** W, A, S e D andam, e o mouse ou as setas olham em volta.
- **Obstáculos:** paredes, móveis, plantas e a própria mesa barram o caminho. Quem encosta em alguma coisa escorrega ao lado dela.
- **Durante a partida:** dá para andar na sua vez, na vez do adversário e enquanto as bolas rolam. **Voltar à mira** devolve a mesma mira de antes. No jogo online, cada um anda na própria tela, sem mudar nada para o outro.

## Dama no Boteco

A mesa do canto do Boteco tem duas cadeiras e um jogo de dama. Ele corre junto com a sinuca, em todos os modos: enquanto o outro mira, você faz um lance; quando chega a sua vez na sinuca, o botão **Sinuca: sua vez** leva você de volta.

- **Sentar:** toque em **Dama**, aperte E ou, andando pela sala, toque no tabuleiro. O botão **Dama** fica claro quando é a sua vez lá.
- **Jogar:** toque na peça e na casa para onde ela vai, ou arraste. No teclado, as setas escolhem a casa e o Espaço pega e solta a peça. Fora das peças, arrastar gira a câmera, e C mostra o tabuleiro de cima.
- **Voltar:** o mesmo botão que leva de volta para a mira, ou a tecla E. W, A, S e D levantam para andar.
- **Adversário:** é o mesmo da sinuca: o computador no nível escolhido, o bot, o amigo ou a pessoa que o jogo encontrou. No treino, é o computador. Em **Dois jogadores**, a câmera passa para o lado de quem joga.
- **Quem começa:** as peças claras. Na primeira, elas ficam com quem não dá a saída na sinuca; contra o computador, com você. A cada dama nova na mesma partida, elas trocam de lado.
- **Desistir da dama:** o botão da bandeira encerra só a dama. A sinuca continua, e dá para jogar outra.

### Dama nas duplas

Na sala de duplas são duas cadeiras para até quatro pessoas. Jogam duas por vez, quaisquer que sejam, até duas da mesma dupla.

- **Sentar:** quem toca em **Dama** senta na cadeira livre, e os outros recebem um aviso. Com alguém na outra cadeira, a partida já está armada.
- **Assistir:** com as duas cadeiras ocupadas, quem chega vê o tabuleiro de perto e pode tocar em **Jogar a próxima** para entrar na fila.
- **Quando a dama acaba:** sem ninguém na fila, os mesmos dois podem **Jogar outra**, ou um deles pode **Dar a vez**. Com fila, quem ganhou fica, e o primeiro dela entra no lugar de quem perdeu, em seis segundos. No empate, sai quem está há mais partidas na mesa.
- **Lugar guardado:** com a dama em andamento, dá para sair, jogar na sinuca e voltar: a cadeira continua sua. Fora disso, ela é de quem está sentado.
- **Se alguém some:** a dama espera 45 segundos. Depois, ela fica sem terminar, e a cadeira fica livre.
- **Se a sinuca acaba antes:** os dois que estão na dama escolhem entre terminar e encerrar, e os outros já veem o resultado. Se quem abriu a sala começar outra partida no Boteco, a dama continua de onde estava; em outra sala, ela fica sem terminar.

### Quando a sinuca acaba antes

Se a sinuca terminar com a dama no meio, o jogo pergunta: **Terminar a dama** ou **Encerrar por aqui**.

- **Terminar a dama:** a partida continua só no tabuleiro. Quando a dama acaba, aparece o resultado. O botão **Encerrar a partida** fica na tela, para quem mudar de ideia.
- **Encerrar por aqui:** a partida termina na hora.

Nos dois casos, quem vence a partida é quem ganhou na sinuca. O resultado da dama aparece logo abaixo. No online, basta um dos dois encerrar. Nas duplas, a pergunta aparece só para quem está jogando dama. Quem desiste da sinuca encerra tudo, sem pergunta.

### Regras

Valem as regras brasileiras, no tabuleiro de 64 casas, com 12 peças para cada um:

- A pedra anda uma casa para a frente, na diagonal, e captura para a frente e para trás.
- A captura é obrigatória. Se houver mais de uma, vale a que toma mais peças; empatando, você escolhe. As peças que podem capturar ficam marcadas.
- A pedra que para na última linha vira dama. Se só passar por ela no meio de uma captura, continua pedra.
- A dama anda quantas casas quiser e captura de longe.
- Perde quem fica sem peças ou sem lance.
- Empata quando a mesma posição aparece três vezes, depois de 20 lances seguidos de cada um só com damas e sem captura, ou depois de 5 lances de cada um nos finais em que ninguém consegue forçar a vitória, como duas damas contra uma.

## Instalar como aplicativo

Abra o endereço do jogo e toque em **Instalar** no menu principal.

| Aparelho | Como instala |
| --- | --- |
| Windows, Mac, Linux e Chromebook (Chrome ou Edge) | O botão abre a janela de instalação |
| Android (Chrome, Edge, Samsung Internet) | O botão abre a janela de instalação |
| iPhone e iPad | Compartilhar > Adicionar à Tela de Início |
| Mac (Safari) | Arquivo > Adicionar ao Dock |

Depois da primeira visita, o jogo abre sem internet. Só o modo online precisa de conexão. A música de cada ambiente fica guardada no aparelho na primeira vez que toca.

## Tela cheia

No celular, o jogo entra em tela cheia ao começar a partida e esconde as barras de notificações e de navegação. Para ver as barras, deslize a partir da borda da tela. Para desligar, use **Ajustes > Tela cheia**. No computador a opção também existe, mas começa desligada.

No iPhone, o suporte do Safari é parcial. Quando o navegador não oferece tela cheia, a opção não aparece; instalar o jogo na Tela de Início já esconde as barras do navegador.

## Jogar online

Há dois jeitos: com quem estiver procurando adversário na hora, em **Jogar**, ou com quem você chamou, em **Online com amigos**: um contra um ou em duplas, com até quatro pessoas.

### Jogar: achar um adversário

1. No menu, escolha **Jogar**. Confira seu nome, escolha o taco e, em **Linha de mira**, marque **Com linha** ou **Sem linha**. Quem nunca escreveu um nome recebe um pronto, como Jogador 482.
2. Toque em **Começar a procurar**. Quando aparecer outra pessoa com a mesma escolha de linha de mira, a partida começa sozinha. Não precisa de convite nem de código. Se ninguém aparecer em 15 segundos, entra sozinho [um bot do seu nível](#quando-ninguém-aparece-o-bot).

- **Quando só há gente com a outra escolha:** o jogo avisa e pergunta se você quer jogar assim mesmo ou **Continuar procurando**. A pergunta aparece dos dois lados, e basta um aceitar: a partida segue a escolha de quem não mudou. Se os dois aceitarem ao mesmo tempo, vale a do dono da mesa. Quem continua procurando só é perguntado de novo quando chega outra pessoa, e pode mudar de ideia pelo botão que fica na tela.
- **Mesa:** vale a sala, o pano e as bolas de quem esperou mais tempo. A tela avisa se a partida é com ou sem linha. Quem dá a primeira saída é sorteado.
- **Sair da espera:** toque em **Cancelar**, ou volte. Seu nome, seu taco e sua escolha continuam lá.
- **Enquanto espera:** no computador, você pode usar outra aba, e o jogo toca um sinal e muda o título da aba quando alguém chega. No celular, deixe o jogo aberto: a tela não apaga durante a espera, e em outro aplicativo você sai da fila até voltar.
- **Quem sai no meio perde:** quem some da partida tem 40 segundos para voltar, contados depois que o jogo percebe a ausência. Se a sua própria internet cair, o jogo espera você voltar.
- **Quem não joga também:** na sua vez, 90 segundos sem mexer na mira encerram a partida. Um lance na dama recomeça a contagem. O jogo avisa os dois quando faltam 30.
- **No resultado:** dá para jogar de novo com a mesma pessoa, procurar **Outro adversário** ou voltar ao menu.
- **Sem conversa por voz:** com desconhecidos, o microfone não aparece. A voz liga um aparelho direto ao outro, e isso mostraria o endereço de internet de cada um.

Os dois precisam estar na versão 52 ou mais nova. Seu nome aparece para o adversário: prefira um apelido.

### Quando ninguém aparece: o bot

O bot entra com nome e taco sorteados, e a partida começa na sua mesa, com a linha de mira que você marcou. O jogo avisa que é um bot na hora em que ele entra e na tela de pausa. No placar, ele aparece só com o nome.

- **Nível:** ele joga no nível de quem está na mesa. O jogo observa cada tacada sua contra o computador, contra bots e no online: a dificuldade do que havia para matar e se a bola caiu. As últimas partidas pesam mais, e ganhar ou perder de um bot ajusta o próximo. Treino e dois jogadores não contam.
- **Com e sem linha de mira:** são contas separadas, porque quase todo mundo acerta menos sem a linha.
- **Nas primeiras partidas:** o jogo ainda não conhece você. O bot começa abaixo do nível fácil e se ajusta já durante a partida, pelas suas tacadas e pelo placar.
- **Gente vem primeiro:** ele só entra se não houver ninguém combinando uma partida com você nem uma pergunta na tela. Com o jogo em outra aba, espera você voltar.
- **Sem internet:** o bot joga do mesmo jeito.
- **No meio da partida:** dá para pausar, como contra o computador. Quem desiste ou sai dá a vitória ao bot.
- **No resultado:** dá para jogar de novo com o mesmo bot, procurar **Outro adversário** ou voltar ao menu.

O bot tem um teto: contra quem quase não erra, ele perde mais vezes do que ganha. A conta do seu nível fica só no seu aparelho.

### Online com amigos

A tela tem duas abas: **Chamar amigos** e **Entrar em uma sala**.

1. Em **Chamar amigos**, escreva seu nome, marque **Um contra um** ou **Duplas, até 4** e toque em **Criar sala**. Escolha a mesa e a linha de mira, e toque em **Abrir a sala**.
2. Mande o código ou o convite. **Copiar código** copia só o código, de cinco letras ou números; **Copiar convite** copia a mensagem inteira, com o link do jogo. O convite também vai direto por **WhatsApp** ou **Compartilhar**.
3. A outra pessoa abre o link e toca em **Entrar**. Se recebeu só o código, ela escolhe **Online com amigos > Entrar em uma sala**, escreve ou toca em **Colar**, e depois em **Entrar**. No um contra um, a partida começa sozinha. Nas duplas, quem abriu a sala toca em **Começar**.

**Colar** entende o código, o link ou a mensagem inteira do convite.

Funciona em Wi-Fi e em dados móveis. Quem criou a sala precisa voltar para a tela do jogo depois de mandar o convite, porque o celular pausa o jogo quando outro aplicativo está aberto. Se a internet cair ou alguém recarregar a página, o jogo reconecta e continua de onde parou. A sala de um contra um é para duas pessoas, e a de duplas, para até quatro.

O ideal é todos estarem na mesma versão do jogo. O número aparece em **Como jogar > Sobre o jogo**. As versões de 46 a 59 jogam juntas no um contra um, mas só da 51 em diante a regra da linha de mira é seguida: quem estiver em uma versão mais antiga ainda pode ver a dele, e o jogo avisa o dono da sala. A conversa por voz precisa da 48 ou mais nova nos dois aparelhos, e a dama, da 58. As duplas precisam da 59 em todos os aparelhos: quem está em uma versão mais antiga não consegue entrar, e o jogo avisa quem abriu a sala. Recarregar a página costuma trazer a versão nova.

### Duplas, até quatro pessoas

A sala mostra os quatro lugares, dois de cada dupla. Quem abriu a sala fica em uma delas, a segunda pessoa a entrar vai para a outra, e as próximas completam os lugares.

- **Trocar as duplas:** cada toque nesse botão mostra outra combinação. Quem foi convidado também pode ir para uma vaga da outra dupla, desde que a dele não fique vazia.
- **Quantas pessoas:** com duas, é um contra um. Com três, quem está sozinho joga em todas as vezes da dupla. Não é preciso esperar todo mundo: quem chega com a partida em andamento ocupa o lugar vago e já joga.
- **Rodízio:** quem está na mesa joga até errar. Na próxima vez da dupla, joga o parceiro. A saída passa por todos, uma partida para cada um.
- **Placar:** cada cartão tem os dois nomes. Em destaque, com a inicial e o taco, fica quem joga agora ou na próxima vez da dupla.
- **Se alguém some:** o jogo percebe em cerca de 14 segundos. Se era a vez dessa pessoa, o parceiro joga por ela seis segundos depois. Ao voltar, ela retoma o lugar. Sem parceiro, a partida espera.
- **Se alguém sai:** o parceiro continua sozinho. Se a dupla fica sem ninguém, a vitória é da outra, e a sala continua aberta.
- **Quem abriu a sala:** o aparelho dele liga todos os outros. Se ele cair, a partida espera; se ele sair, a sala fecha para todos.
- **Em outra aba:** no computador, a partida continua enquanto você olha outra aba, e o título dela muda para **Sua vez!** quando você precisa voltar. No celular, a tela fica acesa durante a partida, e sair do jogo conta como sumir.
- **Outra partida:** quem abriu a sala começa em **Jogar de novo**, e os outros tocam no mesmo botão para avisar que querem. **Duplas e mesa** volta para a sala, para trocar as duplas, a mesa ou a linha de mira.

## Conversar por voz

Em **Online com amigos**, os jogadores podem conversar enquanto jogam. Nas duplas, todos falam com todos. O botão do microfone fica ao lado do placar.

- **Falar:** toque no microfone e, na primeira vez, permita o uso dele no aviso do navegador. No computador, a tecla V faz o mesmo.
- **Desligar:** toque de novo.
- **Falar só enquanto aperta:** segure o botão ou a tecla V. Vale depois da primeira permissão.
- **Ouvir:** a voz de cada amigo toca assim que ele liga o microfone, mesmo com o seu desligado. O volume fica em **Ajustes > Voz dos amigos**; em 0%, ela fica muda.
- **Quem está falando:** o cartão do jogador ganha um contorno verde no placar. Nas duplas, o nome de quem fala também fica verde.

O microfone sempre começa desligado. O aparelho solta o microfone 10 segundos depois que você desliga, ou na hora se você sair da sala ou fechar o jogo. No celular, ele fica mudo enquanto o jogo está em outra tela. A música abaixa durante a conversa.

A voz vai direto de um aparelho para o outro. Quando a rede não deixa, ela passa pelos mesmos servidores das jogadas, com cerca de meio segundo de atraso. O jogo escolhe o caminho sozinho e troca no meio da conversa, se precisar.

- **Eco:** com fones, o som fica mais limpo.
- **Internet:** uma hora de conversa gasta de 25 a 50 MB para cada pessoa do outro lado.
- **Microfone bloqueado:** toque no ícone ao lado do endereço do site e libere o microfone. No aplicativo instalado no Android, a permissão fica nas informações do app.
- **iPhone e iPad:** o sistema pede a permissão de novo de tempos em tempos, e sempre que o jogo instalado é aberto. É assim com todos os sites.

## Jogar com controle

O jogo segue o padrão do Xbox. Ligue o controle, por cabo ou Bluetooth, e aperte um botão: ele é reconhecido na hora. Mouse, teclado e toque continuam valendo, e as letras dos botões aparecem na tela só enquanto o controle está em uso.

| Botão | Na mesa |
| --- | --- |
| Analógico direito | Mira e vira a câmera |
| RT | Força: aperte até onde quiser e solte para tacar |
| A | Força que sobe e desce: segure e solte para tacar |
| B | Cancela a tacada, ou volta |
| LT, segurado | Mira fina |
| LB e RB | Ajuste fino da mira |
| Direcional | Efeito na bola branca |
| X | Salto. Andando pelo Boteco, senta para jogar dama |
| Y | Troca a câmera |
| Analógico esquerdo | Anda pela sala. Com a bola na mão, leva a branca |
| Exibir | Microfone, em Online com amigos. Nos outros modos, mostra os botões na tela |
| Menu | Pausa |

Apertar o analógico esquerdo levanta para andar, e apertar o direito centraliza o efeito. Soltar o gatilho bem devagar, até o fim, desiste da tacada. Nos menus, o direcional ou o analógico esquerdo navega, A escolhe, B volta, e LB e RB trocam a sala, a aba ou o jogador do taco. Para escrever o nome ou o código da sala, o jogo abre um teclado na tela.

Na mesa da dama, o direcional ou o analógico esquerdo escolhe a casa, A pega e solta a peça, o analógico direito gira a câmera, Y mostra o tabuleiro de cima e B solta a peça ou volta para a sinuca. Nas duplas, A também aperta o botão principal da mesa, como **Jogar a próxima**, e X, o outro.

### Dois controles

- O primeiro controle em que alguém aperta um botão é o do **Jogador 1**, e o segundo é o do **Jogador 2**. O jogo avisa na tela, e o controle vibra uma vez para o 1 e duas para o 2.
- Em **Dois jogadores**, cada controle só comanda na vez do dono. Os dois podem pausar.
- Com um controle só, ele serve aos dois. Nos outros modos, qualquer controle joga por você.
- **Controles**, no menu e na pausa, mostra o que cada um está apertando, troca os jogadores e ajusta a velocidade da mira e a vibração.
- Se um controle desligar no meio da partida, o jogo pausa. Ao ligar de novo, ele volta para o mesmo jogador.

### Onde funciona

- **Computador:** Chrome, Edge, Firefox e Safari. No Firefox e no Safari, o som pode esperar um clique, um toque ou uma tecla, porque eles não contam o controle.
- **Celular e tablet:** controles por Bluetooth ou de encaixe, no Android e no iPhone.
- **Xbox:** abra o endereço do jogo no Microsoft Edge do console. O navegador começa com um cursor: segure o botão Menu (☰) até ele sumir, e o controle passa a comandar o jogo.
- **Televisão:** as que têm um navegador com suporte a controles. As letras ficam maiores, com uma margem nas beiras.

Se o controle não seguir o padrão do Xbox, como alguns genéricos de computador, a tela **Controles** mostra **Acertar os botões**: cada botão do desenho acende, e você aperta o mesmo no seu. O jogo guarda a escolha.

## Modos

- Jogar: online, com quem estiver procurando adversário e fez a mesma escolha de linha de mira, ou contra um bot do seu nível se ninguém aparecer
- Contra o computador: fácil, médio ou difícil
- Online com amigos, um contra um ou em duplas de até quatro pessoas, com convite por link ou código de sala
- Dois jogadores, no mesmo aparelho, com um controle para cada um se você quiser
- Treino livre

Em todos eles, quem escolhe o Boteco também pode jogar [dama](#dama-no-boteco).

## Salas, pano e tacos

Antes de começar uma partida, você escolhe:

- **Sala:** Salão (nogueira, madeira ripada, bar com garrafas e toca-discos), Clube (mogno, latão, lareira acesa, relógio de pêndulo, globo terrestre, quadros a óleo e estante com troféus), Cobertura (mármore branco, sofá de linho, poltronas de bouclé, mesinha de nogueira com jarra de água, relógio digital, luneta e vista da cidade, que amanhece e anoitece junto com o relógio do aparelho) ou Boteco (piso de caquinho, azulejo, vitrine de salgados e tortas, prateleira de bebidas, freezer gelado, mesas com cerveja e coxinha, uma mesa de dama, bandeirinhas ao vento, ventiladores de teto, caixa de som na parede e TV com futebol)
- **Pano:** petróleo, verde, vinho ou grafite
- **Taco:** Clássico, Jacarandá, Carbono, Katana, Brasil, Galáxia, Brasa Negra, Trovão, Raiz Viva, Feitiço, Paladino, Hacker ou Ruína Carmesim (os sete últimos ganham força durante a partida)

Cada um dos sete tacos com efeito sobe um nível a cada bola que o dono dele mata, e o nível aparece na ficha do jogador, no placar. Quando o nível sobe, uma onda de energia corre da base para a ponta. Tudo acontece no taco: nada é desenhado no pano.

O **Brasa Negra** é de madeira carbonizada, com lascas de obsidiana em volta de um miolo derretido e uma brasa solta na gaiola de ferro da base:

- **Nível 1:** nenhuma bola, só um resto de brasa nas frestas
- **Nível 2:** primeiros fios de fumaça preta
- **Níveis 3 a 5:** a fumaça engrossa, sobem fagulhas e as lascas começam a se soltar e a flutuar
- **Nível 6:** a base pega fogo
- **Nível 7:** o fogo toma o taco e fica ainda maior na sétima bola

O **Trovão** tem bobina de cobre no punho, um tubo de vidro com plasma dentro e a haste marcada por figuras de Lichtenberg, os desenhos que a alta tensão queima na madeira:

- **Nível 1:** nenhuma bola, plasma fraco no tubo
- **Nível 2:** primeiras descargas na base
- **Níveis 3 a 5:** o plasma ganha força, os arcos avançam pelo taco e três anéis se soltam e levitam em volta do tubo
- **Nível 6:** os raios passam para a haste, e as marcas da madeira acendem
- **Nível 7:** a eletricidade toma o taco inteiro, ainda mais forte na sétima bola

A **Raiz Viva** é feita de raízes trançadas em volta de um cerne de seiva, com uma semente de luz presa na base:

- **Nível 1:** nenhuma bola, só as raízes e a semente
- **Nível 2:** os primeiros cipós e folhas brotam na base
- **Níveis 3 a 5:** cipós, folhas, flores e musgo sobem pelo taco, com pólen no ar
- **Nível 6:** as flores chegam à haste, e aparecem borboletas de luz
- **Nível 7:** a planta toma o taco e chega até a ponta na sétima bola

O **Feitiço**, em forma de varinha de bruxo, tem três hastes de ébano torcidas em volta de um cerne de luz, runas de prata e uma ametista que flutua entre as garras:

- **Nível 1:** nenhuma bola, varinha adormecida
- **Nível 2:** a ametista ganha brilho, e as primeiras runas acendem na haste
- **Níveis 3 a 5:** crescem cristais, lascas levitam em volta do taco, runas flutuam, fitas de seda escura com a beirada acesa se enrolam nele e uma névoa roxa se junta
- **Nível 6:** um círculo mágico gira em volta da base, e outro começa a se abrir no meio
- **Nível 7:** a magia toma o taco inteiro, com três círculos girando, ainda mais forte na sétima bola

As runas são traços inspirados em alfabetos antigos e não formam palavras.

O **Paladino** é de madrepérola, com filigrana de ouro, vitrais no corpo e um sol pequeno dentro de uma esfera armilar na base:

- **Nível 1:** nenhuma bola, luz adormecida
- **Nível 2:** o sol acende, e a filigrana começa a brilhar
- **Níveis 3 a 5:** os vitrais acendem por dentro, fios de ouro correm pelo taco e uma auréola se forma no punho
- **Nível 6:** as asas de luz aparecem, ainda recolhidas
- **Nível 7:** as asas se abrem, e abrem por inteiro na sétima bola

O **Hacker** tem punho de teclas, um tubo transparente com placas de circuito por dentro, haste de fibra de carbono e um hipercubo girando na base:

- **Nível 1:** nenhuma bola, sistema em espera
- **Nível 2:** as primeiras teclas do punho acendem
- **Níveis 3 a 5:** colunas de código e trilhas de luz correm em volta do taco, com aros de leitura e bits soltos
- **Nível 6:** o começo do corpo se desfaz em cubos que flutuam e voltam para o lugar
- **Nível 7:** as duas pontas do corpo se desfazem e se refazem, e o código toma o taco inteiro, ainda mais forte na sétima bola

A **Ruína Carmesim**, um poder vermelho e maligno, é de osso negro, com uma caixa de costelas em volta de um coração de fogo e um olho preso nas garras da base. Tem mais sete olhos pelo corpo, e um se abre a cada bola:

- **Nível 1:** nenhuma bola, olhos fechados e o coração batendo fraco
- **Nível 2:** o primeiro olho se abre, e chamas negras de beirada carmesim saem da base
- **Níveis 3 a 5:** as costelas se abrem a cada batida, crescem tentáculos e uma coroa de lascas negras gira na base
- **Nível 6:** um eclipse surge atrás do olho da base
- **Nível 7:** a ruína toma o taco inteiro; o sétimo olho se abre na sétima bola

Com ela, cada tacada soa como um estrondo grave, mais forte conforme o nível.

Bolas mortas em jogada com falta não contam. O efeito é só visual: não muda a força nem a mira. Quem ativou a redução de movimento no aparelho vê os tacos parados, sem fogo, raios nem partículas.

Na sala online, quem criou a sala escolhe a mesa, o pano e a linha de mira, e cada jogador escolhe o próprio taco. Todos veem o taco de quem joga, na mesa e no placar. No modo de dois jogadores, cada um também tem o seu.

## Mesas

As quatro têm o mesmo tamanho, as mesmas bocas e a mesma física. Muda só o acabamento:

- **Salão:** nogueira com filetes de latão, pontos de madrepérola e caçapas de couro costurado, com bolsa de tiras de couro. Os pés são dois blocos de lâminas de madeira, com um filete de latão junto do chão.
- **Clube:** mogno com molduras, almofadas, rosetas e seis pés torneados. As caçapas têm arco de latão parafusado e rede de cordão de algodão.
- **Cobertura:** mármore branco com veios, casco branco laqueado, aro de aço escovado e bolsa de couro preto.
- **Boteco:** cerejeira com cantoneiras de alumínio parafusadas, fita de borracha, rede de náilon, caixa de fichas e visor das bolas.

O pano tem trama e pelo de lã que aparecem de perto. As tabelas têm quina de verdade, e a sombra delas cai no pano. Há umas marcas bem fracas de giz e de uso, mais visíveis no Boteco.

## Música

Cada ambiente tem a própria música, instrumental e suave, composta para o jogo:

| Ambiente | Música | Como é |
| --- | --- | --- |
| Salão | Luz baixa | Balada de jazz com vibrafone, piano, contrabaixo e vassourinhas |
| Clube | Perto da lareira | Valsa lenta de piano com violoncelos e violas |
| Cobertura | Luzes da cidade | Piano elétrico, guitarra limpa, harpa e uma batida leve |
| Boteco | Fim de tarde no boteco | Bossa nova com dois violões, flauta, contrabaixo e ganzá |

A música começa no primeiro toque na tela, porque os navegadores só liberam som depois disso. Ela troca junto com o ambiente e para quando o jogo sai da tela. Em **Ajustes** você liga, desliga e muda o volume; a chave **Sons do jogo** cuida do barulho das bolas e do relógio do Clube.

Cada arquivo tem de 2 a 3 MB e só é baixado quando o ambiente aparece com a música ligada. As partes tocam em ordem variada, e cada música leva de 4 a 6 minutos para começar a se repetir.

## Relógio do Clube

O relógio de pêndulo acompanha a hora do aparelho de quem está jogando: horas e minutos nos ponteiros grandes, segundos no mostrador pequeno, dia do mês na janelinha e fase da lua no arco de cima. De perto dá para ouvir o tique-taque. Ele bate as horas cheias e dá uma badalada nas meias horas. Para deixar o relógio em silêncio, desligue **Ajustes > Sons do jogo**.

## Globo, quadros e estante do Clube

- **Globo:** traz o mapa-múndi, com nomes em português, e dá uma volta a cada 46 segundos. Quem ativou a redução de movimento no aparelho vê o globo parado.
- **Quadros:** são três pinturas feitas para o jogo: "Baía ao entardecer", "Galera ao luar" e "Natureza-morta com bilhar". O brilho do verniz muda conforme a câmera anda.
- **Estante:** tem troféus de sinuca, medalhas, fotografias antigas, livros, um triângulo com as 15 bolas e quatro plantas.

Os pintores, os torneios e o clube foram inventados. O contorno dos países e o relevo do mapa vêm do Natural Earth, que é de domínio público.

## Cobertura

- **Dia e noite:** o ambiente segue o relógio do aparelho de quem está jogando. No Brasil, o sol nasce pela janela das poltronas, passa pela janela grande e se põe atrás do sofá, na hora certa para o fuso e a época do ano. O jogo não pede a sua localização: ele usa só o fuso horário.
- **Céu:** a cor muda aos poucos do amanhecer ao entardecer, com nuvens iluminadas pelo sol. À noite aparecem milhares de estrelas e a Via Láctea na posição daquele momento, e a lua com a fase do dia.
- **Cidade:** prédios com janelas e varandas, ruas e árvores. À noite, as janelas acendem e apagam conforme a hora.
- **Névoa:** cobre as ruas e a base dos prédios até bem perto da Cobertura, e os andares altos ficam para fora. Tem volume: bancos mais densos e aberturas deslizam devagar com o vento, com luz do céu e do sol, sombra dos prédios e, à noite, o brilho dos postes. É mais densa no começo da manhã e mais leve perto do meio-dia. Os prédios além de uns 660 metros nem são desenhados, para o jogo ficar mais leve.
- **Luz da sala:** de dia, o sol entra, anda pelo piso e chega na mesa de sinuca, e as lâmpadas ficam apagadas. Quando escurece, elas acendem devagar. O lustre da mesa faz o mesmo: apagado de dia, quando a mesa recebe a claridade das janelas, e aceso à noite.
- **Vidros:** à noite, com a sala acesa, o vidro reflete a sala e encobre parte da vista. De dia, o reflexo quase some.
- **Sofá:** estofado de linho com três almofadas (veludo, cotelê e lã trançada) e uma manta de espinha de peixe com franja. Cada peça se apoia na outra, com as dobras de um tecido de verdade.
- **Mesinha:** tampo redondo e base ripada de nogueira, com jarra de água, dois copos com gelo e um livro. A água e o vidro entortam a imagem do que está atrás.
- **Livros:** capa dura, lombada com o título, folhas e fita marcadora. Os títulos e as capas foram inventados para o jogo.
- **Relógio digital:** fica no aparador e mostra a hora, os segundos, o dia da semana e a data do aparelho de quem está jogando.
- **Poltronas:** encosto em gomos verticais, tecido bouclé claro, debrum marrom, almofada de veludo e base de latão.
- **Abajur:** cúpula de linho acesa por dentro, coluna de mármore preto e detalhes de latão.
- **Eucalipto:** as folhas novas ficam nas pontas e as maduras, perto do vaso. Os galhos balançam de leve, mais na ponta do que na base.
- **Telescópio:** luneta de esmalte claro e latão, com buscadora, focalizador, ocular e tripé de madeira com bandeja.
- **Ar-condicionado:** aparelho de parede branco, com faixa de vidro preto, visor de temperatura e aleta entreaberta. É só decoração: não faz barulho nem muda o jogo.
- **Porta:** folha de nogueira com batente fino de alumínio preto e fechadura digital com teclado aceso, leitor de digital e maçaneta reta. Fica sempre fechada.
- **Cortinas:** linho leve, preso por rodízios num trilho junto do teto. As dobras saíram de uma simulação de pano, com barra e laterais costuradas. De dia a claridade atravessa o tecido e se adivinham os prédios atrás dele; à noite ele fica mais fechado. O pano balança devagar, mais na barra e na ponta solta, e um pouco mais na cortina ao lado do ar-condicionado. Com movimento reduzido ativado no aparelho, ele fica parado.
- **Lustre:** dois anéis ovais de alumínio dourado escovado, com difusor de acrílico leitoso. Cada anel fica preso por quatro cabos de aço, com travas nas duas pontas, a uma canopla no teto, de onde também sai o fio de energia.
- **Plantas:** duas estrelítzias de folha larga e duas plantas de folha em fita, em jarros de cerâmica com pratinho. As folhas têm nervuras em relevo, algum rasgo e alguma ponta seca, e deixam passar um pouco da luz da janela. Elas balançam bem de leve; com movimento reduzido ativado no aparelho, ficam paradas. Os jarros claros são canelados, com esmalte salpicado; os escuros são de barro rústico, com a boca esmaltada. Seixos cobrem a terra e a base dos caules.

Para ver a Cobertura em outra hora sem mexer no relógio, abra o jogo no navegador com `?hora=21:30` no fim do endereço (troque pela hora que quiser). Isso muda só o que aparece para você.

Cada jogador vê a hora do próprio aparelho. Em uma partida pela internet, pode ser dia para um e noite para o outro.

Quem ativou a redução de movimento no aparelho vê a planta, a névoa, as nuvens e as estrelas paradas e os dois-pontos do relógio sempre acesos. A hora do dia continua valendo.

A posição das estrelas vem do catálogo XHIP e o desenho da Via Láctea vem do projeto [d3-celestial](https://github.com/ofrohn/d3-celestial) (Copyright (c) 2015, Olaf Frohn, licença BSD de 3 cláusulas, reproduzida no fim deste arquivo). As construções e a cidade foram inventadas.

## Boteco

- **Freezer:** a névoa fria desce entre as prateleiras, gotas escorrem pelo vidro e o termômetro da porta varia um pouco. As garrafas e latas têm rótulo, gotas e uma película de gelo.
- **Vitrine:** tem coxinha, quibe, pastel, bolinha de queijo, enroladinho, empada, esfirra, pão de queijo e três tortas, inteiras e em fatias. O vidro reflete as lâmpadas da sala conforme a câmera anda.
- **Prateleira:** guarda bebidas com rótulo, caixas e tubos, além de garrafas velhas, empoeiradas e com teias de aranha.
- **Mesa da dama:** fica no canto, com duas cadeiras, uma de frente para a outra. O tabuleiro é de dobrar, com casas de madeira clara e escura, moldura e dobradiças de latão, e as peças são torneadas. As capturadas ficam empilhadas ao lado de quem as tomou.
- **Outras mesas:** cada uma tem duas cervejas suadas, três copos americanos com bolhas subindo até a espuma e uma porção de coxinha sobre guardanapos manchados de óleo.
- **Bandeirinhas:** nas cores verde, amarelo, azul e branco, balançam com o vento que entra pela porta.
- **Engradados:** são de plástico velho, com a marca quase apagada e teias nos cantos. O de cima guarda garrafas vazias e empoeiradas.
- **Ventiladores:** têm motor esmaltado, detalhes de latão, correntinha e pás de madeira com palhinha. Cada um gira na própria velocidade, faz sombra no teto e balança as bandeirinhas que passam por perto. A luz que bate nas pás muda conforme elas passam pelas lâmpadas.
- **Lâmpadas:** as calhas têm refletor e dois tubos cada uma. A que fica perto do letreiro do boteco está com defeito e pisca de tempos em tempos. A claridade da parede e do teto em volta falha junto, mas a luz da mesa de sinuca não muda. São no máximo três piscadas por segundo e, enquanto você mira, a sala escurece menos.
- **Mosquitos:** alguns rondam a lâmpada mais perto da porta.
- **Caixa de som:** fica na parede, em cima da placa do fiado. Com a música ligada, o alto-falante pula com o grave dela e uma luzinha verde acende. Sem música, ou com o volume no zero, ele fica parado.

Quem ativou a redução de movimento no aparelho vê a névoa, as gotas, as bolhas, as bandeirinhas, as teias, os ventiladores e o alto-falante parados, sem mosquitos e com a lâmpada sempre acesa. Todas as marcas foram inventadas para o jogo.

## Toca-discos do Salão

O toca-discos acompanha a música do ambiente. Com a música ligada, o disco gira e o braço fica sobre ele. Ao desligar, o braço volta para o apoio e o prato para. Quem ativou a redução de movimento no aparelho vê o toca-discos parado.

As marcas das garrafas, as capas e os artistas dos discos foram inventados para o jogo.

## Bolas

Em **Bolas**, antes de começar, escolha o jogo de bolas:

- **Numeradas:** lisas contra listradas, e a preta
- **Vermelhas e amarelas:** 7 vermelhas contra 7 amarelas, e a preta

As regras são as mesmas, e dá para trocar até no meio da partida. Na sala online, valem as bolas de quem criou a sala.

## Salto

O botão do salto inclina o taco e faz a bola branca voar por cima das outras. A força decide a altura e a distância, de cerca de 25 cm até 1,4 m, e a mira mostra o arco, o ponto de queda e a direção da bola acertada. A mira fica vermelha quando a branca vai sair da mesa ou bater na bola errada.

- Não dá para saltar na saída.
- Branca ou qualquer outra bola fora da mesa é falta. A bola colorida volta para a mesa; a preta fora da mesa perde a partida.
- No médio e no difícil, o computador também salta quando não tem jogada melhor. Os bots mais fortes fazem o mesmo.
- Matar uma bola depois de passar por cima de outra vale como tacada rara, o **Salto perfeito**.

## Bolas nas caçapas

A bola rola pela borda do pano, bate no fundo da boca e cai na rede ou na bolsa, que cede com o peso. Tacada forte bate mais alto; tacada fraca só escorrega pela borda. Ela se encaixa entre as outras e fica visível na caçapa até começar outra partida. Cabem 9 em cada uma; depois disso, a mais antiga dá lugar à nova. A branca sai quando volta para o jogo.

## Cenas de câmera

No instante da tacada, o jogo calcula a jogada inteira e já sabe quais bolas vão cair. Quando a tacada merece, a câmera mostra a jogada em tela inteira:

1. O taco recua e acerta a bola branca, de perto e em câmera lenta.
2. A câmera acompanha a bola chegando à caçapa.
3. Na preta, na última bola de cada grupo e nas tacadas lendárias, a câmera olha de cima e mostra a bola caindo até o fundo.

A mensagem no meio da tela mostra as bolas que caíram, e elas repetem a jogada: de tabela, a bola bate na borda; no salto, a branca pula a outra; na dupla, as duas se encontram. Os losangos, iguais aos da borda da mesa, mostram a raridade:

- **Bonita (um losango, marfim):** tiro longo, corte fino ou puxada. Mostra só a cena do taco.
- **Rara (dois losangos, azul):** de tabela, combinação, carambola, branca na tabela, dupla, salto perfeito ou saída de mestre.
- **Lendária (três losangos, ouro):** tripla, três tabelas ou várias dessas jogadas juntas.

Toque na tela para pular a cena. Para desligar, use **Ajustes > Efeitos nas tacadas**. Mexer na mira tira a mensagem da tela. Quem ativou a redução de movimento no aparelho vê a mensagem parada, sem a cena.

Na última bola do grupo, as sete aparecem em fila, com a preta ao lado. No treino, limpar a mesa junta as quinze no triângulo.

## Placar

Cada jogador tem um cartão no canto direito da tela. O cartão claro é o de quem joga.

- **Ficha:** uma bola com a inicial do jogador, na cor do taco dele. Fica branca com a mesa aberta, lisa ou listrada quando os grupos são definidos, vermelha ou amarela no jogo de duas cores, e preta quando só falta a preta.
- **Nível:** nos sete tacos que ganham força, o anel em volta da ficha e o número embaixo dela vão de 1 a 7.
- **Taco:** o que o jogador escolheu. Quando chega a vez, ele recua e bate na ficha.
- **Bolas:** as que faltam para cada um. Quando uma cai na mesa, cai também do cartão, na mesma hora.
- **No treino:** as bolas que estão na mesa e o número de tacadas.

## Resultado da partida

- **Vitória:** a bola 8 rola até virar a letra O da palavra, e o taco de quem ganhou desce como acento.
- **Derrota:** a bola 8 cai da palavra e para em cima do seu taco.
- **Mesa limpa:** é o resultado do treino. A bola branca, a única que sobrou, vira o ponto final.

Embaixo aparecem os números de cada lado: bolas, acertos, maior sequência e faltas, mais a sua melhor tacada. Se vocês jogaram dama, uma linha conta como ela ficou. No um contra um com um amigo, quando ele pede outra partida, o botão muda para **Aceitar**.

## Sobre o código

O jogo inteiro fica no `index.html`, sem etapa de build. Os outros arquivos servem para a instalação:

- `manifest.webmanifest`: nome, cores e ícones do aplicativo
- `sw.js`: guarda o jogo no aparelho para abrir sem internet
- `icone-192.png`, `icone-512.png`, `icone-maskable-512.png` e `apple-touch-icon.png`: ícones
- `musica-salao.mp3`, `musica-clube.mp3`, `musica-cobertura.mp3` e `musica-boteco.mp3`: músicas dos ambientes. Se um deles faltar, o jogo funciona igual, só que em silêncio naquele ambiente

As posições das partes de cada música estão na constante `MUS` do `index.html`. Por isso, não dá para trocar um arquivo de música por outro qualquer sem mudar essa constante.

O jogo usa o [Three.js](https://threejs.org) r128 (pelo cdnjs) e as fontes Bodoni Moda, Hanken Grotesk e Shrikhand (pelo Google Fonts). Quando você atualiza o `index.html` no GitHub, quem já instalou recebe a versão nova na próxima vez que abrir com internet.

O modo online envia as jogadas por dois servidores MQTT públicos e gratuitos, [EMQX](https://www.emqx.com/en/mqtt/public-mqtt5-broker) e [Eclipse Mosquitto](https://mqtt.eclipseprojects.io), ao mesmo tempo. Basta um deles funcionar. As mensagens vão cifradas com uma chave tirada do código da sala. Nas duplas, o aparelho de quem abriu a sala recebe as mensagens de cada um, confere de quem é a vez e repassa para os outros.

O jogo não tem um servidor próprio que junte as pessoas. Quem escolhe **Jogar** entra em um canal que todas as cópias do jogo conhecem, avisa que está livre e se joga com ou sem linha de mira, e ouve quem mais está lá. As duplas combinam entre si uma sala só delas, com um código sorteado, e saem do canal. Como a chave desse canal está no código, trate o nome que passa por ele como público. Para ter uma fila só do seu site, troque `fila-3` por outra palavra no `index.html`.

O nível do bot sai da constante `CURVA` do `index.html`: a chance de acerto de um bot de cada nível, de 0 a 1, em sete faixas de dificuldade, medida em milhares de partidas simuladas. O nível do jogador é o que melhor explica os acertos dele nessas mesmas faixas. Para mudar a espera de 15 segundos, troque o número da constante `ESPB`. Com 0, o bot nunca entra.

A conversa por voz usa WebRTC, que já cifra o som. Para os aparelhos se acharem, o jogo consulta os servidores STUN públicos do Google e da [Cloudflare](https://developers.cloudflare.com/realtime/turn/). Nessa ligação direta, cada aparelho fica sabendo o endereço IP dos outros, como em outras chamadas pela internet. Quando a voz passa pelos servidores das jogadas, ela vai cifrada com uma chave que só os dois aparelhos conhecem. Quem tiver um servidor TURN pode acrescentar na constante `ICE` do `index.html`.

Os servidores MQTT são de teste e não têm garantia de funcionamento. Para divulgar o jogo para muita gente, crie um servidor MQTT próprio e acrescente o endereço na constante `SERVIDORES` do `index.html`.

## Instrumentos das músicas

As músicas são originais e foram montadas nota a nota com gravações de instrumentos de uso livre:

- [VCSL](https://github.com/sgossner/VCSL) e [VSCO 2 CE](https://github.com/sgossner/VSCO-2-CE), da Versilian Studios (CC0): pianos, vibrafone, harpa, ganzá, flauta, violoncelos e violas
- [Spanish classical guitar](https://github.com/freepats/spanish-classical-guitar), do projeto FreePats (CC0): violões
- [Meatbass](https://github.com/sfzinstruments/karoryfer.meatbass), [Swirly Drums](https://github.com/sfzinstruments/karoryfer.swirly-drums) e [Black And Green Guitars](https://github.com/sfzinstruments/karoryfer.black-and-green-guitars), da Karoryfer Samples (CC0): contrabaixo, vassourinhas, bumbo e guitarra
- [jRhodes3d](https://github.com/sfzinstruments/jlearman.jRhodes3d), de Jeff Learman (gravações CC BY 4.0, liberadas para uso em músicas): piano elétrico

## Licença dos dados de estrelas (d3-celestial)

Copyright (c) 2015, Olaf Frohn. All rights reserved.

Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.
2. Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.
3. Neither the name of the copyright holder nor the names of its contributors may be used to endorse or promote products derived from this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
