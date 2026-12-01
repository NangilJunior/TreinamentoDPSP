import { useNavigate, useParams } from "react-router";
import { FileBadge2, Coins, UserMinus, CirclePower, UserRound, MonitorSmartphone } from "lucide-react";
import { useState, useRef, useEffect, useCallback } from "react";
import Frame19675 from "../../imports/Frame19675/Frame19675";
import ProfileMenu from "./ProfileMenu";
import Footer from "./Footer";
import svgPaths from "../../imports/ManutencaoDeLojas-1/svg-ygln4qhrvj";
import pdvSvgPaths from "../../imports/Home/svg-3nwk8k5aou";
import peripheralSvgPaths from "../../imports/Frame19555/svg-8dfs6vtjpy";
import VirtualKeyboard from "../../imports/VirtualKeyboard/VirtualKeyboard";
import Inicio from "../../imports/Inicio/Inicio";
import Frame19557 from "../../imports/Frame19557/Frame19557";
import Frame19591 from "../../imports/Frame19591/index";
import SangriaFlow from "./SangriaFlow";
import Home4, { MOTIVOS_SANGRIA } from "../../imports/Home-4/index";
import Home6 from "../../imports/Home-6/index";
import ValorRetiradaScreen from "./ValorRetiradaScreen";
import SuprimentoResumoScreen from "./SuprimentoResumoScreen";
import SuprimentoValorScreen from "./SuprimentoValorScreen";
import SuprimentoComprovanteScreen from "./SuprimentoComprovanteScreen";
import ComprovanteScreen from "./ComprovanteScreen";
import AberturaCaixaLoginScreen from "./AberturaCaixaLoginScreen";
import EntradaOperadorScreen from "./EntradaOperadorScreen";
import PagamentoValorScreen, { type MetodoPagamento } from "./PagamentoValorScreen";
import GavetaTrocoScreen from "./GavetaTrocoScreen";
import ObrigadoScreen from "./ObrigadoScreen";
import ImprimirCupomModal from "./ImprimirCupomModal";
import PagamentoRealizadoCard from "./PagamentoRealizadoCard";
import ItensDaVendaVazio from "./ItensDaVendaVazio";
import PixAguardandoScreen from "./PixAguardandoScreen";
import MaquininhaAguardandoScreen from "./MaquininhaAguardandoScreen";
import CreditoCategoriasScreen, { CATEGORIAS_PROMOCIONAIS } from "./CreditoCategoriasScreen";
import CreditoParcelasScreen, { OPCOES_PARCELAS } from "./CreditoParcelasScreen";
import SelecionePedidoScreen from "./SelecionePedidoScreen";
import InformeOVScreen from "./InformeOVScreen";
import { FechamentoZProcessandoScreen, FechamentoZRealizadoScreen, CaixaFechadoScreen } from "./FechamentoScreens";
import { LeituraXOpcoesSheet, LeituraXProcessandoScreen, LeituraXConcluidaScreen, trilhaLeituraX, type TipoLeituraX } from "./LeituraXScreens";
import { ConvenioEscolhaScreen, OutrosConveniosScreen, ConvenioCpfScreen, ConvenioCarregandoScreen, ConvenioAguardandoScreen } from "./ConvenioScreens";
import { ReceitaScreen } from "./LiberacaoReceitaScreens";
import AutorizacaoGerenteMedicamentoScreen from "./LiberacaoManualScreens";
import { ConsultaValorInputScreen, ConsultaValorResultadoScreen } from "./ConsultaPrecoScreens";
import { DdgMotivoScreen, DdgModoScreen, DdgValorScreen, MOTIVOS_DDG, ITENS_VENDA_COM_DDG, VALOR_DDG_EXEMPLO_CENTS } from "./DdgScreens";
import { ReimpressaoListaScreen, ReimpressaoCampoScreen, FitaDetalheCupomScreen, FUNCOES_FITA_DETALHE, OPCOES_REIMPRESSAO, DATA_REIMPRESSAO_EXEMPLO, NOTA_REIMPRESSAO_EXEMPLO, formatarDataReimpressao } from "./ReimpressaoScreens";
import { TrocaCampoScreen, TrocaLocalizarVendaScreen, TrocaItensVendaOriginalScreen, TrocaBloqueadaScreen, ResumoValeTroca, ITENS_VENDA_ORIGINAL, GradeFormasPagamento, ITENS_TROCA_MERCADORIA, CPF_CLIENTE_TROCA, LOJA_TROCA_EXEMPLO, DATA_TROCA_EXEMPLO, PDV_TROCA_EXEMPLO, NOTA_TROCA_EXEMPLO, formatarDataTroca } from "./TrocaMercadoriaScreens";
import { EstornoTipoScreen, EstornoFormaScreen, EstornoValorScreen, EstornoIdScreen, EstornoProcessandoScreen, EstornoResultadoScreen, BannerEstorno, TeclaIlustracao, TeclaNumericaIlustracao, VALOR_ESTORNO_EXEMPLO_CENTS, ID_ESTORNO_EXEMPLO } from "./EstornoScreens";
import { EncantometroScreen, type FaseEncantometro } from "./EncantometroScreens";
import { EscaneamentoOverlay } from "./EscaneamentoOverlay";
import { PbmProgramasScreen, PbmCpfScreen, PbmAutorizacaoScreen, PbmValidandoScreen, AUTORIZACAO_PBM_EXEMPLO } from "./PbmScreens";
import { CancelamentoVendaScreen, CancelamentoItemModal, CancelamentoMotivoScreen, ITENS_CANCELAMENTO_PARCIAL, CODIGO_CANCELAMENTO_EXEMPLO, MOTIVOS_CANCELAMENTO, MOTIVOS_CANCELAMENTO_VENDA, filtrarItensCancelamento } from "./CancelamentoParcialScreens";
import { ScaleToFit, useFitScale } from "./ScaleToFit";
import { TutorialTooltip } from "./TutorialTooltip";
import { secoesCategorias, type CategoriaSecaoData } from "../data/secoesCategorias";
import { categoriaScorm, pertenceAoPacote, registrarTutorialAberto, registrarTutorialConcluido } from "../scorm";
import iconeEntrar from "../../imports/AberturaCaixaLogin/icone-entrar.svg";
import iconeIdCard from "../../imports/ClienteCadastrado/icone-id-card.svg";
import iconeUserRoundCheck from "../../imports/ClienteCadastrado/icone-user-round-check.svg";
import iconeTrophy from "../../imports/ClienteCadastrado/icone-trophy.svg";
import iconeUserRoundMinus from "../../imports/ClienteCadastrado/icone-user-round-minus.svg";
import iconeArrowLeft from "../../imports/ClienteCadastrado/icone-arrow-left.svg";
import iconeEscanearProduto from "../../imports/RegistroDeProdutos/icone-escanear-produto.svg";
import iconeDinheiro from "../../imports/FormasPagamentoIcons/dinheiro.svg";
import iconePix from "../../imports/FormasPagamentoIcons/pix.svg";
import iconeDebito from "../../imports/FormasPagamentoIcons/debit.svg";
import iconeCredito from "../../imports/FormasPagamentoIcons/credit.svg";
import iconeConvenio from "../../imports/FormasPagamentoIcons/convenio.svg";
import iconePbm from "../../imports/FormasPagamentoIcons/pbm.svg";

// Mesma imagem de fundo utilizada na categoria "Gestão do Caixa" em /dashboard
const imgGestaoDoCaixa = "https://www.eliteeducacao.com.br/wp-content/uploads/2025/10/Atendente-de-Farmacia-com-Operador-de-Caixa.webp";

interface FuncionalidadeContent {
  titulo: string;
  conteudo: string;
  hasPDV?: boolean;
}

const funcionalidadesContent: Record<string, FuncionalidadeContent> = {
  "suprimento-inicial": {
    titulo: "Suprimento Inicial",
    conteudo: "O Suprimento Inicial é a operação de entrada de dinheiro na gaveta do PDV antes do início das vendas. Esse valor, também conhecido como Fundo de Troco, é disponibilizado para que o operador comece o atendimento com cédulas e moedas suficientes para realizar o troco aos clientes. O valor definido para o suprimento inicial deve permanecer disponível no caixa durante a operação, garantindo as condições necessárias para o funcionamento das vendas.",
    hasPDV: true
  },
  "abertura-de-caixa": {
    titulo: "Abertura de Caixa",
    conteudo: "A Abertura de Caixa é o processo que permite ao operador iniciar suas atividades em um PDV. Para abrir o caixa, primeiro é necessária a autorização de um usuário com perfil de gerente, por meio de senha. Em seguida, o operador realiza sua própria autenticação. O sistema verifica se o caixa está disponível para abertura e registra a operação, garantindo segurança e rastreabilidade durante o atendimento.",
    hasPDV: true
  },
  "sangria-de-caixa": {
    titulo: "Sangria de Caixa",
    conteudo: "A sangria de caixa é um procedimento de segurança que consiste na retirada do excesso de dinheiro (notas físicas) da gaveta do PDV durante o turno de trabalho. Essa operação é realizada sempre que o valor acumulado atinge um limite estabelecido, com o objetivo de reduzir o risco de perdas financeiras em casos de assalto.",
    hasPDV: true
  },
  "suprimento-complementar": {
    titulo: "Suprimento Complementar",
    conteudo: "O Suprimento Complementar é a operação de entrada adicional de dinheiro na gaveta do PDV durante o período de operação. Ele é utilizado quando o caixa precisa de mais cédulas ou moedas para continuar realizando trocos, evitando que a falta de dinheiro interrompa ou dificulte o atendimento. O aporte complementa o valor disponível no caixa e pode ser realizado sempre que houver necessidade de reforçar o fundo de troco.",
    hasPDV: true
  },
  "cliente-cadastrado-e-nao-cadastrado": {
    titulo: "Cliente Cadastrado e Não Cadastrado",
    conteudo: "Ao iniciar uma venda, o cliente pode ser identificado para vinculá-lo à operação. Ele próprio pode digitar o seu CPF ou CNPJ no pinpad, ou o operador pode informá-los no PDV. Também é possível prosseguir sem identificar o cliente. Após selecionar a opção desejada, o fluxo segue com o registro dos produtos.",
    hasPDV: true
  },
  "registro-de-produtos": {
    titulo: "Registro de Produtos",
    conteudo: "O Registro de Produtos é a etapa em que os itens são adicionados à venda. Para tal, o operador deve utilizar o leitor, posicionando-o sobre o código de barras do produto, ou, alternativamente, digitar o número do código no campo indicado e confirmar a operação. Após a identificação, o item é incluído na venda com suas informações e quantidades correspondentes. O processo deve ser repetido para cada produto da compra.",
    hasPDV: true
  },
  "formas-de-pagamento": {
    titulo: "Formas de Pagamento",
    conteudo: "Após o registro dos produtos, é hora de receber o pagamento do cliente. O sistema aceita várias formas de pagamento, que podem ser selecionadas pelo teclado do PDV. Cada uma possui um fluxo próprio de confirmação. Neste tutorial, vamos cobrir o pagamento feito em dinheiro, PIX, débito e crédito.",
    hasPDV: true
  },
  "envio-e-impressao-de-cupom": {
    titulo: "Envio e Impressão de Cupom",
    conteudo: "Após a finalização da venda, o operador pode escolher como o cliente deseja receber o cupom fiscal. Com o cliente identificado, é possível imprimir o cupom na hora ou enviá-lo para o e-mail já registrado no cadastro. Quando a venda é feita sem identificação, a única opção de emissão é a impressão.",
    hasPDV: true
  },
  "registro-de-itens-de-pedidos": {
    titulo: "Registro de Itens de Pedidos",
    conteudo: "Quando o cliente solicita itens ao farmacêutico, este os registra em um pedido vinculado ao CPF. Ao chegar ao caixa, o pedido pode ser localizado de três formas: o cliente digita o seu CPF no pinpad, o operador escaneia a filipeta de ofertas ou digita o CPF informado pelo cliente. Os itens são carregados automaticamente, sem a necessidade de escanear ou digitar os códigos de barras. O operador pode então seguir para a etapa de pagamento e finalizar a venda.",
    hasPDV: true
  },
  "localizar-pedido-do-delivery": {
    titulo: "Localizar Pedido do Delivery",
    conteudo: "Quando o entregador chegar à loja para retirar um pedido de Delivery, ele deve informar ao operador o número da ordem de venda. O operador digita o número para localizar o pedido. Após a identificação, os dados do cliente e os itens da venda são carregados automaticamente na tela, permitindo conferir as informações e prosseguir com a retirada do pedido.",
    hasPDV: true
  },
  "convenio": {
    titulo: "Convênios",
    conteudo: "Quando o cliente quiser informar o seu convênio no pedido, é necessário identificá-lo pelo CPF ou número da carteirinha. O sistema realiza a autenticação junto ao provedor e, após a validação, os descontos são automaticamente aplicados aos itens da venda.",
    hasPDV: true
  },
  "liberacao-com-receita": {
    titulo: "Liberação de Medicamento Controlado com Receita",
    conteudo: "Ao registrar um medicamento controlado, o sistema solicita o número da receita. O operador deve informar o número indicado no documento e aguardar a autenticação. Se a receita for autorizada, o medicamento será adicionado à venda e o operador poderá continuar o atendimento.",
    hasPDV: true
  },
  "liberacao-manual": {
    titulo: "Liberação de Medicamento Controlado Sem Receita",
    conteudo: "Ao registrar um medicamento controlado sem receita, o sistema solicitará a autorização da gerência. O operador deve acionar o/a responsável para que realize a autorização necessária. Após a liberação, o medicamento será adicionado à venda e o operador poderá continuar o atendimento.",
    hasPDV: true
  },
  "consulta-de-preco": {
    titulo: "Consulta de Preço",
    conteudo: "Para consultar um produto, o operador deve selecionar Consulta Item no teclado e, após a autorização do gerente, escanear ou digitar seu código de barras. O sistema exibirá na tela as informações e o preço do produto consultado. A consulta não adiciona o produto à venda.",
    hasPDV: true
  },
  "cancelamento-parcial": {
    titulo: "Cancelamento Parcial",
    conteudo: "O Cancelamento Parcial permite excluir um produto específico de uma venda que ainda está em andamento. Esse recurso pode ser utilizado quando o cliente desiste de um produto, quando um item é registrado por engano ou quando é necessário corrigir um produto incluído incorretamente na venda. Os demais itens permanecem registrados.",
    hasPDV: true
  },
  "ddg": {
    titulo: "DDG (Desconto Gerencial)",
    conteudo: "O Desconto do Gerente (DDG) permite aplicar um desconto manual a um produto durante a venda, mediante autenticação do gerente. O recurso pode ser utilizado em situações como igualar a oferta de um concorrente, compensar uma avaria ou facilitar a venda de produtos próximos da validade. O desconto respeita os limites definidos para a operação.",
    hasPDV: true
  },
  "cancelamento-total": {
    titulo: "Cancelamento Total",
    conteudo: "O Cancelamento Total remove todos os produtos registrados em uma venda que ainda não foi finalizada, encerrando a operação de uma só vez. Essa opção pode ser utilizada quando o cliente desiste da compra ou quando ocorre algum problema que impede a conclusão da venda. Por cancelar todos os itens, a operação exige a autorização do gerente.",
    hasPDV: true
  },
  "estorno": {
    titulo: "Estorno",
    conteudo: "O Estorno permite devolver ao cliente o valor de uma venda já realizada. Para iniciar o processo, o operador deve solicitar a aprovação do gerente e selecionar a forma de pagamento utilizada na venda.",
    hasPDV: true
  },
  "troca-de-mercadoria": {
    titulo: "Troca de Mercadoria",
    conteudo: "Durante uma nova venda, o operador pode realizar a troca de um produto adquirido anteriormente. Para isso, registra a nova mercadoria e, na etapa de pagamento, utiliza a opção Vale Troca para localizar a venda original e selecionar o item que será substituído. O valor do produto devolvido é considerado na nova venda, sem gerar crédito ou saldo para utilização futura.",
    hasPDV: true
  },
  "reimpressao-de-comprovantes": {
    titulo: "Reimpressão de Comprovantes",
    conteudo: "Para reimprimir um comprovante, o operador deve solicitar a aprovação do gerente e informar os dados da venda para localizá-la. Para cupons fiscais e comprovantes TEF, dados como a data da compra e o número da NF ou do NSU devem ser informados. Após localizar o documento, o comprovante correspondente poderá ser reimpresso.",
    hasPDV: true
  },
  "detalhe-da-venda": {
    titulo: "Detalhe da Venda",
    conteudo: "Por meio da Fita Detalhe, o operador pode consultar as operações realizadas em um PDV em uma determinada data. O extrato apresenta cada venda com seus itens, valores e formas de pagamento, auxiliando na conferência das operações e no esclarecimento de dúvidas.",
    hasPDV: true
  },
  "relatorios": {
    titulo: "Relatórios",
    conteudo: "Também conhecido como Leitura X, o relatório apresenta um resumo das movimentações realizadas no PDV até o momento da emissão. A consulta reúne informações sobre vendas, valores por forma de pagamento e outras movimentações do caixa, auxiliando no acompanhamento e na conferência das operações.",
    hasPDV: true
  },
  "saida-do-operador": {
    titulo: "Saída do Operador",
    conteudo: "Trata-se do encerramento do turno do operador no PDV ao final de suas atividades, sem fechar o caixa. Dessa forma, o mesmo caixa permanece disponível para que outro operador realize sua entrada e continue o atendimento.",
    hasPDV: true
  },
  "pbm": {
    titulo: "PBM",
    conteudo: "Para aplicar um benefício de PBM, o operador deve selecionar o programa correspondente e informar os dados solicitados para identificar o cliente e validar o benefício. Após a validação, os descontos disponíveis são aplicados aos produtos elegíveis da cesta, e o operador pode continuar com a venda.",
    hasPDV: true
  },
  "encantometro": {
    titulo: "Encantômetro",
    conteudo: "Antes ou durante a venda, o cliente pode avaliar sua experiência de atendimento no Encantômetro, atribuindo uma nota de 1 a 5 estrelas. Conforme a loja, a avaliação é feita na tela do Encantômetro ou no pinpad. O operador deve apenas orientá-lo sobre a possibilidade de realizar a avaliação, caso queira. Quando a nota indicar insatisfação, o cliente poderá selecionar uma das opções disponíveis para informar o motivo.",
    hasPDV: true
  },
  "fechamento-de-caixa": {
    titulo: "Fechamento de Caixa",
    conteudo: "O Fechamento Z encerra o movimento do PDV ao final da operação, consolidando as vendas e demais movimentações realizadas no caixa. Para realizar o fechamento, o operador deve seguir o fluxo indicado no sistema e concluir a operação. Após o fechamento, o movimento do período é encerrado e os valores ficam disponíveis para a conferência do caixa.",
    hasPDV: true
  },
  "entrada-saida-operador": {
    titulo: "Entrada/Saída de Operador",
    conteudo: "O processo de Entrada e Saída de Operador é fundamental para o controle e rastreabilidade das operações no sistema. Permite identificar qual operador está utilizando cada terminal e registrar horários de início e término de turnos."
  },
  "consulta-produto-offline": {
    titulo: "Consulta de Produto Offline",
    conteudo: "A funcionalidade de Consulta de Produto Offline permite que os operadores visualizem informações de produtos mesmo quando o sistema está sem conexão com o servidor central. Isso garante a continuidade das operações e melhor atendimento aos clientes."
  },
  "pausa-sistema": {
    titulo: "Pausa do Sistema",
    conteudo: "A Pausa do Sistema permite interromper temporariamente as operações do PDV para realizar manutenções, contagens de caixa ou resolver situações específicas sem encerrar completamente o sistema. É importante para a gestão eficiente do ponto de venda."
  }
};

// Cards exibidos na tela de conclusão (estilo "próximos vídeos"): o primeiro
// sugere um treinamento de assunto correlato e o segundo é o próximo da trilha,
// na ordem de secoesCategorias (a mesma dos cards em /dashboard). Por isso a
// sugestão correlata nunca repete o próximo da trilha. Título e descrição vêm
// de secoesCategorias.
const sugestaoCorrelata: Record<string, string> = {
  "abertura-de-caixa": "saida-do-operador",
  "suprimento-inicial": "suprimento-complementar",
  "cliente-cadastrado-e-nao-cadastrado": "convenio",
  "registro-de-produtos": "consulta-de-preco",
  "formas-de-pagamento": "estorno",
  "envio-e-impressao-de-cupom": "reimpressao-de-comprovantes",
  "registro-de-itens-de-pedidos": "registro-de-produtos",
  "localizar-pedido-do-delivery": "registro-de-itens-de-pedidos",
  "convenio": "cliente-cadastrado-e-nao-cadastrado",
  "pbm": "convenio",
  "liberacao-com-receita": "registro-de-produtos",
  "liberacao-manual": "liberacao-com-receita",
  "encantometro": "envio-e-impressao-de-cupom",
  "consulta-de-preco": "registro-de-produtos",
  "cancelamento-parcial": "registro-de-produtos",
  "cancelamento-total": "cancelamento-parcial",
  "ddg": "pbm",
  "estorno": "cancelamento-total",
  "troca-de-mercadoria": "estorno",
  "reimpressao-de-comprovantes": "envio-e-impressao-de-cupom",
  "sangria-de-caixa": "fechamento-de-caixa",
  "suprimento-complementar": "sangria-de-caixa",
  "detalhe-da-venda": "reimpressao-de-comprovantes",
  "relatorios": "fechamento-de-caixa",
  "saida-do-operador": "abertura-de-caixa",
  "fechamento-de-caixa": "relatorios",
};

// Último treinamento da trilha (sem próximo): o segundo card vira uma
// segunda sugestão correlata.
const segundaSugestaoFimDaTrilha = "sangria-de-caixa";

const cardsTreinamentos = secoesCategorias.flatMap((secao) => secao.cards);

// No pacote SCORM de uma categoria, as sugestões ficam restritas aos demais
// treinamentos dela, a partir do seguinte ao atual.
function getProximosTreinamentosScorm(slug?: string) {
  const cards = categoriaScorm?.cards ?? [];
  const indice = cards.findIndex((c) => c.slug === slug);
  const outros = [...cards.slice(indice + 1), ...cards.slice(0, Math.max(indice, 0))];
  return outros.slice(0, 2).flatMap((card, i) =>
    card.slug
      ? [{ slug: card.slug, subtitulo: i === 0 && indice + 1 < cards.length ? "Próximo Treinamento" : "Também nesta categoria", titulo: card.titulo, descricao: card.descricao ?? "", imagem: imgGestaoDoCaixa }]
      : []
  );
}

function getProximosTreinamentos(slug?: string) {
  if (categoriaScorm) return getProximosTreinamentosScorm(slug);
  const indice = cardsTreinamentos.findIndex((c) => c.slug === slug);
  const proximoDaTrilha = indice >= 0 ? cardsTreinamentos[indice + 1]?.slug : undefined;
  const itens = [
    { slug: (slug && sugestaoCorrelata[slug]) || "sangria-de-caixa", subtitulo: "Também pode te interessar" },
    proximoDaTrilha
      ? { slug: proximoDaTrilha, subtitulo: "Próximo Treinamento" }
      : { slug: segundaSugestaoFimDaTrilha, subtitulo: "Também pode te interessar" },
  ];
  return itens.flatMap(({ slug: s, subtitulo }) => {
    const card = cardsTreinamentos.find((c) => c.slug === s);
    return card ? [{ slug: s, subtitulo, titulo: card.titulo, descricao: card.descricao ?? "", imagem: imgGestaoDoCaixa }] : [];
  });
}

function Frame5() {
  const navigate = useNavigate();
  return (
    <button onClick={() => navigate("/dashboard")} className="h-[34px] w-[80px] cursor-pointer">
      <Frame19675 />
    </button>
  );
}

function Frame2() {
  return (
    <div className="relative shrink-0 w-full border-b border-gray-100">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="w-full max-w-[1440px] mx-auto px-[96px] py-[20px]">
          <div className="grid grid-cols-12 gap-[32px] items-center">
            <div className="col-span-6 lg:col-span-8 flex items-center">
              <Frame5 />
            </div>
            <div className="col-span-6 lg:col-span-4 flex items-center justify-end">
              <ProfileMenu />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame4({ titulo }: { titulo: string }) {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0">
      <div className="[word-break:break-word] flex flex-col font-['Nunito_Sans',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#383838] text-[31.248px] text-center whitespace-nowrap" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        <p className="leading-[1.2]">{titulo}</p>
      </div>
    </div>
  );
}

function ContentHeader({ titulo, onBack }: { titulo: string; onBack: () => void }) {
  return (
    <div className="bg-white relative shrink-0 w-full">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="w-full max-w-[1440px] mx-auto px-[96px] py-[20px]">
          <div className="grid grid-cols-12 gap-[32px] items-center">
            <div className="col-span-3 flex items-center">
              <button
                onClick={onBack}
                className="bg-[rgba(255,255,255,0.1)] flex gap-[8px] items-center justify-center min-h-[36px] px-[16px] py-[8px] rounded-[8px] hover:bg-gray-50 transition-colors cursor-pointer"
                data-name="Button"
              >
                <div aria-hidden="true" className="absolute border border-[#d4d4d4] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
                <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Left icon">
                  <div className="absolute inset-[30.21%_5.21%]" data-name="Vector">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.3333 6.33326">
                      <g id="Vector">
                        <path d={svgPaths.p2939f080} fill="#0A0A0A" />
                        <path d={svgPaths.p2b6dff40} fill="#0A0A0A" />
                      </g>
                    </svg>
                  </div>
                </div>
                <div className="[word-break:break-word] flex flex-col font-['Geist',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#0a0a0a] text-[14px] text-center whitespace-nowrap">
                  <p className="leading-[20px]">Voltar</p>
                </div>
              </button>
            </div>
            <div className="col-span-6 flex items-center justify-center">
              <Frame4 titulo={titulo} />
            </div>
            <div className="col-span-3"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Matrícula e senha simuladas nas telas de "Ação do Gerente" da Abertura de
// Caixa — mesmos valores e cadência (200ms/dígito, 300ms/dígito da senha)
// usados em SangriaFlow.tsx.
const MATRICULA_GERENTE = "5732465";
const SENHA_GERENTE_DIGITOS = 7;

// CPF de exemplo digitado no teclado virtual no passo 2 do fluxo de Cliente
// Cadastrado e Não Cadastrado (111.222.333-00, sem máscara).
const CPF_EXEMPLO = "11122233300";

// Número da OV (pedido) de exemplo digitado no teclado virtual no passo 39
// do fluxo de Localizar Pedido do Delivery.
const OV_EXEMPLO = "111222333";

// Código do convênio de exemplo (Unimed Nacional) digitado no teclado
// virtual no passo 42 do fluxo de Convênio, e a lista de convênios exibida
// naquela tela (nodes 2210:30197 / 4961:50139 do Figma).
const CONVENIO_CODIGO_EXEMPLO = "1111";
interface ConvenioItem { sigla: string; nome: string; codigo: string; }
const CONVENIOS_LISTA: ConvenioItem[] = [
  { sigla: "BR", nome: "Bradesco", codigo: "5662" },
  { sigla: "AM", nome: "Amil", codigo: "5994" },
  { sigla: "CO", nome: "Exclusivo colaborador", codigo: "2293" },
  { sigla: "UN", nome: "Unimed Nacional", codigo: CONVENIO_CODIGO_EXEMPLO },
];

// Código de barras de exemplo digitado manualmente no teclado virtual na
// etapa de registro manual do fluxo de Registro de Produtos.
const SKU_MANUAL_EXEMPLO = "11122233";

// Número da receita de exemplo digitado no teclado virtual no passo 47 do
// fluxo de Liberação de Medicamento Controlado com Receita (node 7069:38956 do Figma).
const RECEITA_EXEMPLO = "111222333";

// Aplica a máscara de CPF (XXX.XXX.XXX-XX) progressivamente, conforme os
// dígitos (sem pontuação) já digitados.
function formatCpf(digitos: string): string {
  const d = digitos.slice(0, 11);
  let resultado = d.slice(0, 3);
  if (d.length > 3) resultado += "." + d.slice(3, 6);
  if (d.length > 6) resultado += "." + d.slice(6, 9);
  if (d.length > 9) resultado += "-" + d.slice(9, 11);
  return resultado;
}

// Cada fluxo tem seu próprio áudio de boas-vindas, tocado assim que a
// primeira tela do treinamento é exibida — independentemente de qual tela
// seja (banner de boas-vindas genérico, tela de login da Abertura de Caixa,
// etc.). Fluxos sem áudio cadastrado simplesmente não tocam nada.
// Nenhum áudio cadastrado no momento: os áudios anteriores foram removidos e
// a locução será regravada com outra voz. Para ativar, basta incluir aqui
// "slug-do-fluxo": "arquivo.mp3" (arquivo em public/).
const AUDIO_BOAS_VINDAS_POR_FLUXO: Record<string, string> = {};

function PDVSimulator({ slug }: { slug?: string }) {
  const navigate = useNavigate();
  const isSuprimentoInicial = slug === "suprimento-inicial";
  const isSuprimentoAdicional = slug === "suprimento-complementar" || isSuprimentoInicial;
  const isAberturaDeCaixa = slug === "abertura-de-caixa";
  // Aviso de limite de valores/recomendação de sangria só faz sentido no
  // próprio fluxo de Sangria de Caixa — os fluxos de Atendimento e Vendas
  // reaproveitam esse simulador como placeholder, mas não devem exibi-lo.
  const isSangriaDeCaixa = slug === "sangria-de-caixa";
  const isClienteCadastrado = slug === "cliente-cadastrado-e-nao-cadastrado";
  const isRegistroDeProdutos = slug === "registro-de-produtos";
  const isFormasDePagamento = slug === "formas-de-pagamento";
  const isEnvioImpressaoCupom = slug === "envio-e-impressao-de-cupom";
  const isRegistroDeItensDePedidos = slug === "registro-de-itens-de-pedidos";
  const isLocalizarPedidoDoDelivery = slug === "localizar-pedido-do-delivery";
  const isConvenio = slug === "convenio";
  const isLiberacaoComReceita = slug === "liberacao-com-receita";
  const isLiberacaoManual = slug === "liberacao-manual";
  const isConsultaDePreco = slug === "consulta-de-preco";
  const isCancelamentoParcial = slug === "cancelamento-parcial";
  const isCancelamentoTotal = slug === "cancelamento-total";
  const isDdg = slug === "ddg";
  const isEstorno = slug === "estorno";
  const isTrocaDeMercadoria = slug === "troca-de-mercadoria";
  const isReimpressaoDeComprovantes = slug === "reimpressao-de-comprovantes";
  const isPosVenda = isEstorno || isTrocaDeMercadoria || isReimpressaoDeComprovantes;
  const isDetalheDaVenda = slug === "detalhe-da-venda";
  const isRelatorios = slug === "relatorios";
  const isConsultasERelatorios = isDetalheDaVenda || isRelatorios;
  const isLeituraX = isRelatorios;
  const isSaidaDoOperador = slug === "saida-do-operador";
  const isFechamentoDeCaixa = slug === "fechamento-de-caixa";
  const isEncerramentoDaOperacao = isSaidaDoOperador || isFechamentoDeCaixa;
  const isEncantometro = slug === "encantometro";
  const isPbm = slug === "pbm";
  // Tela do tooltip "limite de valores atingido" (step 1) só faz sentido no
  // fluxo de Sangria de Caixa — Suprimento já pulava essa tela, e Cliente
  // Cadastrado e Não Cadastrado, Registro de Produtos, Formas de Pagamento,
  // Registro de Itens de Pedidos e Localizar Pedido do Delivery também não
  // devem exibi-la.
  const pulaTelaLimiteCaixa = isSuprimentoAdicional || isClienteCadastrado || isRegistroDeProdutos || isFormasDePagamento || isRegistroDeItensDePedidos || isLocalizarPedidoDoDelivery || isConvenio || isLiberacaoComReceita || isLiberacaoManual || isConsultaDePreco || isCancelamentoParcial || isCancelamentoTotal || isDdg || isPosVenda || isConsultasERelatorios || isEncerramentoDaOperacao || isEncantometro || isPbm;
  // Próxima etapa após a tela de boas-vindas (step 0): Formas de Pagamento
  // não reaproveita o step 2 (informativo genérico de Sangria/Registro),
  // partindo direto para o carrinho de exemplo (step 21). Registro de itens
  // de pedidos reserva o step 35, e Localizar Pedido do Delivery o step 38,
  // ambos ainda a serem detalhados.
  // Cancelamento Parcial reserva os steps 52 a 62, Cancelamento Total os
  // steps 63 a 67, e DDG os steps 68 a 75.
  // Estorno reserva os steps 76 a 89, Troca de Mercadoria os steps 90 a
  // 101 e Reimpressão de Comprovantes os steps 102 a 109. Detalhe da Venda
  // reserva os steps 110 a 114 e Relatórios os steps 115 a 124. Saída do
  // Operador reserva os steps 125 a 128 e Fechamento de Caixa (que inclui o
  // Fechamento Z) os steps 129 a 134, exibindo a tela "Entrada de Operador
  // ou Fechamento" já nas boas-vindas.
  const proximaEtapaAposBoasVindas = isEstorno ? 76 : isTrocaDeMercadoria ? 90 : isReimpressaoDeComprovantes ? 102 : isDetalheDaVenda ? 110 : isLeituraX ? 115 : isSaidaDoOperador ? 125 : isFechamentoDeCaixa ? 129 : isEncantometro ? 155 : isPbm ? 137 : isPosVenda || isConsultasERelatorios || isEncerramentoDaOperacao ? 10 : isCancelamentoParcial ? 52 : isCancelamentoTotal ? 63 : isDdg ? 68 : isFormasDePagamento ? 21 : isEnvioImpressaoCupom ? 31 : isRegistroDeItensDePedidos ? 150 : isLocalizarPedidoDoDelivery ? 38 : isClienteCadastrado ? 146 : pulaTelaLimiteCaixa ? 2 : 1;
  const valorAlvo = isSuprimentoAdicional ? 20000 : 100000;
  const [isTrainingMode, setIsTrainingMode] = useState(false);
  // Escala o PDV em tela cheia (1280×800) durante o treinamento para caber em
  // resoluções menores. A folga vertical (paddingY) garante espaço para o card
  // de tutorial que aparece abaixo do PDV.
  const trainingScale = useFitScale(1280, 800, { paddingX: 32, paddingY: 90 });
  // Layout do teclado virtual: tela e teclado lado a lado. A
  // largura disponível (viewport menos margens laterais e o espaço entre os
  // dois) é dividida em 55% para a tela e 45% para o teclado; cada um é
  // escalado para caber na sua fatia (respeitando também a altura), e o
  // conjunto fica centralizado na viewport.
  const KEYBOARD_SPLIT_GAP = 16;
  const KEYBOARD_SPLIT_PADDING_X = 32;
  const KEYBOARD_SPLIT_PADDING_Y = 16;
  const KEYBOARD_SPLIT_SCREEN_RATIO = 0.55;
  const KEYBOARD_SPLIT_NATURAL_WIDTH = 1590; // largura natural (sem escala) do VirtualKeyboard
  const KEYBOARD_SPLIT_NATURAL_HEIGHT = 735; // altura natural (sem escala) do VirtualKeyboard
  const [viewport, setViewport] = useState(() => ({
    width: typeof window === "undefined" ? 1440 : window.innerWidth,
    height: typeof window === "undefined" ? 900 : window.innerHeight,
  }));
  useEffect(() => {
    const onResize = () => setViewport({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  const splitAvailW = Math.max(0, viewport.width - KEYBOARD_SPLIT_PADDING_X * 2 - KEYBOARD_SPLIT_GAP);
  const splitAvailH = Math.max(0, viewport.height - KEYBOARD_SPLIT_PADDING_Y * 2);
  const splitScreenScale = Math.min(1, (splitAvailW * KEYBOARD_SPLIT_SCREEN_RATIO) / 1280, splitAvailH / 800);
  const splitKeyboardScale = Math.min(
    1,
    (splitAvailW * (1 - KEYBOARD_SPLIT_SCREEN_RATIO)) / KEYBOARD_SPLIT_NATURAL_WIDTH,
    splitAvailH / KEYBOARD_SPLIT_NATURAL_HEIGHT,
  );
  const splitGroupWidth = 1280 * splitScreenScale + KEYBOARD_SPLIT_GAP + KEYBOARD_SPLIT_NATURAL_WIDTH * splitKeyboardScale;
  const splitScreenLeft = (viewport.width - splitGroupWidth) / 2;
  const splitKeyboardLeft = splitScreenLeft + 1280 * splitScreenScale + KEYBOARD_SPLIT_GAP;
  // Posição das tooltips que apontam para o teclado aberto: centralizadas
  // acima dele, com a seta para baixo.
  const tooltipAcimaDoTecladoStyle = {
    left: `${splitKeyboardLeft + (KEYBOARD_SPLIT_NATURAL_WIDTH * splitKeyboardScale) / 2}px`,
    top: `${viewport.height / 2 - (KEYBOARD_SPLIT_NATURAL_HEIGHT * splitKeyboardScale) / 2 - 12}px`,
    // Mesma escala da tela, para o texto ter o tamanho das demais tooltips.
    transform: `translate(-50%, -100%) scale(${splitScreenScale})`,
    transformOrigin: "bottom center",
  };
  const [showKeyboard, setShowKeyboard] = useState(false);
  const [showAberturaLogin, setShowAberturaLogin] = useState(false);
  const [showAberturaAutorizacao, setShowAberturaAutorizacao] = useState(false);
  const [showAberturaGerenteMatricula, setShowAberturaGerenteMatricula] = useState(false);
  const [showAberturaGerenteSenha, setShowAberturaGerenteSenha] = useState(false);
  const [aberturaMatricula, setAberturaMatricula] = useState("");
  const [aberturaSenha, setAberturaSenha] = useState("");
  const [showEntradaOperadorMatricula, setShowEntradaOperadorMatricula] = useState(false);
  const [showEntradaOperadorSenha, setShowEntradaOperadorSenha] = useState(false);
  const [showAberturaIdentificacao, setShowAberturaIdentificacao] = useState(false);
  const [operadorMatricula, setOperadorMatricula] = useState("");
  const [operadorSenha, setOperadorSenha] = useState("");
  const [aberturaEntraState, setAberturaEntraState] = useState<"disabled" | "active" | "pressed">("disabled");
  // Telas de demonstração (steps 15 a 17) do fluxo de Registro de Produtos:
  // não usadas por nenhum outro fluxo, para não colidir com os steps 0-14
  // já existentes.
  // Não há tela de boas-vindas: o treinamento começa direto na primeira
  // etapa de instruções, e a pré-visualização (antes de "Iniciar
  // Treinamento") já nasce nessa etapa para mostrar a mesma tela.
  const primeiraEtapa = isAberturaDeCaixa ? 0 : proximaEtapaAposBoasVindas;
  const [tutorialStep, setTutorialStep] = useState(primeiraEtapa);

  // Pacote SCORM: a tela de conclusão (passo 10) marca o tutorial como
  // concluído no LMS.
  useEffect(() => {
    if (tutorialStep === 10 && slug) registrarTutorialConcluido(slug);
  }, [tutorialStep, slug]);
  // Relatórios explora em sequência a Leitura do Operador (passos 115 a 119)
  // e a Leitura do Dia (passos 121 a 124), com a mesma estrutura deslocada
  // pela base de cada rodada: [P] Leitura X (+0, só na primeira rodada),
  // escolha [1]/[2] (+1), autorização do gerente (+2), processamento (+3) e
  // relatório impresso (+4).
  const leituraXBase = tutorialStep >= 120 ? 120 : 115;
  const tipoLeituraX: TipoLeituraX = leituraXBase === 115 ? "operador" : "dia";
  const isLeituraOperador = tipoLeituraX === "operador";
  const teclaLeituraX = isLeituraOperador ? "1" : "2";
  // Etapa relativa da Leitura X (0 a 4), ou -1 fora desse fluxo.
  const etapaLeituraX = isLeituraX && tutorialStep >= 115 && tutorialStep <= 124 ? tutorialStep - leituraXBase : -1;
  // Layout do teclado virtual (todos os fluxos): ao abrir o teclado, a tela
  // e o teclado ficam lado a lado (55/45), com o teclado entrando pela
  // direita; fechado, ele fica escondido à direita da viewport.
  const isKeyboardSplit = showKeyboard;
  const [isFirstAccess, setIsFirstAccess] = useState(true);
  const [cpf, setCpf] = useState("");
  // Número da OV (pedido) digitado no fluxo de Localizar Pedido do Delivery
  // (passo 39).
  const [ovNumero, setOvNumero] = useState("");
  // Código do convênio digitado no fluxo de Convênio (passo 42).
  const [convenioCodigo, setConvenioCodigo] = useState("");
  const [convenioCpf, setConvenioCpf] = useState("");
  const [receitaNumero, setReceitaNumero] = useState("");
  // Indica que o passo 2 está sendo revisitado após a tela "O cliente foi
  // identificado" (step 12), para exibir o exemplo de venda sem identificar
  // o cliente com uma tooltip e posicionamento diferentes da primeira visita.
  const [demoSemIdentificar, setDemoSemIdentificar] = useState(false);
  // Cliente Cadastrado e Não Cadastrado: true enquanto os modais da nota
  // fiscal (passos 11 e 13) pertencem à trajetória do CPF digitado no pinpad
  // — ao fim deles, a tela de cliente identificado é a do pinpad (147), e
  // não a do CPF digitado pelo operador (12).
  const [cpfViaPinpad, setCpfViaPinpad] = useState(false);
  const etapaClienteIdentificado = cpfViaPinpad ? 147 : 12;
  const [sku, setSku] = useState("");
  const [items, setItems] = useState<Array<{ sku: string; name: string; qty: number; price: number }>>([]);
  const [subtotal, setSubtotal] = useState(0);
  const [activeInput, setActiveInput] = useState<"cpf" | "sku" | null>(null);
  const [valorRetirada, setValorRetirada] = useState(0);
  const [motivoIndex, setMotivoIndex] = useState(0);
  // Fluxo de Formas de Pagamento: índice do método sendo demonstrado (0 =
  // Dinheiro, 1 = PIX, 2 = Débito, 3 = Crédito), valor sendo digitado no
  // teclado (em centavos) e os índices selecionados nas telas de categoria
  // promocional e parcelamento do Crédito.
  const [pagamentoEtapaIndex, setPagamentoEtapaIndex] = useState(0);
  const [valorPagamento, setValorPagamento] = useState(0);
  const [categoriaPromocionalIndex, setCategoriaPromocionalIndex] = useState(0);
  const [parcelaIndex, setParcelaIndex] = useState(0);
  // Fluxo de Envio e Impressão de Cupom: 0 = impressão do cupom (cliente
  // identificado), 1 = envio por e-mail (cliente identificado), 2 = venda
  // sem identificação, seguindo sem imprimir — as três situações guiadas
  // pelo tutorial a partir da tela de escolha do comprovante (passo 31). Só
  // a impressão passa pelo modal de confirmação (passo 32).
  const [cupomEtapaIndex, setCupomEtapaIndex] = useState(0);
  // Fluxo de Registro de Itens de Pedidos: indica se o Pedido #4521 já foi
  // marcado na tela "Selecione o Pedido" (passo 36), habilitando o [Entra]
  // para carregar seus itens no carrinho.
  const [pedidoSelecionado, setPedidoSelecionado] = useState(true);
  // Fluxo de Cancelamento Parcial: código digitado no campo "Cancelar
  // Produto" (passo 59) e motivo destacado na tela de motivos (passo 61).
  const [cancelamentoCodigo, setCancelamentoCodigo] = useState("");
  const [motivoCancelamentoIndex, setMotivoCancelamentoIndex] = useState(0);
  // Fluxo de Cancelamento Total: motivo destacado na tela de motivos (passo 66).
  const [motivoCancelamentoVendaIndex, setMotivoCancelamentoVendaIndex] = useState(0);
  // Fluxo de DDG: item destacado na lista (passo 71), motivo destacado
  // (passo 72) e novo preço digitado em centavos (passo 74).
  const [ddgItemIndex, setDdgItemIndex] = useState(0);
  const [ddgMotivoIndex, setDdgMotivoIndex] = useState(0);
  const [ddgValorCents, setDdgValorCents] = useState(0);
  // Fluxo de Estorno: valor (em centavos) e ID do comprovante digitados nas
  // etapas de PIX (passos 80 e 81) e de Crédito (passos 85 e 86).
  const [estornoValorCents, setEstornoValorCents] = useState(0);
  const [estornoId, setEstornoId] = useState("");
  // Número da autorização digitado no fluxo de PBM (passo 140).
  const [pbmAutorizacao, setPbmAutorizacao] = useState("");
  // Simulação do escaneamento (botão "Escanear Produtos" de todos os fluxos): passo
  // para o qual o fluxo segue quando a animação do leitor termina, ou null
  // quando não há escaneamento em andamento.
  const [escaneamentoDestino, setEscaneamentoDestino] = useState<number | null>(null);
  // Troca de Mercadoria: campo digitado na tela atual de identificação da
  // venda original (loja, data, PDV e nota — passos 93 a 96).
  const [trocaValor, setTrocaValor] = useState("");
  // Item destacado na lista da venda original (passos 97 e 99).
  const [trocaItemIndex, setTrocaItemIndex] = useState(0);
  // Reimpressão de Comprovantes: opção destacada nas listas (passos 104 e
  // 107) e campo digitado (data no passo 105 e nota no passo 108).
  const [reimpressaoIndex, setReimpressaoIndex] = useState(0);
  const [reimpressaoValor, setReimpressaoValor] = useState("");
  const cpfInputRef = useRef<HTMLInputElement>(null);
  const skuInputRef = useRef<HTMLInputElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioBlobUrl = useRef<string | null>(null);

  // Primeira tela do fluxo de treinamento — pode ser o banner de boas-vindas
  // genérico (demais fluxos, exibido sobre a tela de fundo independentemente
  // de qual tutorialStep ela representa — ex.: Envio e Impressão de Cupom
  // inicia direto no passo 31) ou a tela de login (Abertura de Caixa).
  const isPrimeiraEtapa = isAberturaDeCaixa
    ? showAberturaAutorizacao
    : tutorialStep === primeiraEtapa &&
      !showEntradaOperadorMatricula && !showEntradaOperadorSenha &&
      !showAberturaGerenteMatricula && !showAberturaGerenteSenha &&
      !(isClienteCadastrado && demoSemIdentificar) &&
      !(isEnvioImpressaoCupom && cupomEtapaIndex !== 0);
  const isPrimeiraTelaTreinamento = isTrainingMode && isPrimeiraEtapa;
  const audioArquivo = slug ? AUDIO_BOAS_VINDAS_POR_FLUXO[slug] : undefined;

  useEffect(() => {
    if (!audioArquivo) return;
    fetch(`${import.meta.env.BASE_URL}${audioArquivo}`)
      .then(r => (r.ok ? r.blob() : Promise.reject()))
      .then(blob => { audioBlobUrl.current = URL.createObjectURL(blob); })
      .catch(() => {});
    return () => {
      if (audioBlobUrl.current) {
        URL.revokeObjectURL(audioBlobUrl.current);
        audioBlobUrl.current = null;
      }
    };
  }, [audioArquivo]);

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
  };

  const exitTraining = () => {
    stopAudio();
    setShowKeyboard(false);
    setShowAberturaLogin(false);
    setShowAberturaAutorizacao(false);
    setShowAberturaGerenteMatricula(false);
    setShowAberturaGerenteSenha(false);
    setShowEntradaOperadorMatricula(false);
    setShowEntradaOperadorSenha(false);
    setShowAberturaIdentificacao(false);
    setOperadorMatricula("");
    setOperadorSenha("");
    setAberturaMatricula("");
    setAberturaSenha("");
    setAberturaEntraState("disabled");
    setTutorialStep(primeiraEtapa);
    setIsTrainingMode(false);
    setIsFirstAccess(true);
    setMotivoIndex(0);
    setCpf("");
    setSku("");
    setOvNumero("");
    setConvenioCodigo("");
    setConvenioCpf("");
    setReceitaNumero("");
    setActiveInput(null);
    setDemoSemIdentificar(false);
    setPagamentoEtapaIndex(0);
    setCupomEtapaIndex(0);
    setValorPagamento(0);
    setCategoriaPromocionalIndex(0);
    setParcelaIndex(0);
    setCancelamentoCodigo("");
    setMotivoCancelamentoIndex(0);
    setMotivoCancelamentoVendaIndex(0);
    setDdgItemIndex(0);
    setDdgMotivoIndex(0);
    setDdgValorCents(0);
    setEstornoValorCents(0);
    setEstornoId("");
    setPbmAutorizacao("");
    setEscaneamentoDestino(null);
    setTrocaValor("");
    setTrocaItemIndex(0);
    setReimpressaoIndex(0);
    setReimpressaoValor("");
  };

  const goToTraining = (slug: string) => {
    exitTraining();
    navigate(`/funcionalidade/${slug}`);
  };

  const playWelcomeAudio = () => {
    if (!audioArquivo) return;
    stopAudio();
    const src = audioBlobUrl.current ?? `${import.meta.env.BASE_URL}${audioArquivo}`;
    const audio = new Audio(src);
    audioRef.current = audio;
    audio.play().catch(() => {});
  };

  // Toca o áudio de boas-vindas sempre que a primeira tela do treinamento é
  // exibida — seja na entrada inicial, seja ao voltar para ela com o botão
  // "Anterior". Assim, cada fluxo controla seu próprio áudio (ou a ausência
  // dele, enquanto o arquivo não é entregue) sem depender de qual tela é a
  // primeira.
  useEffect(() => {
    if (isPrimeiraTelaTreinamento) {
      playWelcomeAudio();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPrimeiraTelaTreinamento]);

  // Simulação da Ação do Cliente no Encantômetro (passo 135): o cliente
  // marca 1 estrela, toca em Avaliar, seleciona dois motivos (um após o
  // outro), toca em Avaliar e chega à tela de agradecimento (passo 136).
  const [encantometroFase, setEncantometroFase] = useState<FaseEncantometro>("inicial");
  useEffect(() => {
    if (!isTrainingMode || !isEncantometro || tutorialStep !== 135) return;
    let cancelled = false;
    const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
    const sequencia: [number, FaseEncantometro][] = [
      [3500, "estrela"],
      [1400, "avaliar-estrela"],
      [600, "motivos"],
      [1800, "motivo-1"],
      [1300, "motivo-2"],
      [1400, "avaliar-motivos"],
    ];

    const run = async () => {
      setEncantometroFase("inicial");
      for (const [ms, fase] of sequencia) {
        await wait(ms);
        if (cancelled) return;
        setEncantometroFase(fase);
      }
      await wait(600);
      if (cancelled) return;
      setTutorialStep(136);
    };

    run();
    return () => {
      cancelled = true;
    };
  }, [isTrainingMode, isEncantometro, tutorialStep]);

  // Simulação da Ação do Gerente na tela de login da Abertura de Caixa:
  // digita a matrícula e libera o botão Entra, na mesma cadência usada em
  // SangriaFlow.tsx, encerrando com a transição para a simulação da senha.
  useEffect(() => {
    if (!showAberturaGerenteMatricula) return;
    let cancelled = false;
    const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

    const run = async () => {
      await wait(1200);
      if (cancelled) return;
      for (let i = 1; i <= MATRICULA_GERENTE.length; i++) {
        await wait(200);
        if (cancelled) return;
        setAberturaMatricula(MATRICULA_GERENTE.slice(0, i));
      }

      await wait(700);
      if (cancelled) return;
      setAberturaEntraState("active");

      await wait(1400);
      if (cancelled) return;
      setAberturaEntraState("pressed");

      await wait(600);
      if (cancelled) return;
      setShowAberturaGerenteMatricula(false);
      setAberturaMatricula("");
      setAberturaEntraState("disabled");
      setShowAberturaGerenteSenha(true);
    };

    run();
    return () => {
      cancelled = true;
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showAberturaGerenteMatricula]);

  // Simulação da Ação do Gerente digitando a Senha Gerencial (oculta), na
  // mesma cadência usada em SangriaFlow.tsx, encerrando com a transição
  // para o restante do fluxo (tela de boas-vindas).
  useEffect(() => {
    if (!showAberturaGerenteSenha) return;
    let cancelled = false;
    const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

    const run = async () => {
      await wait(1100);
      if (cancelled) return;
      for (let i = 1; i <= SENHA_GERENTE_DIGITOS; i++) {
        await wait(300);
        if (cancelled) return;
        setAberturaSenha("•".repeat(i));
      }

      await wait(700);
      if (cancelled) return;
      setAberturaEntraState("active");

      await wait(1400);
      if (cancelled) return;
      setAberturaEntraState("pressed");

      await wait(600);
      if (cancelled) return;
      setShowAberturaGerenteSenha(false);
      setAberturaSenha("");
      setAberturaEntraState("disabled");
      // No fluxo de Liberação de Medicamento Controlado Sem Receita, a
      // autorização do gerente libera o item diretamente — não há login de
      // operador para simular em seguida, como ocorre na Abertura de Caixa.
      if (isLiberacaoManual) {
        setTutorialStep(48);
      } else {
        setShowEntradaOperadorMatricula(true);
      }
    };

    run();
    return () => {
      cancelled = true;
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showAberturaGerenteSenha]);

  // Cliente Cadastrado e Não Cadastrado - passo 148 (após a apresentação do
  // passo 146): simula o cliente
  // digitando o CPF no pinpad — os dígitos aparecem um a um no campo de CPF
  // do PDV enquanto o operador aguarda; ao completar, seguem os modais da
  // nota fiscal (passos 11 e 13) e o cliente é identificado (passo 147).
  // Registro de Itens de Pedidos reaproveita a animação no passo 151 (após a
  // apresentação do passo 150) e, ao completar, segue para o passo 152.
  const digitandoCpfNoPinpad = (isClienteCadastrado && tutorialStep === 148) || (isRegistroDeItensDePedidos && tutorialStep === 151);
  useEffect(() => {
    if (!isTrainingMode || !digitandoCpfNoPinpad) return;
    let cancelled = false;
    const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
    const run = async () => {
      setCpf("");
      await wait(1800);
      for (let i = 1; i <= CPF_EXEMPLO.length; i++) {
        if (cancelled) return;
        setCpf(CPF_EXEMPLO.slice(0, i));
        await wait(i === 3 || i === 6 || i === 9 ? 650 : 380);
      }
      await wait(1200);
      if (cancelled) return;
      if (isRegistroDeItensDePedidos) {
        setTutorialStep(152);
        return;
      }
      setCpfViaPinpad(true);
      setTutorialStep(11);
    };
    run();
    return () => { cancelled = true; };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isTrainingMode, digitandoCpfNoPinpad]);

  // Direciona a digitação do teclado virtual para o campo de CPF assim que
  // o passo 2 do fluxo de Cliente Cadastrado e Não Cadastrado é exibido,
  // sem exigir que o operador clique manualmente no input primeiro.
  useEffect(() => {
    if ((isClienteCadastrado && tutorialStep === 2) || (isRegistroDeItensDePedidos && tutorialStep === 35)) {
      setActiveInput("cpf");
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isClienteCadastrado, isRegistroDeItensDePedidos, tutorialStep]);

  // Etapas em que o botão "Exibir Teclado" fica oculto — nenhuma delas
  // depende do teclado virtual para avançar, então ele nunca deveria
  // permanecer visível ali (nem mesmo se já estivesse aberto ao chegar
  // nessas telas, seja avançando ou voltando pelo botão "Anterior").
  const keyboardOcultoNestaEtapa =
    !showEntradaOperadorMatricula && !showEntradaOperadorSenha && (
      tutorialStep <= 1 || tutorialStep === 4 || tutorialStep === 8 || tutorialStep === 9 || tutorialStep === 10 ||
      (isClienteCadastrado && (tutorialStep === 12 || tutorialStep === 14 || tutorialStep === 146 || tutorialStep === 147 || tutorialStep === 148)) ||
      (isRegistroDeProdutos && (tutorialStep === 2 || tutorialStep === 15 || tutorialStep === 17 || tutorialStep === 19 || tutorialStep === 20)) ||
      (isFormasDePagamento && (tutorialStep === 24 || tutorialStep === 26 || tutorialStep === 27 || tutorialStep === 28)) ||
      (isEnvioImpressaoCupom && tutorialStep === 34) ||
      (isLocalizarPedidoDoDelivery && tutorialStep === 40) ||
      (isConvenio && (tutorialStep === 44 || tutorialStep === 45 || tutorialStep === 46 || tutorialStep === 144)) ||
      ((isLiberacaoComReceita || isLiberacaoManual) && (tutorialStep === 2 || tutorialStep === 48)) ||
      (isConsultaDePreco && [49, 51, 156].includes(tutorialStep)) ||
      (isCancelamentoParcial && [54, 56, 57, 58, 62].includes(tutorialStep)) ||
      (isCancelamentoTotal && (tutorialStep === 65 || tutorialStep === 67)) ||
      (isDdg && (tutorialStep === 70 || tutorialStep === 75)) ||
      (isEstorno && [77, 82, 83, 87, 88, 89].includes(tutorialStep)) ||
      (isTrocaDeMercadoria && [92, 98, 101].includes(tutorialStep)) ||
      (isReimpressaoDeComprovantes && [103, 109].includes(tutorialStep)) ||
      (isDetalheDaVenda && [111, 114].includes(tutorialStep)) ||
      etapaLeituraX >= 2 ||
      (isSaidaDoOperador && [127, 128].includes(tutorialStep)) ||
      (isEncantometro && [135, 136, 155].includes(tutorialStep)) ||
      (isRegistroDeItensDePedidos && [145, 150, 151, 152, 153, 154].includes(tutorialStep)) ||
      (isPbm && [141, 142, 143].includes(tutorialStep)) ||
      (isFechamentoDeCaixa && [131, 132, 134].includes(tutorialStep)) ||
      showAberturaGerenteMatricula || showAberturaGerenteSenha
    );

  // Garante que o teclado virtual feche automaticamente ao entrar em uma
  // etapa onde ele não deveria estar disponível, independentemente de como
  // a navegação ocorreu (avançando, voltando pelo "Anterior", ou por uma
  // tecla do próprio teclado como [Volta]).
  useEffect(() => {
    if (keyboardOcultoNestaEtapa) {
      setShowKeyboard(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [keyboardOcultoNestaEtapa]);

  // Valor esperado em cada campo de identificação da venda original na
  // Troca de Mercadoria.
  const valorEsperadoTroca = (step: number) =>
    step === 93 ? LOJA_TROCA_EXEMPLO : step === 94 ? DATA_TROCA_EXEMPLO : step === 95 ? PDV_TROCA_EXEMPLO : step === 96 ? NOTA_TROCA_EXEMPLO : null;

  // Estorno: as telas "Realizando o reembolso..." (passos 82 e 88) avançam
  // sozinhas para o resultado após alguns segundos.
  useEffect(() => {
    if (!isEstorno || (tutorialStep !== 82 && tutorialStep !== 88)) return;
    const timer = setTimeout(() => setTutorialStep(tutorialStep + 1), 2500);
    return () => clearTimeout(timer);
  }, [isEstorno, tutorialStep]);

  // Leitura X: a tela de processamento avança sozinha para o relatório
  // impresso após alguns segundos (a análise da memória fiscal recebe o
  // check aos 1,7s, ver LeituraXProcessandoScreen).
  useEffect(() => {
    if (etapaLeituraX !== 3) return;
    const timer = setTimeout(() => setTutorialStep(leituraXBase + 4), 3000);
    return () => clearTimeout(timer);
  }, [etapaLeituraX, leituraXBase]);

  const handleKeyPress = (key: string) => {
    // Cancelamento Parcial: [Entra] confirma o modal de autorização (passo
    // 53), o item filtrado (passo 60) e o motivo destacado (passo 61). No
    // passo 59 só o próximo dígito de "300" é aceito, e o teclado fecha
    // sozinho ao completar o código.
    if (isCancelamentoParcial) {
      const entra = key === "ENTRA" || key === "Enter";
      if (tutorialStep === 53 && entra) { setShowKeyboard(false); setTutorialStep(54); }
      else if (tutorialStep === 59 && key === CODIGO_CANCELAMENTO_EXEMPLO[cancelamentoCodigo.length]) {
        const novoCodigo = cancelamentoCodigo + key;
        setCancelamentoCodigo(novoCodigo);
        if (novoCodigo.length === CODIGO_CANCELAMENTO_EXEMPLO.length) { setShowKeyboard(false); setTutorialStep(60); }
      }
      else if (tutorialStep === 60 && entra) { setShowKeyboard(false); setTutorialStep(61); }
      else if (tutorialStep === 61 && entra) { setShowKeyboard(false); setTutorialStep(62); }
      return;
    }
    // DDG: [Entra] confirma o modal (passo 69), o item — só a Dipirona,
    // usada no restante do exemplo (passo 71) — e o motivo (passo 72); [3]
    // escolhe o Preço Final (passo 73); no passo 74 só o próximo dígito de
    // R$ 7,80 é aceito, e [Entra] confirma o valor completo.
    if (isDdg) {
      const entra = key === "ENTRA" || key === "Enter";
      if (tutorialStep === 69 && entra) { setShowKeyboard(false); setTutorialStep(70); }
      else if (tutorialStep === 71 && entra && ddgItemIndex === 0) { setShowKeyboard(false); setTutorialStep(72); }
      else if (tutorialStep === 72 && entra) { setShowKeyboard(false); setTutorialStep(73); }
      else if (tutorialStep === 73 && key === "3") { setShowKeyboard(false); setTutorialStep(74); }
      else if (tutorialStep === 74) {
        if (entra) {
          if (ddgValorCents === VALOR_DDG_EXEMPLO_CENTS) { setShowKeyboard(false); setTutorialStep(75); }
        } else if (key === String(VALOR_DDG_EXEMPLO_CENTS)[ddgValorCents === 0 ? 0 : String(ddgValorCents).length]) {
          setDdgValorCents(Number(String(ddgValorCents === 0 ? "" : ddgValorCents) + key));
        }
      }
      return;
    }
    // PBM: [1] escolhe o programa Epharma (passo 138); no CPF (passo 139) e
    // no número da autorização (passo 140) só o próximo dígito do exemplo é
    // aceito, e [Entra] confirma o campo completo.
    if (isPbm) {
      const entra = key === "ENTRA" || key === "Enter";
      if (tutorialStep === 138 && key === "1") { setShowKeyboard(false); setTutorialStep(139); }
      else if (tutorialStep === 139) {
        if (entra) {
          if (cpf.length === CPF_EXEMPLO.length) { setShowKeyboard(false); setTutorialStep(140); }
        } else if (key === CPF_EXEMPLO[cpf.length]) {
          setCpf(cpf + key);
        }
      }
      else if (tutorialStep === 140) {
        if (entra) {
          if (pbmAutorizacao === AUTORIZACAO_PBM_EXEMPLO) { setShowKeyboard(false); setTutorialStep(141); }
        } else if (key === AUTORIZACAO_PBM_EXEMPLO[pbmAutorizacao.length]) {
          setPbmAutorizacao(pbmAutorizacao + key);
        }
      }
      return;
    }
    // Estorno: [1] escolhe o estorno TEF (passo 78); nos passos de valor (80
    // e 85) e de ID (81 e 86) só o próximo dígito de R$ 8,50 / 111222333 é
    // aceito, e [Entra] confirma o campo completo.
    if (isEstorno) {
      const entra = key === "ENTRA" || key === "Enter";
      if (tutorialStep === 78 && key === "1") { setShowKeyboard(false); setTutorialStep(79); }
      else if (tutorialStep === 80 || tutorialStep === 85) {
        const digitos = String(VALOR_ESTORNO_EXEMPLO_CENTS);
        const digitados = estornoValorCents === 0 ? "" : String(estornoValorCents);
        if (entra) {
          if (estornoValorCents === VALOR_ESTORNO_EXEMPLO_CENTS) { setShowKeyboard(false); setTutorialStep(tutorialStep + 1); }
        } else if (key === digitos[digitados.length]) {
          setEstornoValorCents(Number(digitados + key));
        }
      }
      else if (tutorialStep === 81 || tutorialStep === 86) {
        if (entra) {
          if (estornoId === ID_ESTORNO_EXEMPLO) { setShowKeyboard(false); setTutorialStep(tutorialStep + 1); }
        } else if (key === ID_ESTORNO_EXEMPLO[estornoId.length]) {
          setEstornoId(estornoId + key);
        }
      }
      return;
    }
    // Reimpressão de Comprovantes: [Entra] confirma a função Reimprimir Cupom
    // Fiscal (passo 104), o extrato (passo 106) e a opção NR-NF (passo 107);
    // nos passos 105 e 108 só o próximo dígito da data / nota é aceito.
    if (isReimpressaoDeComprovantes) {
      const entra = key === "ENTRA" || key === "Enter";
      if (tutorialStep === 104 && entra && reimpressaoIndex === 2) { setShowKeyboard(false); setReimpressaoValor(""); setTutorialStep(105); }
      else if (tutorialStep === 106 && entra) { setShowKeyboard(false); setReimpressaoIndex(0); setTutorialStep(107); }
      else if (tutorialStep === 107 && entra && reimpressaoIndex === 1) { setShowKeyboard(false); setReimpressaoValor(""); setTutorialStep(108); }
      else if (tutorialStep === 105 || tutorialStep === 108) {
        const esperado = tutorialStep === 105 ? DATA_REIMPRESSAO_EXEMPLO : NOTA_REIMPRESSAO_EXEMPLO;
        if (entra) {
          if (reimpressaoValor === esperado) { setShowKeyboard(false); setReimpressaoValor(""); setTutorialStep(tutorialStep + 1); }
        } else if (key === esperado[reimpressaoValor.length]) {
          setReimpressaoValor(reimpressaoValor + key);
        }
      }
      return;
    }
    // Fechamento de Caixa: [Entra] confirma o modal do Fechamento Z (passo
    // 130) e o fechamento fiscal realizado (passo 133).
    if (isFechamentoDeCaixa) {
      const entra = key === "ENTRA" || key === "Enter";
      if (tutorialStep === 130 && entra) { setShowKeyboard(false); setTutorialStep(131); }
      else if (tutorialStep === 133 && entra) { setShowKeyboard(false); setTutorialStep(134); }
      return;
    }
    // Saída do Operador: [Entra] confirma o modal de saída (passo 126) e leva
    // à autorização do gerente.
    if (isSaidaDoOperador) {
      if (tutorialStep === 126 && (key === "ENTRA" || key === "Enter")) { setShowKeyboard(false); setTutorialStep(127); }
      return;
    }
    // Leitura X: [1] Leitura do Operador / [2] Leitura do Dia, conforme o
    // fluxo, leva à autorização do gerente.
    if (isLeituraX) {
      if (etapaLeituraX === 1 && key === teclaLeituraX) { setShowKeyboard(false); setTutorialStep(leituraXBase + 2); }
      return;
    }
    // Detalhe da Venda: [Entra] confirma a função Fita Detalhe (passo 112);
    // no passo 113 só o próximo dígito da data é aceito.
    if (isDetalheDaVenda) {
      const entra = key === "ENTRA" || key === "Enter";
      if (tutorialStep === 112 && entra && reimpressaoIndex === 1) { setShowKeyboard(false); setReimpressaoValor(""); setTutorialStep(113); }
      else if (tutorialStep === 113) {
        if (entra) {
          if (reimpressaoValor === DATA_REIMPRESSAO_EXEMPLO) { setShowKeyboard(false); setReimpressaoValor(""); setTutorialStep(114); }
        } else if (key === DATA_REIMPRESSAO_EXEMPLO[reimpressaoValor.length]) {
          setReimpressaoValor(reimpressaoValor + key);
        }
      }
      return;
    }
    // Troca de Mercadoria: nos passos 93 a 96 só o próximo dígito do dado da
    // venda original (loja, data, PDV e NSU) é aceito, e [Entra] confirma o
    // campo completo. Entre o PDV (95) e o NSU (96) fica a escolha de como
    // localizar a venda (passo 149).
    if (isTrocaDeMercadoria) {
      const entra = key === "ENTRA" || key === "Enter";
      // Passo 97: só a Dipirona (valor menor que a nova compra) segue para o
      // Vale Troca aplicado; passo 99: só o Paracetamol (valor maior), que
      // leva ao bloqueio; passo 100: [Entra] volta à venda sem a troca.
      if (tutorialStep === 97 && entra && trocaItemIndex === 0) { setShowKeyboard(false); setTutorialStep(98); return; }
      if (tutorialStep === 99 && entra && trocaItemIndex === 2) { setShowKeyboard(false); setTutorialStep(100); return; }
      if (tutorialStep === 100 && entra) { setShowKeyboard(false); setTutorialStep(101); return; }
      // Passo 149: a venda original é localizada pelo [1] NSU da venda.
      if (tutorialStep === 149) { if (key === "1") { setShowKeyboard(false); setTutorialStep(96); } return; }
      const esperado = valorEsperadoTroca(tutorialStep);
      if (esperado) {
        if (key === "ENTRA" || key === "Enter") {
          if (trocaValor === esperado) {
            setShowKeyboard(false);
            setTrocaValor("");
            if (tutorialStep === 96) setTrocaItemIndex(0);
            // Após o PDV (passo 95), escolhe-se como localizar a venda.
            setTutorialStep(tutorialStep === 95 ? 149 : tutorialStep + 1);
          }
        } else if (key === esperado[trocaValor.length]) {
          setTrocaValor(trocaValor + key);
        }
      }
      return;
    }
    // Cancelamento Total: [Entra] confirma o modal de autorização (passo 64)
    // e o motivo destacado (passo 66) — qualquer motivo é aceito.
    if (isCancelamentoTotal) {
      const entra = key === "ENTRA" || key === "Enter";
      if (tutorialStep === 64 && entra) { setShowKeyboard(false); setTutorialStep(65); }
      else if (tutorialStep === 66 && entra) { setShowKeyboard(false); setTutorialStep(67); }
      return;
    }
    // Identificar CPF/CNPJ na nota? — Entra: quer identificar (segue para a
    // pergunta de reaproveitar o CPF). Volta: não quer identificar (pula
    // direto para a tela padrão, sem modal).
    if (isClienteCadastrado && tutorialStep === 11) {
      if (key === "ENTRA" || key === "Enter") {
        setShowKeyboard(false);
        setTutorialStep(13);
      } else if (key === "VOLTA") {
        setShowKeyboard(false);
        setTutorialStep(etapaClienteIdentificado);
      }
      return;
    }
    // Usar o mesmo CPF/CNPJ da identificação? — Entra: confirma e segue
    // direto para a tela padrão. Volta: retorna à pergunta anterior.
    if (isClienteCadastrado && tutorialStep === 13) {
      if (key === "ENTRA" || key === "Enter") {
        setShowKeyboard(false);
        setTutorialStep(etapaClienteIdentificado);
      } else if (key === "VOLTA") {
        setShowKeyboard(false);
        setTutorialStep(11);
      }
      return;
    }
    // Revisita ao passo 2 (exemplo de venda sem identificar o cliente) —
    // tanto Volta quanto Entra seguem para a tela sem identificação, sem
    // exigir digitação de CPF.
    if (isClienteCadastrado && tutorialStep === 2 && demoSemIdentificar) {
      if (key === "ENTRA" || key === "Enter" || key === "VOLTA") {
        setShowKeyboard(false);
        setTutorialStep(14);
      }
      return;
    }
    if (isClienteCadastrado && tutorialStep === 2 && activeInput === "cpf") {
      if (key === "ENTRA" || key === "Enter") {
        if (cpf.length === CPF_EXEMPLO.length) {
          setShowKeyboard(false);
          setCpfViaPinpad(false);
          setTutorialStep(11);
        }
      } else if (key === "LIMPA") {
        setCpf("");
      } else if (key === "VOLTA") {
        setCpf(prev => prev.slice(0, -1));
      } else if (!isNaN(Number(key)) && key !== "00" && cpf.length < CPF_EXEMPLO.length && key === CPF_EXEMPLO[cpf.length]) {
        setCpf(prev => prev + key);
      }
      return;
    }
    // Informe do CPF do cliente (passo 35 do fluxo de Registro de Itens de
    // Pedidos) — mesmo mecanismo de digitação do fluxo de Cliente Cadastrado
    // e Não Cadastrado, mas ao concluir segue para a tela "Selecione o
    // Pedido" (passo 36) em vez da tela de cliente identificado.
    if (isRegistroDeItensDePedidos && tutorialStep === 35 && activeInput === "cpf") {
      if (key === "ENTRA" || key === "Enter") {
        if (cpf.length === CPF_EXEMPLO.length) {
          setShowKeyboard(false);
          setTutorialStep(36);
        }
      } else if (key === "LIMPA") {
        setCpf("");
      } else if (key === "VOLTA") {
        setCpf(prev => prev.slice(0, -1));
      } else if (!isNaN(Number(key)) && key !== "00" && cpf.length < CPF_EXEMPLO.length && key === CPF_EXEMPLO[cpf.length]) {
        setCpf(prev => prev + key);
      }
      return;
    }
    // Informe do número da OV (pedido) no fluxo de Localizar Pedido do
    // Delivery (passo 39) — mesmo mecanismo de digitação do CPF, mas ao
    // concluir o cliente já é identificado (CPF de exemplo fixo, reaproveita
    // o painel padrão) e o pedido é carregado (passo 40).
    if (isLocalizarPedidoDoDelivery && tutorialStep === 39) {
      if (key === "ENTRA" || key === "Enter") {
        if (ovNumero.length === OV_EXEMPLO.length) {
          setShowKeyboard(false);
          setCpf(CPF_EXEMPLO);
          setTutorialStep(40);
        }
      } else if (key === "LIMPA") {
        setOvNumero("");
      } else if (key === "VOLTA") {
        setOvNumero(prev => prev.slice(0, -1));
      } else if (!isNaN(Number(key)) && key !== "00" && ovNumero.length < OV_EXEMPLO.length && key === OV_EXEMPLO[ovNumero.length]) {
        setOvNumero(prev => prev + key);
      }
      return;
    }
    // Escolha entre "Cliente Exc. Drog. Pacheco" e "Outros Convênios" (passo
    // 41 do fluxo de Convênio) — só a opção 2 é demonstrada neste exemplo.
    if (isConvenio && tutorialStep === 41) {
      if (key === "2") {
        setShowKeyboard(false);
        setTutorialStep(42);
      }
      return;
    }
    // Código do convênio (passo 42) — mesmo mecanismo de digitação guiada
    // usado para OV/CPF; ao concluir, [Entra] confirma o convênio e segue
    // para a identificação do conveniado (passo 43).
    if (isConvenio && tutorialStep === 42) {
      if (key === "ENTRA" || key === "Enter") {
        if (convenioCodigo.length === CONVENIO_CODIGO_EXEMPLO.length) {
          setShowKeyboard(false);
          setTutorialStep(43);
        }
      } else if (key === "LIMPA") {
        setConvenioCodigo("");
      } else if (key === "VOLTA") {
        setConvenioCodigo(prev => prev.slice(0, -1));
      } else if (!isNaN(Number(key)) && key !== "00" && convenioCodigo.length < CONVENIO_CODIGO_EXEMPLO.length && key === CONVENIO_CODIGO_EXEMPLO[convenioCodigo.length]) {
        setConvenioCodigo(prev => prev + key);
      }
      return;
    }
    // CPF do conveniado (passo 43) — mesmo mecanismo de digitação do CPF em
    // outros fluxos, mas com estado próprio (convenioCpf) em vez de reaproveitar
    // `cpf`, que também está vinculado ao campo de busca de "Identificação do
    // Cliente" visível ao fundo — digitar aqui não deve atualizar aquele campo.
    if (isConvenio && tutorialStep === 43) {
      if (key === "ENTRA" || key === "Enter") {
        if (convenioCpf.length === CPF_EXEMPLO.length) {
          setShowKeyboard(false);
          setTutorialStep(44);
        }
      } else if (key === "LIMPA") {
        setConvenioCpf("");
      } else if (key === "VOLTA") {
        setConvenioCpf(prev => prev.slice(0, -1));
      } else if (!isNaN(Number(key)) && key !== "00" && convenioCpf.length < CPF_EXEMPLO.length && key === CPF_EXEMPLO[convenioCpf.length]) {
        setConvenioCpf(prev => prev + key);
      }
      return;
    }
    // Número da receita (passo 47 do fluxo de Liberação de Medicamento Controlado com Receita) — mesmo
    // mecanismo de digitação guiada usado no CPF/código do convênio.
    if (isLiberacaoComReceita && tutorialStep === 47) {
      if (key === "ENTRA" || key === "Enter") {
        if (receitaNumero.length === RECEITA_EXEMPLO.length) {
          setShowKeyboard(false);
          setTutorialStep(48);
        }
      } else if (key === "LIMPA") {
        setReceitaNumero("");
      } else if (key === "VOLTA") {
        setReceitaNumero(prev => prev.slice(0, -1));
      } else if (!isNaN(Number(key)) && key !== "00" && receitaNumero.length < RECEITA_EXEMPLO.length && key === RECEITA_EXEMPLO[receitaNumero.length]) {
        setReceitaNumero(prev => prev + key);
      }
      return;
    }
    // Medicamento sem receita (passo 47 do fluxo de Liberação de Medicamento
    // Controlado Sem Receita) — não há número a digitar; pressionar [Volta]
    // aciona a autorização do gerente (matrícula + senha, mesma simulação
    // reaproveitada do fluxo de Abertura de Caixa).
    if (isLiberacaoManual && tutorialStep === 47 && !showAberturaGerenteMatricula && !showAberturaGerenteSenha) {
      if (key === "VOLTA") {
        setShowAberturaGerenteMatricula(true);
      }
      return;
    }
    // Consulta de Preço (passo 50) — a consulta não altera a venda; pressionar
    // [Limpa] encerra a consulta e retorna a uma tela igual à inicial (passo
    // 2), agora já marcando o fluxo como concluído (passo 51).
    if (isConsultaDePreco && tutorialStep === 50) {
      if (key === "LIMPA") {
        setTutorialStep(51);
      }
      return;
    }
    // Seleção do pedido (passo 36): [K] marca o Pedido #4521 (único
    // detalhado na tela) e [Entra] carrega os itens no carrinho (passo 37).
    // [Volta] retorna à digitação do CPF.
    if (isRegistroDeItensDePedidos && tutorialStep === 36) {
      if (key === "ENTRA" || key === "Enter") {
        if (pedidoSelecionado) {
          setShowKeyboard(false);
          setTutorialStep(37);
        }
      } else if (key === "VOLTA") {
        setPedidoSelecionado(true);
        setCpf("");
        setTutorialStep(35);
      }
      return;
    }
    // Escolha do comprovante (passo 31 do fluxo de Envio e Impressão de
    // Cupom): só a tecla da demonstração atual avança — [1] Imprimir cupom
    // abre o modal de confirmação (passo 32); [2] Enviar por e-mail / Seguir
    // sem imprimir vai direto para "Obrigado" (passo 34).
    if (isEnvioImpressaoCupom && tutorialStep === 31) {
      if (key === "1" && cupomEtapaIndex === 0) {
        setShowKeyboard(false);
        setTutorialStep(32);
      } else if (key === "2" && cupomEtapaIndex !== 0) {
        setShowKeyboard(false);
        setTutorialStep(34);
      }
      return;
    }
    // Modal "Imprimir cupom fiscal" (passo 32): [Entra] confirma a impressão.
    if (isEnvioImpressaoCupom && tutorialStep === 32) {
      if (key === "ENTRA" || key === "Enter") {
        setShowKeyboard(false);
        setTutorialStep(34);
      }
      return;
    }
    if (showEntradaOperadorMatricula) {
      if (key === "ENTRA" || key === "Enter") {
        if (operadorMatricula.length === 6) {
          setShowKeyboard(false);
          setShowEntradaOperadorMatricula(false);
          setOperadorMatricula("");
          setShowEntradaOperadorSenha(true);
        }
      } else if (key === "LIMPA") {
        setOperadorMatricula("");
      } else if (key === "VOLTA") {
        setOperadorMatricula(prev => prev.slice(0, -1));
      } else if (key === "0") {
        setOperadorMatricula(prev => (prev.length < 6 ? prev + "0" : prev));
      }
      return;
    }
    if (showEntradaOperadorSenha) {
      if (key === "ENTRA" || key === "Enter") {
        if (operadorSenha.length === 6) {
          setShowKeyboard(false);
          setShowEntradaOperadorSenha(false);
          setOperadorSenha("");
          setShowAberturaIdentificacao(true);
        }
      } else if (key === "LIMPA") {
        setOperadorSenha("");
      } else if (key === "VOLTA") {
        setOperadorSenha(prev => prev.slice(0, -1));
      } else if (key === "0") {
        setOperadorSenha(prev => (prev.length < 6 ? prev + "•" : prev));
      }
      return;
    }
    if (tutorialStep === 7) {
      if (key === "ENTRA" || key === "Enter") {
        if (valorRetirada === valorAlvo) { setTutorialStep(8); setShowKeyboard(false); if (!isSuprimentoAdicional) setValorRetirada(0); }
      } else if (key === "LIMPA") {
        setValorRetirada(0);
      } else if (key === "VOLTA") {
        setValorRetirada(prev => Math.floor(prev / 10));
      } else if (!isNaN(Number(key)) || key === "00") {
        setValorRetirada(prev => Math.min(key === "00" ? prev * 100 : prev * 10 + Number(key), 99999999));
      }
      return;
    }
    // Valor do pagamento (passo 23 do fluxo de Formas de Pagamento): aceita
    // qualquer valor digitado, mas só libera o avanço quando o valor bater
    // com o alvo do método atual (R$ 50,00 para Dinheiro, R$ 46,54 para
    // PIX/Débito/Crédito, mesmo valor Total exibido na tela inicial).
    if (isFormasDePagamento && tutorialStep === 23) {
      const valorAlvo = pagamentoEtapaIndex === 0 ? 5000 : 4654;
      const digitosAtuaisPagamento = valorPagamento === 0 ? 0 : String(valorPagamento).length;
      const digitosAlvoPagamentoLen = String(valorAlvo).length;
      if (key === "ENTRA" || key === "Enter") {
        if (valorPagamento === valorAlvo) {
          setShowKeyboard(false);
          if (pagamentoEtapaIndex === 0) setTutorialStep(24);
          else if (pagamentoEtapaIndex === 1) setTutorialStep(27);
          else if (pagamentoEtapaIndex === 2) setTutorialStep(28);
          else setTutorialStep(29);
        }
      } else if (key === "LIMPA") {
        setValorPagamento(0);
      } else if (key === "VOLTA") {
        setValorPagamento(prev => Math.floor(prev / 10));
      } else if (key === "00") {
        if (digitosAtuaisPagamento + 2 <= digitosAlvoPagamentoLen) {
          setValorPagamento(prev => Math.min(prev * 100, 99999999));
        }
      } else if (!isNaN(Number(key))) {
        if (digitosAtuaisPagamento < digitosAlvoPagamentoLen) {
          setValorPagamento(prev => Math.min(prev * 10 + Number(key), 99999999));
        }
      }
      return;
    }
    // Categoria promocional (passo 29) e parcelamento (passo 30) do Crédito:
    // a navegação entre opções é feita pelas teclas V/K (ver handleVPress e
    // handleKPress), Entra apenas confirma a opção já destacada.
    if (isFormasDePagamento && tutorialStep === 29) {
      if (key === "ENTRA" || key === "Enter") setTutorialStep(30);
      return;
    }
    if (isFormasDePagamento && tutorialStep === 30) {
      if (key === "ENTRA" || key === "Enter") { setTutorialStep(28); setShowKeyboard(false); }
      return;
    }
    // Registro manual (passo 16 do fluxo de Registro de Produtos): só aceita
    // o próximo dígito correto de SKU_MANUAL_EXEMPLO, replicando o mesmo
    // guiamento usado no exemplo de CPF do fluxo de Cliente Cadastrado.
    if (isRegistroDeProdutos && tutorialStep === 16) {
      if (key === "ENTRA" || key === "Enter") {
        if (sku.length === SKU_MANUAL_EXEMPLO.length) {
          setShowKeyboard(false);
          setTutorialStep(17);
          setSku("");
        }
      } else if (key === "LIMPA") {
        setSku("");
      } else if (key === "VOLTA") {
        setSku(prev => prev.slice(0, -1));
      } else if (!isNaN(Number(key)) && key !== "00" && sku.length < SKU_MANUAL_EXEMPLO.length && key === SKU_MANUAL_EXEMPLO[sku.length]) {
        setSku(prev => prev + key);
      }
      return;
    }
    // Multiplicando produtos (passo 18 do fluxo de Registro de Produtos): só
    // aceita o dígito "3" (quantidade do exemplo); a confirmação acontece ao
    // pressionar a tecla Multiplica (ver onMultiplicaPress no VirtualKeyboard).
    if (isRegistroDeProdutos && tutorialStep === 18) {
      if (key === "LIMPA") {
        setSku("");
      } else if (key === "VOLTA") {
        setSku(prev => prev.slice(0, -1));
      } else if (!isNaN(Number(key)) && key !== "00" && sku.length === 0 && key === "3") {
        setSku(prev => prev + key);
      }
      return;
    }
    if (activeInput === "cpf") {
      if (key === "ENTRA" || key === "Enter") {
        skuInputRef.current?.focus();
        setActiveInput("sku");
      } else if (key === "LIMPA") {
        setCpf("");
      } else if (key === "VOLTA") {
        setCpf(prev => prev.slice(0, -1));
      } else if (!isNaN(Number(key)) || key === "00") {
        setCpf(prev => prev + key);
      }
    } else if (activeInput === "sku") {
      if (key === "ENTRA" || key === "Enter") {
        handleAddProduct();
      } else if (key === "LIMPA") {
        setSku("");
      } else if (key === "VOLTA") {
        setSku(prev => prev.slice(0, -1));
      } else if (!isNaN(Number(key)) || key === "00") {
        setSku(prev => prev + key);
      }
    }
  };

  const handleAddProduct = (e?: React.KeyboardEvent<HTMLInputElement>) => {
    if (e && e.key !== "Enter") return;

    if (sku.trim()) {
      const mockProducts: Record<string, { name: string; price: number }> = {
        "7891234567890": { name: "Café Pilão 500g", price: 15.90 },
        "7898765432109": { name: "Arroz Tio João 1kg", price: 8.50 },
        "7896543210987": { name: "Feijão Camil 1kg", price: 9.30 },
        "7891111222333": { name: "Açúcar União 1kg", price: 4.20 },
        "7894444555666": { name: "Óleo Liza 900ml", price: 7.80 },
      };

      const product = mockProducts[sku] || { name: `Produto ${sku}`, price: 10.00 };

      const existingItem = items.find(item => item.sku === sku);
      if (existingItem) {
        const updatedItems = items.map(item =>
          item.sku === sku ? { ...item, qty: item.qty + 1 } : item
        );
        setItems(updatedItems);
        setSubtotal(updatedItems.reduce((sum, item) => sum + item.price * item.qty, 0));
      } else {
        const newItems = [...items, { sku, name: product.name, qty: 1, price: product.price }];
        setItems(newItems);
        setSubtotal(newItems.reduce((sum, item) => sum + item.price * item.qty, 0));
      }

      setSku("");
    }
  };

  // Navegação dos motivos da sangria (step 6) pelas teclas V (↑) e K (↓)
  // do teclado virtual do PDV.
  const handleVPress = useCallback(() => {
    if (isCancelamentoParcial && tutorialStep === 55) { setShowKeyboard(false); setTutorialStep(56); return; }
    if (isCancelamentoParcial && tutorialStep === 61) { setMotivoCancelamentoIndex((i) => Math.max(0, i - 1)); return; }
    if (isCancelamentoTotal && tutorialStep === 66) { setMotivoCancelamentoVendaIndex((i) => Math.max(0, i - 1)); return; }
    if (isDdg && tutorialStep === 71) { setDdgItemIndex((i) => Math.max(0, i - 1)); return; }
    if (isTrocaDeMercadoria && (tutorialStep === 97 || tutorialStep === 99)) { setTrocaItemIndex((i) => Math.max(0, i - 1)); return; }
    if (isReimpressaoDeComprovantes && (tutorialStep === 104 || tutorialStep === 107)) { setReimpressaoIndex((i) => Math.max(0, i - 1)); return; }
    if (isDetalheDaVenda && tutorialStep === 112) { setReimpressaoIndex((i) => Math.max(0, i - 1)); return; }
    if (isDdg && tutorialStep === 72) { setDdgMotivoIndex((i) => Math.max(0, i - 1)); return; }
    if (isFormasDePagamento && tutorialStep === 29) { setCategoriaPromocionalIndex((i) => Math.max(0, i - 1)); return; }
    if (isFormasDePagamento && tutorialStep === 30) { setParcelaIndex((i) => Math.max(0, i - 1)); return; }
    setMotivoIndex((i) => Math.max(0, i - 1));
  }, [isFormasDePagamento, isCancelamentoParcial, isCancelamentoTotal, isDdg, isTrocaDeMercadoria, isReimpressaoDeComprovantes, isDetalheDaVenda, tutorialStep]);
  const handleKPress = useCallback(() => {
    if (isCancelamentoParcial && tutorialStep === 55) { setShowKeyboard(false); setTutorialStep(56); return; }
    if (isCancelamentoParcial && tutorialStep === 61) { setMotivoCancelamentoIndex((i) => Math.min(MOTIVOS_CANCELAMENTO.length - 1, i + 1)); return; }
    if (isCancelamentoTotal && tutorialStep === 66) { setMotivoCancelamentoVendaIndex((i) => Math.min(MOTIVOS_CANCELAMENTO_VENDA.length - 1, i + 1)); return; }
    if (isDdg && tutorialStep === 71) { setDdgItemIndex((i) => Math.min(ITENS_CANCELAMENTO_PARCIAL.length - 1, i + 1)); return; }
    if (isTrocaDeMercadoria && (tutorialStep === 97 || tutorialStep === 99)) { setTrocaItemIndex((i) => Math.min(ITENS_VENDA_ORIGINAL.length - 1, i + 1)); return; }
    if (isReimpressaoDeComprovantes && (tutorialStep === 104 || tutorialStep === 107)) { setReimpressaoIndex((i) => Math.min((tutorialStep === 104 ? FUNCOES_FITA_DETALHE : OPCOES_REIMPRESSAO).length - 1, i + 1)); return; }
    if (isDetalheDaVenda && tutorialStep === 112) { setReimpressaoIndex((i) => Math.min(FUNCOES_FITA_DETALHE.length - 1, i + 1)); return; }
    if (isDdg && tutorialStep === 72) { setDdgMotivoIndex((i) => Math.min(MOTIVOS_DDG.length - 1, i + 1)); return; }
    if (isRegistroDeItensDePedidos && tutorialStep === 36) { setPedidoSelecionado(true); return; }
    if (isFormasDePagamento && tutorialStep === 29) { setCategoriaPromocionalIndex((i) => Math.min(CATEGORIAS_PROMOCIONAIS.length - 1, i + 1)); return; }
    if (isFormasDePagamento && tutorialStep === 30) { setParcelaIndex((i) => Math.min(OPCOES_PARCELAS.length - 1, i + 1)); return; }
    setMotivoIndex((i) => Math.min(MOTIVOS_SANGRIA.length - 1, i + 1));
  }, [isFormasDePagamento, isRegistroDeItensDePedidos, isCancelamentoParcial, isCancelamentoTotal, isDdg, isTrocaDeMercadoria, isReimpressaoDeComprovantes, isDetalheDaVenda, tutorialStep]);

  // Atalhos de teclado físico (todos os fluxos): cada tecla física aciona a
  // tecla virtual correspondente simulando o clique nela, então o atalho faz
  // exatamente o mesmo que o clique, em qualquer fluxo e passo. Ficam ativos
  // sempre que o teclado virtual pode ser usado (botão Exibir Teclado
  // disponível ou teclado aberto), mesmo antes de abri-lo. Mapeamento:
  // letras = tecla com a mesma letra impressa (V Sangria, R Convênio...),
  // dígitos = teclas numéricas, setas ↑/↓ = V/K (navegação em listas),
  // [Enter] = Entra, [Esc] = Volta, [Backspace] = Limpa, [F8] = Sub Total,
  // [*] = Multiplica e [Espaço] = Suprimento Dinheiro. Anula e 00 não têm
  // atalho.
  const tecladoVirtualRef = useRef<HTMLDivElement>(null);
  const tecladoDisponivel = isTrainingMode && (showKeyboard || !keyboardOcultoNestaEtapa);
  useEffect(() => {
    if (!tecladoDisponivel) return;
    const handleShortcut = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const origem = e.target as HTMLElement | null;
      if (origem && (origem.tagName === "INPUT" || origem.tagName === "TEXTAREA")) return;
      const teclado = tecladoVirtualRef.current;
      if (!teclado) return;
      const k = e.key;
      const rotulo = /^[0-9]$/.test(k) ? k
        : k === "Enter" ? "ENTRA"
        : k === "Escape" ? "VOLTA"
        : k === "Backspace" ? "LIMPA"
        : k === "F8" ? "SUB TOTAL"
        : k === "*" ? "MULTIPLICA"
        // A tecla Suprimento Dinheiro tem o nome em duas linhas; o clique na
        // primeira ("SUPRIMENTO") sobe para a tecla.
        : k === " " ? "SUPRIMENTO"
        : null;
      const letra = /^[a-zA-Z]$/.test(k) ? k.toUpperCase() : k === "ArrowUp" ? "V" : k === "ArrowDown" ? "K" : null;
      const textos = Array.from(teclado.querySelectorAll("p"));
      let elemento: HTMLElement | undefined;
      if (rotulo) {
        elemento = textos.find((t) => t.textContent?.trim() === rotulo);
      } else if (letra) {
        // Encontra a tecla pela letra impressa e clica no nome dela (o
        // último texto da tecla), como num clique real.
        const tecla = textos.find((t) => t.textContent?.trim() === letra)?.closest<HTMLElement>("[class*='w-[142px]']");
        elemento = tecla ? Array.from(tecla.querySelectorAll("p")).pop() : undefined;
      }
      if (!elemento) return;
      e.preventDefault();
      elemento.click();
      // Evita que o foco fique preso no botão Exibir Teclado (anel de foco
      // reaparecendo na próxima tela).
      (document.activeElement as HTMLElement | null)?.blur();
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, [tecladoDisponivel]);

  // Setas ← / → (todos os fluxos): acionam os botões Anterior / Próximo do tutorial
  // (e o Fechar Gaveta, que faz o papel de Próximo) quando estiverem disponíveis. (O Esc é reservado à tecla [Volta].) O clique é feito no próprio botão, então a
  // regra de disponibilidade é a mesma da tela: botão fora do DOM (navegação
  // oculta no layout dividido) ou com pointer-events desativado (oculto com
  // opacity-0 pointer-events-none, nele ou em um ancestral) não é acionado.
  useEffect(() => {
    if (!isTrainingMode) return;
    const handleArrows = (e: KeyboardEvent) => {
      const nav = e.key === "ArrowLeft" ? "anterior" : e.key === "ArrowRight" ? "proximo" : null;
      if (!nav) return;
      // Mais de um botão pode ter o mesmo papel (ex.: Fechar Gaveta e o
      // Próximo oculto); aciona o primeiro que estiver disponível.
      const button = Array.from(document.querySelectorAll<HTMLButtonElement>(`[data-tutorial-nav="${nav}"]`))
        .find((b) => !b.disabled && getComputedStyle(b).pointerEvents !== "none");
      if (!button) return;
      e.preventDefault();
      button.click();
      button.blur();
    };
    window.addEventListener("keydown", handleArrows);
    return () => window.removeEventListener("keydown", handleArrows);
  }, [isTrainingMode]);

  // Esc fecha o tutorial apenas na tela de conclusão (passo 10); nas demais
  // etapas ele continua reservado à tecla [Volta].
  useEffect(() => {
    if (!isTrainingMode || tutorialStep !== 10) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.preventDefault();
      exitTraining();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isTrainingMode, tutorialStep]);

  // Próximo dígito do CPF de exemplo a ser destacado no teclado virtual
  // (passo 2 do fluxo de Cliente Cadastrado e Não Cadastrado).
  const proximoDigitoCpf =
    (isClienteCadastrado && tutorialStep === 2 && !demoSemIdentificar && cpf.length < CPF_EXEMPLO.length) ||
    (isRegistroDeItensDePedidos && tutorialStep === 35 && cpf.length < CPF_EXEMPLO.length)
      ? CPF_EXEMPLO[cpf.length]
      : null;

  // Próximo dígito do CPF de exemplo no fluxo de Convênio (passo 43) — estado
  // próprio (convenioCpf), não reaproveita `cpf` para não refletir no campo
  // de busca de "Identificação do Cliente" visível ao fundo.
  const proximoDigitoConvenioCpf =
    isConvenio && tutorialStep === 43 && convenioCpf.length < CPF_EXEMPLO.length
      ? CPF_EXEMPLO[convenioCpf.length]
      : null;

  // Próximo dígito da receita de exemplo a ser destacado no teclado virtual
  // (passo 47 do fluxo de Liberação de Medicamento Controlado com Receita).
  const proximoDigitoReceita =
    isLiberacaoComReceita && tutorialStep === 47 && receitaNumero.length < RECEITA_EXEMPLO.length
      ? RECEITA_EXEMPLO[receitaNumero.length]
      : null;

  // Próximo dígito do código de barras de exemplo a ser destacado no teclado
  // virtual (passo 16 - registro manual - do fluxo de Registro de Produtos).
  const proximoDigitoSkuManual =
    isRegistroDeProdutos && tutorialStep === 16 && sku.length < SKU_MANUAL_EXEMPLO.length
      ? SKU_MANUAL_EXEMPLO[sku.length]
      : null;

  // Próximo dígito do número da OV de exemplo a ser destacado no teclado
  // virtual (passo 39 do fluxo de Localizar Pedido do Delivery).
  const proximoDigitoOv =
    isLocalizarPedidoDoDelivery && tutorialStep === 39 && ovNumero.length < OV_EXEMPLO.length
      ? OV_EXEMPLO[ovNumero.length]
      : null;

  // Próximo dígito do novo preço da Dipirona (R$ 7,80) a ser destacado no
  // teclado virtual (passo 74 do fluxo de DDG).
  const digitosDdg = String(VALOR_DDG_EXEMPLO_CENTS);
  const digitadosDdg = ddgValorCents === 0 ? 0 : String(ddgValorCents).length;
  const proximoDigitoDdg = isDdg && tutorialStep === 74 && digitadosDdg < digitosDdg.length ? digitosDdg[digitadosDdg] : null;

  // Próximo dígito da data (passo 105) ou da nota (passo 108) da
  // Reimpressão de Comprovantes, ou da data do Detalhe da Venda (passo 113),
  // a ser destacado no teclado virtual.
  const esperadoReimpressao = isReimpressaoDeComprovantes ? (tutorialStep === 105 ? DATA_REIMPRESSAO_EXEMPLO : tutorialStep === 108 ? NOTA_REIMPRESSAO_EXEMPLO : null) : isDetalheDaVenda && tutorialStep === 113 ? DATA_REIMPRESSAO_EXEMPLO : null;
  const proximoDigitoReimpressao = esperadoReimpressao && reimpressaoValor.length < esperadoReimpressao.length ? esperadoReimpressao[reimpressaoValor.length] : null;

  // Próximo dígito do campo atual da Troca de Mercadoria a ser destacado no
  // teclado virtual.
  const esperadoTroca = isTrocaDeMercadoria ? valorEsperadoTroca(tutorialStep) : null;
  const proximoDigitoTroca = esperadoTroca && trocaValor.length < esperadoTroca.length ? esperadoTroca[trocaValor.length] : null;

  // Próximo dígito do valor (R$ 8,50) ou do ID (111222333) a ser destacado
  // no teclado virtual nas etapas de digitação do Estorno.
  const digitosValorEstorno = String(VALOR_ESTORNO_EXEMPLO_CENTS);
  const digitadosValorEstorno = estornoValorCents === 0 ? 0 : String(estornoValorCents).length;
  const proximoDigitoEstorno =
    isEstorno && (tutorialStep === 80 || tutorialStep === 85) && digitadosValorEstorno < digitosValorEstorno.length
      ? digitosValorEstorno[digitadosValorEstorno]
      : isEstorno && (tutorialStep === 81 || tutorialStep === 86) && estornoId.length < ID_ESTORNO_EXEMPLO.length
      ? ID_ESTORNO_EXEMPLO[estornoId.length]
      : null;

  // Próximo dígito do CPF (passo 139) ou do número da autorização (passo
  // 140) a ser destacado no teclado virtual no fluxo de PBM.
  const proximoDigitoPbm =
    isPbm && tutorialStep === 139 && cpf.length < CPF_EXEMPLO.length
      ? CPF_EXEMPLO[cpf.length]
      : isPbm && tutorialStep === 140 && pbmAutorizacao.length < AUTORIZACAO_PBM_EXEMPLO.length
      ? AUTORIZACAO_PBM_EXEMPLO[pbmAutorizacao.length]
      : null;

  // Próximo dígito do código "300" a ser destacado no teclado virtual
  // (passo 59 do fluxo de Cancelamento Parcial).
  const proximoDigitoCancelamento =
    isCancelamentoParcial && tutorialStep === 59 && cancelamentoCodigo.length < CODIGO_CANCELAMENTO_EXEMPLO.length
      ? CODIGO_CANCELAMENTO_EXEMPLO[cancelamentoCodigo.length]
      : null;

  // Próximo dígito do código do convênio de exemplo a ser destacado no
  // teclado virtual (passo 42 do fluxo de Convênio).
  const proximoDigitoConvenio =
    isConvenio && tutorialStep === 42 && convenioCodigo.length < CONVENIO_CODIGO_EXEMPLO.length
      ? CONVENIO_CODIGO_EXEMPLO[convenioCodigo.length]
      : null;

  // Fluxo de Formas de Pagamento: método sendo demonstrado no momento e o
  // valor (em centavos) que deve ser digitado no passo 23 para aquele
  // método — R$ 50,00 recebidos em Dinheiro, ou o Total exato da compra
  // (R$ 46,54) para PIX, Débito e Crédito.
  const METODOS_PAGAMENTO: MetodoPagamento[] = ["dinheiro", "pix", "debito", "credito"];
  const metodoPagamentoAtual = METODOS_PAGAMENTO[pagamentoEtapaIndex];
  const METODO_LABEL_RESUMO: Record<MetodoPagamento, string> = { dinheiro: "Dinheiro", pix: "PIX", debito: "Débito", credito: "Crédito" };
  const valorAlvoPagamento = pagamentoEtapaIndex === 0 ? 5000 : 4654;
  // Próximo dígito do valor de pagamento a ser destacado no teclado virtual
  // (passo 23): calculado a partir da posição do próximo dígito no valor
  // alvo (ex.: R$ 50,00 → dígitos "5","0","0","0"), não apenas do primeiro,
  // já que os métodos além do Dinheiro (R$ 46,54) têm dígitos não repetidos.
  const digitosAlvoPagamento = String(valorAlvoPagamento);
  const digitosDigitadosPagamento = valorPagamento === 0 ? 0 : String(valorPagamento).length;
  const proximoDigitoPagamento =
    isFormasDePagamento && tutorialStep === 23 && digitosDigitadosPagamento < digitosAlvoPagamento.length
      ? digitosAlvoPagamento[digitosDigitadosPagamento]
      : null;

  // Telas de demonstração do fluxo de Registro de Produtos que reaproveitam
  // o card do item "Dipirona 500 mg" já escaneado (steps 15 a 17), e telas
  // do fluxo de Formas de Pagamento que reaproveitam o carrinho completo de
  // 3 itens (já a partir da tela inicial/pré-visualização — step 0 — e nos
  // steps 21 e 22, antes da seleção da forma de pagamento), evitando exibir
  // a tela inicial do sistema com o carrinho vazio.
  const mostrarCardDipirona =
    (isRegistroDeProdutos && tutorialStep >= 15 && tutorialStep <= 20) ||
    (isFormasDePagamento && (tutorialStep === 0 || tutorialStep === 21 || tutorialStep === 22 || tutorialStep === 25)) ||
    (isEnvioImpressaoCupom && (tutorialStep === 0 || tutorialStep === 31 || tutorialStep === 32)) ||
    (isRegistroDeItensDePedidos && (tutorialStep === 37 || tutorialStep === 145)) ||
    (isLocalizarPedidoDoDelivery && tutorialStep === 40) ||
    (isConvenio && tutorialStep === 46) ||
    ((isLiberacaoComReceita || isLiberacaoManual) && tutorialStep === 48) ||
    (isConsultaDePreco && (tutorialStep === 0 || tutorialStep === 2 || tutorialStep === 51)) ||
    (isPbm && tutorialStep === 143);
  const quantidadeCardsDipirona =
    (isFormasDePagamento && (tutorialStep === 0 || tutorialStep === 21 || tutorialStep === 22 || tutorialStep === 25)) || (isEnvioImpressaoCupom && (tutorialStep === 0 || tutorialStep === 31 || tutorialStep === 32))
      ? 3
      : isRegistroDeItensDePedidos && (tutorialStep === 37 || tutorialStep === 145) ? 3
      : isLocalizarPedidoDoDelivery && tutorialStep === 40 ? 1
      : isConvenio && tutorialStep === 46 ? 4
      : (isLiberacaoComReceita || isLiberacaoManual) && tutorialStep === 48 ? 1
      : isConsultaDePreco && (tutorialStep === 0 || tutorialStep === 2 || tutorialStep === 51) ? 1
      : isPbm && tutorialStep === 143 ? 1
      : tutorialStep === 20 ? 3 : tutorialStep === 17 || tutorialStep === 18 || tutorialStep === 19 ? 2 : 1;
  // Formata um número no padrão brasileiro (vírgula como separador decimal).
  const formatarValorBR = (valor: number) => valor.toFixed(2).replace(".", ",");
  const itensDemoRegistroDeProdutos = [
    { nome: "Dipirona 500 mg", ref: "30039069", cod: "646156", quantidade: 1, precoUnit: 8.5, descontoPct: "-10%", desconto: 0.85, precoFinal: 7.65 },
    { nome: "Nimesulida 50 mg", ref: "40051267", cod: "719284", quantidade: 1, precoUnit: 30.46, descontoPct: "-51%", desconto: 15.54, precoFinal: 14.92 },
    { nome: "Paracetamol 750 mg", ref: "50062348", cod: "832671", quantidade: 3, precoUnit: 16.65, descontoPct: "-52%", desconto: 8.65, precoFinal: 23.97 },
  ];
  // Itens carregados automaticamente do Pedido #4521 (passo 37 do fluxo de
  // Registro de Itens de Pedidos) — os mesmos 3 itens exibidos na prévia da
  // tela "Selecione o Pedido" (passo 36), sem leitura ou digitação de
  // código de barras.
  const itensDemoRegistroDeItensDePedidos = [
    { nome: "Dipirona Monoidratada 500mg", ref: "646156", cod: "646156", quantidade: 1, precoUnit: 12.9, descontoPct: "-0%", desconto: 0, precoFinal: 12.9 },
    { nome: "Amoxilina 500mg Capsulas - 21 un", ref: "882341", cod: "882341", quantidade: 2, precoUnit: 45.3, descontoPct: "-10%", desconto: 9.06, precoFinal: 81.54 },
    { nome: "Ibuprofeno 600mg - 20 comprimidos", ref: "112093", cod: "112093", quantidade: 1, precoUnit: 39.0, descontoPct: "-6%", desconto: 2.34, precoFinal: 36.66 },
  ];
  // Item do pedido carregado automaticamente ao localizar o OV (passo 40 do
  // fluxo de Localizar Pedido do Delivery), exatamente como no node
  // 3978:57290 do Figma. Também usado no fluxo de Consulta de Preço.
  // Dipirona x2: o desconto e o Preço Final já são das duas unidades
  // (17,00 − 1,70 = 15,30).
  const itensDemoLocalizarPedidoDoDelivery = [
    { nome: "Dipirona 500mg", ref: "30039069", cod: "646156", quantidade: 2, precoUnit: 8.5, descontoPct: "-10%", desconto: 1.7, precoFinal: 15.3 },
  ];
  // Itens carregados automaticamente após a identificação do conveniado
  // (passo 46 do fluxo de Convênio), exatamente como no node 2210:30571 do
  // Figma.
  const itensDemoConvenio = [
    { nome: "Dipirona 500mg", ref: "30039069", cod: "646156", quantidade: 2, precoUnit: 8.5, descontoPct: "-10%", desconto: 1.7, precoFinal: 15.3 },
    { nome: "Soro Fisiológico 500ml", ref: "30039069", cod: "646156", quantidade: 1, precoUnit: 8.5, descontoPct: "-0%", desconto: 0, precoFinal: 8.5 },
    { nome: "Paracetamol 750mg", ref: "30039069", cod: "646156", quantidade: 1, precoUnit: 9.9, descontoPct: "-20%", desconto: 1.98, precoFinal: 7.92 },
    { nome: "Sinvastat 20 30cp", ref: "30039069", cod: "646156", quantidade: 1, precoUnit: 10.0, descontoPct: "-0%", desconto: 0, precoFinal: 10.0 },
  ];
  // Item liberado após a autenticação da receita (passo 48 do fluxo de
  // Liberação de Medicamento Controlado com Receita), exatamente como no node 7071:40011 do Figma.
  const itensDemoLiberacaoComReceita = [
    { nome: "Clonazepam 2mg", ref: "30039069", cod: "646156", quantidade: 1, precoUnit: 9.04, descontoPct: "-10%", desconto: 0.9, precoFinal: 8.13 },
  ];
  // Item escaneado após a validação do PBM (passo 143), com o desconto do
  // programa (node 5181:68416). O Figma repete o Preço Final sem desconto e
  // quantidade 2; aqui os valores foram ajustados para fechar a conta.
  const itensDemoPbm = [
    { nome: "Dipirona 500mg", ref: "30039069", cod: "646156", quantidade: 1, precoUnit: 8.5, descontoPct: "-10%", desconto: 0.85, precoFinal: 7.65, etiqueta: "PBM" },
  ];
  const itensParaCardGenerico: { nome: string; ref: string; cod: string; quantidade: number; precoUnit: number; descontoPct: string; desconto: number; precoFinal: number; etiqueta?: string }[] = isPbm
    ? itensDemoPbm
    : isRegistroDeItensDePedidos
    ? itensDemoRegistroDeItensDePedidos
    : isLocalizarPedidoDoDelivery
    ? itensDemoLocalizarPedidoDoDelivery
    : isConvenio
    ? itensDemoConvenio
    : isLiberacaoComReceita || isLiberacaoManual
    ? itensDemoLiberacaoComReceita
    : isConsultaDePreco
    ? itensDemoLocalizarPedidoDoDelivery
    : itensDemoRegistroDeProdutos;
  const itensVisiveisRegistroDeProdutos = mostrarCardDipirona
    ? itensParaCardGenerico.slice(0, quantidadeCardsDipirona)
    : [];
  const totalRegistroDeProdutos = itensVisiveisRegistroDeProdutos.reduce((soma, item) => soma + item.precoFinal, 0);
  const economizouRegistroDeProdutos = itensVisiveisRegistroDeProdutos.reduce((soma, item) => soma + item.desconto, 0);
  // Subtotal informado individualmente por tela do fluxo de Registro de
  // Produtos; enquanto uma tela não tiver valor definido aqui, usa o Total
  // como aproximação temporária.
  const subtotalPorStepRegistroDeProdutos: Record<number, number> = {
    15: 8.5,
    17: 38.96,
    18: 38.96,
    19: 38.96,
    20: 88.91,
    0: 88.91,
    21: 88.91,
    22: 88.91,
    25: 88.91,
    31: 88.91,
    37: 142.5,
    145: 142.5,
    40: 17.0,
    46: 45.4,
    48: 8.13,
    143: 8.5,
  };
  // Consulta de Preço não usa as tabelas indexadas por step (os steps 0 e 2
  // são compartilhados com outros fluxos): os totais vêm dos itens visíveis.
  // O Preço Unit. é por unidade (o subtotal considera a quantidade); o
  // desconto e o Preço Final do item já são do total de unidades (Dipirona
  // x2: 17,00 − 1,70 = 15,30).
  const somaConsultaDePreco = (campo: "precoUnit" | "precoFinal" | "desconto") =>
    itensVisiveisRegistroDeProdutos.reduce((soma, item) => soma + (campo === "precoUnit" ? item.precoUnit * item.quantidade : item[campo]), 0);
  const subtotalRegistroDeProdutos = isConsultaDePreco ? somaConsultaDePreco("precoUnit") : (subtotalPorStepRegistroDeProdutos[tutorialStep] ?? totalRegistroDeProdutos);
  // Economizou informado individualmente por tela; enquanto uma tela não
  // tiver valor definido aqui, usa a soma dos descontos dos itens visíveis.
  const economizouPorStepRegistroDeProdutos: Record<number, number> = {
    20: 42.37,
    0: 42.37,
    21: 42.37,
    22: 42.37,
    25: 42.37,
    31: 42.37,
    37: 11.4,
    145: 11.4,
    40: 1.7,
    46: 3.68,
    48: 0.9,
  };
  const economizouExibidoRegistroDeProdutos = isConsultaDePreco
    ? somaConsultaDePreco("desconto")
    : (economizouPorStepRegistroDeProdutos[tutorialStep] ?? economizouRegistroDeProdutos);
  // Total informado individualmente por tela; enquanto uma tela não tiver
  // valor definido aqui, usa a soma do preço final dos itens visíveis.
  const totalPorStepRegistroDeProdutos: Record<number, number> = {
    37: 131.1,
    145: 131.1,
    40: 15.3,
    46: 41.72,
    48: 8.13,
  };
  const totalExibidoRegistroDeProdutos = isConsultaDePreco
    ? somaConsultaDePreco("precoFinal")
    : (totalPorStepRegistroDeProdutos[tutorialStep] ?? totalRegistroDeProdutos);

  // Banner de conclusão (título "Parabéns!") exibido abaixo da tela final
  // dos fluxos; quando visível na tela final, o botão Concluir fica dentro
  // dele, em azul, no lugar do botão da navegação (no banner intermediário
  // dos Relatórios, o Próximo continua na navegação).
  const bannerConclusaoVisivel = (tutorialStep === 9 || showAberturaIdentificacao || (isConvenio && tutorialStep === 46) || ((isLiberacaoComReceita || isLiberacaoManual) && tutorialStep === 48) || (isConsultaDePreco && tutorialStep === 51) || (isCancelamentoParcial && tutorialStep === 62) || (isCancelamentoTotal && tutorialStep === 67) || (isDdg && tutorialStep === 75) || etapaLeituraX === 4 || (isSaidaDoOperador && tutorialStep === 128) || (isFechamentoDeCaixa && tutorialStep === 134) || (isEncantometro && tutorialStep === 136) || (isPbm && tutorialStep === 143) || (isRegistroDeItensDePedidos && tutorialStep === 145));
  // Rótulo do botão de avançar do tutorial: "Concluir" na última tela de
  // cada fluxo (destacado em azul), "Avançar" nas telas de demonstração do
  // Registro de Produtos e "Próximo" nas demais.
  const rotuloProximo = tutorialStep === 9 || showAberturaIdentificacao || (isClienteCadastrado && tutorialStep === 14) || (isRegistroDeProdutos && tutorialStep === 20) || (isRegistroDeItensDePedidos && tutorialStep === 145) ? "Concluir" : isRegistroDeProdutos && (tutorialStep === 15 || tutorialStep === 17) ? "Avançar" : (isFormasDePagamento && tutorialStep === 26 && pagamentoEtapaIndex === 3) || (isEnvioImpressaoCupom && tutorialStep === 34 && cupomEtapaIndex === 2) || (isLocalizarPedidoDoDelivery && tutorialStep === 40) || (isConvenio && tutorialStep === 46) || ((isLiberacaoComReceita || isLiberacaoManual) && tutorialStep === 48) || (isConsultaDePreco && tutorialStep === 51) || (isCancelamentoParcial && tutorialStep === 62) || (isCancelamentoTotal && tutorialStep === 67) || (isDdg && tutorialStep === 75) || (isEstorno && tutorialStep === 89) || (isTrocaDeMercadoria && tutorialStep === 101) || (isReimpressaoDeComprovantes && tutorialStep === 109) || (isDetalheDaVenda && tutorialStep === 114) || (etapaLeituraX === 4 && !isLeituraOperador) || (isSaidaDoOperador && tutorialStep === 128) || (isFechamentoDeCaixa && tutorialStep === 134) || (isEncantometro && tutorialStep === 136) || (isPbm && tutorialStep === 143) ? "Concluir" : "Próximo";
  const handleProximo = () => {
              // O áudio de boas-vindas só deve tocar enquanto a tela à qual
              // ele pertence estiver visível — ao avançar, ele é cortado,
              // independentemente do fluxo ou da etapa de destino.
              stopAudio();
              if (showAberturaLogin) {
                setShowAberturaLogin(false);
                setShowAberturaAutorizacao(true);
              }
              else if (showAberturaAutorizacao) {
                setShowAberturaAutorizacao(false);
                setShowAberturaGerenteMatricula(true);
              }
              else if (showAberturaIdentificacao) {
                setShowAberturaIdentificacao(false);
                setTutorialStep(10);
              }
              else if (isClienteCadastrado && tutorialStep === 146) { setCpf(""); setTutorialStep(148); }
              else if (isClienteCadastrado && tutorialStep === 147) { setCpf(""); setCpfViaPinpad(false); setTutorialStep(2); setDemoSemIdentificar(false); }
              else if (isClienteCadastrado && tutorialStep === 12) { setCpf(""); setTutorialStep(2); setDemoSemIdentificar(true); }
              else if (isClienteCadastrado && tutorialStep === 14) { setTutorialStep(10); }
              else if (tutorialStep === 1) setTutorialStep(2);
              else if (tutorialStep === 9) setTutorialStep(10);
              else if (isRegistroDeProdutos && tutorialStep === 15) setTutorialStep(16);
              else if (isRegistroDeProdutos && tutorialStep === 17) setTutorialStep(18);
              else if (isRegistroDeProdutos && tutorialStep === 20) setTutorialStep(10);
              else if (isFormasDePagamento && tutorialStep === 26) {
                if (pagamentoEtapaIndex === 3) {
                  setTutorialStep(10);
                } else {
                  // [SUB TOTAL] já foi pressionado uma vez para revelar a
                  // grade de formas de pagamento; nas próximas voltas do
                  // ciclo, "Próximo" leva direto às instruções do método
                  // seguinte (passo 22), sem repetir o passo 21.
                  setValorPagamento(0);
                  setPagamentoEtapaIndex((i) => i + 1);
                  setTutorialStep(22);
                }
              }
              else if (isFormasDePagamento && tutorialStep === 27) { setTutorialStep(25); }
              else if (isFormasDePagamento && tutorialStep === 28) { setTutorialStep(25); }
              else if (isEnvioImpressaoCupom && tutorialStep === 34) {
                if (cupomEtapaIndex < 2) { setCupomEtapaIndex(cupomEtapaIndex + 1); setTutorialStep(31); }
                else { setTutorialStep(10); }
              }
              else if (isLocalizarPedidoDoDelivery && tutorialStep === 40) { setTutorialStep(10); }
              else if (isConvenio && tutorialStep === 44) { setTutorialStep(45); }
              else if (isConvenio && tutorialStep === 45) { setTutorialStep(144); }
              else if (isConvenio && tutorialStep === 46) { setTutorialStep(10); }
              else if ((isLiberacaoComReceita || isLiberacaoManual) && tutorialStep === 48) { setTutorialStep(10); }
              else if (isConsultaDePreco && tutorialStep === 51) { setTutorialStep(10); }
              else if (isCancelamentoParcial && tutorialStep === 56) { setTutorialStep(57); }
              else if (isCancelamentoParcial && tutorialStep === 58) { setTutorialStep(59); }
              else if (isCancelamentoParcial && tutorialStep === 62) { setTutorialStep(10); }
              else if (isCancelamentoTotal && tutorialStep === 67) { setTutorialStep(10); }
              else if (isDdg && tutorialStep === 75) { setTutorialStep(10); }
              else if (isEstorno && tutorialStep === 83) { setTutorialStep(84); }
              else if (isEstorno && tutorialStep === 87) { setTutorialStep(88); }
              else if (isEstorno && tutorialStep === 89) { setTutorialStep(10); }
              else if (isTrocaDeMercadoria && tutorialStep === 98) { setTrocaItemIndex(0); setTutorialStep(99); }
              else if (isTrocaDeMercadoria && tutorialStep === 101) { setTutorialStep(10); }
              else if (isReimpressaoDeComprovantes && tutorialStep === 109) { setTutorialStep(10); }
              else if (isDetalheDaVenda && tutorialStep === 114) { setTutorialStep(10); }
              else if (etapaLeituraX === 4) { setTutorialStep(isLeituraOperador ? 121 : 10); }
              else if (isSaidaDoOperador && tutorialStep === 128) { setTutorialStep(10); }
              else if (isFechamentoDeCaixa && tutorialStep === 134) { setTutorialStep(10); }
              else if (isEncantometro && tutorialStep === 136) { setTutorialStep(10); }
              else if (isEncantometro && tutorialStep === 155) { setTutorialStep(135); }
              else if (isPbm && tutorialStep === 141) { setTutorialStep(142); }
              else if (isPbm && tutorialStep === 143) { setTutorialStep(10); }
              else if (isRegistroDeItensDePedidos && tutorialStep === 145) { setTutorialStep(10); }
              else if (isRegistroDeItensDePedidos && tutorialStep === 150) { setCpf(""); setTutorialStep(151); }
              else if (isRegistroDeItensDePedidos && tutorialStep === 152) { setCpf(""); setTutorialStep(153); }
              else if (isRegistroDeItensDePedidos && tutorialStep === 154) { setCpf(""); setTutorialStep(35); }
  };

  const pdvContent = (
    <div className={`bg-white relative flex flex-col w-[1280px] ${isTrainingMode ? `h-[800px] ${isConvenio && tutorialStep === 46 ? "overflow-hidden" : "overflow-y-auto"}` : "overflow-hidden"} rounded-[20px] shadow-[0px_8px_24px_0px_rgba(0,0,0,0.15)] border border-[#d4d4d4]`}>
      {/* Header */}
      <div className="bg-white flex items-center justify-between p-[20px] border-b border-[#bdbdbd]">
        <div className="h-[40px] w-[160px] relative">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 160 40">
            <g>
              <path d={pdvSvgPaths.p1b273200} fill="#ED403D" />
              <path d={pdvSvgPaths.p30032100} fill="#ED403D" />
              <path d={pdvSvgPaths.p31a81900} fill="#61BAE8" />
              <path d={pdvSvgPaths.p29d58b00} fill="white" />
            </g>
          </svg>
        </div>
        <div className="h-[32px] w-px bg-[#B9B9B9]" />
        <div className="flex gap-[8px] items-center px-[8px] py-[6px] rounded-[8px]">
          <div className="size-[9px]">
            <svg className="block size-full" fill="none" viewBox="0 0 9 9">
              <circle cx="4.5" cy="4.5" fill="#06AC73" r="4.5" />
            </svg>
          </div>
          <p className="font-['Nunito_Sans',sans-serif] font-bold text-[16px] text-[#787878]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            PDV 57* Loja 0573
          </p>
        </div>
        <div className="h-[32px] w-px bg-[#B9B9B9]" />
        <div className="flex gap-[8px] items-center px-[8px] py-[6px] rounded-[8px]">
          <div className="size-[9px]">
            <svg className="block size-full" fill="none" viewBox="0 0 9 9">
              <circle cx="4.5" cy="4.5" fill="#06AC73" r="4.5" />
            </svg>
          </div>
          <p className="font-['Nunito_Sans',sans-serif] font-bold text-[16px] text-[#787878]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            Caixa Disponível
          </p>
        </div>
        <div className="h-[32px] w-px bg-[#B9B9B9]" />
        <div className="flex gap-[16px] items-center px-[18px] py-[12px]">
          <div className="overflow-clip relative size-[40px]">
            <div className="absolute bg-[#f5f5f5] left-0 rounded-full size-[40px] top-0" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-['Geist',sans-serif] text-[#0a0a0a] text-[14px]">
              <p>JS</p>
            </div>
          </div>
          <div className="flex flex-col gap-[3px] text-[#404040]">
            <p className="font-['Nunito_Sans',sans-serif] font-bold text-[16px]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
              João Silva
            </p>
            <p className="font-['Nunito_Sans',sans-serif] text-[12.8px]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
              Operador • Mat. 12345
            </p>
          </div>
        </div>
        <div className="h-[32px] w-px bg-[#B9B9B9]" />
        <div className="flex gap-[12px]">
          {/* Scanner */}
          <div className="flex gap-[8px] items-center px-[8px] py-[6px] rounded-[8px]">
            <div className="size-[9px]">
              <svg className="block size-full" fill="none" viewBox="0 0 9 9">
                <circle cx="4.5" cy="4.5" fill="#06AC73" r="4.5" />
              </svg>
            </div>
            <div className="overflow-clip relative shrink-0 size-[24px]">
              <div className="absolute inset-[9.38%]">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.5 19.5">
                  <g>
                    <path d={peripheralSvgPaths.p1228b80} fill="#525252" />
                    <path d={peripheralSvgPaths.p1e471e00} fill="#525252" />
                    <path d={peripheralSvgPaths.pe868500} fill="#525252" />
                    <path d={peripheralSvgPaths.p1afc9570} fill="#525252" />
                    <path d={peripheralSvgPaths.p28515c40} fill="#525252" />
                    <path d={peripheralSvgPaths.p996db00} fill="#525252" />
                    <path d={peripheralSvgPaths.p3bf0d700} fill="#525252" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
          {/* Calculator */}
          <div className="flex gap-[8px] items-center px-[8px] py-[6px] rounded-[8px]">
            <div className="size-[9px]">
              <svg className="block size-full" fill="none" viewBox="0 0 9 9">
                <circle cx="4.5" cy="4.5" fill="#06AC73" r="4.5" />
              </svg>
            </div>
            <div className="overflow-clip relative shrink-0 size-[24px]">
              <div className="absolute inset-[5.21%_13.54%]">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.5 21.5">
                  <g>
                    <path d={peripheralSvgPaths.p263daa00} fill="#525252" />
                    <path d={peripheralSvgPaths.p10ed4b60} fill="#525252" />
                    <path d={peripheralSvgPaths.p4c65000} fill="#525252" />
                    <path d={peripheralSvgPaths.pe6ca000} fill="#525252" />
                    <path d={peripheralSvgPaths.p3da52900} fill="#525252" />
                    <path d={peripheralSvgPaths.p2d332800} fill="#525252" />
                    <path d={peripheralSvgPaths.p3bf9b400} fill="#525252" />
                    <path d={peripheralSvgPaths.pa671400} fill="#525252" />
                    <path d={peripheralSvgPaths.p6e954c0} fill="#525252" />
                    <path d={peripheralSvgPaths.p2594ff00} fill="#525252" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
          {/* Printer */}
          <div className="flex gap-[8px] items-center px-[8px] py-[6px] rounded-[8px]">
            <div className="size-[9px]">
              <svg className="block size-full" fill="none" viewBox="0 0 9 9">
                <circle cx="4.5" cy="4.5" fill="#06AC73" r="4.5" />
              </svg>
            </div>
            <div className="overflow-clip relative shrink-0 size-[24px]">
              <div className="absolute inset-[5.21%]">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.5 21.5">
                  <g>
                    <path d={peripheralSvgPaths.p2b0c6000} fill="#525252" />
                    <path d={peripheralSvgPaths.p1f60300} fill="#525252" />
                    <path d={peripheralSvgPaths.p3c19300} fill="#525252" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div className="h-[32px] w-px bg-[#B9B9B9]" />
        <div className="flex gap-[8px] items-center px-[8px] py-[6px] rounded-[8px]">
          <div className="overflow-clip relative shrink-0 size-[24px]">
            <div className="absolute inset-[5.21%_21.88%_5.33%_21.88%]">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.5 21.4708">
                <g>
                  <path d={pdvSvgPaths.p1ffceb00} fill="#525252" />
                  <path d={pdvSvgPaths.pd91bf00} fill="#525252" />
                  <path d={pdvSvgPaths.p3ef72a00} fill="#525252" />
                  <path d={pdvSvgPaths.p11d84000} fill="#525252" />
                </g>
              </svg>
            </div>
          </div>
          <div className="flex flex-col gap-[2px] text-[#404040]">
            <p className="font-['Nunito_Sans',sans-serif] font-bold text-[16px]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
              31/MAR/26
            </p>
            <p className="font-['Nunito_Sans',sans-serif] text-[12.8px]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
              10:17:03
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-1">
        {/* Left Panel - Customer and Products */}
        <div className="flex flex-col w-[774px]">
          {/* Customer Identification */}
          <div className="bg-[#f6f6f6] p-[20px] flex flex-col gap-[16px]">
            <div className="flex gap-[12px] items-center">
              <div className="overflow-clip relative shrink-0 size-[24px]">
                <div className="absolute inset-[9.38%_13.54%]">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.5 19.5">
                    <g>
                      <path d={pdvSvgPaths.p26801f80} fill="#1FA49D" />
                      <path d={pdvSvgPaths.p7259480} fill="#1FA49D" />
                    </g>
                  </svg>
                </div>
              </div>
              <p className="font-['Nunito_Sans',sans-serif] font-bold text-[20px] text-[#404040]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                Identificação do Cliente
              </p>
            </div>

            {(isClienteCadastrado && ((tutorialStep >= 11 && tutorialStep <= 13) || tutorialStep === 147)) || isRegistroDeProdutos || isFormasDePagamento || (isEnvioImpressaoCupom && cupomEtapaIndex !== 2) || (isRegistroDeItensDePedidos && (tutorialStep === 37 || tutorialStep === 145)) || (isLocalizarPedidoDoDelivery && tutorialStep === 40) || (isConvenio && (tutorialStep === 46 || tutorialStep === 144)) || isLiberacaoComReceita || isLiberacaoManual || isConsultaDePreco || (isPbm && tutorialStep >= 142) ? (
              /* Cliente já identificado após o CPF informado na etapa anterior
                 (também usado como tela de fundo dos fluxos de Registro de
                 Produtos, Formas de Pagamento, Liberação de Medicamento
                 Controlado com Receita e Liberação de Medicamento
                 Controlado Sem Receita, que partem de um cliente já
                 identificado). */
              <div className="flex items-stretch w-full isolate">
                <div className="bg-[#61bae8] w-[8px] rounded-l-[4px] shrink-0" />
                <div className="bg-white border border-[#dadada] flex-1 flex items-center justify-between gap-[24px] px-[24px] py-[15px] rounded-r-[4px] flex-wrap">
                  <div className="flex gap-[24px] items-center">
                    <div className="bg-[#e8f7ff] flex items-center justify-center rounded-full size-[32px] shrink-0">
                      <img alt="" className="size-[24px]" src={iconeUserRoundCheck} />
                    </div>
                    <div className="flex flex-col">
                      <p className="font-semibold text-[16px] text-[#231f20]">Pedro Nalini</p>
                      <p className="text-[12px] text-[#929292]">
                        {/* No Convênio, o CPF digitado fica em convenioCpf (passo 43). */}
                        CPF: ***.{(isConvenio ? convenioCpf : cpf).slice(3, 6)}.{(isConvenio ? convenioCpf : cpf).slice(6, 9)}-**
                      </p>
                    </div>
                  </div>
                  {isConvenio && (tutorialStep === 46 || tutorialStep === 144) ? (
                    <div className="bg-[#e8f7ff] border border-[#17709e] flex gap-[10px] items-center justify-center px-[18px] py-[6px] rounded-full shrink-0">
                      <FileBadge2 size={18} className="text-[#17709e]" strokeWidth={1.8} />
                      <p className="font-semibold text-[12px] text-[#17709e] whitespace-nowrap">Unimed Nacional</p>
                    </div>
                  ) : (
                    <div className="bg-[#f9edbf] border border-[#ae964a] flex gap-[10px] items-center justify-center px-[18px] py-[6px] rounded-full shrink-0">
                      <img alt="" className="size-[18px]" src={iconeTrophy} />
                      <p className="font-semibold text-[12px] text-[#ae964a] whitespace-nowrap">Exclusivo Cliente Drogaria Pacheco</p>
                    </div>
                  )}
                </div>
              </div>
            ) : (isClienteCadastrado && tutorialStep === 14) || (isEnvioImpressaoCupom && cupomEtapaIndex === 2) ? (
              /* Venda seguiu sem identificar o cliente (exemplo a partir da
                 revisita ao passo 2; também a 3ª situação do fluxo de Envio
                 e Impressão de Cupom) */
              <div className="flex items-stretch w-full isolate">
                <div className="bg-[#9d9d9d] w-[8px] rounded-l-[4px] shrink-0" />
                <div className="bg-white border border-[#dadada] flex-1 flex items-center gap-[24px] px-[24px] py-[15px] rounded-r-[4px]">
                  <div className="bg-[#e7e7e7] flex items-center justify-center rounded-full size-[32px] shrink-0">
                    <img alt="" className="size-[24px]" src={iconeUserRoundMinus} />
                  </div>
                  <div className="flex flex-col">
                    <p className="font-semibold text-[16px] text-[#231f20]">Sem identificação</p>
                    <p className="text-[12px] text-[#929292]">Pressione a tecla [Convênios] no teclado para identificar o usuário.</p>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="bg-[#f5f5f5] flex rounded-[12px]">
                  <div className="bg-[#2258e6] flex gap-[8px] items-center justify-center px-[32px] py-[16px] rounded-[10px] w-[256px] shadow-sm">
                    <p className="font-['Geist',sans-serif] font-medium text-[14px] text-white">Com identificação</p>
                  </div>
                  <div className="relative flex gap-[8px] items-center justify-center px-[32px] py-[14px] w-[256px]">
                    <p className="font-['Geist',sans-serif] font-medium text-[14px] text-[#0a0a0a]">Sem Identificação</p>
                    <img alt="" className="size-[24px]" src={iconeArrowLeft} />
                  </div>
                </div>

                <div className="flex gap-[8px] w-full">
                  <div className="relative flex-1">
                    {tutorialStep === 35 && isRegistroDeItensDePedidos && (
                      <div className="fade-in-delay absolute bottom-full left-1/2 -translate-x-1/2 mb-[8px] pointer-events-none z-[45]">
                        <TutorialTooltip width={480}>
                          Por fim, o operador pode perguntar o CPF do cliente e informá-lo no PDV. Neste exemplo, insira 111.222.333-00 utilizando o teclado virtual e pressione{" "}
                          <span className="font-bold">[Entra]</span> para continuar.
                        </TutorialTooltip>
                      </div>
                    )}
                    <input
                      ref={cpfInputRef}
                      type="text"
                      value={formatCpf(cpf)}
                      onChange={(e) => setCpf(e.target.value.replace(/\D/g, "").slice(0, 11))}
                      onFocus={() => setActiveInput("cpf")}
                      placeholder="|Digite o CPF do cliente ou aperte [Volta] para seguir sem identificação"
                      className={`w-full bg-white h-[48px] rounded-[8px] px-[16px] border font-['Geist',sans-serif] text-[14px] text-[#787878] focus:outline-none ${
                        cpf.length > 0
                          ? "border-[#2258e6] shadow-[0px_0px_0px_3px_#d4d4d4]"
                          : "border-[#a3a3a3] focus:border-[#2258e6] focus:shadow-[0px_0px_0px_3px_#d4d4d4]"
                      }`}
                    />
                  </div>
                  {/* Buscar: desabilitado até o CPF ser completado, quando fica
                      azul (node 964:12491 do Figma). */}
                  <button className={`flex gap-[8px] items-center justify-center px-[24px] py-[10px] h-[48px] rounded-[8px] transition-all ${
                    cpf.length === CPF_EXEMPLO.length ? "bg-[#2258e6] shadow-[0px_0px_0px_3px_rgba(34,88,230,0.27)]" : "bg-[#171717] opacity-50"
                  }`}>
                    <div className="overflow-clip relative shrink-0 size-[16px]">
                      <div className="absolute inset-[9.38%]">
                        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.9999 12.9999">
                          <g>
                            <path d={pdvSvgPaths.p236d3680} fill="white" />
                            <path d={pdvSvgPaths.p21e32300} fill="white" />
                          </g>
                        </svg>
                      </div>
                    </div>
                    <p className="font-['Geist',sans-serif] font-medium text-[14px] text-[#fafafa]">Buscar</p>
                    <div className="overflow-clip relative shrink-0 size-[16px]">
                      <div className="absolute inset-[9.38%]">
                        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
                          <g>
                            <path d={pdvSvgPaths.p2010def2} fill="white" />
                            <path d={pdvSvgPaths.p2ef5a800} fill="white" />
                            <path d={pdvSvgPaths.p1d703980} fill="white" />
                          </g>
                        </svg>
                      </div>
                    </div>
                  </button>
                </div>
                <div className="relative">
                  <p className="font-['Nunito_Sans',sans-serif] text-[#2258e6] text-[12.8px] leading-[1.2]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                    Aguardando CPF no pinpad...
                  </p>
                  {/* Tooltip - passo 146 do fluxo de Cliente Cadastrado e Não Cadastrado (CPF digitado pelo cliente no pinpad) */}
                  {isTrainingMode && isClienteCadastrado && tutorialStep === 146 && (
                    <div className="fade-in-delay absolute top-full left-0 mt-[12px] pointer-events-none z-[45]">
                      <TutorialTooltip width={560} seta="cima">
                        Idealmente, o próprio cliente informa o seu CPF no pinpad. Clique em <span className="font-bold">Próximo</span> para acompanhar a digitação.
                      </TutorialTooltip>
                    </div>
                  )}
                  {/* Tooltip - step 2 (revisita) do fluxo de Cliente Cadastrado e Não Cadastrado, exemplo de venda sem identificar o cliente — mesma posição das demais tooltips desta seção */}
                  {tutorialStep === 2 && isClienteCadastrado && demoSemIdentificar && (
                    <div className="fade-in-delay absolute top-full left-0 mt-[12px] pointer-events-none z-[45]">
                      <TutorialTooltip width={560} seta="cima">
                        Para seguir sem identificar o cliente, clique em{" "}
                        <span className="font-bold">[Esc] Volta</span> no teclado virtual. Outra opção é clicar em{" "}
                        <span className="font-bold">[Entra]</span> sem ter informado o número do CPF.
                      </TutorialTooltip>
                    </div>
                  )}
                  {/* Tooltip - passo 150 do fluxo de Registro de Itens de Pedidos (CPF digitado pelo cliente no pinpad) */}
                  {isTrainingMode && isRegistroDeItensDePedidos && tutorialStep === 150 && (
                    <div className="fade-in-delay absolute top-full left-0 mt-[12px] pointer-events-none z-[45]">
                      <TutorialTooltip width={560} seta="cima">
                        Existem três formas de localizar o pedido do cliente. Idealmente, o próprio cliente informa o seu CPF no pinpad. Clique em <span className="font-bold">Próximo</span> para acompanhar a digitação.
                      </TutorialTooltip>
                    </div>
                  )}
                  {/* Tooltip - step 2 (primeira visita) do fluxo de Cliente Cadastrado e Não Cadastrado, na mesma posição da tooltip do passo 146 */}
                  {tutorialStep === 2 && isClienteCadastrado && !demoSemIdentificar && (
                    <div className="fade-in-delay absolute top-full left-0 mt-[12px] pointer-events-none z-[45]">
                      <TutorialTooltip width={560} seta="cima">
                        Alternativamente, o operador pode perguntar o CPF do cliente e informá-lo no PDV. Neste exemplo, digite 111.222.333-00 no teclado virtual e pressione{" "}
                        <span className="font-bold">[Entra]</span>.
                      </TutorialTooltip>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          <div className="h-px bg-[#bdbdbd]" />

          {/* Product Entry */}
          <div className="bg-white p-[20px] flex flex-col gap-[16px]">
            <div className="flex gap-[12px] items-center">
              <div className="overflow-clip relative shrink-0 size-[24px]">
                <div className="absolute inset-[9.38%]">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.5 19.5">
                    <g>
                      <path d={pdvSvgPaths.pd3fd780} fill="#61BAE8" />
                      <path d={pdvSvgPaths.p1f208980} fill="#61BAE8" />
                      <path d={pdvSvgPaths.p17088a00} fill="#61BAE8" />
                      <path d={pdvSvgPaths.p83baa80} fill="#61BAE8" />
                      <path d={pdvSvgPaths.p1db75000} fill="#61BAE8" />
                      <path d={pdvSvgPaths.p37e4d1b0} fill="#61BAE8" />
                      <path d={pdvSvgPaths.p2d7097f0} fill="#61BAE8" />
                      <path d={pdvSvgPaths.p394bdd00} fill="#61BAE8" />
                      <path d={pdvSvgPaths.p1c6b6b00} fill="#61BAE8" />
                      <path d={pdvSvgPaths.p19176d00} fill="#61BAE8" />
                      <path d={pdvSvgPaths.pbe69f00} fill="#61BAE8" />
                      <path d={pdvSvgPaths.p1b8a3100} fill="#61BAE8" />
                    </g>
                  </svg>
                </div>
              </div>
              <p className="font-['Nunito_Sans',sans-serif] font-bold text-[20px] text-[#404040]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                Entrada de Produtos
              </p>
            </div>

            <div className="relative">
              <input
                ref={skuInputRef}
                type="text"
                value={sku}
                onChange={(e) => setSku(e.target.value)}
                onKeyDown={handleAddProduct}
                onFocus={() => setActiveInput("sku")}
                placeholder={isEnvioImpressaoCupom && (tutorialStep === 31 || tutorialStep === 32) ? "Aguardando pagamento..." : "SKU do produto - Escaneie o código do produto ou digite"}
                className={`w-full bg-white h-[56px] rounded-[8px] px-[16px] border font-['Geist',sans-serif] text-[14px] text-[#0a0a0a] focus:outline-none ${
                  sku.length > 0
                    ? "border-[#2258e6] shadow-[0px_0px_0px_3px_#d4d4d4]"
                    : "border-[#a3a3a3] focus:border-[#2258e6] focus:shadow-[0px_0px_0px_3px_#d4d4d4]"
                }`}
              />
            </div>
          </div>

          <div className="h-px bg-[#bdbdbd]" />

          {/* Items List */}
          <div className="bg-[#f6f6f6] p-[20px]">
            <div className="flex gap-[12px] items-center">
              <div className="overflow-clip relative shrink-0 size-[24px]">
                <div className="absolute inset-[5.42%_4.83%_5.21%_5.42%]">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.5402 21.45">
                    <g>
                      <path d={pdvSvgPaths.p3e4f570} fill="#696969" />
                      <path d={pdvSvgPaths.p18f47b00} fill="#696969" />
                      <path d={pdvSvgPaths.p2b91c580} fill="#696969" />
                    </g>
                  </svg>
                </div>
              </div>
              <p className="font-['Nunito_Sans',sans-serif] font-bold text-[16px] text-[#404040]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                Itens da Venda
              </p>
            </div>
          </div>

          <div className="h-px bg-[#bdbdbd]" />

          {/* Items Display */}
          <div className={`bg-white flex-1 min-h-[200px] ${isConvenio && tutorialStep === 46 ? "max-h-[318px] overflow-y-auto" : ""}`}>
            {mostrarCardDipirona ? (
              /* Item(ns) de exemplo já escaneado(s) (Dipirona 500 mg) - telas
                 15 a 17 do fluxo de Registro de Produtos. */
              <div className="p-[20px] relative">
                {tutorialStep === 15 && (
                  <div className="fade-in-delay absolute bottom-full left-1/2 -translate-x-1/2 mb-[8px] pointer-events-none z-[45]">
                    <TutorialTooltip width={380}>
                      O item escaneado ficará listado aqui.
                    </TutorialTooltip>
                  </div>
                )}
                {tutorialStep === 17 && (
                  <div className="fade-in-delay absolute bottom-full left-1/2 -translate-x-1/2 mb-[8px] pointer-events-none z-[45]">
                    <TutorialTooltip width={380}>
                      Se o código inserido estiver correto, o item entrará na lista.
                    </TutorialTooltip>
                  </div>
                )}
                <div className="space-y-[12px]">
                  {Array.from({ length: quantidadeCardsDipirona }).map((_, idx) => {
                    const item = itensParaCardGenerico[idx] ?? itensParaCardGenerico[0];
                    const semDesconto = isConvenio && item.descontoPct === "-0%";
                    return (
                    <div key={idx} className="relative">
                      {isRegistroDeItensDePedidos && tutorialStep === 37 && idx === 0 && (
                        <div className="fade-in-delay absolute bottom-full left-1/2 -translate-x-1/2 mb-[8px] pointer-events-none z-[45]">
                          <TutorialTooltip width={420}>
                            Os itens do pedido foram carregados automaticamente, sem a necessidade de leitura ou digitação dos códigos de barras. Pressione <span className="font-bold">[F8] Sub Total</span> para seguir com o pagamento.
                          </TutorialTooltip>
                        </div>
                      )}
                      {tutorialStep === 20 && idx === 2 && (
                        <div className="fade-in-delay absolute bottom-full left-1/2 -translate-x-1/2 mb-[8px] pointer-events-none z-[45]">
                          <TutorialTooltip width={380}>
                            O item é inserido com a quantidade informada
                          </TutorialTooltip>
                        </div>
                      )}
                      <div className="bg-white border border-[#dddddd] flex items-stretch justify-between overflow-hidden rounded-[8px] w-full">
                      <div className="bg-[#f6f6f6] flex flex-col items-center justify-center shrink-0 w-[27px]">
                        <p className="font-['Nunito_Sans',sans-serif] font-bold text-[20px] text-[#7a7a7a] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                          {idx + 1}
                        </p>
                      </div>
                      {/* Itens com etiqueta (ex.: PBM) usam a coluna do nome e o
                          espaçamento um pouco menores para a etiqueta caber. */}
                      <div className={`flex flex-1 items-center justify-between px-[20px] py-[12px] ${item.etiqueta ? "gap-[12px]" : "gap-[16px]"}`}>
                        <div className={`flex flex-col gap-[4px] shrink-0 min-w-0 ${item.etiqueta ? "w-[180px]" : "w-[220px]"}`}>
                          <p className="font-['Nunito_Sans',sans-serif] font-bold text-[18px] text-[#404040] truncate" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                            {item.nome}
                          </p>
                          <div className="flex gap-[12px] font-['Nunito_Sans',sans-serif] text-[12.8px] text-[#757575] whitespace-nowrap" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                            <p>Ref: {item.ref}</p>
                            <p>Cód: {item.cod}</p>
                          </div>
                        </div>
                        <p className="font-['Nunito_Sans',sans-serif] font-semibold text-[16px] text-[#404040] shrink-0 w-[20px] text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                          {item.quantidade}
                        </p>
                        <div className="flex flex-col items-end shrink-0 w-[90px]">
                          <p className="font-['Nunito_Sans',sans-serif] font-semibold text-[12.8px] text-[#757575] whitespace-nowrap text-right" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                            Preço Unit.
                          </p>
                          <p className="font-['Nunito_Sans',sans-serif] font-bold text-[18px] text-[#404040] text-right" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                            R$ {formatarValorBR(item.precoUnit)}
                          </p>
                        </div>
                        <div className="flex gap-[8px] items-center justify-end shrink-0 w-[140px]">
                          <div className={`flex items-center justify-center px-[5px] py-[5px] rounded-[8px] ${semDesconto ? "bg-[#fafafa]" : "bg-[#f2fbf9]"}`}>
                            <p className={`font-['Nunito_Sans',sans-serif] font-bold text-[14px] whitespace-nowrap ${semDesconto ? "text-[#ccc]" : "text-[#00ae8e]"}`} style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                              {item.descontoPct}
                            </p>
                          </div>
                          <p className={`font-['Nunito_Sans',sans-serif] font-bold text-[14px] whitespace-nowrap ${semDesconto ? "text-[#ccc]" : "text-[#00ae8e]"}`} style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                            {semDesconto ? "" : "-"}R$ {formatarValorBR(item.desconto)}
                          </p>
                        </div>
                        <div className="flex flex-col items-end shrink-0 w-[90px]">
                          <p className="font-['Nunito_Sans',sans-serif] font-semibold text-[12.8px] text-[#757575] whitespace-nowrap text-right" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                            Preço Final
                          </p>
                          <p className="font-['Nunito_Sans',sans-serif] font-bold text-[18px] text-[#404040] text-right" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                            R$ {formatarValorBR(item.precoFinal)}
                          </p>
                        </div>
                        {item.etiqueta && (
                          <div className="bg-[rgba(97,186,232,0.1)] border border-[#61bae8] flex items-center justify-center px-[18px] py-[6px] rounded-full shrink-0">
                            <p className="font-['Nunito_Sans',sans-serif] font-semibold text-[12px] leading-[1.5] text-[#61bae8] whitespace-nowrap">{item.etiqueta}</p>
                          </div>
                        )}
                      </div>
                      </div>
                    </div>
                    );
                  })}
                </div>
              </div>
            ) : items.length === 0 ? (
              <ItensDaVendaVazio />
            ) : (
              <div className="p-[20px]">
                <div className="space-y-[12px]">
                  {items.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center p-[12px] bg-[#f6f6f6] rounded-[8px]">
                      <div className="flex-1">
                        <p className="font-['Nunito_Sans',sans-serif] font-bold text-[14px] text-[#404040]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                          {item.name}
                        </p>
                        <p className="font-['Nunito_Sans',sans-serif] text-[12px] text-[#787878]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                          SKU: {item.sku}
                        </p>
                      </div>
                      <div className="flex gap-[16px] items-center">
                        <p className="font-['Nunito_Sans',sans-serif] text-[14px] text-[#404040]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                          Qtd: {item.qty}
                        </p>
                        <p className="font-['Nunito_Sans',sans-serif] font-bold text-[16px] text-[#404040]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                          R$ {formatarValorBR(item.price * item.qty)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="w-px bg-[#bdbdbd]" />

        {/* Right Panel - Summary */}
        <div className="flex flex-col w-[500px]">
          <div className="bg-[#f6f6f6] p-[20px] flex flex-col gap-[16px]">
            <div className="flex gap-[12px] items-center">
              <div className="overflow-clip relative shrink-0 size-[24px]">
                <div className="absolute inset-[5.21%_13.54%]">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.5 21.5">
                    <g>
                      <path d={pdvSvgPaths.p2875e500} fill="#7B629F" />
                      <path d={pdvSvgPaths.p1f6535f0} fill="#7B629F" />
                      <path d={pdvSvgPaths.p3ca17d80} fill="#7B629F" />
                      <path d={pdvSvgPaths.p19ffb080} fill="#7B629F" />
                      <path d={pdvSvgPaths.pb765700} fill="#7B629F" />
                      <path d={pdvSvgPaths.p4cc0440} fill="#7B629F" />
                    </g>
                  </svg>
                </div>
              </div>
              <p className="font-['Nunito_Sans',sans-serif] font-bold text-[20px] text-[#404040]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                Resumo da Venda
              </p>
            </div>

            <div className="flex justify-between">
              <p className="font-['Nunito_Sans',sans-serif] text-[16px] text-[#404040]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                Subtotal:
              </p>
              <p className="font-['Nunito_Sans',sans-serif] text-[16px] text-[#404040]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                R$ {mostrarCardDipirona ? formatarValorBR(subtotalRegistroDeProdutos) : formatarValorBR(subtotal)}
              </p>
            </div>

            <div className="h-px bg-[#bdbdbd]" />

            <div className="flex justify-between">
              <p className="font-['Nunito_Sans',sans-serif] font-extrabold text-[20px] text-[#404040]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                Total:
              </p>
              <p className="font-['Nunito_Sans',sans-serif] font-extrabold text-[20px] text-[#404040]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                R$ {mostrarCardDipirona ? formatarValorBR(totalExibidoRegistroDeProdutos) : formatarValorBR(subtotal)}
              </p>
            </div>

            {mostrarCardDipirona && (
              <div className="flex justify-between">
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[16px] text-[#00ae8e]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Economizou
                </p>
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[16px] text-[#00ae8e]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  R$ {formatarValorBR(economizouExibidoRegistroDeProdutos)}
                </p>
              </div>
            )}

            {isFormasDePagamento && tutorialStep === 25 && (
              <>
                <div className="h-px bg-[#bdbdbd]" />
                <div className="flex justify-between">
                  <p className="font-['Nunito_Sans',sans-serif] text-[16px] text-[#404040]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                    {METODO_LABEL_RESUMO[metodoPagamentoAtual]}:
                  </p>
                  <p className="font-['Nunito_Sans',sans-serif] text-[16px] text-[#404040]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                    R$ {formatarValorBR(valorAlvoPagamento / 100)}
                  </p>
                </div>
              </>
            )}

            {isEnvioImpressaoCupom && (tutorialStep === 31 || tutorialStep === 32) && (
              <>
                <div className="h-px bg-[#bdbdbd]" />
                <div className="flex justify-between">
                  <p className="font-['Nunito_Sans',sans-serif] text-[16px] text-[#404040]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                    Débito:
                  </p>
                  <p className="font-['Nunito_Sans',sans-serif] text-[16px] text-[#404040]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                    R$ {formatarValorBR(totalExibidoRegistroDeProdutos)}
                  </p>
                </div>
              </>
            )}

            {isLocalizarPedidoDoDelivery && tutorialStep === 40 && (
              <>
                <div className="h-px bg-[#bdbdbd]" />
                <div className="flex justify-between">
                  <p className="font-['Nunito_Sans',sans-serif] text-[16px] text-[#404040]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                    Débito:
                  </p>
                  <p className="font-['Nunito_Sans',sans-serif] text-[16px] text-[#404040]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                    R$ 15,30
                  </p>
                </div>
              </>
            )}
          </div>

          {isConvenio && (tutorialStep === 46 || tutorialStep === 144) && (
            <div className="bg-[#e8f7ff] flex gap-[10px] items-center px-[18px] py-[6px] w-full">
              <FileBadge2 size={18} className="text-[#17709e] shrink-0" strokeWidth={1.8} />
              <p className="font-['Nunito_Sans',sans-serif] text-[12px] text-[#17709e]">
                <span className="font-bold">Convênio ativo:</span> Unimed Nacional
              </p>
            </div>
          )}

          <div className="h-px bg-[#bdbdbd]" />

          {(isFormasDePagamento && tutorialStep === 22) || (isRegistroDeItensDePedidos && tutorialStep === 145) ? (
            /* Grade de formas de pagamento - passo 22 do fluxo de Formas de
               Pagamento. Substitui o botão "Totalizar Venda" após o
               operador pressionar [SUB TOTAL] no teclado virtual. Layout e
               opções replicam o node 1559:24104 do Figma (2 colunas x 3
               linhas: Dinheiro/PIX, Débito/Crédito, Convênio/PBM) — Convênio
               e PBM aparecem para refletir o PDV real, mas não fazem parte
               deste tutorial (não são clicáveis nem destacáveis). */
            <div className="flex flex-col gap-[12px] p-[16px]">
              {[
                [
                  { metodo: "dinheiro" as MetodoPagamento | null, label: "Dinheiro", subtitulo: "Recebimento em espécie", icone: iconeDinheiro, bg: "#f2fbf9" },
                  { metodo: "pix" as MetodoPagamento | null, label: "PIX", subtitulo: "Pagamento instantâneo", icone: iconePix, bg: "#f2f7fb" },
                ],
                [
                  { metodo: "debito" as MetodoPagamento | null, label: "Débito", subtitulo: "Cartão", icone: iconeDebito, bg: "#f2f8fb" },
                  { metodo: "credito" as MetodoPagamento | null, label: "Crédito", subtitulo: "Cartão", icone: iconeCredito, bg: "#fbf2f8" },
                ],
                [
                  { metodo: null, label: "Convênio", subtitulo: "Benefício corporativo", icone: iconeConvenio, bg: "#f6fbf2" },
                  { metodo: null, label: "PBM", subtitulo: "Benefício empresarial", icone: iconePbm, bg: "#f2fbf6" },
                ],
              ].map((linha, linhaIdx) => (
                <div key={linhaIdx} className="flex gap-[12px] items-start">
                  {linha.map((opcao) => (
                    <div
                      key={opcao.label}
                      className="flex-1 flex items-center gap-[24px] px-[12px] py-[8px] rounded-[8px] border border-[#e5e5e5] bg-white"
                    >
                      <div className="shrink-0 flex items-center justify-center p-[10px] rounded-[8px]" style={{ backgroundColor: opcao.bg }}>
                        <img src={opcao.icone} alt="" className="size-[32px]" />
                      </div>
                      <div className="flex flex-col gap-[4px] items-start min-w-0">
                        <p className="font-['Nunito_Sans',sans-serif] font-extrabold text-[18px] leading-[1.2] text-[#1a1a1a]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                          {opcao.label}
                        </p>
                        <p className="font-['Nunito_Sans',sans-serif] text-[10.8px] leading-[1.2] text-[#747474] whitespace-nowrap" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                          {opcao.subtitulo}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ) : isEnvioImpressaoCupom && (tutorialStep === 31 || tutorialStep === 32) ? (
            /* Pagamento realizado - tela inicial do fluxo de Envio e
               Impressão de Cupom (passo 31, e fundo do modal do passo 32).
               Na 3ª situação (venda sem identificação), a opção [2] é
               "Seguir sem imprimir". */
            <PagamentoRealizadoCard
              opcaoSecundaria={cupomEtapaIndex === 2 ? "semImprimir" : "email"}
              tooltip={tutorialStep === 31 && isTrainingMode ? (
                cupomEtapaIndex === 0 ? (
                  <p>
                    Com o pagamento realizado, escolha como o cliente vai receber o cupom fiscal. Neste exemplo, pressione <span className="font-bold">[1]</span> no teclado virtual para imprimir o cupom.
                  </p>
                ) : cupomEtapaIndex === 1 ? (
                  <p>
                    Com o cliente identificado, o cupom também pode ser enviado para o e-mail cadastrado. Pressione <span className="font-bold">[2]</span> no teclado virtual para enviar o cupom por e-mail.
                  </p>
                ) : (
                  <p>
                    Nesta venda o cliente não foi identificado, então não há e-mail para envio. Neste caso, o cliente pode seguir sem impressão. Pressione <span className="font-bold">[2]</span> no teclado virtual.
                  </p>
                )
              ) : undefined}
            />
          ) : isFormasDePagamento && tutorialStep === 25 ? (
            /* Pagamento realizado - passo 25 do fluxo de Formas de
               Pagamento, ao fim de cada forma de pagamento. O avanço
               acontece ao pressionar [2] (Enviar por e-mail). */
            <PagamentoRealizadoCard
              tooltip={
                <>As opções de emissão de comprovante são exibidas. Neste exemplo, pressione <span className="font-bold">[2]</span> para enviar para o e-mail do cliente.</>
              }
            />
          ) : isLocalizarPedidoDoDelivery && tutorialStep === 40 ? (
            /* Pagamento realizado - passo 40 do fluxo de Localizar Pedido do
               Delivery. O pedido do delivery já chega pago (via Débito,
               feito no momento da compra online), então, diferente dos
               outros fluxos, não há opções de comprovante aqui — a venda
               já está concluída. */
            <PagamentoRealizadoCard semBotoes />
          ) : (
            <div className="flex flex-col items-center justify-center py-[15px]">
              <button className="bg-[#2258e6] flex gap-[8px] items-center justify-center px-[24px] py-[10px] h-[53px] rounded-[8px] w-[460px] hover:bg-[#1a47b8] transition-colors">
                <div className="overflow-clip relative shrink-0 size-[24px]">
                  <div className="absolute inset-[5.21%_13.54%]">
                    <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.5 21.4997">
                      <g>
                        <path d={pdvSvgPaths.p3851fa80} fill="white" />
                        <path d={pdvSvgPaths.p25478480} fill="white" />
                        <path d={pdvSvgPaths.pae5ba00} fill="white" />
                        <path d={pdvSvgPaths.p8335080} fill="white" />
                      </g>
                    </svg>
                  </div>
                </div>
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[20px] text-[#fafafa]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Totalizar Venda
                </p>
                <div className="bg-[rgba(255,255,255,0.2)] px-[8px] py-[4px] rounded-[4px]">
                  <p className="font-['Nunito_Sans',sans-serif] text-[16px] text-[#fafafa]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                    SUB TOTAL
                  </p>
                </div>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Footer na base do PDV */}
      <div className={`transition-all duration-500 ${isTrainingMode && tutorialStep === 1 ? 'relative z-10 ring-2 ring-[#F59E0B] shadow-[0_0_24px_4px_rgba(245,158,11,0.35)]' : ''}`}>
        {isTrainingMode && tutorialStep === 1 && (
          <div className="fade-in-delay absolute bottom-full left-1/2 -translate-x-1/2 mb-3 pointer-events-none">
            <TutorialTooltip width={560}>
              Quando o valor em caixa atingir o limite configurado para a unidade, o PDV exibirá um aviso discreto ao operador solicitando a realização da Sangria de Caixa. A mensagem foi projetada para informar a necessidade da operação sem evidenciar que o caixa está com elevado volume de numerário.
            </TutorialTooltip>
          </div>
        )}
        {isSangriaDeCaixa && <Frame19557 />}
      </div>

      {/* Fluxo animado de Sangria/Suprimento (telas do gerente): após a
          senha, segue direto para os motivos (step 6), sem a antiga tela de
          seleção Realizar Sangria / Consultar Suprimento. */}
      {isTrainingMode && tutorialStep === 4 && (
        isSuprimentoAdicional
          ? <SangriaFlow onAuthComplete={() => setTutorialStep(6)} trilha="Suprimento de Caixa" />
          : <SangriaFlow onAuthComplete={() => setTutorialStep(6)} />
      )}

      {/* Motivos Sangria - step 6 */}
      {isTrainingMode && tutorialStep === 6 && (
        <div className="absolute inset-0 z-[40] rounded-[20px] overflow-hidden">
          {isSuprimentoAdicional ? <SuprimentoResumoScreen selectedIndex={motivoIndex} /> : <Home4 selectedIndex={motivoIndex} />}
          {/* Faixa explicativa - posicionada abaixo da tabela */}
          <div className="fade-in-delay absolute bottom-[112px] left-0 right-0 px-[32px]">
            <div className="bg-[rgba(15,15,15,0.88)] flex gap-[20px] items-center px-[28px] py-[18px] rounded-[10px] w-full border border-white/8 shadow-[0_4px_24px_rgba(0,0,0,0.4)]" style={{ backdropFilter: 'blur(8px)' }}>
              <div className="shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" />
                  <path d="M12 8v4M12 16h.01" stroke="rgba(255,255,255,0.6)" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <p className="font-['Nunito_Sans',sans-serif] text-[20px] text-[rgba(255,255,255,0.75)] leading-[1.6]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                {isSuprimentoInicial ? (
                  <>
                    Selecione na lista o tipo de suprimento que deseja realizar. Nesta tela, a opção{" "}
                    <span className="font-bold text-white">"Suprimento Inicial"</span> já aparece previamente selecionada, pois é o motivo mais utilizado nos suprimentos de caixa. As teclas{" "}
                    <span className="font-bold text-white">V</span> (↑) e <span className="font-bold text-white">K</span> (↓) podem ser utilizadas para escolher outros motivos. Neste exemplo, prossiga com Suprimento Inicial.
                  </>
                ) : isSuprimentoAdicional ? (
                  <>
                    Selecione na lista o tipo de suprimento que deseja realizar. Nesta tela, a opção{" "}
                    <span className="font-bold text-white">"Suprimento Inicial"</span> já aparece previamente selecionada, pois é o motivo mais utilizado nos suprimentos de caixa. Use as teclas{" "}
                    <span className="font-bold text-white">V</span> (↑) e <span className="font-bold text-white">K</span> (↓) para escolher outro motivo. Neste exemplo, navegue entre as opções para selecionar{" "}
                    <span className="font-bold text-white">"Suprimento Complementar"</span>.
                  </>
                ) : (
                  <>
                    Para realizar a sangria, o usuário pode selecionar o tipo de sangria que deseja executar. Nessa tela, a opção{" "}
                    <span className="font-bold text-white">"Remessa Urna"</span> já aparece previamente selecionada, pois é o motivo mais utilizado nas sangrias de caixa. Use as teclas{" "}
                    <span className="font-bold text-white">V</span> (↑) e <span className="font-bold text-white">K</span> (↓) para escolher outro motivo.
                  </>
                )}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Valor da Retirada - step 7 */}
      {(isTrainingMode && tutorialStep === 7) && (
        <div className="absolute inset-0 z-[40] rounded-[20px] overflow-hidden">
          {isSuprimentoAdicional ? <SuprimentoValorScreen valorCents={valorRetirada} isSuprimentoInicial={isSuprimentoInicial} /> : <ValorRetiradaScreen valorCents={valorRetirada} />}
        </div>
      )}

      {/* Comprovante / Encerramento - step 9 */}
      {isTrainingMode && tutorialStep === 9 && (
        <div className="absolute inset-0 z-[40] rounded-[20px] overflow-hidden">
          {isSuprimentoAdicional ? (
            <SuprimentoComprovanteScreen valorCents={20000} saldoAnteriorCents={50} isSuprimentoInicial={isSuprimentoInicial} />
          ) : (
            <ComprovanteScreen valorCents={100000} saldoAnteriorCents={125000} />
          )}
        </div>
      )}

      {/* Fluxo de Formas de Pagamento - telas de tela cheia (steps 23 a 30) */}
      {isFormasDePagamento && tutorialStep === 23 && (
        <div className="absolute inset-0 z-[40] rounded-[20px] overflow-hidden">
          <PagamentoValorScreen valorCents={valorPagamento} valorAlvoCents={valorAlvoPagamento} metodo={metodoPagamentoAtual} />
        </div>
      )}
      {isFormasDePagamento && tutorialStep === 24 && (
        <div className="absolute inset-0 z-[40] rounded-[20px] overflow-hidden">
          <GavetaTrocoScreen valorRecebidoCents={valorPagamento} totalCents={4654} />
        </div>
      )}
      {isFormasDePagamento && tutorialStep === 26 && (
        <div className="absolute inset-0 z-[40] rounded-[20px] overflow-hidden">
          <ObrigadoScreen />
        </div>
      )}
      {isEnvioImpressaoCupom && tutorialStep === 34 && (
        <div className="absolute inset-0 z-[40] rounded-[20px] overflow-hidden">
          <ObrigadoScreen />
        </div>
      )}
      {isRegistroDeItensDePedidos && tutorialStep === 36 && (
        <div className="absolute inset-0 z-[40] rounded-[20px] overflow-hidden">
          <SelecionePedidoScreen pedidoSelecionado={pedidoSelecionado} />
        </div>
      )}
      {isLocalizarPedidoDoDelivery && tutorialStep === 39 && (
        <div className="absolute inset-0 z-[40] rounded-[20px] overflow-hidden">
          <InformeOVScreen ovNumero={ovNumero} ovCompleto={ovNumero.length === OV_EXEMPLO.length} />
        </div>
      )}
      {isConvenio && tutorialStep === 41 && (
        <div className="absolute inset-0 z-[40] rounded-[20px] overflow-hidden">
          <ConvenioEscolhaScreen />
        </div>
      )}
      {isConvenio && tutorialStep === 42 && (
        <div className="absolute inset-0 z-[40] rounded-[20px] overflow-hidden">
          <OutrosConveniosScreen
            codigo={convenioCodigo}
            codigoCompleto={convenioCodigo.length === CONVENIO_CODIGO_EXEMPLO.length}
            lista={convenioCodigo.length === 0 ? CONVENIOS_LISTA : CONVENIOS_LISTA.filter(c => c.codigo.startsWith(convenioCodigo))}
          />
        </div>
      )}
      {isConvenio && tutorialStep === 43 && (
        <div className="absolute inset-0 z-[40] rounded-[20px] overflow-hidden">
          <ConvenioCpfScreen cpfFormatado={formatCpf(convenioCpf)} cpfCompleto={convenioCpf.length === CPF_EXEMPLO.length} />
        </div>
      )}
      {isConvenio && tutorialStep === 44 && (
        <div className="absolute inset-0 z-[40] rounded-[20px] overflow-hidden">
          <ConvenioCarregandoScreen />
        </div>
      )}
      {isConvenio && tutorialStep === 45 && (
        <div className="absolute inset-0 z-[40] rounded-[20px] overflow-hidden">
          <ConvenioAguardandoScreen />
        </div>
      )}
      {(isLiberacaoComReceita || isLiberacaoManual) && tutorialStep === 47 && !showAberturaGerenteMatricula && !showAberturaGerenteSenha && (
        <div className="absolute inset-0 z-[40] rounded-[20px] overflow-hidden">
          <ReceitaScreen numero={receitaNumero} numeroCompleto={receitaNumero.length === RECEITA_EXEMPLO.length} semReceita={isLiberacaoManual} />
        </div>
      )}
      {/* Consulta de Preço - autorização do gerente (passo 156) logo após a
          tecla [L] Consulta Item, antes da leitura do produto (passo 49). */}
      {isTrainingMode && isConsultaDePreco && tutorialStep === 156 && (
        <SangriaFlow onAuthComplete={() => setTutorialStep(49)} trilha="Consulta Item" />
      )}
      {isConsultaDePreco && tutorialStep === 49 && (
        <div className="absolute inset-0 z-[40] rounded-[20px] overflow-hidden">
          <ConsultaValorInputScreen />
          <div className="fade-in-delay absolute bottom-[112px] left-0 right-0 px-[32px]">
            <div className="bg-[rgba(15,15,15,0.88)] flex gap-[20px] items-center px-[28px] py-[18px] rounded-[10px] w-full border border-white/8 shadow-[0_4px_24px_rgba(0,0,0,0.4)]" style={{ backdropFilter: 'blur(8px)' }}>
              <div className="shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" />
                  <path d="M12 8v4M12 16h.01" stroke="rgba(255,255,255,0.6)" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <p className="font-['Nunito_Sans',sans-serif] text-[20px] text-[rgba(255,255,255,0.75)] leading-[1.6]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                <span className="font-bold text-white">Escaneie o produto para consulta.</span>
                <br />
                Neste exemplo, vamos simular o uso do leitor para escanear o código de barras do produto. Clique no botão abaixo para seguir.
              </p>
            </div>
          </div>
        </div>
      )}
      {isConsultaDePreco && tutorialStep === 50 && (
        <div className="absolute inset-0 z-[40] rounded-[20px] overflow-hidden">
          <ConsultaValorResultadoScreen />
        </div>
      )}
      {isFormasDePagamento && tutorialStep === 27 && (
        <div className="absolute inset-0 z-[40] rounded-[20px] overflow-hidden">
          <PixAguardandoScreen />
        </div>
      )}
      {isFormasDePagamento && tutorialStep === 28 && (
        <div className="absolute inset-0 z-[40] rounded-[20px] overflow-hidden">
          <PagamentoValorScreen valorCents={valorPagamento} valorAlvoCents={valorAlvoPagamento} metodo={metodoPagamentoAtual} mostrarTooltip={false} />
          <MaquininhaAguardandoScreen metodo={pagamentoEtapaIndex === 2 ? "debito" : "credito"} />
        </div>
      )}
      {isFormasDePagamento && tutorialStep === 29 && (
        <div className="absolute inset-0 z-[40] rounded-[20px] overflow-hidden">
          <CreditoCategoriasScreen selectedIndex={categoriaPromocionalIndex} />
        </div>
      )}
      {isFormasDePagamento && tutorialStep === 30 && (
        <div className="absolute inset-0 z-[40] rounded-[20px] overflow-hidden">
          <CreditoParcelasScreen selectedIndex={parcelaIndex} />
        </div>
      )}

      {/* Fluxo de Cancelamento Parcial - telas de tela cheia (passos 0 e 52
          a 62). Sem z-index (só "isolate"): ficam acima do PDV padrão pela
          ordem no DOM, mas abaixo do overlay "Iniciar Treinamento", do
          banner de boas-vindas e dos banners pretos. */}
      {isCancelamentoParcial && [0, 52, 53, 55, 56, 57, 58, 59, 60, 62].includes(tutorialStep) && (
        <div className="absolute inset-0 isolate rounded-[20px] overflow-hidden">
          {(tutorialStep === 0 || tutorialStep === 52) && <CancelamentoVendaScreen modo="venda" />}
          {tutorialStep === 53 && (
            <CancelamentoVendaScreen modo="venda">
              <CancelamentoItemModal />
              <div className="fade-in-delay absolute bottom-[220px] left-1/2 -translate-x-1/2 z-[35] pointer-events-none">
                <TutorialTooltip width={700}>
                  Será exibido um modal informando que o cancelamento do item requer autorização do gerente. Para prosseguir com a operação, pressione a tecla <span className="font-bold">[Entra]</span>, confirmando que está ciente dessa exigência e concordando em solicitar a autorização necessária.
                </TutorialTooltip>
              </div>
            </CancelamentoVendaScreen>
          )}
          {(tutorialStep === 55 || tutorialStep === 57) && <CancelamentoVendaScreen modo="cancelar" />}
          {tutorialStep === 56 && (
            <CancelamentoVendaScreen
              modo="cancelar"
              valorCampo={ITENS_CANCELAMENTO_PARCIAL[0].ref}
              destacadoNumero={1}
              tooltipItens={
                <TutorialTooltip width={520}>
                  O primeiro item da lista foi destacado. As teclas <span className="font-bold">[V]</span> (↑) e <span className="font-bold">[K]</span> (↓) movem o destaque entre os itens da venda. Clique em <span className="font-bold">Próximo</span> para conhecer outra forma de indicar o produto.
                </TutorialTooltip>
              }
            />
          )}
          {tutorialStep === 58 && (
            <CancelamentoVendaScreen
              modo="cancelar"
              valorCampo={ITENS_CANCELAMENTO_PARCIAL[0].ref}
              itens={[ITENS_CANCELAMENTO_PARCIAL[0]]}
              destacadoNumero={1}
              tooltipItens={
                <TutorialTooltip width={520}>
                  O produto escaneado foi localizado e está pronto para ser cancelado. Clique em <span className="font-bold">Próximo</span> para conhecer a última forma de indicar o produto.
                </TutorialTooltip>
              }
            />
          )}
          {(tutorialStep === 59 || tutorialStep === 60) && (
            <CancelamentoVendaScreen
              modo="cancelar"
              valorCampo={cancelamentoCodigo}
              itens={filtrarItensCancelamento(cancelamentoCodigo)}
              destacadoNumero={tutorialStep === 60 ? 1 : undefined}
              tooltipCampo={
                <TutorialTooltip width={520}>
                  {tutorialStep === 59 ? (
                    <>Também é possível digitar o código do produto. A lista é filtrada em tempo real. Neste exemplo, clique em <span className="font-bold">Exibir Teclado</span> e digite <span className="font-bold">300</span>.</>
                  ) : (
                    <>O produto foi localizado pelo código digitado e está pronto para ser cancelado. Pressione <span className="font-bold">[Entra]</span> no teclado virtual para seguir com o cancelamento.</>
                  )}
                </TutorialTooltip>
              }
            />
          )}
          {tutorialStep === 62 && (
            <CancelamentoVendaScreen
              modo="venda"
              canceladoNumero={1}
              tooltipItens={
                <TutorialTooltip width={520}>
                  O item cancelado permanece na lista, sinalizado como <span className="font-bold">Cancelado</span>, e os valores da venda são atualizados. Os demais itens continuam registrados.
                </TutorialTooltip>
              }
            />
          )}
        </div>
      )}
      {isCancelamentoParcial && tutorialStep === 61 && (
        <div className="absolute inset-0 isolate rounded-[20px] overflow-hidden">
          <CancelamentoMotivoScreen
            selectedIndex={motivoCancelamentoIndex}
            item={ITENS_CANCELAMENTO_PARCIAL[0]}
            tooltip={
              <TutorialTooltip width={560}>
                Selecione o motivo do cancelamento. Use as teclas <span className="font-bold">[V]</span> (↑) e <span className="font-bold">[K]</span> (↓) para navegar entre as opções e pressione <span className="font-bold">[Entra]</span> para confirmar.
              </TutorialTooltip>
            }
          />
        </div>
      )}
      {/* Fluxo de Cancelamento Total - telas de tela cheia (passos 0 e 63 a
          67). A venda já foi totalizada e está na etapa de pagamento, por
          isso a tela de boas-vindas é a de pagamento em dinheiro (Dinheiro/Troco)
          do fluxo de Formas de Pagamento, ainda sem valor recebido. */}
      {isCancelamentoTotal && [0, 63, 64].includes(tutorialStep) && (
        <div className="absolute inset-0 isolate rounded-[20px] overflow-hidden">
          <GavetaTrocoScreen valorRecebidoCents={0} totalCents={4654} />
          {tutorialStep === 64 && (
            <>
              <CancelamentoItemModal
                titulo="Cancelamento de Venda"
                texto="Para realizar o cancelamento da venda será necessária a autorização do gerente. Pressione [ENTRA] para confirmar ou [VOLTA] para cancelar."
              />
              <div className="fade-in-delay absolute bottom-[220px] left-1/2 -translate-x-1/2 z-[35] pointer-events-none">
                <TutorialTooltip width={700}>
                  Será exibido um modal informando que o cancelamento da venda requer autorização do gerente. Ao confirmar, <span className="font-bold">todos os produtos registrados nesta venda serão removidos</span>. Para prosseguir, pressione a tecla <span className="font-bold">[Entra]</span>.
                </TutorialTooltip>
              </div>
            </>
          )}
        </div>
      )}
      {isCancelamentoTotal && tutorialStep === 66 && (
        <div className="absolute inset-0 isolate rounded-[20px] overflow-hidden">
          <CancelamentoMotivoScreen
            selectedIndex={motivoCancelamentoVendaIndex}
            trilha="Cancelamento de Venda"
            titulo="Selecione o Motivo"
            motivos={MOTIVOS_CANCELAMENTO_VENDA}
            tooltip={
              <TutorialTooltip width={560}>
                Selecione o motivo do cancelamento da venda. Use as teclas <span className="font-bold">[V]</span> (↑) e <span className="font-bold">[K]</span> (↓) para navegar entre as opções e pressione <span className="font-bold">[Entra]</span> para confirmar.
              </TutorialTooltip>
            }
          />
        </div>
      )}
      {/* Fluxo de DDG - telas de tela cheia (passos 0 e 68 a 75), sobre a
          mesma venda em andamento do Cancelamento Parcial. */}
      {isDdg && [0, 68, 69, 71, 75].includes(tutorialStep) && (
        <div className="absolute inset-0 isolate rounded-[20px] overflow-hidden">
          {(tutorialStep === 0 || tutorialStep === 68) && <CancelamentoVendaScreen modo="venda" />}
          {tutorialStep === 69 && (
            <CancelamentoVendaScreen modo="venda">
              <CancelamentoItemModal
                titulo="Desconto do Gerente"
                texto="Para realizar a aplicação deste desconto será necessária a autorização do gerente. Pressione [ENTRA] para confirmar ou [VOLTA] para cancelar."
                icone={<Coins size={32} className="text-[#00ae8e]" strokeWidth={1.8} />}
                iconeFundo="#f2fbf9"
              />
              <div className="fade-in-delay absolute bottom-[220px] left-1/2 -translate-x-1/2 z-[35] pointer-events-none">
                <TutorialTooltip width={700}>
                  Será exibido um modal informando que a aplicação do desconto requer autorização do gerente. Para prosseguir com a operação, pressione a tecla <span className="font-bold">[Entra]</span>, confirmando que está ciente dessa exigência e concordando em solicitar a autorização necessária.
                </TutorialTooltip>
              </div>
            </CancelamentoVendaScreen>
          )}
          {tutorialStep === 71 && (
            <CancelamentoVendaScreen
              modo="venda"
              destacadoNumero={ddgItemIndex + 1}
              avisoItens="Selecione o item e tecle [Entra] para aplicar o desconto"
            />
          )}
          {tutorialStep === 75 && (
            <CancelamentoVendaScreen
              modo="venda"
              itensVenda={ITENS_VENDA_COM_DDG}
              ddgNumero={1}
              tooltipItem={{
                numero: 1,
                conteudo: (
                  <TutorialTooltip width={460}>
                    O preço da Dipirona foi reduzido de <span className="font-bold">R$ 8,50</span> para <span className="font-bold">R$ 7,80</span> por unidade. Com 2 unidades, o Preço Final passou de R$ 17,00 para <span className="font-bold">R$ 15,60</span>, e o Resumo da Venda foi atualizado.
                  </TutorialTooltip>
                ),
              }}
            />
          )}
        </div>
      )}
      {isDdg && [72, 73, 74].includes(tutorialStep) && (
        <div className="absolute inset-0 isolate rounded-[20px] overflow-hidden">
          {tutorialStep === 72 && (
            <DdgMotivoScreen
              selectedIndex={ddgMotivoIndex}
              item={ITENS_CANCELAMENTO_PARCIAL[0]}
              tooltip={
                <TutorialTooltip width={560}>
                  Selecione o motivo do desconto. Use as teclas <span className="font-bold">[V]</span> (↑) e <span className="font-bold">[K]</span> (↓) para navegar entre as opções e pressione <span className="font-bold">[Entra]</span> para confirmar.
                </TutorialTooltip>
              }
            />
          )}
          {tutorialStep === 73 && (
            <DdgModoScreen
              item={ITENS_CANCELAMENTO_PARCIAL[0]}
              motivo={MOTIVOS_DDG[ddgMotivoIndex]}
            />
          )}
          {tutorialStep === 74 && (
            <DdgValorScreen
              item={ITENS_CANCELAMENTO_PARCIAL[0]}
              motivo={MOTIVOS_DDG[ddgMotivoIndex]}
              valorCents={ddgValorCents}
              tooltip={
                <TutorialTooltip width={560}>
                  {ddgValorCents === VALOR_DDG_EXEMPLO_CENTS ? (
                    <>Pressione <span className="font-bold">[Entra]</span> para aplicar o novo preço.</>
                  ) : (
                    <>Informe o novo preço do produto, respeitando o menor valor permitido. Neste exemplo, clique em <span className="font-bold">Exibir Teclado</span> e digite <span className="font-bold">R$ 7,80</span>.</>
                  )}
                </TutorialTooltip>
              }
            />
          )}
        </div>
      )}
      {isTrainingMode && isDdg && tutorialStep === 70 && (
        <SangriaFlow onAuthComplete={() => setTutorialStep(71)} trilha="Desconto do Gerente" />
      )}

      {/* Fluxo de Reimpressão de Comprovantes - os passos 102 e 109 usam o
          PDV padrão; a tecla [E] Fita Detalhe leva direto à autorização do
          gerente (passo 103), e os passos 104 a 108 são telas cheias. */}
      {isTrainingMode && isReimpressaoDeComprovantes && tutorialStep === 103 && (
        <SangriaFlow onAuthComplete={() => { setReimpressaoIndex(0); setTutorialStep(104); }} trilha="Fita Detalhe" />
      )}
      {isReimpressaoDeComprovantes && tutorialStep >= 104 && tutorialStep <= 108 && (
        <div className="absolute inset-0 isolate rounded-[20px] overflow-hidden">
          {tutorialStep === 104 && (
            <ReimpressaoListaScreen
              trilha="Fita Detalhe"
              titulo="Selecione a função"
              etapa={1}
              opcoes={FUNCOES_FITA_DETALHE}
              selecionadoIndex={reimpressaoIndex}
              tooltip={
                <TutorialTooltip width={600} seta="cima">
                  {reimpressaoIndex === 2 ? (
                    <>Pressione <span className="font-bold">[Entra]</span> para seguir com a reimpressão do cupom fiscal.</>
                  ) : (
                    <>Neste exemplo, vamos reimprimir o cupom fiscal de uma venda. Use as teclas <span className="font-bold">[V]</span> (↑) e <span className="font-bold">[K]</span> (↓) para selecionar <span className="font-bold">Reimprimir Cupom Fiscal</span> e pressione <span className="font-bold">[Entra]</span>.</>
                  )}
                </TutorialTooltip>
              }
            />
          )}
          {tutorialStep === 105 && (
            <ReimpressaoCampoScreen
              trilha="Fita Detalhe/Reimprimir Cupom Fiscal"
              titulo="Data da compra"
              etapa={2}
              rotulo="Digite a data da compra"
              placeholder="00/00/0000"
              valor={formatarDataReimpressao(reimpressaoValor)}
              completo={reimpressaoValor === DATA_REIMPRESSAO_EXEMPLO}
              larguraCampo={544}
              fonteCampo="font-['Geist',sans-serif] text-[17px] leading-[20px]"
              tooltip={
                <TutorialTooltip width={560} seta="cima">
                  {reimpressaoValor === DATA_REIMPRESSAO_EXEMPLO ? (
                    <>Pressione <span className="font-bold">[Entra]</span> para exibir a fita detalhe desta data.</>
                  ) : (
                    <>Informe a data da compra para consultar as operações realizadas no PDV. Neste exemplo, clique em <span className="font-bold">Exibir Teclado</span> e digite <span className="font-bold">{formatarDataReimpressao(DATA_REIMPRESSAO_EXEMPLO)}</span>.</>
                  )}
                </TutorialTooltip>
              }
            />
          )}
          {tutorialStep === 106 && <FitaDetalheCupomScreen trilha="Fita Detalhe/Reimprimir Cupom Fiscal" />}
          {tutorialStep === 107 && (
            <ReimpressaoListaScreen
              trilha="Reimpressão"
              titulo="Escolha a opção"
              opcoes={OPCOES_REIMPRESSAO}
              selecionadoIndex={reimpressaoIndex}
              margemTopo={32}
              tooltip={
                <TutorialTooltip width={600} seta="cima">
                  {reimpressaoIndex === 1 ? (
                    <>Pressione <span className="font-bold">[Entra]</span> para informar o número da nota fiscal.</>
                  ) : (
                    <>O cupom pode ser localizado pelo <span className="font-bold">NSU</span> ou pelo número da nota fiscal (<span className="font-bold">NR-NF</span>). Neste exemplo, use as teclas <span className="font-bold">[V]</span> (↑) e <span className="font-bold">[K]</span> (↓) para selecionar <span className="font-bold">NR-NF</span> e pressione <span className="font-bold">[Entra]</span>.</>
                  )}
                </TutorialTooltip>
              }
            />
          )}
          {tutorialStep === 108 && (
            <ReimpressaoCampoScreen
              trilha="Reimpressão"
              titulo="Informe o número da nota"
              rotulo="NR-NF"
              placeholder="Digite o número da nota"
              valor={reimpressaoValor}
              completo={reimpressaoValor === NOTA_REIMPRESSAO_EXEMPLO}
              larguraCampo={544}
              margemTopo={32}
              fonteCampo="font-['Nunito_Sans',sans-serif] font-medium text-[20px] leading-[1.2]"
              tooltip={
                <TutorialTooltip width={560} seta="cima">
                  {reimpressaoValor === NOTA_REIMPRESSAO_EXEMPLO ? (
                    <>Pressione <span className="font-bold">[Entra]</span> para reimprimir o cupom fiscal.</>
                  ) : (
                    <>Informe o número da nota fiscal da venda. Neste exemplo, clique em <span className="font-bold">Exibir Teclado</span> e digite <span className="font-bold">{NOTA_REIMPRESSAO_EXEMPLO}</span>.</>
                  )}
                </TutorialTooltip>
              }
            />
          )}
        </div>
      )}

      {/* Fluxo de Saída do Operador - a tecla [B] Saída Operador (passo 125,
          PDV padrão) abre o modal de confirmação (passo 126), seguido da
          autorização do gerente (passo 127) e da tela de entrada de um novo
          operador (passo 128), onde o fluxo termina. */}
      {isSaidaDoOperador && tutorialStep === 126 && (
        <div className="absolute inset-0 isolate rounded-[20px] overflow-hidden">
          <CancelamentoItemModal
            titulo="Saída de Operador"
            texto="Deseja remover o operador atual? Pressione [ENTRA] para confirmar ou [VOLTA] para cancelar."
            icone={<UserMinus size={32} className="text-[#ed403d]" strokeWidth={1.8} />}
            iconeFundo="#ffd8d7"
          />
          <div className="fade-in-delay absolute bottom-[220px] left-1/2 -translate-x-1/2 z-[35] pointer-events-none">
            <TutorialTooltip width={640}>
              Confirme a saída do operador atual pressionando a tecla <span className="font-bold">[Entra]</span>. Em seguida, será necessária a autorização do gerente.
            </TutorialTooltip>
          </div>
        </div>
      )}
      {isTrainingMode && isSaidaDoOperador && tutorialStep === 127 && (
        <SangriaFlow onAuthComplete={() => setTutorialStep(128)} trilha="Saída de Operador" />
      )}
      {((isSaidaDoOperador && tutorialStep === 128) || (isFechamentoDeCaixa && [0, 129, 130].includes(tutorialStep))) && (
        <div className="absolute inset-0 isolate rounded-[20px] overflow-hidden">
          <EntradaOperadorScreen campo="matricula" />
        </div>
      )}

      {/* Fluxo de PBM - seleção do programa (passo 138), CPF (passo 139),
          número da autorização (passo 140) e validação (passo 141). */}
      {isPbm && tutorialStep >= 138 && tutorialStep <= 141 && (
        <div className="absolute inset-0 isolate rounded-[20px] overflow-hidden">
          {tutorialStep === 138 && <PbmProgramasScreen />}
          {tutorialStep === 139 && (
            <PbmCpfScreen
              cpfFormatado={formatCpf(cpf)}
              cpfCompleto={cpf.length === CPF_EXEMPLO.length}
              tooltip={
                <TutorialTooltip width={560} seta="cima">
                  {cpf.length === CPF_EXEMPLO.length ? (
                    <>O CPF foi informado. Pressione <span className="font-bold">[Entra]</span> para continuar.</>
                  ) : (
                    <>A Epharma exige a identificação do cliente antes da validação. Neste exemplo, clique em <span className="font-bold">Exibir Teclado</span> e digite o CPF <span className="font-bold">111.222.333-00</span>.</>
                  )}
                </TutorialTooltip>
              }
            />
          )}
          {tutorialStep === 140 && (
            <PbmAutorizacaoScreen
              autorizacao={pbmAutorizacao}
              tooltip={
                <TutorialTooltip width={560} seta="cima">
                  {pbmAutorizacao === AUTORIZACAO_PBM_EXEMPLO ? (
                    <>Pressione <span className="font-bold">[Entra]</span> para validar a pré-autorização.</>
                  ) : (
                    <>Informe o número da autorização do benefício. Neste exemplo, clique em <span className="font-bold">Exibir Teclado</span> e digite <span className="font-bold">{AUTORIZACAO_PBM_EXEMPLO}</span>.</>
                  )}
                </TutorialTooltip>
              }
            />
          )}
          {tutorialStep === 141 && (
            <PbmValidandoScreen
              tooltip={
                <TutorialTooltip width={560} seta="cima">
                  Nesta etapa, o sistema valida a pré-autorização junto ao programa. Clique em <span className="font-bold">Próximo</span> para continuar.
                </TutorialTooltip>
              }
            />
          )}
        </div>
      )}

      {/* Simulação do escaneamento de um produto (botão "Escanear Produtos"). */}
      {escaneamentoDestino !== null && (
        <EscaneamentoOverlay
          objeto={isRegistroDeItensDePedidos ? "filipeta" : "produto"}
          onConcluido={() => { setTutorialStep(escaneamentoDestino); setEscaneamentoDestino(null); }}
        />
      )}

      {/* Fluxo do Encantômetro - telas operadas pelo cliente, animadas
          automaticamente (passo 135) até a conclusão (passo 136). As
          boas-vindas (passo 0) e a apresentação dos modelos (passo 155) já
          exibem a primeira tela do fluxo. */}
      {isEncantometro && [0, 135, 136, 155].includes(tutorialStep) && (
        <div className="absolute inset-0 isolate rounded-[20px] overflow-hidden">
          <EncantometroScreen fase={tutorialStep === 0 || tutorialStep === 155 ? "inicial" : tutorialStep === 136 ? "obrigado" : encantometroFase} />
        </div>
      )}

      {/* Fluxo de Fechamento de Caixa - a tecla [K] Fechamento (passo 129, na
          tela "Entrada de Operador ou Fechamento") abre o modal do Fechamento
          Z (passo 130), seguido da autorização do gerente (passo 131), do
          processamento animado (passo 132), do fechamento fiscal realizado
          (passo 133) e da tela de caixa fechado (passo 134). */}
      {isFechamentoDeCaixa && tutorialStep === 130 && (
        <div className="absolute inset-0 isolate rounded-[20px] overflow-hidden">
          <CancelamentoItemModal
            titulo="Fechamento Z"
            texto="Para realizar o Fechamento Z será necessária a autorização do gerente. Pressione [ENTRA] para confirmar ou [VOLTA] para cancelar."
            icone={<CirclePower size={32} className="text-[#929292]" strokeWidth={1.8} />}
            iconeFundo="#f3f3f3"
          />
          <div className="fade-in-delay absolute bottom-[220px] left-1/2 -translate-x-1/2 z-[35] pointer-events-none">
            <TutorialTooltip width={640}>
              Confirme o Fechamento Z pressionando a tecla <span className="font-bold">[Entra]</span>. Em seguida, será necessária a autorização do gerente.
            </TutorialTooltip>
          </div>
        </div>
      )}
      {isTrainingMode && isFechamentoDeCaixa && tutorialStep === 131 && (
        <SangriaFlow onAuthComplete={() => setTutorialStep(132)} trilha="Fechamento Z" />
      )}
      {isFechamentoDeCaixa && tutorialStep >= 132 && tutorialStep <= 134 && (
        <div className="absolute inset-0 isolate rounded-[20px] overflow-hidden">
          {tutorialStep === 132 && <FechamentoZProcessandoScreen onConcluido={() => setTutorialStep(133)} />}
          {tutorialStep === 133 && (
            <FechamentoZRealizadoScreen
              tooltip={
                <TutorialTooltip width={600}>
                  O Fechamento Z foi concluído e o movimento do PDV foi consolidado. Pressione <span className="font-bold">[Entra]</span> para encerrar o caixa.
                </TutorialTooltip>
              }
            />
          )}
          {tutorialStep === 134 && <CaixaFechadoScreen />}
        </div>
      )}

      {/* Fluxo de Relatórios - a tecla [P]
          Leitura X (etapa 0, PDV padrão) abre a escolha da leitura (etapa
          1), seguida da autorização do gerente (etapa 2), do processamento
          (etapa 3) e do relatório impresso (etapa 4). */}
      {isLeituraX && etapaLeituraX === 1 && (
        <div className="absolute inset-0 z-[40] rounded-[20px] overflow-hidden">
          <LeituraXOpcoesSheet
            tooltip={isLeituraOperador
              ? <>Escolha o tipo de Leitura. Neste exemplo, vamos começar pela <span className="font-bold text-white">[1] Leitura do Operador</span>. Pressione a tecla <span className="font-bold text-white">[1]</span> no teclado virtual. Em seguida, será necessária a autorização do gerente.</>
              : <>Agora, vamos emitir a <span className="font-bold text-white">[2] Leitura do Dia</span>. Pressione a tecla <span className="font-bold text-white">[2]</span> no teclado virtual. Em seguida, será necessária a autorização do gerente.</>}
          />
        </div>
      )}
      {isTrainingMode && isLeituraX && etapaLeituraX === 2 && (
        <SangriaFlow onAuthComplete={() => setTutorialStep(leituraXBase + 3)} trilha={trilhaLeituraX(tipoLeituraX)} />
      )}
      {isLeituraX && etapaLeituraX >= 3 && (
        <div className="absolute inset-0 isolate rounded-[20px] overflow-hidden">
          {etapaLeituraX === 3 && <LeituraXProcessandoScreen tipo={tipoLeituraX} />}
          {etapaLeituraX === 4 && (
            <LeituraXConcluidaScreen tipo={tipoLeituraX} />
          )}
        </div>
      )}

      {/* Fluxo de Detalhe da Venda - mesmo início da Reimpressão de
          Comprovantes (tecla [E] Fita Detalhe no passo 110 e autorização do
          gerente no passo 111), seguido da função Fita Detalhe (passo 112),
          da data (passo 113) e do extrato (passo 114). */}
      {isTrainingMode && isDetalheDaVenda && tutorialStep === 111 && (
        <SangriaFlow onAuthComplete={() => { setReimpressaoIndex(0); setTutorialStep(112); }} trilha="Fita Detalhe" />
      )}
      {isDetalheDaVenda && tutorialStep >= 112 && tutorialStep <= 114 && (
        <div className="absolute inset-0 isolate rounded-[20px] overflow-hidden">
          {tutorialStep === 112 && (
            <ReimpressaoListaScreen
              trilha="Fita Detalhe"
              titulo="Selecione a função"
              etapa={1}
              opcoes={FUNCOES_FITA_DETALHE}
              selecionadoIndex={reimpressaoIndex}
              tooltip={
                <TutorialTooltip width={600} seta="cima">
                  {reimpressaoIndex === 1 ? (
                    <>Pressione <span className="font-bold">[Entra]</span> para consultar a fita detalhe.</>
                  ) : (
                    <>Use as teclas <span className="font-bold">[V]</span> (↑) e <span className="font-bold">[K]</span> (↓) para selecionar <span className="font-bold">Fita Detalhe</span> e pressione <span className="font-bold">[Entra]</span>.</>
                  )}
                </TutorialTooltip>
              }
            />
          )}
          {tutorialStep === 113 && (
            <ReimpressaoCampoScreen
              trilha="Fita Detalhe"
              titulo="Data da compra"
              etapa={2}
              rotulo="Digite a data da compra"
              placeholder="00/00/0000"
              valor={formatarDataReimpressao(reimpressaoValor)}
              completo={reimpressaoValor === DATA_REIMPRESSAO_EXEMPLO}
              larguraCampo={544}
              fonteCampo="font-['Geist',sans-serif] text-[17px] leading-[20px]"
              tooltip={
                <TutorialTooltip fitContent seta="cima">
                  {reimpressaoValor === DATA_REIMPRESSAO_EXEMPLO ? (
                    <>Pressione <span className="font-bold">[Entra]</span> para exibir a fita detalhe desta data.</>
                  ) : (
                    <>Informe a data desejada para filtrar as vendas realizadas no PDV.<br />Neste exemplo, clique em <span className="font-bold">Exibir Teclado</span> e digite <span className="font-bold">{formatarDataReimpressao(DATA_REIMPRESSAO_EXEMPLO)}</span>.</>
                  )}
                </TutorialTooltip>
              }
            />
          )}
          {tutorialStep === 114 && (
            <FitaDetalheCupomScreen
              trilha="Fita Detalhe"
              tooltip={
                <TutorialTooltip width={640}>
                  A Fita Detalhe exibe as operações realizadas no PDV na data informada, com os itens, os valores e as formas de pagamento de cada venda.
                </TutorialTooltip>
              }
            />
          )}
        </div>
      )}

      {/* Fluxo de Troca de Mercadoria - nova venda com a mercadoria já
          registrada (passos 0, 90 e 91, este com a grade de formas de
          pagamento), autorização do gerente sem modal (passo 92) e
          identificação da venda original (passos 93 a 96). */}
      {isTrocaDeMercadoria && [0, 90, 91, 98, 101].includes(tutorialStep) && (
        <div className="absolute inset-0 isolate rounded-[20px] overflow-hidden">
          <CancelamentoVendaScreen
            modo="venda"
            itensVenda={ITENS_TROCA_MERCADORIA}
            cpfCliente={CPF_CLIENTE_TROCA}
            painelDireito={[91, 98, 101].includes(tutorialStep) ? <GradeFormasPagamento /> : undefined}
            linhasExtrasResumo={tutorialStep === 98 ? <ResumoValeTroca valeTroca={ITENS_VENDA_ORIGINAL[0].valor} /> : undefined}
          />
        </div>
      )}
      {isTrocaDeMercadoria && (tutorialStep === 97 || tutorialStep === 99) && (
        <div className="absolute inset-0 isolate rounded-[20px] overflow-hidden">
          <TrocaItensVendaOriginalScreen selecionadoIndex={trocaItemIndex} />
        </div>
      )}
      {isTrocaDeMercadoria && tutorialStep === 100 && (
        <div className="absolute inset-0 isolate rounded-[20px] overflow-hidden">
          <TrocaBloqueadaScreen
            item={ITENS_VENDA_ORIGINAL[2]}
            tooltip={
              <TutorialTooltip width={720}>
                O sistema impede a troca, pois o total da nova compra (<span className="font-bold">R$ 18,00</span>) é menor que o valor do item devolvido (<span className="font-bold">R$ 20,00</span>). Pressione <span className="font-bold">[Entra]</span> para voltar à venda sem o Vale Troca.
              </TutorialTooltip>
            }
          />
        </div>
      )}
      {isTrocaDeMercadoria && tutorialStep === 149 && (
        <div className="absolute inset-0 isolate rounded-[20px] overflow-hidden">
          <TrocaLocalizarVendaScreen />
        </div>
      )}
      {isTrainingMode && isTrocaDeMercadoria && tutorialStep === 92 && (
        <SangriaFlow onAuthComplete={() => setTutorialStep(93)} trilha="Troca de Item" />
      )}
      {isTrocaDeMercadoria && tutorialStep >= 93 && tutorialStep <= 96 && (() => {
        const esperado = valorEsperadoTroca(tutorialStep)!;
        const completo = trocaValor === esperado;
        const campo =
          tutorialStep === 93 ? { rotulo: "Número da Loja", placeholder: "Digite o número da loja", exemplo: LOJA_TROCA_EXEMPLO, instrucao: "Informe o número da loja em que a compra original foi realizada." }
          : tutorialStep === 94 ? { rotulo: "Digite a data da compra", placeholder: "00/00/0000", exemplo: formatarDataTroca(DATA_TROCA_EXEMPLO), instrucao: "Informe a data da compra original." }
          : tutorialStep === 95 ? { rotulo: "Número do PDV", placeholder: "Digite o número do PDV", exemplo: PDV_TROCA_EXEMPLO, instrucao: "Informe o número do PDV em que a compra original foi realizada." }
          : { rotulo: "NSU da venda", placeholder: 'Digite o número da linha "NSU:" do cupom', exemplo: NOTA_TROCA_EXEMPLO, instrucao: null };
        return (
          <div className="absolute inset-0 isolate rounded-[20px] overflow-hidden">
            <TrocaCampoScreen
              key={tutorialStep}
              rotulo={campo.rotulo}
              placeholder={campo.placeholder}
              valor={tutorialStep === 94 ? formatarDataTroca(trocaValor) : trocaValor}
              completo={completo}
              tooltip={
                <TutorialTooltip width={560} seta="cima">
                  {completo ? (
                    <>Pressione <span className="font-bold">[Entra]</span> para confirmar.</>
                  ) : (
                    <>{campo.instrucao && <>{campo.instrucao} </>}Neste exemplo, clique em <span className="font-bold">Exibir Teclado</span> e digite <span className="font-bold">{campo.exemplo}</span>.</>
                  )}
                </TutorialTooltip>
              }
            />
          </div>
        );
      })()}

      {/* Fluxo de Estorno - telas de tela cheia (passos 78 a 89). O passo 76
          usa o PDV padrão, e a tecla [I] Estorno Pgto leva direto à
          autorização do gerente (passo 77), sem modal de confirmação. */}
      {isTrainingMode && isEstorno && tutorialStep === 77 && (
        <SangriaFlow onAuthComplete={() => setTutorialStep(78)} trilha="Estorno Convênio" />
      )}
      {isEstorno && tutorialStep >= 78 && tutorialStep <= 89 && (
        <div className="absolute inset-0 isolate rounded-[20px] overflow-hidden">
          {tutorialStep === 78 && <EstornoTipoScreen />}
          {(tutorialStep === 79 || tutorialStep === 84) && <EstornoFormaScreen />}
          {(tutorialStep === 80 || tutorialStep === 85) && (
            <EstornoValorScreen
              metodo={tutorialStep === 80 ? "pix" : "credito"}
              valorCents={estornoValorCents}
              tooltip={
                <TutorialTooltip width={560} seta="cima">
                  {estornoValorCents === VALOR_ESTORNO_EXEMPLO_CENTS ? (
                    <>Pressione <span className="font-bold">[Entra]</span> para confirmar o valor.</>
                  ) : (
                    <>Informe o valor a ser estornado ao cliente. Neste exemplo, clique em <span className="font-bold">Exibir Teclado</span> e digite <span className="font-bold">R$ 8,50</span>.</>
                  )}
                </TutorialTooltip>
              }
            />
          )}
          {(tutorialStep === 81 || tutorialStep === 86) && (
            <EstornoIdScreen
              metodo={tutorialStep === 81 ? "pix" : "credito"}
              id={estornoId}
              tooltip={
                <TutorialTooltip width={560} seta="cima">
                  {estornoId === ID_ESTORNO_EXEMPLO ? (
                    <>Pressione <span className="font-bold">[Entra]</span> para confirmar e realizar o estorno.</>
                  ) : (
                    <>Informe o {tutorialStep === 81 ? "NSU" : "ID"} impresso no comprovante da venda original. Neste exemplo, clique em <span className="font-bold">Exibir Teclado</span> e digite <span className="font-bold">{ID_ESTORNO_EXEMPLO}</span>.</>
                  )}
                </TutorialTooltip>
              }
            />
          )}
          {tutorialStep === 87 && (
            <>
              <EstornoIdScreen metodo="credito" id={ID_ESTORNO_EXEMPLO} />
              <MaquininhaAguardandoScreen
                metodo="credito"
                descricao="Aguardando o cliente inserir o cartão no Pinpad..."
                tooltip={
                  <div className="flex flex-col gap-[4px]">
                    <p className="font-bold leading-[1.2]">Aguardando o cartão</p>
                    <p>Para prosseguir com o estorno, o cliente deve inserir ou aproximar o cartão do Pinpad. O cartão deve ser o mesmo utilizado na compra original. Clique em <span className="font-bold">Próximo</span> para continuar.</p>
                  </div>
                }
              />
            </>
          )}
          {(tutorialStep === 82 || tutorialStep === 88) && <EstornoProcessandoScreen />}
          {(tutorialStep === 83 || tutorialStep === 89) && <EstornoResultadoScreen metodo={tutorialStep === 83 ? "pix" : "credito"} />}
        </div>
      )}

      {/* Passo 67 (fim do Cancelamento Total) não tem tela própria: usa o PDV
          padrão, com o cliente ainda não identificado e sem itens — igual à
          tela de boas-vindas de Cliente Cadastrado e Não Cadastrado. */}
      {isTrainingMode && isCancelamentoTotal && tutorialStep === 65 && (
        <SangriaFlow onAuthComplete={() => setTutorialStep(66)} trilha="Cancelamento de Venda" />
      )}

      {/* Autorização do gerente (passo 54) — mesma animação de matrícula e
          senha do fluxo de Suprimento Inicial, encerrada logo após a senha. */}
      {isTrainingMode && isCancelamentoParcial && tutorialStep === 54 && (
        <SangriaFlow onAuthComplete={() => setTutorialStep(55)} trilha="Cancelamento de Item" />
      )}

      {/* Overlay de dimming para destacar o footer */}
      {isTrainingMode && tutorialStep === 1 && (
        <div className="absolute inset-0 bottom-[42px] bg-white/70 rounded-t-[20px] z-[5] pointer-events-none" />
      )}

      {/* Modal Sangria / Suprimento */}
      {isTrainingMode && tutorialStep === 3 && (
        <>
          {/* Backdrop escuro com blur */}
          <div className="fade-in-delay absolute inset-0 bg-black/50 backdrop-blur-sm rounded-[20px] z-[20]" />

          {/* Tooltip acima do modal */}
          <div className="fade-in-delay absolute bottom-[220px] left-1/2 -translate-x-1/2 z-[35] pointer-events-none">
            <TutorialTooltip width={700}>
              Será exibido um modal informando que a realização d{isSuprimentoInicial ? "o Suprimento Inicial" : isSuprimentoAdicional ? "o Suprimento Complementar" : "a Sangria de Caixa"} requer autorização do gerente. Para prosseguir com a operação, pressione a tecla <span className="font-bold">[Entra]</span>, confirmando que está ciente dessa exigência e concordando em solicitar a autorização necessária.
            </TutorialTooltip>
          </div>

          {/* Modal bottom sheet */}
          <div className="fade-in-delay absolute bottom-0 left-0 right-0 z-[30] rounded-tl-[24px] rounded-tr-[24px] overflow-hidden shadow-[0_-8px_40px_rgba(0,0,0,0.25)]">
            <Frame19591 />
          </div>
        </>
      )}

      {/* Modal - Imprimir cupom fiscal (Envio e Impressão de Cupom, passo 32) */}
      {isTrainingMode && isEnvioImpressaoCupom && tutorialStep === 32 && (
        <>
          <div className="fade-in-delay absolute inset-0 bg-black/20 backdrop-blur-[4px] rounded-[20px] z-[20]" />

          <div className="fade-in-delay absolute bottom-[240px] left-1/2 -translate-x-1/2 z-[35] pointer-events-none">
            <TutorialTooltip width={700}>
              Antes de imprimir, o PDV pede a confirmação da impressão do cupom fiscal. Pressione a tecla <span className="font-bold">[Entra]</span> no teclado virtual para confirmar.
            </TutorialTooltip>
          </div>

          <div className="fade-in-delay absolute bottom-0 left-0 right-0 z-[30] rounded-tl-[24px] rounded-tr-[24px] overflow-hidden">
            <ImprimirCupomModal />
          </div>
        </>
      )}

      {/* Modal - Identificar CPF/CNPJ na nota? (Cliente Cadastrado e Não Cadastrado) */}
      {isTrainingMode && tutorialStep === 11 && isClienteCadastrado && (
        <>
          {/* Backdrop escuro com blur */}
          <div className="fade-in-delay absolute inset-0 bg-black/50 backdrop-blur-sm rounded-[20px] z-[20]" />

          {/* Tooltip acima do modal */}
          <div className="fade-in-delay absolute bottom-[220px] left-1/2 -translate-x-1/2 z-[35] pointer-events-none">
            <TutorialTooltip width={700}>
              Será exibido um modal perguntando se o cliente deseja que o CPF/CNPJ seja identificado na nota fiscal. Pressione a tecla <span className="font-bold">[Entra]</span> para confirmar a identificação ou <span className="font-bold">[Esc] Volta</span> para prosseguir sem identificação.
            </TutorialTooltip>
          </div>

          {/* Modal bottom sheet */}
          <div className="fade-in-delay absolute bottom-0 left-0 right-0 z-[30] rounded-tl-[24px] rounded-tr-[24px] overflow-hidden shadow-[0_-8px_40px_rgba(0,0,0,0.25)] bg-white flex flex-col gap-[32px] px-[40px] py-[32px]">
            <div className="flex gap-[32px] items-center w-full">
              <div className="bg-[#f2fbf9] flex items-center justify-center p-[10px] rounded-full shrink-0">
                <img alt="" className="size-[32px]" src={iconeIdCard} />
              </div>
              <div className="flex flex-col gap-[10px] flex-1 text-[#7e7e7e]">
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[25px] leading-[1.2]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Identificar CPF/CNPJ na nota?
                </p>
                <p className="font-['Nunito_Sans',sans-serif] text-[16px] leading-[1.2]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Pressione [ENTRA] para informar ou [VOLTA] para continuar sem identificação.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between w-full">
              <div data-name="Button" className="bg-white border border-[#d4d4d4] flex gap-[8px] h-[72px] items-center justify-center px-[24px] rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] w-[185px]">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M15 18l-6-6 6-6" stroke="#ed403d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[20px] text-[#ed403d]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Volta
                </p>
              </div>
              <div data-name="Button" className="bg-[#2258e6] flex gap-[8px] h-[72px] items-center justify-center px-[24px] rounded-[8px] w-[185px]">
                <img alt="" className="size-[16px]" src={iconeEntrar} />
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[20px] text-white" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Entra
                </p>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Modal - Usar o mesmo CPF/CNPJ da identificação? (Cliente Cadastrado e Não Cadastrado) */}
      {isTrainingMode && tutorialStep === 13 && isClienteCadastrado && (
        <>
          {/* Backdrop escuro com blur */}
          <div className="fade-in-delay absolute inset-0 bg-black/50 backdrop-blur-sm rounded-[20px] z-[20]" />

          {/* Modal bottom sheet */}
          <div className="fade-in-delay absolute bottom-0 left-0 right-0 z-[30] rounded-tl-[24px] rounded-tr-[24px] overflow-hidden shadow-[0_-8px_40px_rgba(0,0,0,0.25)] bg-white flex flex-col gap-[32px] px-[40px] py-[32px]">
            <div className="flex gap-[32px] items-center w-full">
              <div className="bg-[#f2fbf9] flex items-center justify-center p-[10px] rounded-full shrink-0">
                <img alt="" className="size-[32px]" src={iconeIdCard} />
              </div>
              <div className="flex flex-col gap-[10px] flex-1 text-[#7e7e7e]">
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[25px] leading-[1.2]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Usar o mesmo CPF/CNPJ da identificação?
                </p>
                <p className="font-['Nunito_Sans',sans-serif] text-[16px] leading-[1.2]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Pressione [ENTRA] para sim ou [VOLTA] para digitar um novo CPF.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between w-full">
              <div data-name="Button" className="bg-white border border-[#d4d4d4] flex gap-[8px] h-[72px] items-center justify-center px-[24px] rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] w-[185px]">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M15 18l-6-6 6-6" stroke="#ed403d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[20px] text-[#ed403d]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Volta
                </p>
              </div>
              <div data-name="Button" className="bg-[#2258e6] flex gap-[8px] h-[72px] items-center justify-center px-[24px] rounded-[8px] w-[185px]">
                <img alt="" className="size-[16px]" src={iconeEntrar} />
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[20px] text-white" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Entra
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );

  if (!isTrainingMode) {
    return (
      <ScaleToFit designWidth={1280}>
        {/* PDV + máscara dentro do mesmo wrapper escalado → sempre alinhados.
            A pré-visualização mostra só a tela da primeira etapa, sem as
            tooltips de instrução. */}
        <div className="relative w-[1280px] [&_[data-tutorial-tooltip]]:hidden">
          {isAberturaDeCaixa ? <AberturaCaixaLoginScreen /> : pdvContent}

          {/* Play Overlay */}
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center rounded-[20px] cursor-pointer group hover:bg-black/70 transition-colors" onClick={() => {
            setShowKeyboard(false);
            // Sem tela de boas-vindas: o treinamento abre direto na primeira
            // etapa de instruções. Na Abertura de Caixa, é a tela de login
            // com o pedido de autorização do gerente.
            setTutorialStep(primeiraEtapa);
            setIsTrainingMode(true);
            if (isAberturaDeCaixa) setShowAberturaAutorizacao(true);
          }}>
            <div className="flex flex-col items-center gap-[24px]">
              <div className="w-[88px] h-[88px] bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                <svg className="w-[42px] h-[42px]" viewBox="0 0 24 24" fill="none">
                  <path d="M8 5v14l11-7L8 5z" fill="#2258e6" />
                </svg>
              </div>
              <p className="font-['Nunito_Sans',sans-serif] font-bold text-[28px] text-white" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                Iniciar Treinamento
              </p>
            </div>
          </div>
        </div>
      </ScaleToFit>
    );
  }

  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center overflow-hidden">


      {/* Close Button */}
      <button
        data-tutorial-nav="fechar"
        onClick={exitTraining}
        className="absolute top-[20px] right-[20px] w-[48px] h-[48px] bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors group z-[60]"
      >
        <svg className="w-[24px] h-[24px]" viewBox="0 0 24 24" fill="none">
          <path d="M18 6L6 18M6 6l12 12" stroke="white" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>

      {/* PDV - Centralizado verticalmente (escalado para caber em telas menores) */}
      <div
        className={`absolute z-10 transition-all duration-500 ease-in-out ${isKeyboardSplit ? 'top-1/2' : 'left-1/2 top-[42%]'}`}
        style={isKeyboardSplit ? {
          left: `${splitScreenLeft}px`,
          transform: `translateY(-50%) scale(${splitScreenScale})`,
          transformOrigin: 'left center',
        } : {
          transform: `translate(-50%, -50%) scale(${trainingScale})`,
          transformOrigin: 'center center',
        }}
      >


        {isLiberacaoManual && (showAberturaGerenteMatricula || showAberturaGerenteSenha) ? (
          <AutorizacaoGerenteMedicamentoScreen
            campo={showAberturaGerenteSenha ? "senha" : "matricula"}
            valor={showAberturaGerenteMatricula ? aberturaMatricula : aberturaSenha}
            entraState={aberturaEntraState}
          />
        ) : showAberturaLogin || showAberturaAutorizacao || showAberturaGerenteMatricula || showAberturaGerenteSenha ? (
          <AberturaCaixaLoginScreen
            campo={showAberturaGerenteSenha ? "senha" : "matricula"}
            valor={showAberturaGerenteMatricula ? aberturaMatricula : showAberturaGerenteSenha ? aberturaSenha : ""}
            entraState={showAberturaGerenteMatricula || showAberturaGerenteSenha ? aberturaEntraState : "disabled"}
          />
        ) : showEntradaOperadorMatricula ? (
          <EntradaOperadorScreen campo="matricula" valor={operadorMatricula} />
        ) : showEntradaOperadorSenha ? (
          <EntradaOperadorScreen campo="senha" valor={operadorSenha} />
        ) : pdvContent}

        {/* Tooltip - Autorização do Gerente (tela intermediária) */}
        {showAberturaAutorizacao && (
          <div className="fade-in-delay absolute pointer-events-none z-[45]" style={{ top: '227px', left: '678px', right: '32px' }}>
            <TutorialTooltip>
              Esta operação requer autorização do gerente. Após a introdução das credenciais, você poderá continuar.
            </TutorialTooltip>
          </div>
        )}

        {/* Tooltip - Matrícula/Senha do Operador */}
        {(showEntradaOperadorMatricula || showEntradaOperadorSenha) && (
          <div key={showEntradaOperadorSenha ? "senha" : "matricula"} className="fade-in-delay absolute pointer-events-none z-[45]" style={{ top: '120px', left: '240px', right: '240px' }}>
            <TutorialTooltip>
              {showEntradaOperadorSenha ? (
                <>
                  Agora informe sua senha. Neste exemplo, digite o número{" "}
                  <span className="font-bold">000000</span> no teclado virtual e pressione{" "}
                  <span className="font-bold">[Entra]</span> para continuar.
                </>
              ) : (
                <>
                  Informe no teclado a sua matrícula. Neste exemplo, digite o número{" "}
                  <span className="font-bold">000000</span> no teclado virtual e pressione{" "}
                  <span className="font-bold">[Entra]</span> para continuar.
                </>
              )}
            </TutorialTooltip>
          </div>
        )}

        {/* Caixa preta de encerramento (mesmo box do passo inicial de
            boas-vindas), reaproveitada na última tela do fluxo de Cliente
            Cadastrado e Não Cadastrado */}
        {isClienteCadastrado && tutorialStep === 12 && (
          <div className="fade-in-delay absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[1280px] z-20">
            <Inicio
              titulo="O cliente foi identificado"
              descricao="Agora vamos fazer um exemplo de iniciar uma venda sem identificar o cliente."
            />
          </div>
        )}

        {/* Caixas pretas - Registro de Itens de Pedidos: CPF digitado pelo
            cliente no pinpad (passo 152) e filipeta de ofertas escaneada
            (passo 154). A tela seguinte à leitura da filipeta não é
            mostrada, pois não se sabe se ela leva à seleção do pedido ou
            direto aos itens carregados. */}
        {isRegistroDeItensDePedidos && tutorialStep === 152 && (
          <div className="fade-in-delay absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[1280px] z-20">
            <Inicio
              titulo="O cliente informou o CPF pelo pinpad"
              descricao="Com o CPF informado, o PDV localiza o pedido do cliente. Em seguida, vamos ver como o operador pode escanear a filipeta de ofertas."
            />
          </div>
        )}
        {isRegistroDeItensDePedidos && tutorialStep === 154 && (
          <div className="fade-in-delay absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[1280px] z-20">
            <Inicio
              titulo="A filipeta de ofertas foi lida"
              descricao="Com a leitura da filipeta, o PDV localiza o pedido do cliente. Por fim, vamos ver como o operador pode digitar o CPF do cliente no PDV."
            />
          </div>
        )}

        {/* Caixa preta - passo 147: cliente identificado pelo CPF digitado no pinpad */}
        {isClienteCadastrado && tutorialStep === 147 && (
          <div className="fade-in-delay absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[1280px] z-20">
            <Inicio
              titulo="O cliente foi identificado pelo pinpad"
              descricao="Em seguida, vamos ver como o operador pode identificar o cliente pelo teclado do PDV."
            />
          </div>
        )}

        {/* Caixa preta de encerramento — tela final do exemplo de venda sem
            identificar o cliente */}
        {isClienteCadastrado && tutorialStep === 14 && (
          <div className="fade-in-delay absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[1280px] z-20">
            <Inicio
              titulo="Cliente Não Identificado"
              descricao="Neste momento é possível iniciar o registro dos produtos, tema do nosso próximo tutorial."
            />
          </div>
        )}

        {/* Step 2 - Informativo Sangria (não se aplica aos fluxos de Cliente
            Cadastrado e Não Cadastrado e Registro de Produtos, que
            reaproveitam este simulador como placeholder) */}
        {tutorialStep === 2 && !isClienteCadastrado && !isRegistroDeProdutos && !isFormasDePagamento && !isConvenio && !isLiberacaoComReceita && !isLiberacaoManual && !isConsultaDePreco && (
          <div className="fade-in-delay absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[1280px] z-20">
            <div className="bg-[rgba(0,0,0,0.8)] flex gap-[24px] items-center px-[32px] py-[32px] pb-[120px] rounded-[8px] w-full">
              {/* Ícone */}
              <div className="flex items-start pt-[4px] shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="1.5" />
                  <path d="M12 8v4M12 16h.01" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              {/* Texto */}
              <div className="flex flex-col gap-[8px] flex-1">
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[22px] text-white" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  {isSuprimentoInicial ? "O Suprimento Inicial inicia no botão Suprimento Dinheiro" : isSuprimentoAdicional ? "O Suprimento Complementar inicia no botão Suprimento Dinheiro" : "Iniciando a Sangria de Caixa"}
                </p>
                <p className="font-['Nunito_Sans',sans-serif] text-[20px] text-[rgba(255,255,255,0.8)] leading-[1.6]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  {isSuprimentoAdicional ? (
                    <>Para iniciar o processo de {isSuprimentoInicial ? "Suprimento Inicial" : "Suprimento Complementar"}, pressione a tecla Suprimento Dinheiro no teclado do PDV, correspondente à tecla <span className="font-bold text-white">[Espaço] Suprimento Dinheiro</span>.</>
                  ) : (
                    <>Para iniciar o processo de Sangria de Caixa, pressione a tecla de Sangria no teclado do PDV, correspondente à tecla <span className="font-bold text-white">[V] Sangria</span>.</>
                  )}
                </p>
              </div>
              {/* Botão Suprimento Dinheiro ilustração (fluxos de Suprimento) */}
              {isSuprimentoAdicional ? (
              <div className="bg-[#2258e6] flex flex-col items-center justify-center h-[123px] p-[10px] relative rounded-[8px] w-[142px] shrink-0">
                <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[8px]" />
                <div className="font-['Geist',sans-serif] font-bold text-[16px] text-center text-white w-full leading-[22px]">SUPRIMENTO<br />DINHEIRO</div>
              </div>
              ) : (
              /* Botão Sangria ilustração */
              <div className="bg-[#2258e6] flex flex-col justify-between h-[123px] items-start p-[10px] relative rounded-[8px] w-[142px] shrink-0">
                <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[8px]" />
                <div className="flex flex-col items-start w-full gap-[4px]">
                  <div className="font-['Chivo_Mono',sans-serif] font-medium text-[14px] text-white leading-[16px]">V</div>
                  <div className="flex items-center justify-center w-full">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M12 5v14M5 12l7-7 7 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
                <div className="font-['Geist',sans-serif] font-bold text-[16px] text-center text-white w-full leading-[16px]">SANGRIA</div>
              </div>
              )}
            </div>
          </div>
        )}

        {/* Step 2 - Informativo Registro de Produtos: instrui o operador a
            usar o botão "Escanear Produto" logo abaixo. */}
        {tutorialStep === 2 && isRegistroDeProdutos && (
          <div className="fade-in-delay absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[1280px] z-20">
            <div className="bg-[rgba(0,0,0,0.8)] flex gap-[24px] items-center px-[32px] py-[32px] pb-[120px] rounded-[8px] w-full">
              {/* Ícone */}
              <div className="flex items-start pt-[4px] shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="1.5" />
                  <path d="M12 8v4M12 16h.01" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              {/* Texto */}
              <div className="flex flex-col gap-[8px] flex-1">
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[22px] text-white" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Faça o registro do primeiro produto
                </p>
                <p className="font-['Nunito_Sans',sans-serif] text-[20px] text-[rgba(255,255,255,0.8)] leading-[1.6]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Neste exemplo, vamos simular o uso do leitor para registrar um produto. Clique no botão abaixo para seguir.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Step 2 - Informativo Liberação de Medicamento Controlado com Receita: instrui o operador a
            usar o botão "Escanear Produto" para registrar o medicamento
            controlado. */}
        {tutorialStep === 2 && (isLiberacaoComReceita || isLiberacaoManual) && (
          <div className="fade-in-delay absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[1280px] z-20">
            <div className="bg-[rgba(0,0,0,0.8)] flex gap-[24px] items-center px-[32px] py-[32px] pb-[120px] rounded-[8px] w-full">
              {/* Ícone */}
              <div className="flex items-start pt-[4px] shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="1.5" />
                  <path d="M12 8v4M12 16h.01" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              {/* Texto */}
              <div className="flex flex-col gap-[8px] flex-1">
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[22px] text-white" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Registre o medicamento controlado
                </p>
                <p className="font-['Nunito_Sans',sans-serif] text-[20px] text-[rgba(255,255,255,0.8)] leading-[1.6]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Neste exemplo, vamos simular o uso do leitor para registrar um medicamento controlado. Clique no botão abaixo para seguir.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Step 2 - Informativo Convênio: instrui o operador a pressionar a
            tecla [R] Convênio para iniciar a identificação do conveniado. */}
        {tutorialStep === 2 && isConvenio && (
          <div className="fade-in-delay absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[1280px] z-20">
            <div className="bg-[rgba(0,0,0,0.8)] flex gap-[24px] items-center px-[32px] py-[32px] pb-[120px] rounded-[8px] w-full">
              {/* Ícone */}
              <div className="flex items-start pt-[4px] shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="1.5" />
                  <path d="M12 8v4M12 16h.01" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              {/* Texto */}
              <div className="flex flex-col gap-[8px] flex-1">
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[22px] text-white" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Identificando um cliente conveniado
                </p>
                <p className="font-['Nunito_Sans',sans-serif] text-[20px] text-[rgba(255,255,255,0.8)] leading-[1.6]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Para iniciar, pressione a tecla <span className="font-bold text-white">[R] Convênio</span> no teclado virtual.
                </p>
              </div>
              {/* Botão Convênio ilustração */}
              <div className="bg-[#2258e6] flex flex-col justify-between h-[123px] items-start p-[10px] relative rounded-[8px] w-[142px] shrink-0">
                <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[8px]" />
                <div className="font-['Chivo_Mono',sans-serif] font-medium text-[14px] text-white leading-[16px]">R</div>
                <div className="font-['Geist',sans-serif] font-bold text-[16px] text-center text-white w-full leading-[16px]">CONVÊNIO</div>
              </div>
            </div>
          </div>
        )}

        {/* Step 2 - Informativo Consulta de Preço: instrui o operador a
            pressionar a tecla [L] Consulta Item para consultar um produto
            sem adicioná-lo à venda em andamento. */}
        {tutorialStep === 2 && isConsultaDePreco && (
          <div className="fade-in-delay absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[1280px] z-20">
            <div className="bg-[rgba(0,0,0,0.8)] flex gap-[24px] items-center px-[32px] py-[32px] pb-[120px] rounded-[8px] w-full">
              {/* Ícone */}
              <div className="flex items-start pt-[4px] shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="1.5" />
                  <path d="M12 8v4M12 16h.01" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              {/* Texto */}
              <div className="flex flex-col gap-[8px] flex-1">
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[22px] text-white" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Consulte o preço de um produto
                </p>
                <p className="font-['Nunito_Sans',sans-serif] text-[20px] text-[rgba(255,255,255,0.8)] leading-[1.6]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Para consultar as informações de um produto, sem adicioná-lo à venda, pressione a tecla <span className="font-bold text-white">[L] Consulta Item</span> no teclado virtual. Em seguida, será necessária a autorização do gerente.
                </p>
              </div>
              {/* Botão Consulta Item ilustração */}
              <div className="bg-[#2258e6] flex flex-col justify-between h-[123px] items-start p-[10px] relative rounded-[8px] w-[142px] shrink-0">
                <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[8px]" />
                <div className="font-['Chivo_Mono',sans-serif] font-medium text-[14px] text-white leading-[16px]">L</div>
                <div className="font-['Geist',sans-serif] font-bold text-[16px] text-center text-white w-full leading-[16px]">CONSULTA ITEM</div>
              </div>
            </div>
          </div>
        )}

        {/* Cancelamento Parcial - passo 52: instrui o operador a pressionar a
            tecla [Z] Cancelar para iniciar o cancelamento de um item. */}
        {isCancelamentoParcial && tutorialStep === 52 && (
          <div className="fade-in-delay absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[1280px] z-20">
            <div className="bg-[rgba(0,0,0,0.8)] flex gap-[24px] items-center px-[32px] py-[32px] pb-[120px] rounded-[8px] w-full">
              <div className="flex items-start pt-[4px] shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="1.5" />
                  <path d="M12 8v4M12 16h.01" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div className="flex flex-col gap-[8px] flex-1">
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[22px] text-white" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Iniciando o Cancelamento Parcial
                </p>
                <p className="font-['Nunito_Sans',sans-serif] text-[20px] text-[rgba(255,255,255,0.8)] leading-[1.6]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Para cancelar um produto da venda em andamento, pressione a tecla <span className="font-bold text-white">[Z] Cancelar</span> no teclado virtual.
                </p>
              </div>
              {/* Botão Cancelar ilustração */}
              <div className="bg-[#2258e6] flex flex-col justify-between h-[123px] items-start p-[10px] relative rounded-[8px] w-[142px] shrink-0">
                <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[8px]" />
                <div className="font-['Chivo_Mono',sans-serif] font-medium text-[14px] text-white leading-[16px]">Z</div>
                <div className="font-['Geist',sans-serif] font-bold text-[16px] text-center text-white w-full leading-[16px]">CANCELAR</div>
              </div>
            </div>
          </div>
        )}

        {/* DDG - passo 68: instrui o operador a pressionar a tecla [U] DDG. */}
        {isDdg && tutorialStep === 68 && (
          <div className="fade-in-delay absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[1280px] z-20">
            <div className="bg-[rgba(0,0,0,0.8)] flex gap-[24px] items-center px-[32px] py-[32px] pb-[120px] rounded-[8px] w-full">
              <div className="flex items-start pt-[4px] shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="1.5" />
                  <path d="M12 8v4M12 16h.01" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div className="flex flex-col gap-[8px] flex-1">
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[22px] text-white" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Iniciando o Desconto do Gerente
                </p>
                <p className="font-['Nunito_Sans',sans-serif] text-[20px] text-[rgba(255,255,255,0.8)] leading-[1.6]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Para aplicar um desconto a um produto da venda em andamento, pressione a tecla <span className="font-bold text-white">[U] DDG</span> no teclado virtual.
                </p>
              </div>
              {/* Botão DDG ilustração */}
              <div className="bg-[#2258e6] flex flex-col justify-between h-[123px] items-start p-[10px] relative rounded-[8px] w-[142px] shrink-0">
                <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[8px]" />
                <div className="font-['Chivo_Mono',sans-serif] font-medium text-[14px] text-white leading-[16px]">U</div>
                <div className="font-['Geist',sans-serif] font-bold text-[16px] text-center text-white w-full leading-[16px]">DDG</div>
              </div>
            </div>
          </div>
        )}

        {/* DDG - passo 71: seleção do produto que receberá o desconto. */}
        {isDdg && tutorialStep === 71 && (
          <div className="fade-in-delay absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[1280px] z-20">
            <div className="bg-[rgba(0,0,0,0.8)] flex gap-[24px] items-center px-[32px] py-[32px] pb-[120px] rounded-[8px] w-full">
              <div className="flex items-start pt-[4px] shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="1.5" />
                  <path d="M12 8v4M12 16h.01" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div className="flex flex-col gap-[8px] flex-1">
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[22px] text-white" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Selecione o produto
                </p>
                <p className="font-['Nunito_Sans',sans-serif] text-[20px] text-[rgba(255,255,255,0.8)] leading-[1.6]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Escolha o produto que receberá o desconto. Use as teclas <span className="font-bold text-white">[V]</span> (↑) e <span className="font-bold text-white">[K]</span> (↓) para navegar entre os itens da venda. Neste exemplo, mantenha a <span className="font-bold text-white">Dipirona</span> selecionada e pressione <span className="font-bold text-white">[Entra]</span>.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* DDG - passo 73: formas de aplicar o desconto; o exemplo segue
            pela tecla [3] Preço Final. */}
        {isDdg && tutorialStep === 73 && (
          <div className="fade-in-delay absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[1280px] z-20">
            <div className="bg-[rgba(0,0,0,0.8)] flex gap-[24px] items-center px-[32px] py-[32px] pb-[120px] rounded-[8px] w-full">
              <div className="flex items-start pt-[4px] shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="1.5" />
                  <path d="M12 8v4M12 16h.01" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div className="flex flex-col gap-[8px] flex-1">
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[22px] text-white" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Escolha a forma de aplicar o desconto
                </p>
                <p className="font-['Nunito_Sans',sans-serif] text-[20px] text-[rgba(255,255,255,0.8)] leading-[1.6]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  O desconto pode ser aplicado de três formas: <span className="font-bold text-white">[1] Percentual</span>, informando a porcentagem de desconto; <span className="font-bold text-white">[2] Subtração</span>, informando o valor a ser subtraído; ou <span className="font-bold text-white">[3] Preço Final</span>, informando o novo preço do produto. Neste exemplo, pressione <span className="font-bold text-white">[3]</span> no teclado virtual.
                </p>
              </div>
              {/* Tecla 3 ilustração */}
              <div className="bg-[#2258e6] flex items-center justify-center h-[123px] relative rounded-[8px] w-[142px] shrink-0">
                <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[8px]" />
                <p className="font-['Nunito_Sans',sans-serif] font-black text-[28px] leading-[1.2] text-white" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>3</p>
              </div>
            </div>
          </div>
        )}

        {/* Reimpressão de Comprovantes - banners dos passos 102, 106 e 109
            (os passos 104 e 107 usam uma tooltip abaixo da lista). */}
        {isReimpressaoDeComprovantes && tutorialStep === 102 && (
          <BannerEstorno titulo="Iniciando a reimpressão" tecla={<TeclaIlustracao letra="E" rotulo="FITA DETALHE" />}>
            A reimpressão começa pela Fita Detalhe, que exibe o extrato das operações realizadas no PDV em uma data. Pressione a tecla <span className="font-bold text-white">[E] Fita Detalhe</span> no teclado virtual. Em seguida, será necessária a autorização do gerente.
          </BannerEstorno>
        )}
        {isReimpressaoDeComprovantes && tutorialStep === 106 && (
          <BannerEstorno titulo="Extrato da Fita Detalhe">
            A Fita Detalhe exibe o extrato das operações realizadas no PDV na data informada. Pressione <span className="font-bold text-white">[Entra]</span> para seguir com a reimpressão do cupom fiscal.
          </BannerEstorno>
        )}
        {isReimpressaoDeComprovantes && tutorialStep === 109 && (
          <BannerEstorno titulo="Cupom fiscal reimpresso">
            O cupom fiscal foi localizado e reimpresso com sucesso, e o PDV retornou à tela de venda.
          </BannerEstorno>
        )}

        {/* Fechamento de Caixa - banner do passo 129 (o passo 130 usa uma
            tooltip acima do modal). */}
        {isFechamentoDeCaixa && tutorialStep === 129 && (
          <BannerEstorno titulo="Iniciando o fechamento" tecla={<TeclaIlustracao letra="K" rotulo="FECHAMENTO" />}>
            Pressione a tecla <span className="font-bold text-white">[K] Fechamento</span> no teclado virtual.
          </BannerEstorno>
        )}

        {/* Saída do Operador - banner do passo 125 (o passo 126 usa uma
            tooltip acima do modal). */}
        {isSaidaDoOperador && tutorialStep === 125 && (
          <BannerEstorno titulo="Iniciando a saída do operador" tecla={<TeclaIlustracao letra="B" rotulo={<>SAÍDA<br />OPERADOR</>} />}>
            Pressione a tecla <span className="font-bold text-white">[B] Saída Operador</span> no teclado virtual. Importante: se a sangria do caixa ainda não tiver sido realizada, ela será necessária antes do fechamento do caixa.
          </BannerEstorno>
        )}

        {/* Leitura X - banner da etapa 0 (a escolha da etapa 1 usa uma
            tooltip acima do bottom sheet). */}
        {isLeituraX && etapaLeituraX === 0 && (
          <BannerEstorno titulo="Emitindo o Relatório" tecla={<TeclaIlustracao letra="P" rotulo="LEITURA X" />}>
            Pressione a tecla <span className="font-bold text-white">[P] Leitura X</span> no teclado virtual.
          </BannerEstorno>
        )}

        {/* Detalhe da Venda - banner do passo 110 (os passos 112 e 114 usam
            tooltips dentro da própria tela). */}
        {isDetalheDaVenda && tutorialStep === 110 && (
          <BannerEstorno titulo="Iniciando a consulta" tecla={<TeclaIlustracao letra="E" rotulo="FITA DETALHE" />}>
            Pressione a tecla <span className="font-bold text-white">[E] Fita Detalhe</span> no teclado virtual. Em seguida, será necessária a autorização do gerente.
          </BannerEstorno>
        )}

        {/* Troca de Mercadoria - banners dos passos 90, 91, 149, 97, 98, 99 e 101
            (o passo 100 usa uma tooltip sobre a própria tela de bloqueio). */}
        {isTrocaDeMercadoria && tutorialStep === 90 && (
          <BannerEstorno titulo="Siga para o pagamento" tecla={<TeclaIlustracao letra="" rotulo="SUB TOTAL" />}>
            A troca é feita durante uma nova venda. Com a nova mercadoria já registrada, pressione a tecla <span className="font-bold text-white">[F8] Sub Total</span> no teclado virtual para seguir para o pagamento.
          </BannerEstorno>
        )}
        {isTrocaDeMercadoria && tutorialStep === 91 && (
          <BannerEstorno titulo="Iniciando a troca" tecla={<TeclaIlustracao letra="A" rotulo="TROCA" />}>
            Para utilizar o valor do produto devolvido nesta compra, pressione a tecla <span className="font-bold text-white">[A] Troca</span> no teclado virtual. A troca requer a autorização do gerente, que será solicitada logo em seguida.
          </BannerEstorno>
        )}
        {isTrocaDeMercadoria && tutorialStep === 149 && (
          <BannerEstorno titulo="Escolha como localizar a venda" tecla={<TeclaNumericaIlustracao numero="1" />}>
            A venda original pode ser localizada pelo <span className="font-bold text-white">NSU da Venda</span>, impresso no rodapé do cupom fiscal, ou pelo <span className="font-bold text-white">Número do Cupom</span>. Neste exemplo, pressione <span className="font-bold text-white">[1]</span> no teclado virtual.
          </BannerEstorno>
        )}

        {isTrocaDeMercadoria && tutorialStep === 97 && (
          <BannerEstorno titulo="Selecione o produto a ser trocado">
            A venda original foi localizada. Use as teclas <span className="font-bold text-white">[V]</span> (↑) e <span className="font-bold text-white">[K]</span> (↓) para navegar entre os itens. Neste exemplo, mantenha a <span className="font-bold text-white">Dipirona</span> selecionada e pressione <span className="font-bold text-white">[Entra]</span>.
          </BannerEstorno>
        )}
        {isTrocaDeMercadoria && tutorialStep === 98 && (
          <BannerEstorno titulo="Vale Troca aplicado">
            O valor da Dipirona (<span className="font-bold text-white">R$ 10,00</span>) foi aplicado como Vale Troca. Como o valor total da nova compra é maior que o valor do produto trocado, a diferença de <span className="font-bold text-white">R$ 8,00</span> aparece em <span className="font-bold text-white">A receber</span> e deve ser paga pelo cliente. Clique em <span className="font-bold text-white">Próximo</span> para ver o caso em que o item devolvido vale mais.
          </BannerEstorno>
        )}
        {isTrocaDeMercadoria && tutorialStep === 99 && (
          <BannerEstorno titulo="Item com valor maior que a nova compra">
            Agora, selecione o <span className="font-bold text-white">Paracetamol</span> (R$ 20,00), cujo valor supera o total da nova compra (R$ 18,00). Use as teclas <span className="font-bold text-white">[V]</span> (↑) e <span className="font-bold text-white">[K]</span> (↓) para navegar e pressione <span className="font-bold text-white">[Entra]</span>.
          </BannerEstorno>
        )}
        {isTrocaDeMercadoria && tutorialStep === 101 && (
          <BannerEstorno titulo="Troca não aplicada">
            Como o valor do item devolvido não pode ser maior que o total da compra, a troca foi bloqueada e a venda voltou para a etapa de pagamento, sem o Vale Troca.
          </BannerEstorno>
        )}

        {/* PBM - banners dos passos 137 (tecla PBM) e 138 (programa). */}
        {isPbm && tutorialStep === 137 && (
          <BannerEstorno titulo="Iniciando o PBM" tecla={<TeclaIlustracao letra="T" rotulo="PBM" />}>
            Para aplicar um benefício de PBM, pressione a tecla <span className="font-bold text-white">[T] PBM</span> no teclado virtual.
          </BannerEstorno>
        )}
        {isPbm && tutorialStep === 138 && (
          <BannerEstorno titulo="Selecione o programa de PBM" tecla={<TeclaNumericaIlustracao numero="1" />}>
            Para validar o benefício, o cliente precisa ser identificado no programa correspondente. Neste exemplo, vamos seguir com a <span className="font-bold text-white">[1] Epharma</span>. Pressione <span className="font-bold text-white">[1]</span> no teclado virtual.
          </BannerEstorno>
        )}

        {/* Estorno - banners dos passos 76, 78, 79, 83, 84 e 89. */}
        {isEstorno && tutorialStep === 76 && (
          <BannerEstorno titulo="Iniciando o Estorno" tecla={<TeclaIlustracao letra="I" rotulo={<>ESTORNO<br />PGTO</>} />}>
            Para iniciar o estorno de uma venda já realizada, pressione a tecla <span className="font-bold text-white">[I] Estorno Pgto</span> no teclado virtual. Em seguida, será necessária a autorização do gerente.
          </BannerEstorno>
        )}
        {isEstorno && tutorialStep === 78 && (
          <BannerEstorno titulo="Escolha o tipo de estorno" tecla={<TeclaNumericaIlustracao numero="1" />}>
            O estorno pode ser feito por <span className="font-bold text-white">[1] TEF</span>, para vendas pagas com PIX ou cartão, <span className="font-bold text-white">[2] Farmácia Popular</span> ou <span className="font-bold text-white">[3] Convênio</span>. Neste exemplo, pressione <span className="font-bold text-white">[1]</span> no teclado virtual.
          </BannerEstorno>
        )}
        {isEstorno && tutorialStep === 79 && (
          <BannerEstorno titulo="Selecione a forma de pagamento da venda" tecla={<TeclaIlustracao letra="Y" rotulo="VOUCHER" />}>
            Escolha a forma de pagamento utilizada na venda original: <span className="font-bold text-white">[Y] Voucher</span> para PIX, <span className="font-bold text-white">[N] Débito</span> ou <span className="font-bold text-white">[M] Crédito</span>. Vamos começar pelo estorno de uma venda paga com PIX. Pressione <span className="font-bold text-white">[Y] Voucher</span> no teclado virtual.
          </BannerEstorno>
        )}
        {isEstorno && tutorialStep === 83 && (
          <BannerEstorno titulo="Reembolso do PIX realizado">
            O valor foi devolvido ao cliente e os dados da operação ficam registrados para conferência. Clique em <span className="font-bold text-white">Próximo</span> para conhecer o estorno de uma venda paga com cartão.
          </BannerEstorno>
        )}
        {isEstorno && tutorialStep === 84 && (
          <BannerEstorno titulo="Estorno com cartão" tecla={<TeclaIlustracao letra="M" rotulo="CRÉDITO" />}>
            O estorno para vendas realizadas no crédito ou no débito é bastante similar. Neste exemplo, vamos explorar a opção Crédito. Pressione <span className="font-bold text-white">[M] Crédito</span> no teclado virtual.
          </BannerEstorno>
        )}
        {isEstorno && tutorialStep === 89 && (
          <BannerEstorno titulo="Estorno no cartão realizado">
            O valor foi estornado no cartão de crédito do cliente e os dados da operação ficam registrados para conferência.
          </BannerEstorno>
        )}

        {/* Cancelamento Total - passo 63: instrui o operador a pressionar a
            tecla [Z] Cancelar para cancelar a venda inteira. */}
        {isCancelamentoTotal && tutorialStep === 63 && (
          <div className="fade-in-delay absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[1280px] z-20">
            <div className="bg-[rgba(0,0,0,0.8)] flex gap-[24px] items-center px-[32px] py-[32px] pb-[120px] rounded-[8px] w-full">
              <div className="flex items-start pt-[4px] shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="1.5" />
                  <path d="M12 8v4M12 16h.01" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div className="flex flex-col gap-[8px] flex-1">
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[22px] text-white" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Iniciando o Cancelamento Total
                </p>
                <p className="font-['Nunito_Sans',sans-serif] text-[20px] text-[rgba(255,255,255,0.8)] leading-[1.6]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Neste exemplo, a venda já foi totalizada e está na etapa de pagamento, mas não poderá ser concluída. Para cancelar a venda inteira, removendo todos os produtos registrados, pressione a tecla <span className="font-bold text-white">[Z] Cancelar</span> no teclado virtual.
                </p>
              </div>
              {/* Botão Cancelar ilustração */}
              <div className="bg-[#2258e6] flex flex-col justify-between h-[123px] items-start p-[10px] relative rounded-[8px] w-[142px] shrink-0">
                <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[8px]" />
                <div className="font-['Chivo_Mono',sans-serif] font-medium text-[14px] text-white leading-[16px]">Z</div>
                <div className="font-['Geist',sans-serif] font-bold text-[16px] text-center text-white w-full leading-[16px]">CANCELAR</div>
              </div>
            </div>
          </div>
        )}

        {/* Cancelamento Parcial - passo 55: Home de Cancelamento, apresenta as
            três formas de indicar o produto e começa pela navegação V/K. */}
        {isCancelamentoParcial && tutorialStep === 55 && (
          <div className="fade-in-delay absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[1280px] z-20">
            <div className="bg-[rgba(0,0,0,0.8)] flex gap-[24px] items-center px-[32px] py-[32px] pb-[120px] rounded-[8px] w-full">
              <div className="flex items-start pt-[4px] shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="1.5" />
                  <path d="M12 8v4M12 16h.01" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div className="flex flex-col gap-[8px] flex-1">
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[22px] text-white" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Selecione o produto a ser cancelado
                </p>
                <p className="font-['Nunito_Sans',sans-serif] text-[20px] text-[rgba(255,255,255,0.8)] leading-[1.6]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Existem três formas de selecionar o produto: navegando pela lista com as teclas <span className="font-bold text-white">[V]</span> (↑) e <span className="font-bold text-white">[K]</span> (↓), escaneando o código de barras do produto ou digitando o seu código. Vamos começar utilizando as setas, clique em Exibir Teclado e pressione <span className="font-bold text-white">[V]</span> ou <span className="font-bold text-white">[K]</span>.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Cancelamento Parcial - passo 57: seleção do produto pelo leitor. */}
        {isCancelamentoParcial && tutorialStep === 57 && (
          <div className="fade-in-delay absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[1280px] z-20">
            <div className="bg-[rgba(0,0,0,0.8)] flex gap-[24px] items-center px-[32px] py-[32px] pb-[120px] rounded-[8px] w-full">
              <div className="flex items-start pt-[4px] shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="1.5" />
                  <path d="M12 8v4M12 16h.01" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div className="flex flex-col gap-[8px] flex-1">
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[22px] text-white" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Escaneie o produto
                </p>
                <p className="font-['Nunito_Sans',sans-serif] text-[20px] text-[rgba(255,255,255,0.8)] leading-[1.6]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Outra forma é escanear o código de barras do produto que será cancelado. Neste exemplo, vamos simular o uso do leitor. Clique no botão abaixo para seguir.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Step 38 - Informativo Localizar Pedido do Delivery: instrui o
            operador a pressionar a tecla [F] Delivery para iniciar a busca
            do pedido pela OV. */}
        {tutorialStep === 38 && isLocalizarPedidoDoDelivery && (
          <div className="fade-in-delay absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[1280px] z-20">
            <div className="bg-[rgba(0,0,0,0.8)] flex gap-[24px] items-center px-[32px] py-[32px] pb-[120px] rounded-[8px] w-full">
              {/* Ícone */}
              <div className="flex items-start pt-[4px] shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="1.5" />
                  <path d="M12 8v4M12 16h.01" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              {/* Texto */}
              <div className="flex flex-col gap-[8px] flex-1">
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[22px] text-white" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Chegou um pedido do delivery!
                </p>
                <p className="font-['Nunito_Sans',sans-serif] text-[20px] text-[rgba(255,255,255,0.8)] leading-[1.6]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Para localizar o pedido, inicie pressionando a tecla <span className="font-bold text-white">[F] Delivery</span> no teclado.
                </p>
              </div>
              {/* Botão Delivery ilustração */}
              <div className="bg-[#2258e6] flex flex-col justify-between h-[123px] items-start p-[10px] relative rounded-[8px] w-[142px] shrink-0">
                <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[8px]" />
                <div className="font-['Chivo_Mono',sans-serif] font-medium text-[14px] text-white leading-[16px]">F</div>
                <div className="font-['Geist',sans-serif] font-bold text-[16px] text-center text-white w-full leading-[16px]">DELIVERY</div>
              </div>
            </div>
          </div>
        )}

        {/* Step 40 - Informativo Localizar Pedido do Delivery: cliente
            identificado e itens carregados automaticamente, pedido já pago,
            basta concluir o exemplo. */}
        {tutorialStep === 40 && isLocalizarPedidoDoDelivery && (
          <div className="fade-in-delay absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[1280px] z-20">
            <div className="bg-[rgba(0,0,0,0.8)] flex gap-[24px] items-center px-[32px] py-[32px] pb-[120px] rounded-[8px] w-full">
              {/* Ícone */}
              <div className="flex items-start pt-[4px] shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="1.5" />
                  <path d="M12 8v4M12 16h.01" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              {/* Texto */}
              <div className="flex flex-col gap-[8px] flex-1">
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[22px] text-white" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Pedido localizado
                </p>
                <p className="font-['Nunito_Sans',sans-serif] text-[20px] text-[rgba(255,255,255,0.8)] leading-[1.6]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  O cliente foi identificado e os itens do pedido foram carregados automaticamente. Como o pagamento já foi realizado no momento da compra online, a venda já está concluída. Clique em <span className="font-bold text-white">Concluir</span> para finalizar o exemplo.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Step 16 - Informativo Registro Manual: instrui o operador a abrir
            o teclado e digitar o código de barras de exemplo. */}
        {tutorialStep === 16 && isRegistroDeProdutos && (
          <div className="fade-in-delay absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[1280px] z-20">
            <div className="bg-[rgba(0,0,0,0.8)] flex gap-[24px] items-center px-[32px] py-[32px] pb-[120px] rounded-[8px] w-full">
              {/* Ícone */}
              <div className="flex items-start pt-[4px] shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="1.5" />
                  <path d="M12 8v4M12 16h.01" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              {/* Texto */}
              <div className="flex flex-col gap-[8px] flex-1">
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[22px] text-white" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Agora vamos fazer um registro manual
                </p>
                <p className="font-['Nunito_Sans',sans-serif] text-[20px] text-[rgba(255,255,255,0.8)] leading-[1.6]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Nem sempre o leitor é capaz de registrar o produto. Nesses casos, você poderá digitar os números que acompanham o código de barras, normalmente entre 8 e 13 dígitos. Pressione o botão Exibir Teclado, digite os números 11122233 e pressione <span className="font-bold text-white">[Entra]</span>
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Step 18 - Informativo Multiplicando Produtos: instrui o operador a
            usar a tecla de multiplicação [*] para registrar mais de uma
            unidade do mesmo item. */}
        {tutorialStep === 18 && isRegistroDeProdutos && (
          <div className="fade-in-delay absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[1280px] z-20">
            <div className="bg-[rgba(0,0,0,0.8)] flex gap-[24px] items-center px-[32px] py-[32px] pb-[120px] rounded-[8px] w-full">
              {/* Ícone */}
              <div className="flex items-start pt-[4px] shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="1.5" />
                  <path d="M12 8v4M12 16h.01" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              {/* Texto */}
              <div className="flex flex-col gap-[8px] flex-1">
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[22px] text-white" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Multiplicando produtos
                </p>
                <p className="font-['Nunito_Sans',sans-serif] text-[20px] text-[rgba(255,255,255,0.8)] leading-[1.6]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Para registrar mais de um item no ponto de venda, o operador pode multiplicar a quantidade digitando o número de itens que o cliente irá levar e, em seguida, a tecla de <span className="font-bold text-white">multiplicação [*]</span>. Em seguida, o código de barras pode ser escaneado ou digitado.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Formas de Pagamento - passo 21: instrui o operador a pressionar
            [SUB TOTAL] no teclado virtual para iniciar o pagamento. */}
        {isFormasDePagamento && tutorialStep === 21 && (
          <div className="fade-in-delay absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[1280px] z-20">
            <div className="bg-[rgba(0,0,0,0.8)] flex gap-[24px] items-center px-[32px] py-[32px] pb-[120px] rounded-[8px] w-full">
              <div className="flex items-start pt-[4px] shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="1.5" />
                  <path d="M12 8v4M12 16h.01" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div className="flex flex-col gap-[8px] flex-1">
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[22px] text-white" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Iniciando o pagamento
                </p>
                <p className="font-['Nunito_Sans',sans-serif] text-[20px] text-[rgba(255,255,255,0.8)] leading-[1.6]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Pressione a tecla <span className="font-bold text-white">[F8] Sub Total</span> no teclado virtual para visualizar as formas de pagamento disponíveis.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Formas de Pagamento - passo 22: instrui o operador a selecionar a
            forma de pagamento do método atual, pressionando a tecla
            correspondente no teclado virtual. */}
        {isFormasDePagamento && tutorialStep === 22 && (
          <div className="fade-in-delay absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[1280px] z-20">
            <div className="bg-[rgba(0,0,0,0.8)] flex gap-[24px] items-center px-[32px] py-[32px] pb-[120px] rounded-[8px] w-full">
              <div className="flex items-start pt-[4px] shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="1.5" />
                  <path d="M12 8v4M12 16h.01" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div className="flex flex-col gap-[8px] flex-1">
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[22px] text-white" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  {pagamentoEtapaIndex === 0 ? "Selecione a forma de pagamento" : pagamentoEtapaIndex === 1 ? "Pagamento por PIX" : pagamentoEtapaIndex === 2 ? "Pagamento no Débito" : "Pagamento no Crédito"}
                </p>
                <p className="font-['Nunito_Sans',sans-serif] text-[20px] text-[rgba(255,255,255,0.8)] leading-[1.6]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  {pagamentoEtapaIndex === 0 && (
                    <>As formas de pagamento disponíveis são exibidas. Para este exemplo, vamos começar recebendo um pagamento em dinheiro. Selecione a opção <span className="font-bold text-white">[Espaço] Suprimento Dinheiro</span> no teclado virtual.</>
                  )}
                  {pagamentoEtapaIndex === 1 && (
                    <>Agora vamos simular um pagamento via PIX. Pressione a tecla <span className="font-bold text-white">[Y] Voucher</span> no teclado virtual.</>
                  )}
                  {pagamentoEtapaIndex === 2 && (
                    <>Agora vamos simular um pagamento no cartão de Débito. Pressione a tecla <span className="font-bold text-white">[N] Débito</span> no teclado virtual.</>
                  )}
                  {pagamentoEtapaIndex === 3 && (
                    <>Por fim, vamos simular um pagamento no cartão de Crédito. Pressione a tecla <span className="font-bold text-white">[M] Crédito</span> no teclado virtual.</>
                  )}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Formas de Pagamento - passo 23: instrui a digitação do valor de
            pagamento correspondente ao método atual. */}
        {isFormasDePagamento && tutorialStep === 23 && (
          <div className="fade-in-delay absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[1280px] z-20">
            <div className="bg-[rgba(0,0,0,0.8)] flex gap-[24px] items-center px-[32px] py-[32px] pb-[120px] rounded-[8px] w-full">
              <div className="flex items-start pt-[4px] shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="1.5" />
                  <path d="M12 8v4M12 16h.01" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div className="flex flex-col gap-[8px] flex-1">
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[22px] text-white" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  {pagamentoEtapaIndex === 0 ? "Informe o valor recebido" : "Informe o valor da compra"}
                </p>
                <p className="font-['Nunito_Sans',sans-serif] text-[20px] text-[rgba(255,255,255,0.8)] leading-[1.6]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  {pagamentoEtapaIndex === 0 && (
                    <>Informe o valor recebido do cliente para o pagamento em dinheiro. Neste exemplo, o cliente entregou <span className="font-bold text-white">R$ 50,00</span>. Digite o valor no teclado virtual e pressione <span className="font-bold text-white">[Entra]</span> para continuar.</>
                  )}
                  {pagamentoEtapaIndex === 1 && (
                    <>Informe o valor exato da compra para gerar a cobrança via PIX. Neste exemplo, digite <span className="font-bold text-white">R$ 46,54</span> e pressione <span className="font-bold text-white">[Entra]</span> para continuar.</>
                  )}
                  {pagamentoEtapaIndex === 2 && (
                    <>Informe o valor exato da compra a ser cobrado no cartão de débito. Neste exemplo, digite <span className="font-bold text-white">R$ 46,54</span> e pressione <span className="font-bold text-white">[Entra]</span> para continuar.</>
                  )}
                  {pagamentoEtapaIndex === 3 && (
                    <>Informe o valor exato da compra a ser cobrado no cartão de crédito. Neste exemplo, digite <span className="font-bold text-white">R$ 46,54</span> e pressione <span className="font-bold text-white">[Entra]</span> para continuar.</>
                  )}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Formas de Pagamento - passo 29: categorias promocionais do
            Crédito. */}
        {isFormasDePagamento && tutorialStep === 29 && (
          <div className="fade-in-delay absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[1280px] z-20">
            <div className="bg-[rgba(0,0,0,0.8)] flex gap-[24px] items-center px-[32px] py-[32px] pb-[120px] rounded-[8px] w-full">
              <div className="flex items-start pt-[4px] shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="1.5" />
                  <path d="M12 8v4M12 16h.01" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div className="flex flex-col gap-[8px] flex-1">
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[22px] text-white" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Categorias Promocionais
                </p>
                <p className="font-['Nunito_Sans',sans-serif] text-[20px] text-[rgba(255,255,255,0.8)] leading-[1.6]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Alguns cartões de crédito possuem parcerias com a loja e oferecem condições especiais de parcelamento sem juros. Use as teclas <span className="font-bold text-white">[V]</span> (↑) e <span className="font-bold text-white">[K]</span> (↓) para navegar entre as categorias e pressione <span className="font-bold text-white">[Entra]</span> para confirmar a categoria destacada.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Formas de Pagamento - passo 30: parcelamento do Crédito. */}
        {isFormasDePagamento && tutorialStep === 30 && (
          <div className="fade-in-delay absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[1280px] z-20">
            <div className="bg-[rgba(0,0,0,0.8)] flex gap-[24px] items-center px-[32px] py-[32px] pb-[120px] rounded-[8px] w-full">
              <div className="flex items-start pt-[4px] shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="1.5" />
                  <path d="M12 8v4M12 16h.01" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div className="flex flex-col gap-[8px] flex-1">
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[22px] text-white" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Parcelamento no Cartão de Crédito
                </p>
                <p className="font-['Nunito_Sans',sans-serif] text-[20px] text-[rgba(255,255,255,0.8)] leading-[1.6]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  O cartão de crédito permite dividir o valor da compra em várias parcelas. Muitos clientes desconhecem que, dependendo da categoria promocional escolhida, o parcelamento pode ser feito sem juros — o custo é absorvido pela loja, e não pelo cliente. Use <span className="font-bold text-white">[V]</span> (↑) e <span className="font-bold text-white">[K]</span> (↓) para navegar e <span className="font-bold text-white">[Entra]</span> para confirmar a quantidade de parcelas.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Formas de Pagamento - passo 26: conclusão do pagamento (tela
            "Obrigado pela preferência"). Mesmo posicionamento sobreposto do
            banner do passo 21 (bottom-[-100px]); z-[50] para ficar acima do
            ObrigadoScreen (z-40) que cobre a tela nesta etapa. */}
        {isFormasDePagamento && tutorialStep === 26 && (
          <div className="fade-in-delay absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[1280px] z-[50]">
            <div className="bg-[rgba(0,0,0,0.8)] flex gap-[24px] items-center px-[32px] py-[32px] pb-[120px] rounded-[8px] w-full">
              <div className="flex items-start pt-[4px] shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="1.5" />
                  <path d="M12 8v4M12 16h.01" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div className="flex flex-col gap-[8px] flex-1">
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[22px] text-white" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Conclusão do pagamento
                </p>
                <p className="font-['Nunito_Sans',sans-serif] text-[20px] text-[rgba(255,255,255,0.8)] leading-[1.6]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  {pagamentoEtapaIndex === 0 && (
                    <>O pagamento com dinheiro foi concluído. Em seguida, vamos explorar outros métodos.</>
                  )}
                  {pagamentoEtapaIndex === 1 && (
                    <>O pagamento com PIX foi concluído. Em seguida, vamos explorar outros métodos.</>
                  )}
                  {pagamentoEtapaIndex === 2 && (
                    <>O pagamento no débito foi concluído. Em seguida, vamos explorar outros métodos.</>
                  )}
                  {pagamentoEtapaIndex === 3 && (
                    <>O pagamento no crédito foi concluído. Você chegou ao fim do exemplo de todas as formas de pagamento disponíveis no PDV.</>
                  )}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Envio e Impressão de Cupom - passo 34: conclusão de cada opção
            demonstrada (tela "Obrigado pela preferência"). Mesmo padrão de
            banner sobreposto usado no passo 26 de Formas de Pagamento. */}
        {isEnvioImpressaoCupom && tutorialStep === 34 && (
          <div className="fade-in-delay absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[1280px] z-[50]">
            <div className="bg-[rgba(0,0,0,0.8)] flex gap-[24px] items-center px-[32px] py-[32px] pb-[120px] rounded-[8px] w-full">
              <div className="flex items-start pt-[4px] shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="1.5" />
                  <path d="M12 8v4M12 16h.01" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div className="flex flex-col gap-[8px] flex-1">
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[22px] text-white" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Conclusão da emissão do cupom
                </p>
                <p className="font-['Nunito_Sans',sans-serif] text-[20px] text-[rgba(255,255,255,0.8)] leading-[1.6]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  {cupomEtapaIndex === 0 && (
                    <>O cupom fiscal foi impresso e a venda foi encerrada. O PDV já está pronto para iniciar um novo atendimento. Em seguida, vamos explorar o envio do cupom por e-mail.</>
                  )}
                  {cupomEtapaIndex === 1 && (
                    <>O cupom fiscal foi enviado para o e-mail cadastrado do cliente e a venda foi encerrada. Em seguida, vamos ver como emitir o cupom de uma venda feita sem identificação do cliente.</>
                  )}
                  {cupomEtapaIndex === 2 && (
                    <>A venda foi encerrada sem a impressão do cupom fiscal. Sem a identificação do cliente, a impressão é a única forma de emissão disponível, e o operador só a realiza se o cliente quiser o cupom.</>
                  )}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Step 7 - Tooltip Valor da Retirada */}
        {tutorialStep === 7 && (
          <div className="fade-in-delay absolute pointer-events-none z-[45]" style={{ top: '185px', left: '128px', right: '128px' }}>
            <TutorialTooltip>
              {isSuprimentoAdicional ? (
                <>
                  Informe o valor que será adicionado. Neste exemplo, será realizado um suprimento no valor de{" "}
                  <span className="font-bold">R$ 200,00</span>. Digite utilizando o teclado virtual e pressione{" "}
                  <span className="font-bold">[Entra]</span> para continuar.
                </>
              ) : (
                <>
                  Informe o valor que será retirado. Neste exemplo, será realizada uma sangria no valor de{" "}
                  <span className="font-bold">R$ 1.000,00</span>. Digite utilizando o teclado virtual e pressione{" "}
                  <span className="font-bold">[Entra]</span> para continuar.
                </>
              )}
            </TutorialTooltip>
          </div>
        )}

        {/* Step 8 - Gaveta Aberta / Retirada */}
        {tutorialStep === 8 && (
          <div className="absolute inset-0 z-[40] rounded-[20px] overflow-hidden">
            {isSuprimentoAdicional ? <SuprimentoValorScreen valorCents={valorRetirada} gavetaAberta isSuprimentoInicial={isSuprimentoInicial} /> : <Home6 />}
          </div>
        )}

        {/* Faixa abaixo da tela: banner (quando houver) + navegação, todos
            empilhados com o mesmo espaçamento padrão de 16px entre si.
            Ocultada enquanto o teclado virtual está aberto ao lado da tela
            (layout dividido), que não usa Anterior/Próximo. */}
        {!isKeyboardSplit && (
        <div className="absolute top-[calc(100%+16px)] left-0 right-0 z-[50] flex flex-col gap-[16px]">
          {/* Banner Ação do Gerente - abaixo do PDV */}
          {(tutorialStep === 4 || showAberturaGerenteMatricula || showAberturaGerenteSenha || (isCancelamentoParcial && tutorialStep === 54) || (isCancelamentoTotal && tutorialStep === 65) || (isDdg && tutorialStep === 70) || (isEstorno && tutorialStep === 77) || (isTrocaDeMercadoria && tutorialStep === 92) || (isReimpressaoDeComprovantes && tutorialStep === 103) || (isDetalheDaVenda && tutorialStep === 111) || (isConsultaDePreco && tutorialStep === 156) || etapaLeituraX === 2 || (isSaidaDoOperador && tutorialStep === 127) || (isFechamentoDeCaixa && tutorialStep === 131)) && (
            <div className="fade-in-delay relative flex items-center gap-[24px] w-full px-[32px] py-[20px] rounded-[14px] overflow-hidden border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
              style={{ background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(12px)' }}>
              <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-white/60 rounded-l-[14px]" />
              <div className="shrink-0 flex items-center justify-center w-[44px] h-[44px] rounded-full ml-[8px] bg-white/10 border border-white/20">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="white" />
                </svg>
              </div>
              <div className="flex flex-col gap-[4px]">
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[20px] text-white leading-tight" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Ação do Gerente
                </p>
                <p className="font-['Nunito_Sans',sans-serif] text-[20px] text-white/60 leading-snug" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Esta operação requer a presença e autenticação do gerente responsável pela loja.
                </p>
              </div>
              <div className="shrink-0 ml-auto flex items-center gap-[7px] rounded-full px-[14px] py-[7px] bg-white/10 border border-white/20">
                <div className="w-[6px] h-[6px] rounded-full bg-white animate-pulse" />
                <span className="font-['Nunito_Sans',sans-serif] font-bold text-[13px] text-white uppercase tracking-widest">Aguardando</span>
              </div>
            </div>
          )}

          {/* Banner Modelos do Encantômetro (passo 155): a avaliação pode ser
              feita na tela do Encantômetro ou no pinpad, conforme a loja. */}
          {isEncantometro && tutorialStep === 155 && (
            <div className="fade-in-delay relative flex items-center gap-[24px] w-full px-[32px] py-[20px] rounded-[14px] overflow-hidden border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
              style={{ background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(12px)' }}>
              <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-white/60 rounded-l-[14px]" />
              <div className="shrink-0 flex items-center justify-center w-[44px] h-[44px] rounded-full ml-[8px] bg-white/10 border border-white/20">
                <MonitorSmartphone size={20} className="text-white" />
              </div>
              <div className="flex flex-col gap-[4px]">
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[20px] text-white leading-tight" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Tela do Encantômetro ou pinpad
                </p>
                <p className="font-['Nunito_Sans',sans-serif] text-[20px] text-white/60 leading-snug" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Conforme a loja, a avaliação pode ser feita na tela do Encantômetro, como neste exemplo, ou no pinpad. Em ambos os modelos, cabe ao operador apenas orientar o cliente. Clique em <span className="font-bold text-white">Próximo</span> para acompanhar a avaliação.
                </p>
              </div>
            </div>
          )}

          {/* Banner Ação do Cliente - Encantômetro (passo 135): as telas são
              operadas pelo cliente; ao operador cabe apenas orientá-lo.
              Também no passo 148 de Cliente Cadastrado e Não Cadastrado e no
              151 de Registro de Itens de Pedidos, com o cliente digitando o
              CPF no pinpad. */}
          {((isEncantometro && tutorialStep === 135) || digitandoCpfNoPinpad) && (
            <div className="fade-in-delay relative flex items-center gap-[24px] w-full px-[32px] py-[20px] rounded-[14px] overflow-hidden border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
              style={{ background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(12px)' }}>
              <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-white/60 rounded-l-[14px]" />
              <div className="shrink-0 flex items-center justify-center w-[44px] h-[44px] rounded-full ml-[8px] bg-white/10 border border-white/20">
                <UserRound size={20} className="text-white" fill="white" />
              </div>
              <div className="flex flex-col gap-[4px]">
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[20px] text-white leading-tight" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Ação do Cliente
                </p>
                <p className="font-['Nunito_Sans',sans-serif] text-[20px] text-white/60 leading-snug" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  {digitandoCpfNoPinpad
                    ? "O cliente digita o seu CPF no pinpad. Cabe ao operador apenas aguardar o preenchimento."
                    : "O cliente avalia o atendimento no Encantômetro. Cabe ao operador apenas orientá-lo sobre a avaliação."}
                </p>
              </div>
              <div className="shrink-0 ml-auto flex items-center gap-[7px] rounded-full px-[14px] py-[7px] bg-white/10 border border-white/20">
                <div className="w-[6px] h-[6px] rounded-full bg-white animate-pulse" />
                <span className="font-['Nunito_Sans',sans-serif] font-bold text-[13px] text-white uppercase tracking-widest">Aguardando</span>
              </div>
            </div>
          )}

          {/* Step 8 - Gaveta Aberta / Retirada */}
          {tutorialStep === 8 && (
            <div className="fade-in-delay relative flex items-center gap-[24px] w-full px-[32px] py-[20px] rounded-[14px] overflow-hidden border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
              style={{ background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(12px)' }}>
              <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-white/60 rounded-l-[14px]" />
              <div className="shrink-0 flex items-center justify-center w-[44px] h-[44px] rounded-full ml-[8px] bg-white/10 border border-white/20">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="white" />
                </svg>
              </div>
              <div className="flex flex-col gap-[4px] flex-1">
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[20px] text-white leading-tight" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Gaveta Aberta
                </p>
                <p className="font-['Nunito_Sans',sans-serif] text-[20px] text-white/60 leading-snug" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  {isSuprimentoAdicional ? "Feche a gaveta após inserir o valor informado." : "Feche a gaveta após retirar o valor indicado."}
                </p>
              </div>
              <button
                data-tutorial-nav="proximo"
                onClick={() => { setTutorialStep(9); setValorRetirada(0); }}
                className="shrink-0 flex items-center gap-[8px] px-[20px] h-[48px] rounded-full transition-all cursor-pointer bg-[#2258e6] hover:bg-[#1a47b8] shadow-[0_4px_14px_rgba(34,88,230,0.5)]"
                style={{
                  animation: 'pulse-subtle 2s ease-in-out infinite'
                }}
              >
                <svg className="w-[20px] h-[20px]" viewBox="0 0 24 24" fill="none">
                  <path d="M5 13l4 4L19 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="font-['Nunito_Sans',sans-serif] font-bold text-[13px] text-white uppercase tracking-widest whitespace-nowrap">Fechar Gaveta</span>
              </button>
            </div>
          )}

          {/* Formas de Pagamento - passo 24: Gaveta Aberta (Dinheiro) */}
          {isFormasDePagamento && tutorialStep === 24 && (
            <div className="fade-in-delay relative flex items-center gap-[24px] w-full px-[32px] py-[20px] rounded-[14px] overflow-hidden border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
              style={{ background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(12px)' }}>
              <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-white/60 rounded-l-[14px]" />
              <div className="shrink-0 flex items-center justify-center w-[44px] h-[44px] rounded-full ml-[8px] bg-white/10 border border-white/20">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="white" />
                </svg>
              </div>
              <div className="flex flex-col gap-[4px] flex-1">
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[20px] text-white leading-tight" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Gaveta Aberta
                </p>
                <p className="font-['Nunito_Sans',sans-serif] text-[20px] text-white/60 leading-snug" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Feche a gaveta após guardar o dinheiro recebido e retirar o troco.
                </p>
              </div>
              <button
                data-tutorial-nav="proximo"
                onClick={() => setTutorialStep(25)}
                className="shrink-0 flex items-center gap-[8px] px-[20px] h-[48px] rounded-full transition-all cursor-pointer bg-[#2258e6] hover:bg-[#1a47b8] shadow-[0_4px_14px_rgba(34,88,230,0.5)]"
                style={{
                  animation: 'pulse-subtle 2s ease-in-out infinite'
                }}
              >
                <svg className="w-[20px] h-[20px]" viewBox="0 0 24 24" fill="none">
                  <path d="M5 13l4 4L19 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="font-['Nunito_Sans',sans-serif] font-bold text-[13px] text-white uppercase tracking-widest whitespace-nowrap">Fechar Gaveta</span>
              </button>
            </div>
          )}

          {/* Formas de Pagamento - passo 27: Aguardando pagamento PIX */}
          {isFormasDePagamento && tutorialStep === 27 && (
            <div className="fade-in-delay relative flex items-center gap-[24px] w-full px-[32px] py-[20px] rounded-[14px] overflow-hidden border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
              style={{ background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(12px)' }}>
              <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-white/60 rounded-l-[14px]" />
              <div className="shrink-0 flex items-center justify-center w-[44px] h-[44px] rounded-full ml-[8px] bg-white/10 border border-white/20">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="3" width="7" height="7" rx="1" stroke="white" strokeWidth="1.6" />
                  <rect x="14" y="3" width="7" height="7" rx="1" stroke="white" strokeWidth="1.6" />
                  <rect x="3" y="14" width="7" height="7" rx="1" stroke="white" strokeWidth="1.6" />
                </svg>
              </div>
              <div className="flex flex-col gap-[4px] flex-1">
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[20px] text-white leading-tight" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Aguardando o pagamento
                </p>
                <p className="font-['Nunito_Sans',sans-serif] text-[20px] text-white/60 leading-snug" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  O cliente escaneia o QR Code no pinpad e realiza o pagamento no seu app bancário. Após o processamento do pagamento, o sistema avança automaticamente.
                </p>
              </div>
            </div>
          )}

          {/* Banner de conclusão - step 9 (comprovante) / Identificação do Cliente (Abertura de Caixa) / step 46 (Convênio) */}
          {bannerConclusaoVisivel && (
            <div className="fade-in-delay relative flex items-center gap-[24px] w-full px-[32px] py-[20px] rounded-[14px] overflow-hidden border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
              style={{ background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(12px)' }}>
              <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-white/60 rounded-l-[14px]" />
              <div className="shrink-0 flex items-center justify-center w-[44px] h-[44px] rounded-full ml-[8px] bg-white/10 border border-white/20">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M5 13l4 4L19 7" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="flex flex-col gap-[4px] flex-1">
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[20px] text-white leading-tight" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  {isEncantometro ? "Concluído!" : "Parabéns!"}
                </p>
                <p className="font-['Nunito_Sans',sans-serif] text-[20px] text-white/60 leading-snug" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  {isSuprimentoInicial ? "O suprimento inicial foi realizado e concluído com sucesso." : isSuprimentoAdicional ? "O suprimento complementar foi realizado e concluído com sucesso." : isAberturaDeCaixa ? "A abertura de caixa foi realizada e concluída com sucesso." : isConvenio ? "O convênio foi identificado e os descontos aplicados à venda com sucesso." : isLiberacaoComReceita ? "A receita foi autenticada e o medicamento foi adicionado à venda com sucesso." : isLiberacaoManual ? "Com a autorização da gerência, o medicamento foi adicionado à venda com sucesso." : isConsultaDePreco ? "O produto foi consultado com sucesso, sem qualquer alteração na venda." : isCancelamentoParcial ? "O produto foi cancelado com sucesso e os demais itens permanecem registrados na venda." : isCancelamentoTotal ? "A venda foi cancelada e todos os produtos foram removidos. O PDV está pronto para iniciar uma nova venda." : isDdg ? "O desconto do gerente foi aplicado à Dipirona com sucesso, dentro do limite permitido." : isFechamentoDeCaixa ? "O caixa foi fechado com sucesso e poderá ser reaberto no horário indicado na tela." : isEncantometro ? "A avaliação do cliente foi registrada no Encantômetro." : isPbm ? "O benefício do PBM foi validado e o desconto foi aplicado ao produto elegível." : isRegistroDeItensDePedidos ? "Os itens do pedido foram carregados e a venda está pronta para o pagamento." : isSaidaDoOperador ? "A Saída do Operador foi realizada com sucesso e o PDV fica disponível para a entrada de um novo operador." : isLeituraX ? (isLeituraOperador ? "O Relatório do Operador foi impresso com o resumo das vendas. Na sequência, vamos emitir o Relatório do Dia." : "O Relatório do Dia foi impresso com o resumo das vendas.") : "A sangria de caixa foi realizada e concluída com sucesso."}
                </p>
              </div>
              {rotuloProximo === "Concluir" && (
              <button
                data-tutorial-nav="proximo"
                onClick={handleProximo}
                className="shrink-0 flex items-center gap-[8px] px-[20px] h-[48px] rounded-[8px] transition-all cursor-pointer bg-[#2258e6] hover:bg-[#1a47b8] shadow-[0_4px_14px_rgba(34,88,230,0.5)]"
              >
                <span className="font-['Nunito_Sans',sans-serif] font-bold text-[13px] text-white uppercase tracking-widest whitespace-nowrap">{rotuloProximo}</span>
                <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none">
                  <path d="M9 18l6-6-6-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              )}
            </div>
          )}

          {/* Navegação do tutorial - plataforma de treinamentos */}
          <div className={`flex justify-between transition-opacity duration-700 ease-in-out ${escaneamentoDestino === null && (showAberturaLogin || showAberturaAutorizacao || showAberturaIdentificacao || showEntradaOperadorMatricula || showEntradaOperadorSenha || tutorialStep > 0) && tutorialStep !== 4 && tutorialStep !== 10 && !(isCancelamentoParcial && tutorialStep === 54) && !(isCancelamentoTotal && tutorialStep === 65) && !(isDdg && tutorialStep === 70) && !(isEstorno && [77, 82, 88].includes(tutorialStep)) && !(isTrocaDeMercadoria && tutorialStep === 92) && !(isReimpressaoDeComprovantes && tutorialStep === 103) && !(isDetalheDaVenda && tutorialStep === 111) && !(isConsultaDePreco && tutorialStep === 156) && etapaLeituraX !== 2 && etapaLeituraX !== 3 && !(isSaidaDoOperador && tutorialStep === 127) && !(isFechamentoDeCaixa && (tutorialStep === 131 || tutorialStep === 132)) && !(isEncantometro && tutorialStep === 135) && !(isClienteCadastrado && tutorialStep === 148) && !(isRegistroDeItensDePedidos && tutorialStep === 151) ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
          {/* Botão Anterior */}
          <button
            data-tutorial-nav="anterior"
            onClick={() => {
              // Na primeira etapa não há para onde voltar (o botão fica oculto).
              if (isPrimeiraEtapa) return;
              if (showAberturaIdentificacao) { setShowAberturaIdentificacao(false); setShowEntradaOperadorSenha(true); setOperadorSenha(""); }
              else if (showAberturaAutorizacao) { setShowAberturaAutorizacao(false); setShowAberturaLogin(true); }
              else if (showEntradaOperadorSenha) { setShowEntradaOperadorSenha(false); setOperadorSenha(""); setShowEntradaOperadorMatricula(true); setOperadorMatricula(""); }
              else if (showEntradaOperadorMatricula) {
                setShowEntradaOperadorMatricula(false);
                setOperadorMatricula("");
                setShowAberturaAutorizacao(true);
              }
              else if (tutorialStep === 2) {
                if (isClienteCadastrado && demoSemIdentificar) { setTutorialStep(12); setDemoSemIdentificar(false); }
                else if (isClienteCadastrado) { setShowKeyboard(false); setCpf(CPF_EXEMPLO); setCpfViaPinpad(true); setTutorialStep(147); }
                else setTutorialStep(1);
              }
              else if (tutorialStep === 3) { setTutorialStep(2); setShowKeyboard(false); }
              else if (isClienteCadastrado && tutorialStep === 147) { setTutorialStep(11); setShowKeyboard(false); }
              else if (tutorialStep === 15) { setTutorialStep(2); setSku(""); }
              else if (tutorialStep === 16) { setTutorialStep(15); setSku(""); setShowKeyboard(false); }
              else if (tutorialStep === 17) { setTutorialStep(16); setSku(""); setShowKeyboard(false); }
              else if (tutorialStep === 18) { setTutorialStep(17); setSku(""); setShowKeyboard(false); }
              else if (tutorialStep === 19) { setTutorialStep(18); setSku(""); }
              else if (tutorialStep === 20) { setTutorialStep(19); }
              else if (tutorialStep === 14) { setTutorialStep(2); setShowKeyboard(false); setDemoSemIdentificar(true); }
              else if (tutorialStep === 13) { setTutorialStep(11); setShowKeyboard(false); }
              else if (tutorialStep === 12) { setTutorialStep(11); setShowKeyboard(false); }
              else if (tutorialStep === 11) {
                setShowKeyboard(false);
                if (isClienteCadastrado && cpfViaPinpad) { setCpf(""); setTutorialStep(146); }
                else { setTutorialStep(2); setDemoSemIdentificar(false); }
              }
              else if (tutorialStep === 6) setTutorialStep(isSuprimentoAdicional ? 2 : 3);
              else if (tutorialStep === 7) { setTutorialStep(6); setValorRetirada(0); }
              else if (tutorialStep === 8) setTutorialStep(7);
              else if (tutorialStep === 9) setTutorialStep(8);
              else if (isFormasDePagamento && tutorialStep === 22) {
                if (pagamentoEtapaIndex === 0) { setTutorialStep(21); }
                else { setPagamentoEtapaIndex((i) => i - 1); setTutorialStep(26); }
              }
              else if (isFormasDePagamento && tutorialStep === 23) { setTutorialStep(22); setValorPagamento(0); setShowKeyboard(false); }
              else if (isFormasDePagamento && tutorialStep === 24) { setTutorialStep(23); }
              else if (isFormasDePagamento && tutorialStep === 25) { setTutorialStep(pagamentoEtapaIndex === 0 ? 24 : pagamentoEtapaIndex === 1 ? 27 : 28); }
              else if (isFormasDePagamento && tutorialStep === 26) { setTutorialStep(25); }
              else if (isFormasDePagamento && tutorialStep === 27) { setTutorialStep(23); setValorPagamento(0); }
              else if (isFormasDePagamento && tutorialStep === 28) { setTutorialStep(pagamentoEtapaIndex === 3 ? 30 : 23); if (pagamentoEtapaIndex !== 3) { setValorPagamento(0); } }
              else if (isFormasDePagamento && tutorialStep === 29) { setTutorialStep(23); setValorPagamento(0); }
              else if (isFormasDePagamento && tutorialStep === 30) { setTutorialStep(29); }
              else if (isEnvioImpressaoCupom && tutorialStep === 31) {
                setCupomEtapaIndex(cupomEtapaIndex - 1); setShowKeyboard(false); setTutorialStep(34);
              }
              else if (isEnvioImpressaoCupom && tutorialStep === 32) { setShowKeyboard(false); setTutorialStep(31); }
              else if (isEnvioImpressaoCupom && tutorialStep === 34) {
                // A impressão (0) volta ao modal de confirmação; o e-mail (1) e o seguir sem imprimir (2), à escolha do comprovante.
                setTutorialStep(cupomEtapaIndex === 0 ? 32 : 31);
              }
              else if (isRegistroDeItensDePedidos && tutorialStep === 35) { setShowKeyboard(false); setCpf(""); setTutorialStep(154); }
              else if (isRegistroDeItensDePedidos && tutorialStep === 154) { setCpf(""); setTutorialStep(153); }
              else if (isRegistroDeItensDePedidos && tutorialStep === 153) { setCpf(CPF_EXEMPLO); setTutorialStep(152); }
              else if (isRegistroDeItensDePedidos && tutorialStep === 152) { setCpf(""); setTutorialStep(150); }
              else if (isRegistroDeItensDePedidos && tutorialStep === 36) { setPedidoSelecionado(true); setCpf(""); setTutorialStep(35); }
              else if (isRegistroDeItensDePedidos && tutorialStep === 37) { setPedidoSelecionado(true); setTutorialStep(36); }
              else if (isRegistroDeItensDePedidos && tutorialStep === 145) { setTutorialStep(37); }
              else if (isLocalizarPedidoDoDelivery && tutorialStep === 39) { setOvNumero(""); setShowKeyboard(false); setTutorialStep(38); }
              else if (isLocalizarPedidoDoDelivery && tutorialStep === 40) { setOvNumero(""); setCpf(""); setTutorialStep(39); }
              else if (isConvenio && tutorialStep === 41) { setTutorialStep(2); }
              else if (isConvenio && tutorialStep === 42) { setConvenioCodigo(""); setShowKeyboard(false); setTutorialStep(41); }
              else if (isConvenio && tutorialStep === 43) { setConvenioCpf(""); setShowKeyboard(false); setTutorialStep(42); }
              else if (isConvenio && tutorialStep === 44) { setTutorialStep(43); }
              else if (isConvenio && tutorialStep === 45) { setTutorialStep(44); }
              else if (isConvenio && tutorialStep === 46) { setTutorialStep(144); }
              else if (isConvenio && tutorialStep === 144) { setTutorialStep(45); }
              else if ((isLiberacaoComReceita || isLiberacaoManual) && tutorialStep === 47) { setReceitaNumero(""); setShowKeyboard(false); setSku(""); setTutorialStep(2); }
              else if ((isLiberacaoComReceita || isLiberacaoManual) && tutorialStep === 48) { setTutorialStep(47); }
              else if (isConsultaDePreco && tutorialStep === 49) { setTutorialStep(2); }
              else if (isConsultaDePreco && tutorialStep === 50) { setTutorialStep(49); }
              else if (isConsultaDePreco && tutorialStep === 51) { setTutorialStep(50); }
              else if (isCancelamentoParcial && tutorialStep === 53) { setShowKeyboard(false); setTutorialStep(52); }
              else if (isCancelamentoParcial && tutorialStep === 55) { setShowKeyboard(false); setTutorialStep(53); }
              else if (isCancelamentoParcial && tutorialStep === 56) { setTutorialStep(55); }
              else if (isCancelamentoParcial && tutorialStep === 57) { setTutorialStep(56); }
              else if (isCancelamentoParcial && tutorialStep === 58) { setTutorialStep(57); }
              else if (isCancelamentoParcial && tutorialStep === 59) { setShowKeyboard(false); setCancelamentoCodigo(""); setTutorialStep(58); }
              else if (isCancelamentoParcial && tutorialStep === 60) { setShowKeyboard(false); setCancelamentoCodigo(""); setTutorialStep(59); }
              else if (isCancelamentoParcial && tutorialStep === 61) { setShowKeyboard(false); setMotivoCancelamentoIndex(0); setTutorialStep(60); }
              else if (isCancelamentoParcial && tutorialStep === 62) { setMotivoCancelamentoIndex(0); setTutorialStep(61); }
              else if (isCancelamentoTotal && tutorialStep === 64) { setShowKeyboard(false); setTutorialStep(63); }
              else if (isCancelamentoTotal && tutorialStep === 66) { setShowKeyboard(false); setMotivoCancelamentoVendaIndex(0); setTutorialStep(64); }
              else if (isCancelamentoTotal && tutorialStep === 67) { setMotivoCancelamentoVendaIndex(0); setTutorialStep(66); }
              else if (isDdg && tutorialStep === 69) { setShowKeyboard(false); setTutorialStep(68); }
              else if (isDdg && tutorialStep === 71) { setShowKeyboard(false); setDdgItemIndex(0); setTutorialStep(69); }
              else if (isDdg && tutorialStep === 72) { setShowKeyboard(false); setDdgMotivoIndex(0); setTutorialStep(71); }
              else if (isDdg && tutorialStep === 73) { setShowKeyboard(false); setTutorialStep(72); }
              else if (isDdg && tutorialStep === 74) { setShowKeyboard(false); setDdgValorCents(0); setTutorialStep(73); }
              else if (isDdg && tutorialStep === 75) { setDdgValorCents(0); setTutorialStep(74); }
              else if (isEstorno && tutorialStep === 78) { setShowKeyboard(false); setTutorialStep(76); }
              else if (isEstorno && tutorialStep === 79) { setShowKeyboard(false); setTutorialStep(78); }
              else if (isEstorno && (tutorialStep === 80 || tutorialStep === 85)) { setShowKeyboard(false); setEstornoValorCents(0); setTutorialStep(tutorialStep - 1); }
              else if (isEstorno && (tutorialStep === 81 || tutorialStep === 86)) { setShowKeyboard(false); setEstornoValorCents(0); setEstornoId(""); setTutorialStep(tutorialStep - 1); }
              else if (isEstorno && (tutorialStep === 83 || tutorialStep === 87)) { setEstornoId(""); setTutorialStep(tutorialStep === 83 ? 81 : 86); }
              else if (isEstorno && tutorialStep === 84) { setShowKeyboard(false); setTutorialStep(83); }
              else if (isEstorno && tutorialStep === 89) { setTutorialStep(87); }
              else if (isTrocaDeMercadoria && tutorialStep === 91) { setShowKeyboard(false); setTutorialStep(90); }
              else if (isTrocaDeMercadoria && tutorialStep === 93) { setShowKeyboard(false); setTrocaValor(""); setTutorialStep(91); }
              else if (isTrocaDeMercadoria && tutorialStep >= 94 && tutorialStep <= 97) { setShowKeyboard(false); setTrocaValor(""); setTrocaItemIndex(0); setTutorialStep(tutorialStep === 96 ? 149 : tutorialStep - 1); }
              else if (isTrocaDeMercadoria && tutorialStep === 149) { setShowKeyboard(false); setTrocaValor(""); setTutorialStep(95); }
              else if (isTrocaDeMercadoria && (tutorialStep === 98 || tutorialStep === 100)) { setShowKeyboard(false); setTrocaItemIndex(tutorialStep === 98 ? 0 : 2); setTutorialStep(tutorialStep - 1); }
              else if (isTrocaDeMercadoria && tutorialStep === 99) { setShowKeyboard(false); setTutorialStep(98); }
              else if (isTrocaDeMercadoria && tutorialStep === 101) { setTutorialStep(100); }
              else if (isReimpressaoDeComprovantes && tutorialStep === 104) { setShowKeyboard(false); setReimpressaoIndex(0); setTutorialStep(102); }
              else if (isReimpressaoDeComprovantes && tutorialStep === 105) { setShowKeyboard(false); setReimpressaoValor(""); setReimpressaoIndex(2); setTutorialStep(104); }
              else if (isReimpressaoDeComprovantes && tutorialStep === 106) { setShowKeyboard(false); setReimpressaoValor(""); setTutorialStep(105); }
              else if (isReimpressaoDeComprovantes && tutorialStep === 107) { setShowKeyboard(false); setReimpressaoIndex(0); setTutorialStep(106); }
              else if (isReimpressaoDeComprovantes && tutorialStep === 108) { setShowKeyboard(false); setReimpressaoValor(""); setReimpressaoIndex(1); setTutorialStep(107); }
              else if (isReimpressaoDeComprovantes && tutorialStep === 109) { setReimpressaoValor(""); setTutorialStep(108); }
              else if (isDetalheDaVenda && tutorialStep === 112) { setShowKeyboard(false); setReimpressaoIndex(0); setTutorialStep(110); }
              else if (isDetalheDaVenda && tutorialStep === 113) { setShowKeyboard(false); setReimpressaoValor(""); setReimpressaoIndex(1); setTutorialStep(112); }
              else if (isDetalheDaVenda && tutorialStep === 114) { setReimpressaoValor(""); setTutorialStep(113); }
              else if (isFechamentoDeCaixa && tutorialStep === 130) { setShowKeyboard(false); setTutorialStep(129); }
              else if (isFechamentoDeCaixa && tutorialStep === 133) { setShowKeyboard(false); setTutorialStep(130); }
              else if (isFechamentoDeCaixa && tutorialStep === 134) { setTutorialStep(133); }
              else if (isEncantometro && tutorialStep === 136) { setTutorialStep(135); }
              else if (isPbm && tutorialStep === 138) { setShowKeyboard(false); setTutorialStep(137); }
              else if (isPbm && tutorialStep === 139) { setShowKeyboard(false); setCpf(""); setTutorialStep(138); }
              else if (isPbm && tutorialStep === 140) { setShowKeyboard(false); setCpf(""); setPbmAutorizacao(""); setTutorialStep(139); }
              else if (isPbm && tutorialStep === 141) { setPbmAutorizacao(""); setTutorialStep(140); }
              else if (isPbm && tutorialStep === 142) { setTutorialStep(141); }
              else if (isPbm && tutorialStep === 143) { setSku(""); setTutorialStep(142); }
              else if (isSaidaDoOperador && tutorialStep === 126) { setShowKeyboard(false); setTutorialStep(125); }
              else if (isSaidaDoOperador && tutorialStep === 128) { setTutorialStep(126); }
              else if (etapaLeituraX === 1) { setShowKeyboard(false); setTutorialStep(isLeituraOperador ? 115 : 119); }
              else if (etapaLeituraX === 4) { setTutorialStep(leituraXBase + 1); }
              else { setTutorialStep(primeiraEtapa); }
            }}
            className={`flex items-center gap-[8px] px-[20px] h-[44px] bg-white/15 hover:bg-white/25 border border-white/20 text-white/80 hover:text-white rounded-[8px] transition-all ${(showAberturaGerenteMatricula || showAberturaGerenteSenha) || isPrimeiraEtapa || (!showAberturaAutorizacao && !showAberturaIdentificacao && !showEntradaOperadorMatricula && !showEntradaOperadorSenha && (showAberturaLogin || tutorialStep === 0)) ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="font-['Nunito_Sans',sans-serif] text-[16px] font-semibold tracking-wide">Anterior</span>
          </button>

          {/* Botão Próximo - tela de login (Abertura de Caixa), steps 0, 1 e 9 */}
          <button
            data-tutorial-nav="proximo"
            onClick={handleProximo}
            className={`flex items-center gap-[8px] px-[20px] h-[44px] rounded-[8px] transition-all ${rotuloProximo === "Concluir" ? "bg-[#2258e6] hover:bg-[#1a47b8] border border-[#2258e6] text-white" : "bg-white/15 hover:bg-white/25 border border-white/20 text-white/80 hover:text-white"} ${((showAberturaLogin || showAberturaAutorizacao || showAberturaIdentificacao || tutorialStep === 1 || tutorialStep === 9 || (isClienteCadastrado && (tutorialStep === 12 || tutorialStep === 14 || tutorialStep === 146 || tutorialStep === 147)) || (isRegistroDeProdutos && (tutorialStep === 15 || tutorialStep === 17 || tutorialStep === 20)) || (isFormasDePagamento && (tutorialStep === 26 || tutorialStep === 27 || tutorialStep === 28)) || (isEnvioImpressaoCupom && tutorialStep === 34) || (isLocalizarPedidoDoDelivery && tutorialStep === 40) || (isConvenio && (tutorialStep === 44 || tutorialStep === 45 || tutorialStep === 46)) || ((isLiberacaoComReceita || isLiberacaoManual) && tutorialStep === 48) || (isConsultaDePreco && tutorialStep === 51) || (isCancelamentoParcial && (tutorialStep === 56 || tutorialStep === 58 || tutorialStep === 62)) || (isCancelamentoTotal && tutorialStep === 67) || (isDdg && tutorialStep === 75) || (isEstorno && [83, 87, 89].includes(tutorialStep)) || (isTrocaDeMercadoria && (tutorialStep === 98 || tutorialStep === 101)) || (isReimpressaoDeComprovantes && tutorialStep === 109) || (isDetalheDaVenda && tutorialStep === 114) || etapaLeituraX === 4 || (isSaidaDoOperador && tutorialStep === 128) || (isFechamentoDeCaixa && tutorialStep === 134) || (isEncantometro && (tutorialStep === 136 || tutorialStep === 155)) || (isPbm && (tutorialStep === 141 || tutorialStep === 143)) || (isRegistroDeItensDePedidos && [150, 152, 154].includes(tutorialStep)))) && !(bannerConclusaoVisivel && rotuloProximo === "Concluir") ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          >
            <span className="font-['Nunito_Sans',sans-serif] text-[16px] font-semibold tracking-wide">
              {rotuloProximo}
            </span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
        </div>
        )}
      </div>

      {/* Toggle Keyboard Button - fixo na parte inferior; com o teclado
          aberto (layout lado a lado), continua no mesmo lugar como "Ocultar
          Teclado" */}
      <button
        onClick={() => {
          setShowKeyboard(!showKeyboard);
          if (isFirstAccess) {
            setIsFirstAccess(false);
          }
        }}
        className={`absolute bottom-[60px] left-1/2 -translate-x-1/2 px-[20px] h-[48px] bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center gap-[8px] transition-all group z-[30] ${
          isFirstAccess || (tutorialStep === 3 && !showKeyboard) || (tutorialStep === 6 && !showKeyboard) || (tutorialStep === 7 && !showKeyboard) || (tutorialStep === 16 && !showKeyboard) || (tutorialStep === 18 && !showKeyboard) || (isFormasDePagamento && !showKeyboard && (tutorialStep === 21 || tutorialStep === 22 || tutorialStep === 23 || tutorialStep === 25 || tutorialStep === 29 || tutorialStep === 30)) || (isEnvioImpressaoCupom && !showKeyboard && (tutorialStep === 31 || tutorialStep === 32)) || (isCancelamentoParcial && !showKeyboard && [52, 53, 55, 59, 60, 61].includes(tutorialStep)) || (isCancelamentoTotal && !showKeyboard && [63, 64, 66].includes(tutorialStep)) || (isDdg && !showKeyboard && [68, 69, 71, 72, 73, 74].includes(tutorialStep)) || (isEstorno && !showKeyboard && [76, 78, 79, 80, 81, 84, 85, 86].includes(tutorialStep)) || (isTrocaDeMercadoria && !showKeyboard && [90, 91, 93, 94, 95, 149, 96, 97, 99, 100].includes(tutorialStep)) || (isReimpressaoDeComprovantes && !showKeyboard && [102, 104, 105, 106, 107, 108].includes(tutorialStep)) || (isDetalheDaVenda && !showKeyboard && [110, 112, 113].includes(tutorialStep)) || (!showKeyboard && (etapaLeituraX === 0 || etapaLeituraX === 1)) || (isSaidaDoOperador && !showKeyboard && [125, 126].includes(tutorialStep)) || (isFechamentoDeCaixa && !showKeyboard && [129, 130, 133].includes(tutorialStep)) || (isPbm && !showKeyboard && [137, 138, 139, 140].includes(tutorialStep)) ? 'animate-pulse-subtle' : ''
        } ${keyboardOcultoNestaEtapa && !isKeyboardSplit ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
        style={{
          ...(isFirstAccess || (tutorialStep === 3 && !showKeyboard) || (tutorialStep === 6 && !showKeyboard) || (tutorialStep === 7 && !showKeyboard) || (tutorialStep === 16 && !showKeyboard) || (tutorialStep === 18 && !showKeyboard) || (isFormasDePagamento && !showKeyboard && (tutorialStep === 21 || tutorialStep === 22 || tutorialStep === 23 || tutorialStep === 25 || tutorialStep === 29 || tutorialStep === 30)) || (isEnvioImpressaoCupom && !showKeyboard && (tutorialStep === 31 || tutorialStep === 32)) || (isCancelamentoParcial && !showKeyboard && [52, 53, 55, 59, 60, 61].includes(tutorialStep)) || (isCancelamentoTotal && !showKeyboard && [63, 64, 66].includes(tutorialStep)) || (isDdg && !showKeyboard && [68, 69, 71, 72, 73, 74].includes(tutorialStep)) || (isEstorno && !showKeyboard && [76, 78, 79, 80, 81, 84, 85, 86].includes(tutorialStep)) || (isTrocaDeMercadoria && !showKeyboard && [90, 91, 93, 94, 95, 149, 96, 97, 99, 100].includes(tutorialStep)) || (isReimpressaoDeComprovantes && !showKeyboard && [102, 104, 105, 106, 107, 108].includes(tutorialStep)) || (isDetalheDaVenda && !showKeyboard && [110, 112, 113].includes(tutorialStep)) || (!showKeyboard && (etapaLeituraX === 0 || etapaLeituraX === 1)) || (isSaidaDoOperador && !showKeyboard && [125, 126].includes(tutorialStep)) || (isFechamentoDeCaixa && !showKeyboard && [129, 130, 133].includes(tutorialStep)) || (isPbm && !showKeyboard && [137, 138, 139, 140].includes(tutorialStep)) ? {
          boxShadow: '0 0 0 0 rgba(255, 255, 255, 0.4)',
          animation: 'pulse-subtle 2s ease-in-out infinite'
        } : {}),
        }}
      >
        <svg className="w-[24px] h-[24px]" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="6" width="18" height="12" rx="2" stroke="white" strokeWidth="2" />
          <line x1="6" y1="10" x2="8" y2="10" stroke="white" strokeWidth="2" strokeLinecap="round" />
          <line x1="10" y1="10" x2="12" y2="10" stroke="white" strokeWidth="2" strokeLinecap="round" />
          <line x1="14" y1="10" x2="16" y2="10" stroke="white" strokeWidth="2" strokeLinecap="round" />
          <line x1="6" y1="14" x2="8" y2="14" stroke="white" strokeWidth="2" strokeLinecap="round" />
          <line x1="10" y1="14" x2="16" y2="14" stroke="white" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span className="font-['Geist',sans-serif] font-medium text-[14px] text-white">
          {showKeyboard ? "Ocultar Teclado" : "Exibir Teclado"}
        </span>
      </button>

      {/* Botão Escanear Produto - substitui o "Exibir Teclado" na segunda
          tela do fluxo de Registro de Produtos (leva à terceira tela) e
          também no passo 19 (leva ao passo 20, com o item multiplicado). */}
      {isRegistroDeProdutos && tutorialStep === 19 && escaneamentoDestino === null && (
        <div
          className="fade-in-delay absolute bottom-[160px] left-1/2 pointer-events-none z-[45]"
          style={{ transform: `translateX(-50%) scale(${trainingScale})`, transformOrigin: "bottom center" }}
        >
          <TutorialTooltip width={380}>
            Agora clique em Escanear Produtos
          </TutorialTooltip>
        </div>
      )}

      {isConvenio && tutorialStep === 144 && escaneamentoDestino === null && (
        <div
          className="fade-in-delay absolute bottom-[160px] left-1/2 pointer-events-none z-[45]"
          style={{ transform: `translateX(-50%) scale(${trainingScale})`, transformOrigin: "bottom center" }}
        >
          <TutorialTooltip width={480}>
            O conveniado foi identificado. Agora clique em Escanear Produtos para registrar os itens da venda.
          </TutorialTooltip>
        </div>
      )}

      {isPbm && tutorialStep === 142 && escaneamentoDestino === null && (
        <div
          className="fade-in-delay absolute bottom-[160px] left-1/2 pointer-events-none z-[45]"
          style={{ transform: `translateX(-50%) scale(${trainingScale})`, transformOrigin: "bottom center" }}
        >
          <TutorialTooltip width={480}>
            O benefício foi validado. Agora clique em Escanear Produtos para registrar o medicamento.
          </TutorialTooltip>
        </div>
      )}

      {isRegistroDeItensDePedidos && tutorialStep === 153 && escaneamentoDestino === null && (
        <div
          className="fade-in-delay absolute bottom-[160px] left-1/2 pointer-events-none z-[45]"
          style={{ transform: `translateX(-50%) scale(${trainingScale})`, transformOrigin: "bottom center" }}
        >
          <TutorialTooltip width={560}>
            Outra forma é escanear o código de barras da filipeta de ofertas entregue pelo farmacêutico. Neste exemplo, vamos simular o uso do leitor. Clique no botão abaixo para seguir.
          </TutorialTooltip>
        </div>
      )}

      {((isRegistroDeProdutos && (tutorialStep === 2 || tutorialStep === 19)) || ((isLiberacaoComReceita || isLiberacaoManual) && tutorialStep === 2) || (isConsultaDePreco && tutorialStep === 49) || (isCancelamentoParcial && tutorialStep === 57) || (isPbm && tutorialStep === 142) || (isConvenio && tutorialStep === 144) || (isRegistroDeItensDePedidos && tutorialStep === 153)) && escaneamentoDestino === null && (
        <button
          onClick={() => {
            setSku("");
            // Simula a leitura do código de barras (EscaneamentoOverlay) e,
            // ao terminar, segue para o passo seguinte de cada fluxo.
            setEscaneamentoDestino(
              isPbm ? 143
              : isConvenio ? 46
              : isRegistroDeItensDePedidos ? 154
              : isCancelamentoParcial ? 58
              : isLiberacaoComReceita || isLiberacaoManual ? 47
              : isConsultaDePreco ? 50
              : tutorialStep === 2 ? 15 : 20
            );
          }}
          className="absolute bottom-[60px] left-1/2 -translate-x-1/2 px-[20px] h-[48px] bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center gap-[8px] transition-all group z-[30] animate-pulse-subtle"
          style={{
            boxShadow: '0 0 0 0 rgba(255, 255, 255, 0.4)',
            animation: 'pulse-subtle 2s ease-in-out infinite'
          }}
        >
          <img src={iconeEscanearProduto} alt="" className="w-[24px] h-[24px]" />
          <span className="font-['Geist',sans-serif] font-medium text-[14px] text-white">
            {isRegistroDeItensDePedidos ? "Escanear Filipeta" : "Escanear Produtos"}
          </span>
        </button>
      )}

      <style>{`
        @keyframes pulse-subtle {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.4);
          }
          50% {
            box-shadow: 0 0 0 8px rgba(255, 255, 255, 0);
          }
        }
        .fade-in-delay {
          animation: fade-in-delay 1.2s ease-in-out forwards;
        }
        @keyframes fade-in-delay {
          0% { opacity: 0; }
          60% { opacity: 0; }
          100% { opacity: 1; }
        }
        .fade-in-plain {
          animation: fade-in-plain 0.5s ease-in-out forwards;
        }
        @keyframes fade-in-plain {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
      `}</style>

      {/* Tooltip - Teclado numérico (passo 16, registro manual do fluxo de
          Registro de Produtos) */}
      {showKeyboard && isRegistroDeProdutos && tutorialStep === 16 && (
        <div className="fade-in-delay absolute pointer-events-none z-[45]" style={tooltipAcimaDoTecladoStyle}>
          <TutorialTooltip width={420}>
            Insira o código de barras 11122233
          </TutorialTooltip>
        </div>
      )}

      {/* Tooltip - Teclado numérico (passo 18, multiplicando produtos do
          fluxo de Registro de Produtos) */}
      {showKeyboard && isRegistroDeProdutos && tutorialStep === 18 && (
        <div className="fade-in-delay absolute pointer-events-none z-[45]" style={tooltipAcimaDoTecladoStyle}>
          <TutorialTooltip width={420}>
            Neste exemplo, vamos multiplicar o produto que será registrado por 3.
          </TutorialTooltip>
        </div>
      )}

      {/* Virtual Keyboard - fechado, fica escondido à direita da viewport,
          reduzido e transparente; ao abrir, entra da direita para a
          esquerda crescendo até a sua posição ao lado da tela. */}
      <div
        ref={tecladoVirtualRef}
        className="absolute z-20 top-1/2 transition-all duration-500 ease-in-out"
        style={isKeyboardSplit ? {
          left: `${splitKeyboardLeft}px`,
          transform: `translateY(-50%) scale(${splitKeyboardScale})`,
          transformOrigin: "left center",
          opacity: 1,
        } : {
          left: `${viewport.width}px`,
          transform: `translateY(-50%) scale(${splitKeyboardScale * 0.2})`,
          transformOrigin: "left center",
          opacity: 0,
        }}
        onClick={(e) => {
          const target = e.target as HTMLElement;
          const buttonText = target.textContent?.trim();

          if (tutorialStep === 2 && buttonText === "SANGRIA" && !isSuprimentoAdicional && !isConvenio && !isLiberacaoComReceita && !isLiberacaoManual && !isConsultaDePreco) {
            setTutorialStep(3);
            setShowKeyboard(false);
            return;
          }
          if ((tutorialStep === 3 || tutorialStep === 6) && buttonText === "ENTRA") {
            setTutorialStep(tutorialStep === 3 ? 4 : 7);
            setShowKeyboard(false);
            return;
          }
          if (tutorialStep === 7) {
            if (buttonText === "LIMPA") { setValorRetirada(0); return; }
            if (buttonText === "VOLTA") { setValorRetirada(prev => Math.floor(prev / 10)); return; }
            if (buttonText === "ENTRA") {
              if (valorRetirada === valorAlvo) { setTutorialStep(8); setShowKeyboard(false); if (!isSuprimentoAdicional) setValorRetirada(0); }
              return;
            }
            if (buttonText === "00") { setValorRetirada(prev => Math.min(prev * 100, 99999999)); return; }
            if (buttonText && !isNaN(Number(buttonText))) {
              setValorRetirada(prev => Math.min(prev * 10 + Number(buttonText), 99999999));
              return;
            }
          }
          if (isFormasDePagamento && tutorialStep === 23) {
            const valorAlvo = pagamentoEtapaIndex === 0 ? 5000 : 4654;
            const digitosAtuaisPagamento = valorPagamento === 0 ? 0 : String(valorPagamento).length;
            const digitosAlvoPagamentoLen = String(valorAlvo).length;
            if (buttonText === "LIMPA") { setValorPagamento(0); return; }
            if (buttonText === "VOLTA") { setValorPagamento(prev => Math.floor(prev / 10)); return; }
            if (buttonText === "ENTRA") {
              if (valorPagamento === valorAlvo) {
                setShowKeyboard(false);
                if (pagamentoEtapaIndex === 0) setTutorialStep(24);
                else if (pagamentoEtapaIndex === 1) setTutorialStep(27);
                else if (pagamentoEtapaIndex === 2) setTutorialStep(28);
                else setTutorialStep(29);
              }
              return;
            }
            if (buttonText === "00") {
              if (digitosAtuaisPagamento + 2 <= digitosAlvoPagamentoLen) {
                setValorPagamento(prev => Math.min(prev * 100, 99999999));
              }
              return;
            }
            if (buttonText && !isNaN(Number(buttonText))) {
              if (digitosAtuaisPagamento < digitosAlvoPagamentoLen) {
                setValorPagamento(prev => Math.min(prev * 10 + Number(buttonText), 99999999));
              }
              return;
            }
          }
          if (buttonText && ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "00"].includes(buttonText)) {
            handleKeyPress(buttonText);
          } else if (buttonText === "ENTRA") {
            handleKeyPress("ENTRA");
          } else if (buttonText === "LIMPA") {
            handleKeyPress("LIMPA");
          } else if (buttonText === "VOLTA") {
            handleKeyPress("VOLTA");
          }
        }}
      >
        <VirtualKeyboard
          key={tutorialStep}
          highlightSangria={tutorialStep === 2 && !isSuprimentoAdicional && !isClienteCadastrado && !isConvenio && !isLiberacaoComReceita && !isLiberacaoManual && !isConsultaDePreco}
          onSangriaPress={tutorialStep === 2 && !isSuprimentoAdicional && !isClienteCadastrado && !isConvenio && !isLiberacaoComReceita && !isLiberacaoManual && !isConsultaDePreco ? () => { setTutorialStep(3); setShowKeyboard(false); } : undefined}
          highlightEntra={(isEnvioImpressaoCupom && tutorialStep === 32) || (isPbm && ((tutorialStep === 139 && cpf.length === CPF_EXEMPLO.length) || (tutorialStep === 140 && pbmAutorizacao === AUTORIZACAO_PBM_EXEMPLO))) || tutorialStep === 3 || (tutorialStep === 6 && (!isSuprimentoAdicional || motivoIndex === (isSuprimentoInicial ? 0 : 1))) || (tutorialStep === 7 && valorRetirada === valorAlvo) || (showEntradaOperadorMatricula && operadorMatricula.length === 6) || (showEntradaOperadorSenha && operadorSenha.length === 6) || (isClienteCadastrado && ((tutorialStep === 2 && (demoSemIdentificar || cpf.length === CPF_EXEMPLO.length)) || tutorialStep === 11 || tutorialStep === 13)) || (isRegistroDeProdutos && tutorialStep === 16 && sku.length === SKU_MANUAL_EXEMPLO.length) || (isFormasDePagamento && ((tutorialStep === 23 && valorPagamento === valorAlvoPagamento) || tutorialStep === 29 || tutorialStep === 30)) || (isRegistroDeItensDePedidos && ((tutorialStep === 35 && cpf.length === CPF_EXEMPLO.length) || (tutorialStep === 36 && pedidoSelecionado))) || (isLocalizarPedidoDoDelivery && tutorialStep === 39 && ovNumero.length === OV_EXEMPLO.length) || (isConvenio && ((tutorialStep === 42 && convenioCodigo.length === CONVENIO_CODIGO_EXEMPLO.length) || (tutorialStep === 43 && convenioCpf.length === CPF_EXEMPLO.length))) || (isLiberacaoComReceita && tutorialStep === 47 && receitaNumero.length === RECEITA_EXEMPLO.length) || (isCancelamentoParcial && (tutorialStep === 53 || tutorialStep === 60 || tutorialStep === 61)) || (isCancelamentoTotal && (tutorialStep === 64 || tutorialStep === 66)) || (isDdg && (tutorialStep === 69 || (tutorialStep === 71 && ddgItemIndex === 0) || tutorialStep === 72 || (tutorialStep === 74 && ddgValorCents === VALOR_DDG_EXEMPLO_CENTS))) || (isEstorno && ((((tutorialStep === 80 || tutorialStep === 85) && estornoValorCents === VALOR_ESTORNO_EXEMPLO_CENTS)) || ((tutorialStep === 81 || tutorialStep === 86) && estornoId === ID_ESTORNO_EXEMPLO))) || (esperadoTroca !== null && trocaValor === esperadoTroca) || (isTrocaDeMercadoria && ((tutorialStep === 97 && trocaItemIndex === 0) || (tutorialStep === 99 && trocaItemIndex === 2) || tutorialStep === 100)) || (isReimpressaoDeComprovantes && ((tutorialStep === 104 && reimpressaoIndex === 2) || tutorialStep === 106 || (tutorialStep === 107 && reimpressaoIndex === 1) || (esperadoReimpressao !== null && reimpressaoValor === esperadoReimpressao))) || (isDetalheDaVenda && ((tutorialStep === 112 && reimpressaoIndex === 1) || (tutorialStep === 113 && reimpressaoValor === DATA_REIMPRESSAO_EXEMPLO))) || (isSaidaDoOperador && tutorialStep === 126) || (isFechamentoDeCaixa && (tutorialStep === 130 || tutorialStep === 133))}
          highlightVolta={(isClienteCadastrado && tutorialStep === 2 && demoSemIdentificar) || (isLiberacaoManual && tutorialStep === 47 && !showAberturaGerenteMatricula && !showAberturaGerenteSenha)}
          onVoltaPress={
            isClienteCadastrado && tutorialStep === 2 && demoSemIdentificar
              ? () => handleKeyPress("VOLTA")
              : undefined
          }
          highlightMultiplica={isRegistroDeProdutos && tutorialStep === 18 && sku === "3"}
          onMultiplicaPress={isRegistroDeProdutos && tutorialStep === 18 && sku === "3" ? () => { setShowKeyboard(false); setSku(""); setTutorialStep(19); } : undefined}
          highlightSubTotal={(isFormasDePagamento && tutorialStep === 21) || (isRegistroDeItensDePedidos && tutorialStep === 37) || (isTrocaDeMercadoria && tutorialStep === 90)}
          onSubTotalPress={
            isFormasDePagamento && tutorialStep === 21
              ? () => { setTutorialStep(22); setShowKeyboard(false); }
              : isTrocaDeMercadoria && tutorialStep === 90
              ? () => { setTutorialStep(91); setShowKeyboard(false); }
              : isRegistroDeItensDePedidos && tutorialStep === 37
              ? () => { setTutorialStep(145); setShowKeyboard(false); }
              : undefined
          }
          highlightSuprimentoDinheiro={(isFormasDePagamento && tutorialStep === 22 && pagamentoEtapaIndex === 0) || (isSuprimentoAdicional && tutorialStep === 2)}
          onSuprimentoDinheiroPress={isFormasDePagamento && tutorialStep === 22 && pagamentoEtapaIndex === 0 ? () => { setTutorialStep(23); setShowKeyboard(false); }
            // Suprimento Inicial/Complementar: vai direto para a Matrícula
            // Gerencial (step 4), sem o modal de autorização do step 3.
            : isSuprimentoAdicional && tutorialStep === 2 ? () => { setTutorialStep(4); setShowKeyboard(false); }
            : undefined}
          highlightDelivery={isLocalizarPedidoDoDelivery && tutorialStep === 38}
          onDeliveryPress={isLocalizarPedidoDoDelivery && tutorialStep === 38 ? () => { setTutorialStep(39); setShowKeyboard(false); } : undefined}
          highlightConvenio={isConvenio && tutorialStep === 2}
          onConvenioPress={isConvenio && tutorialStep === 2 ? () => { setTutorialStep(41); setShowKeyboard(false); } : undefined}
          highlightConsultaItem={isConsultaDePreco && tutorialStep === 2}
          onConsultaItemPress={isConsultaDePreco && tutorialStep === 2 ? () => { setTutorialStep(156); setShowKeyboard(false); } : undefined}
          highlightLimpa={isConsultaDePreco && tutorialStep === 50}
          highlightDdg={isDdg && tutorialStep === 68}
          highlightSaidaOperador={isSaidaDoOperador && tutorialStep === 125}
          onSaidaOperadorPress={isSaidaDoOperador && tutorialStep === 125 ? () => { setTutorialStep(126); setShowKeyboard(false); } : undefined}
          highlightLeituraX={etapaLeituraX === 0}
          onLeituraXPress={etapaLeituraX === 0 ? () => { setTutorialStep(leituraXBase + 1); setShowKeyboard(false); } : undefined}
          highlightFitaDetalhe={(isReimpressaoDeComprovantes && tutorialStep === 102) || (isDetalheDaVenda && tutorialStep === 110)}
          onFitaDetalhePress={isReimpressaoDeComprovantes && tutorialStep === 102 ? () => { setTutorialStep(103); setShowKeyboard(false); } : isDetalheDaVenda && tutorialStep === 110 ? () => { setTutorialStep(111); setShowKeyboard(false); } : undefined}
          highlightTroca={isTrocaDeMercadoria && tutorialStep === 91}
          onTrocaPress={isTrocaDeMercadoria && tutorialStep === 91 ? () => { setTutorialStep(92); setShowKeyboard(false); } : undefined}
          highlightEstornoPgto={isEstorno && tutorialStep === 76}
          onEstornoPgtoPress={isEstorno && tutorialStep === 76 ? () => { setTutorialStep(77); setShowKeyboard(false); } : undefined}
          highlightPbm={isPbm && tutorialStep === 137}
          onPbmPress={isPbm && tutorialStep === 137 ? () => { setTutorialStep(138); setShowKeyboard(false); } : undefined}
          onDdgPress={isDdg && tutorialStep === 68 ? () => { setTutorialStep(69); setShowKeyboard(false); } : undefined}
          highlightCancelar={(isCancelamentoParcial && tutorialStep === 52) || (isCancelamentoTotal && tutorialStep === 63)}
          onCancelarPress={
            isCancelamentoParcial && tutorialStep === 52
              ? () => { setTutorialStep(53); setShowKeyboard(false); }
              : isCancelamentoTotal && tutorialStep === 63
              ? () => { setTutorialStep(64); setShowKeyboard(false); }
              : undefined
          }
          highlightVoucher={(isFormasDePagamento && tutorialStep === 22 && pagamentoEtapaIndex === 1) || (isEstorno && tutorialStep === 79)}
          onVoucherPress={
            isFormasDePagamento && tutorialStep === 22 && pagamentoEtapaIndex === 1
              ? () => { setTutorialStep(23); setShowKeyboard(false); }
              : isEstorno && tutorialStep === 79
              ? () => { setEstornoValorCents(0); setEstornoId(""); setTutorialStep(80); setShowKeyboard(false); }
              : undefined
          }
          highlightDebito={isFormasDePagamento && tutorialStep === 22 && pagamentoEtapaIndex === 2}
          onDebitoPress={isFormasDePagamento && tutorialStep === 22 && pagamentoEtapaIndex === 2 ? () => { setTutorialStep(23); setShowKeyboard(false); } : undefined}
          highlightCredito={(isFormasDePagamento && tutorialStep === 22 && pagamentoEtapaIndex === 3) || (isEstorno && tutorialStep === 84)}
          onCreditoPress={
            isFormasDePagamento && tutorialStep === 22 && pagamentoEtapaIndex === 3
              ? () => { setTutorialStep(23); setShowKeyboard(false); }
              : isEstorno && tutorialStep === 84
              ? () => { setEstornoValorCents(0); setEstornoId(""); setTutorialStep(85); setShowKeyboard(false); }
              : undefined
          }
          onEntraPress={(tutorialStep === 3 || tutorialStep === 6 || (tutorialStep === 7 && valorRetirada === valorAlvo) || (showEntradaOperadorMatricula && operadorMatricula.length === 6) || (showEntradaOperadorSenha && operadorSenha.length === 6) || (isFormasDePagamento && ((tutorialStep === 23 && valorPagamento === valorAlvoPagamento) || tutorialStep === 29 || tutorialStep === 30))) ? () => {
            if (tutorialStep === 3) { setTutorialStep(4); setShowKeyboard(false); }
            else if (tutorialStep === 6) { setTutorialStep(7); setShowKeyboard(false); }
            else if (tutorialStep === 7 && valorRetirada === valorAlvo) { setTutorialStep(8); setShowKeyboard(false); if (!isSuprimentoAdicional) setValorRetirada(0); }
            else if (showEntradaOperadorMatricula && operadorMatricula.length === 6) {
              setShowKeyboard(false);
              setShowEntradaOperadorMatricula(false);
              setOperadorMatricula("");
              setShowEntradaOperadorSenha(true);
            }
            else if (showEntradaOperadorSenha && operadorSenha.length === 6) {
              setShowKeyboard(false);
              setShowEntradaOperadorSenha(false);
              setOperadorSenha("");
              setShowAberturaIdentificacao(true);
            }
            else if (isFormasDePagamento && tutorialStep === 23 && valorPagamento === valorAlvoPagamento) {
              setShowKeyboard(false);
              if (pagamentoEtapaIndex === 0) setTutorialStep(24);
              else if (pagamentoEtapaIndex === 1) setTutorialStep(27);
              else if (pagamentoEtapaIndex === 2) setTutorialStep(28);
              else setTutorialStep(29);
            }
            else if (isFormasDePagamento && tutorialStep === 29) {
              setShowKeyboard(false);
              setTutorialStep(30);
            }
            else if (isFormasDePagamento && tutorialStep === 30) { setTutorialStep(28); setShowKeyboard(false); }
          } : undefined}
          highlightKey1={(isPbm && tutorialStep === 138) || (isTrocaDeMercadoria && tutorialStep === 149) || proximoDigitoPbm === "1" || (tutorialStep === 7 && valorRetirada === 0 && !isSuprimentoAdicional) || proximoDigitoCpf === "1" || proximoDigitoSkuManual === "1" || proximoDigitoPagamento === "1" || proximoDigitoOv === "1" || proximoDigitoConvenio === "1" || proximoDigitoConvenioCpf === "1" || proximoDigitoReceita === "1" || (isEnvioImpressaoCupom && tutorialStep === 31 && cupomEtapaIndex === 0) || proximoDigitoEstorno === "1" || (isEstorno && tutorialStep === 78) || proximoDigitoTroca === "1" || proximoDigitoReimpressao === "1" || (isLeituraOperador && etapaLeituraX === 1)}
          onKey1Press={
            isEnvioImpressaoCupom && tutorialStep === 31 && cupomEtapaIndex === 0
              ? () => { setShowKeyboard(false); setTutorialStep(32); }
              : undefined
          }
          highlightKey2={proximoDigitoPbm === "2" || (tutorialStep === 7 && valorRetirada === 0 && isSuprimentoAdicional) || proximoDigitoCpf === "2" || proximoDigitoSkuManual === "2" || proximoDigitoPagamento === "2" || proximoDigitoOv === "2" || proximoDigitoConvenio === "2" || proximoDigitoConvenioCpf === "2" || proximoDigitoReceita === "2" || (isConvenio && tutorialStep === 41) || (isEnvioImpressaoCupom && tutorialStep === 31 && cupomEtapaIndex !== 0) || (isFormasDePagamento && tutorialStep === 25) || proximoDigitoEstorno === "2" || proximoDigitoTroca === "2" || proximoDigitoReimpressao === "2" || (isLeituraX && !isLeituraOperador && etapaLeituraX === 1)}
          onKey2Press={
            isEnvioImpressaoCupom && tutorialStep === 31 && cupomEtapaIndex !== 0
              ? () => { setShowKeyboard(false); setTutorialStep(34); }
              : isFormasDePagamento && tutorialStep === 25
              ? () => setTutorialStep(26)
              : undefined
          }
          highlightKey0={proximoDigitoPbm === "0" || (tutorialStep === 7 && valorRetirada > 0 && valorRetirada < valorAlvo) || (showEntradaOperadorMatricula && operadorMatricula.length < 6) || (showEntradaOperadorSenha && operadorSenha.length < 6) || proximoDigitoCpf === "0" || proximoDigitoPagamento === "0" || proximoDigitoOv === "0" || proximoDigitoConvenio === "0" || proximoDigitoConvenioCpf === "0" || proximoDigitoCancelamento === "0" || proximoDigitoDdg === "0" || proximoDigitoEstorno === "0" || proximoDigitoTroca === "0" || proximoDigitoReimpressao === "0"}
          onKey0Press={undefined}
          highlightKey3={proximoDigitoPbm === "3" || proximoDigitoCpf === "3" || proximoDigitoSkuManual === "3" || (isRegistroDeProdutos && tutorialStep === 18 && sku.length === 0) || proximoDigitoPagamento === "3" || proximoDigitoOv === "3" || proximoDigitoConvenio === "3" || proximoDigitoConvenioCpf === "3" || proximoDigitoReceita === "3" || proximoDigitoCancelamento === "3" || (isDdg && tutorialStep === 73) || proximoDigitoEstorno === "3" || proximoDigitoTroca === "3" || proximoDigitoReimpressao === "3"}
          highlightKey4={proximoDigitoPbm === "4" || proximoDigitoCpf === "4" || proximoDigitoPagamento === "4" || proximoDigitoOv === "4" || proximoDigitoConvenio === "4" || proximoDigitoConvenioCpf === "4" || proximoDigitoEstorno === "4" || proximoDigitoTroca === "4" || proximoDigitoReimpressao === "4"}
          highlightKey5={proximoDigitoPbm === "5" || proximoDigitoCpf === "5" || proximoDigitoPagamento === "5" || proximoDigitoOv === "5" || proximoDigitoConvenio === "5" || proximoDigitoConvenioCpf === "5" || proximoDigitoEstorno === "5" || proximoDigitoTroca === "5" || proximoDigitoReimpressao === "5"}
          highlightKey6={proximoDigitoPbm === "6" || proximoDigitoCpf === "6" || proximoDigitoPagamento === "6" || proximoDigitoOv === "6" || proximoDigitoConvenio === "6" || proximoDigitoConvenioCpf === "6" || proximoDigitoEstorno === "6" || proximoDigitoTroca === "6" || proximoDigitoReimpressao === "6"}
          highlightKey7={proximoDigitoPbm === "7" || proximoDigitoDdg === "7" || proximoDigitoCpf === "7" || proximoDigitoPagamento === "7" || proximoDigitoOv === "7" || proximoDigitoConvenio === "7" || proximoDigitoConvenioCpf === "7" || proximoDigitoEstorno === "7" || proximoDigitoTroca === "7" || proximoDigitoReimpressao === "7"}
          highlightKey8={proximoDigitoPbm === "8" || proximoDigitoDdg === "8" || proximoDigitoCpf === "8" || proximoDigitoPagamento === "8" || proximoDigitoOv === "8" || proximoDigitoConvenio === "8" || proximoDigitoConvenioCpf === "8" || proximoDigitoEstorno === "8" || proximoDigitoTroca === "8" || proximoDigitoReimpressao === "8"}
          highlightKey9={proximoDigitoPbm === "9" || proximoDigitoCpf === "9" || proximoDigitoPagamento === "9" || proximoDigitoOv === "9" || proximoDigitoConvenio === "9" || proximoDigitoConvenioCpf === "9" || proximoDigitoEstorno === "9" || proximoDigitoTroca === "9" || proximoDigitoReimpressao === "9"}
          highlightV={(isReimpressaoDeComprovantes && (tutorialStep === 104 || tutorialStep === 107)) || (isDetalheDaVenda && tutorialStep === 112) || (isTrocaDeMercadoria && (tutorialStep === 97 || tutorialStep === 99)) || tutorialStep === 6 || (isFormasDePagamento && (tutorialStep === 29 || tutorialStep === 30)) || (isCancelamentoParcial && (tutorialStep === 55 || tutorialStep === 61)) || (isCancelamentoTotal && tutorialStep === 66) || (isDdg && (tutorialStep === 71 || tutorialStep === 72))}
          onVPress={(isReimpressaoDeComprovantes && (tutorialStep === 104 || tutorialStep === 107)) || (isDetalheDaVenda && tutorialStep === 112) || (isTrocaDeMercadoria && (tutorialStep === 97 || tutorialStep === 99)) || tutorialStep === 6 || (isFormasDePagamento && (tutorialStep === 29 || tutorialStep === 30)) || (isCancelamentoParcial && (tutorialStep === 55 || tutorialStep === 61)) || (isCancelamentoTotal && tutorialStep === 66) || (isDdg && (tutorialStep === 71 || tutorialStep === 72)) ? handleVPress : undefined}
          highlightK={(isFechamentoDeCaixa && tutorialStep === 129) || (isReimpressaoDeComprovantes && (tutorialStep === 104 || tutorialStep === 107)) || (isDetalheDaVenda && tutorialStep === 112) || (isTrocaDeMercadoria && (tutorialStep === 97 || tutorialStep === 99)) || tutorialStep === 6 || (isFormasDePagamento && (tutorialStep === 29 || tutorialStep === 30)) || (isRegistroDeItensDePedidos && tutorialStep === 36 && !pedidoSelecionado) || (isCancelamentoParcial && (tutorialStep === 55 || tutorialStep === 61)) || (isCancelamentoTotal && tutorialStep === 66) || (isDdg && (tutorialStep === 71 || tutorialStep === 72))}
          onKPress={isFechamentoDeCaixa && tutorialStep === 129 ? () => { setTutorialStep(130); setShowKeyboard(false); } : (isReimpressaoDeComprovantes && (tutorialStep === 104 || tutorialStep === 107)) || (isDetalheDaVenda && tutorialStep === 112) || (isTrocaDeMercadoria && (tutorialStep === 97 || tutorialStep === 99)) || tutorialStep === 6 || (isFormasDePagamento && (tutorialStep === 29 || tutorialStep === 30)) || (isRegistroDeItensDePedidos && tutorialStep === 36) || (isCancelamentoParcial && (tutorialStep === 55 || tutorialStep === 61)) || (isCancelamentoTotal && tutorialStep === 66) || (isDdg && (tutorialStep === 71 || tutorialStep === 72)) ? handleKPress : undefined}
        />
      </div>

      {/* Step 10 - Conclusão do treinamento (estilo "fim de vídeo") */}
      {tutorialStep === 10 && (
        <div className="absolute inset-0 z-[80] bg-black flex justify-center overflow-y-auto p-[40px]">
          <div
            className="m-auto relative flex flex-col items-center gap-[32px] max-w-[920px] w-full rounded-[24px] p-[48px]"
            style={{ background: 'rgba(0,0,0,0.95)', backdropFilter: 'blur(4px)' }}
          >
          <div className="fade-in-plain flex flex-col items-center gap-[44px] w-full">
            {/* Cabeçalho - parabéns */}
            <div className="flex flex-col items-center gap-[20px] text-center">
              <div className="flex items-center justify-center w-[96px] h-[96px] rounded-full bg-[#06AC73]/15 border border-[#06AC73]/40">
                <svg width="52" height="52" viewBox="0 0 24 24" fill="none">
                  <path d="M5 13l4 4L19 7" stroke="#37d39b" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="flex flex-col gap-[12px] items-center">
                <p className="font-['Nunito_Sans',sans-serif] font-bold text-[40px] text-white leading-tight" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Etapa concluída!
                </p>
                <p className="font-['Nunito_Sans',sans-serif] text-[18px] text-white/80 leading-relaxed max-w-[580px]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                  Parabéns! Você concluiu o treinamento de <span className="font-bold text-white">{isSuprimentoInicial ? "Suprimento Inicial" : isSuprimentoAdicional ? "Suprimento Complementar" : isAberturaDeCaixa ? "Abertura de Caixa" : isClienteCadastrado ? "Cliente Cadastrado e Não Cadastrado" : isRegistroDeProdutos ? "Registro de Produtos" : isFormasDePagamento ? "Formas de Pagamento" : isEnvioImpressaoCupom ? "Envio e Impressão de Cupom" : isRegistroDeItensDePedidos ? "Registro de Itens de Pedidos" : isLocalizarPedidoDoDelivery ? "Localizar Pedido do Delivery" : isConvenio ? "Convênios" : isLiberacaoComReceita ? "Liberação de Medicamento Controlado com Receita" : isLiberacaoManual ? "Liberação de Medicamento Controlado Sem Receita" : isConsultaDePreco ? "Consulta de Preço" : isCancelamentoParcial ? "Cancelamento Parcial" : isCancelamentoTotal ? "Cancelamento Total" : isDdg ? "DDG (Desconto Gerencial)" : isEstorno ? "Estorno" : isTrocaDeMercadoria ? "Troca de Mercadoria" : isReimpressaoDeComprovantes ? "Reimpressão de Comprovantes" : isDetalheDaVenda ? "Detalhe da Venda" : isRelatorios ? "Relatórios" : isSaidaDoOperador ? "Saída do Operador" : isFechamentoDeCaixa ? "Fechamento de Caixa" : isEncantometro ? "Encantômetro" : isPbm ? "PBM" : "Sangria de Caixa"}</span>. {isClienteCadastrado ? "Agora você está pronto para iniciar vendas identificando ou não os clientes." : isRegistroDeProdutos ? "Agora você está pronto para adicionar itens durante o processo de venda." : isFormasDePagamento ? "Agora você está pronto para receber pagamentos em Dinheiro, PIX, Débito ou Crédito." : isEnvioImpressaoCupom ? "Agora você está pronto para emitir o cupom fiscal por e-mail ou impressão, conforme a escolha do cliente." : isRegistroDeItensDePedidos ? "Agora você está pronto para localizar pedidos pelo CPF do cliente, digitado no pinpad ou no PDV, ou pela filipeta de ofertas, e carregar seus itens automaticamente no caixa." : isLocalizarPedidoDoDelivery ? "Agora você está pronto para localizar pedidos de delivery pela OV e carregar automaticamente o cliente e os itens já pagos." : isConvenio ? "Agora você está pronto para identificar clientes conveniados e aplicar os benefícios do convênio na venda." : isLiberacaoComReceita ? "Agora você está pronto para autenticar a receita de medicamentos controlados e adicioná-los à venda." : isLiberacaoManual ? "Agora você está pronto para acionar a autorização de um gerente e liberar medicamentos controlados sem receita apresentada." : isConsultaDePreco ? "Agora você está pronto para consultar o preço e as informações de um produto sem adicioná-lo à venda." : isCancelamentoParcial ? "Agora você está pronto para cancelar um produto específico de uma venda em andamento, mantendo os demais itens registrados." : isCancelamentoTotal ? "Agora você está pronto para cancelar uma venda inteira, com a autorização do gerente, removendo todos os produtos registrados." : isDdg ? "Agora você está pronto para aplicar o desconto do gerente a um produto da venda, dentro dos limites definidos." : isEstorno ? "Agora você está pronto para estornar vendas pagas com PIX ou cartão, com a autorização do gerente." : isTrocaDeMercadoria ? "Agora você está pronto para realizar a troca de um produto durante uma nova venda, utilizando o Vale Troca." : isReimpressaoDeComprovantes ? "Agora você está pronto para consultar a Fita Detalhe e reimprimir o cupom fiscal de uma venda, com a autorização do gerente." : isDetalheDaVenda ? "Agora você está pronto para consultar, pela Fita Detalhe, as vendas realizadas no PDV em uma data, com a autorização do gerente." : isRelatorios ? "Agora você está pronto para emitir a Leitura X do operador e do dia, com a autorização do gerente." : isSaidaDoOperador ? "Agora você está pronto para encerrar sua sessão no PDV ao fim do seu turno." : isFechamentoDeCaixa ? "Agora você está pronto para fechar o caixa, conferir os valores e emitir o Fechamento Z ao fim do expediente." : isEncantometro ? "Agora você está pronto para orientar o cliente sobre a avaliação do atendimento, seja na tela do Encantômetro ou no pinpad." : isPbm ? "Agora você está pronto para aplicar os descontos do PBM a clientes cadastrados em programas de laboratórios parceiros." : "Agora você está pronto para realizar essa operação no PDV."}
                </p>
              </div>
            </div>

            {/* Sugestões de próximos treinamentos */}
            {getProximosTreinamentos(slug).length > 0 && (
            <div className="w-full flex flex-col gap-[20px]">
              <p className="font-['Nunito_Sans',sans-serif] font-bold text-[18px] text-white/90 text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                Continue aprendendo
              </p>
              <div className="grid grid-cols-2 gap-[24px]">
                {getProximosTreinamentos(slug).map((s) => (
                  <div key={s.slug} className="flex flex-col gap-[10px]">
                    <p className="font-['Nunito_Sans',sans-serif] font-bold text-[11px] text-white/60 uppercase tracking-widest text-center" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                      {s.subtitulo}
                    </p>
                    <button
                      onClick={() => goToTraining(s.slug)}
                      className="group flex-1 flex gap-[20px] items-center p-[16px] rounded-[14px] bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-left cursor-pointer"
                    >
                      <div className="relative w-[160px] h-[100px] rounded-[10px] overflow-hidden shrink-0">
                        <img src={s.imagem} alt="" className="absolute inset-0 size-full object-cover" />
                        <div className="absolute inset-0 bg-[rgba(51,50,67,0.45)] group-hover:bg-[rgba(51,50,67,0.3)] transition-colors" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-[44px] h-[44px] rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                            <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none">
                              <path d="M8 5v14l11-7L8 5z" fill="#2258e6" />
                            </svg>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col gap-[6px] flex-1 min-w-0">
                        <p className="font-['Nunito_Sans',sans-serif] font-bold text-[17px] text-white leading-snug" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                          {s.titulo}
                        </p>
                        <p className="font-['Nunito_Sans',sans-serif] text-[13px] text-white/60 leading-relaxed line-clamp-2" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                          {s.descricao}
                        </p>
                      </div>
                    </button>
                  </div>
                ))}
              </div>
            </div>
            )}
          </div>

            {/* Botão Fechar - inferior centralizado, estilo plataforma */}
            <button
              onClick={exitTraining}
              className="flex items-center gap-[8px] px-[20px] h-[44px] bg-white/15 hover:bg-white/25 border border-white/20 text-white/80 hover:text-white rounded-[8px] transition-all cursor-pointer"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span className="font-['Nunito_Sans',sans-serif] text-[14px] font-semibold tracking-wide">Fechar</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function TrilhaCard({ titulo, descricao, ativo, onClick }: { titulo: string; descricao?: string; ativo: boolean; onClick?: () => void }) {
  const clicavel = Boolean(onClick);
  return (
    <div
      onClick={onClick}
      className={`bg-white border rounded-[8px] overflow-hidden flex items-stretch${clicavel ? " cursor-pointer hover:shadow-md transition-shadow" : ""} ${ativo ? "border-[#2258e6]" : "border-[#e5e5e5]"}`}
    >
      <div className={`w-[4px] shrink-0 ${ativo ? "bg-[#2258e6]" : "bg-[#FF5C5C]"}`} />
      <div className="flex-1 min-w-0 px-[16px] py-[12px] flex flex-col gap-[4px]">
        <div className="flex items-center justify-between gap-[8px]">
          <p className="font-['Nunito_Sans',sans-serif] font-bold text-[16px] text-[#383838] leading-[1.2]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
            {titulo}
          </p>
          {ativo && (
            <span className="shrink-0 font-['Geist',sans-serif] font-semibold text-[10px] tracking-wide uppercase text-[#2258e6] bg-[#2258e6]/10 px-[8px] py-[2px] rounded-full">
              Em andamento
            </span>
          )}
        </div>
        <p
          className="font-['Nunito_Sans',sans-serif] font-normal text-[14px] text-[#6c6c6c] leading-[1.4]"
          style={{
            fontVariationSettings: "'YTLC' 500, 'wdth' 100",
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}
        >
          {descricao ?? "Conteúdo em breve."}
        </p>
      </div>
    </div>
  );
}

// Cada categoria aponta o link "Próximos treinamentos" para o primeiro fluxo
// da categoria seguinte: Início da Operação -> Atendimento e Vendas ->
// Resgate de Pedido Balcão -> Resgate de Pedido Delivery -> ... -> Gestão do
// Caixa -> Consultas e Relatórios.
const PROXIMO_TREINAMENTO_POR_CATEGORIA: Record<string, string> = {
  "Início da Operação": "cliente-cadastrado-e-nao-cadastrado",
  "Atendimento e Vendas": "registro-de-itens-de-pedidos",
  "Resgate de Pedido Balcão": "localizar-pedido-do-delivery",
  "Resgate de Pedido Delivery": "convenio",
  "Programas e Benefícios": "liberacao-com-receita",
  "Medicamentos Controlados": "encantometro",
  "Experiência do Cliente": "consulta-de-preco",
  "Ajustes durante a Venda": "estorno",
  "Pós-Venda": "sangria-de-caixa",
  "Gestão do Caixa": "detalhe-da-venda",
  "Consultas e Relatórios": "saida-do-operador"
};

function TrilhaTreinamentos({ categoria, slugAtual }: { categoria: CategoriaSecaoData; slugAtual?: string }) {
  const navigate = useNavigate();
  // No pacote SCORM de uma categoria, a próxima categoria é outro pacote:
  // sem o link.
  const proximoSlug = categoriaScorm ? undefined : PROXIMO_TREINAMENTO_POR_CATEGORIA[categoria.titulo];

  return (
    <div className="flex flex-col">
      <p className="font-['Geist',sans-serif] font-medium text-[10px] tracking-[2px] uppercase text-[#737373]">
        Trilha de Treinamentos
      </p>
      <h3 className="font-['Nunito_Sans',sans-serif] font-bold text-[20px] text-[#383838] mt-[4px]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
        {categoria.titulo}
      </h3>
      <div className="border-b border-[#e5e5e5] mt-[16px] mb-[24px]" />
      <div className="flex flex-col gap-[12px]">
        {categoria.cards.map((item) => (
          <TrilhaCard
            key={item.titulo}
            titulo={item.titulo}
            descricao={item.descricao}
            ativo={item.slug === slugAtual}
            onClick={item.slug ? () => navigate(`/funcionalidade/${item.slug}`) : undefined}
          />
        ))}
      </div>
      {!categoriaScorm && (<>
      <div className="border-b border-[#e5e5e5] mt-[24px] mb-[16px]" />
      <div className="flex justify-end">
        <button
          onClick={proximoSlug ? () => navigate(`/funcionalidade/${proximoSlug}`) : undefined}
          className={`font-['Geist',sans-serif] font-medium text-[13px] text-[#2258e6] ${proximoSlug ? "hover:underline cursor-pointer" : "opacity-50 cursor-default"}`}
        >
          Próximos treinamentos
        </button>
      </div>
      </>)}
    </div>
  );
}

function ContentBody({ conteudo, hasPDV, slug }: { conteudo: string; hasPDV?: boolean; slug?: string }) {
  const categoria = slug
    ? secoesCategorias.find((secao) => secao.cards.some((card) => card.slug === slug))
    : undefined;
  const scrollRef = useRef<HTMLDivElement>(null);
  // Ao navegar entre páginas de tutorial (ex.: via "Próximos treinamentos"),
  // o scroll deve sempre reiniciar no topo, em vez de manter a posição da
  // página anterior.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [slug]);

  return (
    <div ref={scrollRef} className="bg-white flex-[1_0_0] min-h-px relative w-full overflow-y-auto" data-name="Table">
      <div className="w-full max-w-[1440px] mx-auto px-[96px] pt-[48px] pb-[64px]">
        <div className="grid grid-cols-12 gap-[32px] items-start">
          <div className={categoria ? "col-span-8" : "col-span-12"}>
            <div className="prose max-w-none mb-[32px]">
              <p className="font-['Nunito_Sans',sans-serif] text-[18px] text-[#434343] leading-[1.6]" style={{ fontVariationSettings: "'YTLC' 500, 'wdth' 100" }}>
                {conteudo}
              </p>
            </div>
            {hasPDV && (
              <div className="mt-[32px]">
                <PDVSimulator key={slug} slug={slug} />
              </div>
            )}
          </div>
          {categoria && (
            <div className="col-span-4">
              <TrilhaTreinamentos categoria={categoria} slugAtual={slug} />
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default function FuncionalidadePage() {
  const navigate = useNavigate();
  const { slug } = useParams<{ slug: string }>();

  const handleBack = () => {
    navigate("/dashboard");
  };

  const content = slug && pertenceAoPacote(slug) ? funcionalidadesContent[slug] : null;

  useEffect(() => {
    if (content && slug) registrarTutorialAberto(slug);
  }, [content, slug]);

  if (!content) {
    navigate("/dashboard");
    return null;
  }

  return (
    <div className="bg-white content-stretch flex isolate items-center relative h-screen w-full" data-name="Funcionalidade">
      <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px overflow-clip relative z-[1]">
        <Frame2 />
        <ContentHeader titulo={content.titulo} onBack={handleBack} />
        <ContentBody conteudo={content.conteudo} hasPDV={content.hasPDV} slug={slug} />
      </div>
    </div>
  );
}
