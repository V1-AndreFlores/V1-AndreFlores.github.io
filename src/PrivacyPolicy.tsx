import { useEffect, useState, type ReactNode } from 'react';

type Theme = 'light' | 'dark';

type PrivacyPolicySection = {
  title: string;
  content: ReactNode;
};

type PrivacyPolicyDefinition = {
  slug: string;
  appName: string;
  updatedAt: string;
  summary: string;
  indexDescription: string;
  sections: PrivacyPolicySection[];
};

const privacyBasePath = '/politica-de-privacidade';

const corujaPolicy: PrivacyPolicyDefinition = {
  slug: 'coruja',
  appName: 'Coruja — Sobre filmes e séries',
  updatedAt: '18 de julho de 2026',
  summary:
    'O Coruja não exige cadastro, não possui anúncios e não envia favoritos, itens da lista Quero Assistir ou histórico para servidores do desenvolvedor. O aplicativo consulta a API TMDB para apresentar informações públicas sobre filmes, séries, pessoas, trailers e disponibilidade de streaming.',
  indexDescription:
    'Política aplicável ao aplicativo de descoberta de filmes e séries, busca, detalhes, favoritos e disponibilidade de streaming.',
  sections: [
    {
      title: '1. Identificação',
      content: (
        <p>
          Esta Política de Privacidade descreve como o aplicativo{' '}
          <strong>Coruja — Sobre filmes e séries</strong>, desenvolvido por{' '}
          <strong>André Flores</strong>, trata as informações utilizadas durante o uso do
          aplicativo.
        </p>
      ),
    },
    {
      title: '2. Cadastro e dados pessoais',
      content: (
        <>
          <p>O aplicativo não exige cadastro, conta de usuário ou login.</p>
          <p>O desenvolvedor não solicita ou coleta diretamente:</p>
          <ul>
            <li>nome, endereço, telefone ou documentos de identificação;</li>
            <li>e-mail, senha ou credenciais de redes sociais;</li>
            <li>dados bancários, números de cartão ou informações de pagamento;</li>
            <li>contatos, localização precisa, câmera ou microfone;</li>
            <li>identificadores destinados a publicidade comportamental.</li>
          </ul>
        </>
      ),
    },
    {
      title: '3. Informações armazenadas localmente',
      content: (
        <>
          <p>
            Favoritos, itens da lista <strong>Quero Assistir</strong>, histórico de
            visualizações e buscas, tema e preferências do aplicativo podem ser armazenados
            localmente no dispositivo do usuário.
          </p>
          <p>
            Essas informações não são enviadas para servidores do desenvolvedor e não são
            utilizadas para criar perfis comerciais ou comportamentais.
          </p>
        </>
      ),
    },
    {
      title: '4. Consulta ao catálogo TMDB',
      content: (
        <>
          <p>
            O aplicativo utiliza a API do <strong>TMDB — The Movie Database</strong> para
            obter informações públicas sobre filmes, séries e pessoas, incluindo títulos,
            sinopses, imagens, gêneros, duração, elenco, equipe, trailers, tendências,
            lançamentos e disponibilidade de provedores de streaming.
          </p>
          <p>
            Para executar essas consultas, o dispositivo se comunica pela internet com os
            serviços do TMDB. Como ocorre em serviços online, o provedor pode processar dados
            técnicos necessários à conexão, como endereço IP, data, horário e informações da
            requisição, conforme suas próprias políticas.
          </p>
          <p>
            Favoritos, histórico e itens da lista Quero Assistir não são enviados ao TMDB pelo
            aplicativo.
          </p>
        </>
      ),
    },
    {
      title: '5. Buscas e filtros',
      content: (
        <>
          <p>
            Os termos digitados na busca e os filtros utilizados podem ser enviados ao TMDB
            somente para localizar filmes e séries correspondentes.
          </p>
          <p>
            A busca pode localizar produções por título ou pelo nome de pessoas participantes,
            mas o aplicativo apresenta como resultado os filmes e séries relacionados, sem
            criar perfis de usuário.
          </p>
        </>
      ),
    },
    {
      title: '6. Onde assistir e links externos',
      content: (
        <>
          <p>
            As informações de disponibilidade para assinatura, aluguel ou compra no Brasil são
            obtidas a partir dos dados de provedores disponibilizados pelo TMDB.
          </p>
          <p>
            Ao abrir trailers, serviços de streaming ou outros links externos, o usuário pode ser
            direcionado a aplicativos ou sites de terceiros. O tratamento de dados nesses
            ambientes é regido pelas políticas dos respectivos provedores.
          </p>
        </>
      ),
    },
    {
      title: '7. Compartilhamento de dados',
      content: (
        <p>
          O desenvolvedor não vende nem compartilha dados pessoais, favoritos, histórico ou
          preferências com anunciantes, redes sociais, corretores de dados ou plataformas de
          análise comportamental.
        </p>
      ),
    },
    {
      title: '8. Publicidade, análise e rastreamento',
      content: (
        <>
          <p>Na versão atual, o aplicativo não utiliza serviços de:</p>
          <ul>
            <li>publicidade ou personalização de anúncios;</li>
            <li>rastreamento entre aplicativos ou sites;</li>
            <li>Google Analytics ou Firebase Analytics;</li>
            <li>Firebase Crashlytics ou Sentry;</li>
            <li>login por redes sociais;</li>
            <li>sincronização de favoritos ou histórico em nuvem.</li>
          </ul>
        </>
      ),
    },
    {
      title: '9. Permissões e conexão com a internet',
      content: (
        <>
          <p>
            O acesso à internet é necessário para carregar o catálogo, executar buscas, exibir
            imagens, consultar detalhes, trailers e informações de disponibilidade.
          </p>
          <p>
            O aplicativo não precisa acessar localização precisa, contatos, câmera ou microfone
            para executar suas funções principais.
          </p>
        </>
      ),
    },
    {
      title: '10. Segurança',
      content: (
        <>
          <p>
            Como favoritos, histórico e preferências permanecem no dispositivo, sua proteção
            também depende dos mecanismos de segurança do aparelho, como bloqueio de tela,
            criptografia e atualizações do sistema operacional.
          </p>
          <p>
            As credenciais técnicas utilizadas para leitura da API são destinadas ao acesso ao
            catálogo e não representam uma conta pessoal do usuário.
          </p>
        </>
      ),
    },
    {
      title: '11. Retenção e exclusão',
      content: (
        <>
          <p>
            Os dados locais permanecem no dispositivo até serem removidos pelas funções
            disponíveis no aplicativo ou pela limpeza dos dados nas configurações do sistema.
          </p>
          <p>
            A desinstalação do aplicativo normalmente remove os dados locais associados, conforme
            o comportamento do sistema operacional. Não existe uma conta remota do usuário que
            precise ser excluída pelo desenvolvedor.
          </p>
        </>
      ),
    },
    {
      title: '12. Serviços da plataforma',
      content: (
        <p>
          A loja de aplicativos, o sistema operacional e os serviços externos acessados podem
          tratar informações técnicas para instalação, atualização, segurança, funcionamento da
          rede e entrega de conteúdo, conforme suas próprias políticas.
        </p>
      ),
    },
    {
      title: '13. Privacidade de crianças',
      content: (
        <p>
          O aplicativo não é direcionado especificamente a crianças e não coleta
          intencionalmente dados pessoais de usuários de nenhuma idade.
        </p>
      ),
    },
    {
      title: '14. Aviso sobre o TMDB',
      content: (
        <>
          <p>
            Este produto utiliza a API do TMDB, mas não é endossado nem certificado pelo TMDB.
          </p>
          <p lang="en">
            <strong>
              This product uses the TMDB API but is not endorsed or certified by TMDB.
            </strong>
          </p>
        </>
      ),
    },
    {
      title: '15. Alterações nesta política',
      content: (
        <p>
          Esta Política de Privacidade poderá ser atualizada para refletir mudanças no
          aplicativo, nos serviços externos utilizados ou em requisitos legais. A data da
          revisão mais recente será informada no início desta página.
        </p>
      ),
    },
    {
      title: '16. Contato',
      content: (
        <>
          <p>Para dúvidas ou solicitações relacionadas à privacidade:</p>
          <p>
            <strong>Desenvolvedor:</strong> André Flores
            <br />
            <strong>E-mail:</strong>{' '}
            <a href="mailto:dr.andre.flores@gmail.com">dr.andre.flores@gmail.com</a>
          </p>
        </>
      ),
    },
  ],
};

const listaMercadoFacilPolicy: PrivacyPolicyDefinition = {
  slug: 'lista-de-mercado-facil',
  appName: 'Lista de Mercado Fácil',
  updatedAt: '12 de julho de 2026',
  summary:
    'O Lista de Mercado Fácil não exige cadastro, não possui anúncios e não coleta, transmite ou compartilha dados pessoais. As informações do aplicativo permanecem armazenadas localmente no dispositivo do usuário.',
  indexDescription:
    'Política aplicável ao aplicativo de organização de listas de compras por mercados, setores e corredores.',
  sections: [
    {
      title: '1. Identificação',
      content: (
        <p>
          Esta Política de Privacidade descreve como o aplicativo{' '}
          <strong>Lista de Mercado Fácil</strong>, desenvolvido por <strong>André Flores</strong>,
          trata as informações utilizadas durante o uso do aplicativo.
        </p>
      ),
    },
    {
      title: '2. Dados coletados',
      content: (
        <>
          <p>O aplicativo não coleta dados pessoais ou dados pessoais sensíveis.</p>
          <p>Não são solicitados ou coletados:</p>
          <ul>
            <li>nome, endereço, telefone ou documentos;</li>
            <li>e-mail, conta de usuário ou credenciais de acesso;</li>
            <li>localização, contatos, câmera ou microfone;</li>
            <li>identificadores para publicidade ou rastreamento;</li>
            <li>informações financeiras ou dados de pagamento.</li>
          </ul>
        </>
      ),
    },
    {
      title: '3. Informações armazenadas localmente',
      content: (
        <>
          <p>
            As listas de compras, produtos, mercados, setores, preferências, valores informados e
            histórico de compras são armazenados apenas no dispositivo do usuário, por meio de
            SQLite ou armazenamento local.
          </p>
          <p>
            Essas informações não são enviadas para servidores do desenvolvedor e não são
            utilizadas para identificar, monitorar ou criar perfis de usuários.
          </p>
        </>
      ),
    },
    {
      title: '4. Compartilhamento de dados',
      content: (
        <p>
          O aplicativo não compartilha dados com terceiros, empresas de publicidade, plataformas
          de análise, redes sociais ou provedores de dados.
        </p>
      ),
    },
    {
      title: '5. Serviços de terceiros',
      content: (
        <>
          <p>O aplicativo não utiliza serviços de:</p>
          <ul>
            <li>publicidade;</li>
            <li>rastreamento ou análise comportamental;</li>
            <li>Google Analytics ou Firebase Analytics;</li>
            <li>Firebase Crashlytics ou Sentry;</li>
            <li>sincronização em nuvem;</li>
            <li>login por redes sociais ou provedores externos.</li>
          </ul>
        </>
      ),
    },
    {
      title: '6. Permissões do dispositivo',
      content: (
        <p>
          O aplicativo não precisa acessar localização, câmera, microfone, contatos ou arquivos
          pessoais para executar suas funcionalidades principais.
        </p>
      ),
    },
    {
      title: '7. Segurança',
      content: (
        <>
          <p>
            Como os dados permanecem no dispositivo, a proteção dessas informações também depende
            dos mecanismos de segurança do próprio aparelho, como bloqueio de tela, criptografia e
            atualizações do sistema operacional.
          </p>
          <p>
            O aplicativo é desenvolvido seguindo práticas destinadas a reduzir acessos indevidos e
            exposição acidental das informações armazenadas localmente.
          </p>
        </>
      ),
    },
    {
      title: '8. Retenção e exclusão',
      content: (
        <>
          <p>
            Os dados permanecem no dispositivo pelo período definido pelo próprio usuário. O
            aplicativo permite limpar listas e histórico conforme as opções disponíveis em suas
            configurações.
          </p>
          <p>
            A desinstalação do aplicativo normalmente remove os dados locais associados, conforme o
            comportamento do sistema operacional. Não existe uma conta remota ou base de dados do
            desenvolvedor que precise ser excluída.
          </p>
        </>
      ),
    },
    {
      title: '9. Privacidade de crianças',
      content: (
        <p>
          O aplicativo não é direcionado especificamente a crianças e não coleta dados pessoais de
          usuários de nenhuma idade.
        </p>
      ),
    },
    {
      title: '10. Alterações nesta política',
      content: (
        <p>
          Esta Política de Privacidade poderá ser atualizada para refletir mudanças no aplicativo,
          em requisitos legais ou nas práticas de tratamento de dados. A data da revisão mais
          recente será informada no início desta página.
        </p>
      ),
    },
    {
      title: '11. Contato',
      content: (
        <>
          <p>Para dúvidas ou solicitações relacionadas à privacidade:</p>
          <p>
            <strong>Desenvolvedor:</strong> André Flores
            <br />
            <strong>E-mail:</strong>{' '}
            <a href="mailto:dr.andre.flores@gmail.com">dr.andre.flores@gmail.com</a>
          </p>
        </>
      ),
    },
  ],
};

const financasEmDiaPolicy: PrivacyPolicyDefinition = {
  slug: 'financas-em-dia',
  appName: 'Finanças em Dia',
  updatedAt: '18 de dezembro de 2026',
  summary:
    'O Finanças em Dia não exige cadastro, não apresenta anúncios e mantém os registros financeiros no dispositivo. O usuário pode proteger o acesso, gerar extratos e exportar backups criptografados. As consultas aos parâmetros públicos do Minha Casa, Minha Vida e às atualizações do aplicativo pela Google Play não enviam registros financeiros aos respectivos provedores.',
  indexDescription:
    'Política aplicável à organização financeira pessoal, proteção de acesso, backups, extratos, planejamento habitacional e atualização do aplicativo.',
  sections: [
    {
      title: '1. Identificação',
      content: (
        <p>
          Esta Política de Privacidade descreve como o aplicativo <strong>Finanças em Dia</strong>,
          desenvolvido por <strong>André Flores</strong>, trata as informações utilizadas durante o
          uso do aplicativo.
        </p>
      ),
    },
    {
      title: '2. Natureza dos dados registrados',
      content: (
        <>
          <p>
            Para executar suas funções, o aplicativo permite que o próprio usuário registre dados
            relacionados à sua organização financeira pessoal, como:
          </p>
          <p>Esta política abrange as funcionalidades do aplicativo. A disponibilidade de cada recurso depende da versão instalada.</p>
          <ul>
            <li>receitas, despesas e respectivos valores;</li>
            <li>datas, descrições, situações e categorias de lançamentos;</li>
            <li>contas, saldos iniciais e ciclos financeiros;</li>
            <li>recorrências, parcelas, filtros e preferências de visualização;</li>
            <li>cartões identificados por nomes ou apelidos, limites, compras e faturas;</li>
            <li>dívidas, empréstimos, rendimentos, descontos salariais e benefícios;</li>
            <li>orçamentos, metas, contribuições e projeções financeiras;</li>
            <li>valores e condições informados para simulações habitacionais;</li>
            <li>configurações de tema, notificações e proteção de acesso.</li>
          </ul>
          <p>
            Esses registros são inseridos voluntariamente pelo usuário para utilização das funções
            do aplicativo. Eles não são coletados pelo desenvolvedor nem utilizados para criar
            perfis comerciais ou comportamentais.
          </p>
        </>
      ),
    },
    {
      title: '3. Dados pessoais e cadastro',
      content: (
        <>
          <p>O aplicativo não exige cadastro, conta de usuário ou login remoto.</p>
          <p>Não são solicitados pelo aplicativo:</p>
          <ul>
            <li>nome, endereço, telefone ou documentos de identificação;</li>
            <li>e-mail ou senha de conta online;</li>
            <li>dados bancários para conexão com instituições financeiras;</li>
            <li>número completo de cartão, código de segurança, credenciais bancárias ou dados para iniciar pagamentos;</li>
            <li>identificadores para publicidade ou rastreamento.</li>
          </ul>
        </>
      ),
    },
    {
      title: '4. Armazenamento local',
      content: (
        <>
          <p>
            As informações financeiras e as configurações do aplicativo são armazenadas localmente
            no dispositivo do usuário. Em Android e iOS, a persistência principal utiliza SQLite;
            no ambiente Web/local, utiliza armazenamento local compatível com a aplicação.
          </p>
          <p>
            Não existe sincronização financeira em nuvem oferecida pelo aplicativo, conta remota ou
            banco de dados do desenvolvedor contendo os registros financeiros do usuário. No Android,
            o backup automático de dados do aplicativo está desabilitado na configuração da nova
            versão. Recursos de transferência ou cópia mantidos pelo sistema operacional
            podem depender do dispositivo, da versão do sistema e de suas próprias políticas.
          </p>
        </>
      ),
    },
    {
      title: '5. Compartilhamento, backup e relatórios',
      content: (
        <>
          <p>
            O desenvolvedor não recebe, vende ou compartilha os registros financeiros com
            anunciantes, redes sociais, plataformas de análise ou instituições financeiras.
          </p>
          <p>
            O usuário pode criar uma cópia interna de recuperação, exportar ou importar um backup
            externo criptografado e gerar relatórios em PDF, nos recursos disponíveis em sua versão. A cópia interna permanece no dispositivo e
            não possui criptografia adicional própria. O backup externo utiliza AES-256-GCM e
            requer uma chave de recuperação mantida pelo usuário, separadamente do arquivo.
            A chave e o PIN não integram o arquivo de backup externo.
          </p>
          <p>
            O PDF pode conter informações financeiras legíveis e não é criptografado pelo
            aplicativo. O usuário escolhe os dados a exportar e, mediante confirmação, o destino
            do compartilhamento no sistema operacional. Não há envio automático desses arquivos
            pelo aplicativo. Serviços de armazenamento ou outros destinatários escolhidos pelo
            usuário tratam os arquivos conforme suas próprias políticas.
          </p>
          <p>
            Arquivos temporários de exportação são mantidos em armazenamento privado do aplicativo
            e sujeitos à limpeza. Cópias salvas ou compartilhadas fora do aplicativo permanecem
            sob controle do usuário e dos respectivos destinatários.
          </p>
        </>
      ),
    },
    {
      title: '6. Atualização de parâmetros públicos e planejamento habitacional',
      content: (
        <>
          <p>
            O simulador habitacional independente pode consultar, por HTTPS, um arquivo JSON
            público hospedado no GitHub Pages para obter regras, faixas de renda, taxas e limites
            do programa Minha Casa, Minha Vida. A requisição é destinada à atualização desses
            parâmetros, sem cadastro ou autenticação. Ao acessar o simulador, a consulta pode ocorrer
            automaticamente conforme a validade da configuração em cache ou quando o usuário
            solicita sua atualização. A requisição não inclui credenciais, parâmetros de simulação
            ou conteúdo financeiro.
          </p>
          <p>
            Renda, despesas, dívidas, saldos, município informado para simulação, resultados
            e demais registros financeiros não são enviados nessa consulta. Os cálculos são
            executados localmente e os parâmetros públicos podem ser armazenados no dispositivo
            para uso sem conexão.
          </p>
          <p>
            O GitHub Pages registra o endereço IP dos visitantes para fins de segurança. O provedor
            também pode tratar informações técnicas da conexão, como data, horário e cabeçalhos da
            requisição, conforme sua{' '}
            <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
              Política de Privacidade
            </a>. O aplicativo não utiliza a consulta para publicidade, rastreamento ou criação
            de perfis financeiros. A retenção dos registros técnicos pelo GitHub segue as práticas
            do provedor, sem prazo específico controlado pelo aplicativo. O acesso a esta página
            de privacidade também está sujeito ao tratamento técnico do provedor de hospedagem.
          </p>
          <p>
            O Finanças em Dia é independente e não representa a Caixa Econômica Federal, o Governo
            Federal ou qualquer instituição financeira. As simulações são estimativas de
            planejamento, não propostas oficiais, concessões de crédito ou garantias de aprovação.
            Não há consulta a cadastros de crédito, envio de propostas ou integração bancária.
          </p>
          <p>Fontes oficiais dos parâmetros:</p>
          <ul>
            <li>
              <a href="https://www.gov.br/cidades/pt-br/acesso-a-informacao/acoes-e-programas/habitacao/programa-minha-casa-minha-vida/mcmv-fgts">
                Ministério das Cidades — linha financiada do Minha Casa, Minha Vida
              </a>;
            </li>
            <li>
              <a href="https://www.gov.br/cidades/pt-br/acesso-a-informacao/acoes-e-programas/habitacao/programa-minha-casa-minha-vida/minha-casa-minha-vida-classe-media/minha-casa-minha-vida-classe-media-1">
                Ministério das Cidades — Minha Casa, Minha Vida Classe Média
              </a>;
            </li>
            <li>
              <a href="https://www.caixa.gov.br/voce/habitacao/financiamento-de-imoveis/Paginas/default.aspx">
                Caixa — financiamento habitacional
              </a>.
            </li>
          </ul>
          <p>
            Ao acessar links externos, inclusive o simulador oficial, o usuário será direcionado
            ao serviço de terceiros, sujeito às respectivas políticas de privacidade.
          </p>
        </>
      ),
    },
    {
      title: '7. Publicidade, análise e rastreamento',
      content: (
        <>
          <p>O aplicativo não utiliza serviços de:</p>
          <ul>
            <li>publicidade ou personalização de anúncios;</li>
            <li>rastreamento entre aplicativos ou sites;</li>
            <li>análise comportamental ou criação de perfis;</li>
            <li>Google Analytics ou Firebase Analytics;</li>
            <li>sincronização de dados financeiros em nuvem;</li>
            <li>login por redes sociais ou provedores externos.</li>
          </ul>
        </>
      ),
    },
    {
      title: '8. Notificações locais',
      content: (
        <>
          <p>
            O aplicativo pode solicitar permissão para exibir notificações relacionadas a despesas
            pendentes e outros lembretes configurados pelo usuário.
          </p>
          <p>
            Essas notificações são programadas localmente no dispositivo. O conteúdo financeiro não
            é enviado a um servidor do desenvolvedor para que o lembrete seja exibido.
          </p>
          <p>
            A permissão pode ser recusada ou revogada nas configurações do sistema operacional sem
            impedir o uso das demais funções principais do aplicativo.
          </p>
        </>
      ),
    },
    {
      title: '9. Biometria e PIN',
      content: (
        <>
          <p>
            Quando a proteção por biometria estiver habilitada, a validação é executada pelo recurso
            de autenticação do sistema operacional. O aplicativo não acessa, armazena ou transmite
            impressão digital, imagem facial ou modelo biométrico.
          </p>
          <p>
            O aplicativo recebe apenas o resultado da autenticação fornecido pelo sistema. Quando o
            usuário optar por PIN, o aplicativo armazena localmente um hash do PIN com valor
            aleatório associado, usando o armazenamento seguro do sistema no Android e iOS.
            O PIN em texto simples não é armazenado nem enviado ao desenvolvedor.
          </p>
        </>
      ),
    },
    {
      title: '10. Permissões do dispositivo',
      content: (
        <p>
          O aplicativo utiliza recursos relacionados às funcionalidades disponibilizadas, como
          notificações e autenticação local. A importação e o compartilhamento de arquivos
          utilizam os seletores do sistema, sem exigir acesso amplo ao armazenamento.
          A consulta a parâmetros públicos e a verificação de atualizações pela Google Play
          utilizam a internet. O aplicativo não precisa acessar contatos, localização do
          dispositivo, câmera ou microfone para executar suas funções
          principais.
        </p>
      ),
    },
    {
      title: '11. Segurança e responsabilidade do usuário',
      content: (
        <>
          <p>
            Como os registros permanecem no dispositivo, sua proteção também depende dos mecanismos
            de segurança do aparelho, incluindo bloqueio de tela, criptografia, atualizações do
            sistema operacional e controle de acesso físico.
          </p>
          <p>
            O PIN e a biometria controlam o acesso ao aplicativo e não representam, por si sós,
            criptografia adicional de todo o banco de dados. O usuário deve proteger o dispositivo,
            manter a chave de recuperação do backup separada do arquivo e evitar compartilhar seu
            PIN ou relatórios com destinatários não autorizados.
          </p>
        </>
      ),
    },
    {
      title: '12. Retenção e exclusão',
      content: (
        <>
          <p>
            Os registros permanecem no dispositivo até que sejam alterados ou excluídos pelo usuário
            por meio das funções disponíveis no aplicativo.
          </p>
          <p>
            Em Ajustes, na seção Backup e restauração, o gerenciamento avançado de dados oferece
            recursos de limpeza parcial e restauração de fábrica para remover registros financeiros.
            A cópia de recuperação interna pode ser excluída separadamente.
            A restauração de fábrica remove também a cópia interna, conforme os avisos do aplicativo.
            A desinstalação normalmente remove os dados locais, conforme o sistema operacional.
            Backups externos, PDFs compartilhados e cópias mantidas pelo sistema ou por terceiros
            não são necessariamente removidos por essas operações e devem ser gerenciados pelo
            usuário nos respectivos destinos. Não existe conta remota ou base financeira do
            desenvolvedor a excluir.
          </p>
          <p>
            Os registros técnicos tratados pelo GitHub e pela Google Play seguem as práticas
            de retenção e exclusão dos respectivos serviços, descritas nas seções 6 e 13.
            A limpeza dos dados locais não apaga automaticamente registros mantidos por esses
            provedores. O canal de contato desta política permanece disponível para dúvidas
            e solicitações relacionadas à privacidade.
          </p>
        </>
      ),
    },
    {
      title: '13. Serviços da plataforma e atualizações do aplicativo',
      content: (
        <>
          <p>
            A loja de aplicativos e o sistema operacional podem tratar informações técnicas conforme
            suas próprias políticas, por exemplo para instalação, atualização, segurança e diagnóstico
            da plataforma. Esse tratamento é realizado pelos respectivos provedores e não corresponde
            à coleta de dados financeiros pelo desenvolvedor.
          </p>
          <p>
            A partir da versão 1.2.1, em dispositivos Android compatíveis com a Google Play,
            o aplicativo utiliza o serviço Play In-App Updates para consultar a disponibilidade
            de novas versões. A consulta pode ocorrer automaticamente ao abrir ou retomar o
            aplicativo em primeiro plano, após o desbloqueio quando configurado. Também pode ser
            solicitada em Ajustes, pela opção Verificar atualizações. A consulta automática não
            possui uma opção de desativação própria no aplicativo.
          </p>
          <p>
            Segundo a documentação do Google, o serviço processa metadados técnicos do dispositivo,
            a versão do aplicativo e a lista de módulos e pacotes de recursos instalados para
            determinar se existe uma atualização disponível e estimar seu tamanho. A consulta não
            envia registros financeiros, valores de simulação, backups, chaves de recuperação,
            PIN ou dados biométricos. O download e a instalação são gerenciados pela Google Play
            mediante a confirmação do usuário no fluxo de atualização.
          </p>
          <p>
            Conforme informado pelo Google, os dados desse serviço são criptografados, não são
            repassados a terceiros pelo serviço e são excluídos após um período de retenção fixo,
            cuja duração não é especificada na documentação pública do SDK. Esse processamento
            não é utilizado pelo aplicativo para publicidade, rastreamento ou análise
            comportamental. Consulte a{' '}
            <a href="https://policies.google.com/privacy?hl=pt-BR">
              Política de Privacidade do Google
            </a>{' '}
            e a{' '}
            <a href="https://developer.android.com/guide/playcore/in-app-updates#data-safety">
              documentação de segurança dos dados do Play In-App Updates
            </a>.
          </p>
        </>
      ),
    },
    {
      title: '14. Privacidade de crianças',
      content: (
        <p>
          O aplicativo é voltado à organização financeira pessoal e não é direcionado
          especificamente a crianças. Não solicita cadastro nem dados de identificação de crianças.
        </p>
      ),
    },
    {
      title: '15. Alterações nesta política',
      content: (
        <p>
          Esta Política de Privacidade poderá ser atualizada para refletir mudanças no aplicativo,
          em requisitos legais ou nas práticas de tratamento de dados. A data da revisão mais
          recente será informada no início desta página.
        </p>
      ),
    },
    {
      title: '16. Contato',
      content: (
        <>
          <p>Para dúvidas ou solicitações relacionadas à privacidade, inclusive ao exercício de
            direitos previstos na legislação aplicável, utilize o contato abaixo. O desenvolvedor
            não tem acesso aos registros locais; não envie PIN, chaves de recuperação ou documentos
            financeiros por e-mail. Informações encaminhadas voluntariamente no contato são usadas
            para atender à solicitação e mantidas pelo tempo necessário a esse atendimento e ao
            cumprimento de obrigações legais aplicáveis.</p>
          <p>
            <strong>Desenvolvedor:</strong> André Flores
            <br />
            <strong>E-mail:</strong>{' '}
            <a href="mailto:dr.andre.flores@gmail.com">dr.andre.flores@gmail.com</a>
          </p>
        </>
      ),
    },
  ],
};

const policies = [corujaPolicy, financasEmDiaPolicy, listaMercadoFacilPolicy] as const;

function getInitialTheme(): Theme {
  const storedTheme = localStorage.getItem('portfolio-theme');
  if (storedTheme === 'light' || storedTheme === 'dark') {
    return storedTheme;
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function normalizePath(pathname: string): string {
  const normalized = pathname.replace(/\/+$/, '');
  return normalized.length > 0 ? normalized : '/';
}

function resolvePolicy(pathname: string): PrivacyPolicyDefinition | null {
  const normalizedPath = normalizePath(pathname);
  return policies.find((policy) => normalizedPath.endsWith(`/${policy.slug}`)) ?? null;
}

function LegalHeader({
  theme,
  onToggleTheme,
  showPoliciesLink,
}: {
  theme: Theme;
  onToggleTheme: () => void;
  showPoliciesLink: boolean;
}) {
  return (
    <header className="legal-header">
      <div className="container legal-header-content">
        <a className="brand" href="/" aria-label="Voltar ao site de André Flores">
          <span className="brand-mark">AF</span>
          <span>André Flores</span>
        </a>

        <div className="legal-header-actions">
          {showPoliciesLink ? (
            <a className="button button-secondary" href={`${privacyBasePath}/`}>
              Todas as políticas
            </a>
          ) : null}
          <a className="button button-secondary" href="/">
            Voltar ao portfólio
          </a>
          <button
            className="theme-button"
            type="button"
            aria-label={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
            onClick={onToggleTheme}
          >
            {theme === 'dark' ? 'Tema claro' : 'Tema escuro'}
          </button>
        </div>
      </div>
    </header>
  );
}

function PrivacyPolicyIndex() {
  return (
    <main className="container legal-container privacy-index-container">
      <div className="legal-title">
        <p className="section-kicker">Aplicativos de André Flores</p>
        <h1>Políticas de Privacidade</h1>
        <p>Selecione o aplicativo para consultar a política correspondente.</p>
      </div>

      <div className="legal-summary">
        <strong>Privacidade por aplicativo</strong>
        <p>
          Cada página descreve de forma específica quais informações são utilizadas, onde os dados
          ficam armazenados e quais recursos do dispositivo podem ser solicitados.
        </p>
      </div>

      <section className="privacy-app-grid" aria-label="Aplicativos com política de privacidade">
        {policies.map((policy) => (
          <article className="privacy-app-card" key={policy.slug}>
            <span className="privacy-app-label">Aplicativo mobile</span>
            <h2>{policy.appName}</h2>
            <p>{policy.indexDescription}</p>
            <span className="privacy-app-updated">Atualizada em {policy.updatedAt}</span>
            <a
              className="button button-primary privacy-app-action"
              href={`${privacyBasePath}/${policy.slug}/`}
              aria-label={`Consultar Política de Privacidade do ${policy.appName}`}
            >
              Consultar política
            </a>
          </article>
        ))}
      </section>
    </main>
  );
}

function PrivacyPolicyDocument({ policy }: { policy: PrivacyPolicyDefinition }) {
  return (
    <main className="container legal-container">
      <nav className="legal-breadcrumbs" aria-label="Navegação estrutural">
        <a href={`${privacyBasePath}/`}>Políticas de Privacidade</a>
        <span aria-hidden="true">/</span>
        <span>{policy.appName}</span>
      </nav>

      <div className="legal-title">
        <p className="section-kicker">{policy.appName}</p>
        <h1>Política de Privacidade</h1>
        <p>Última atualização: {policy.updatedAt}</p>
      </div>

      <div className="legal-summary">
        <strong>Resumo</strong>
        <p>{policy.summary}</p>
      </div>

      <article className="legal-content">
        {policy.sections.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            {section.content}
          </section>
        ))}
      </article>

      <nav className="legal-bottom-navigation" aria-label="Navegação entre políticas">
        <a className="button button-secondary" href={`${privacyBasePath}/`}>
          Ver todas as políticas
        </a>
        <a className="button button-primary" href="/#portfolio">
          Voltar aos aplicativos
        </a>
      </nav>
    </main>
  );
}

function PrivacyFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <span>© 2026 André Flores. Todos os direitos reservados.</span>
        <div className="legal-footer-links">
          <a href={`${privacyBasePath}/`}>Políticas de Privacidade</a>
          <a href="/">Portfólio</a>
        </div>
      </div>
    </footer>
  );
}

function PrivacyPolicy() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const policy = resolvePolicy(window.location.pathname);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const title = policy
      ? `Política de Privacidade | ${policy.appName}`
      : 'Políticas de Privacidade | André Flores';
    const description = policy
      ? `Política de Privacidade do aplicativo ${policy.appName}.`
      : 'Políticas de Privacidade dos aplicativos desenvolvidos por André Flores.';

    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [policy]);

  return (
    <div className="legal-page">
      <LegalHeader
        theme={theme}
        showPoliciesLink={policy !== null}
        onToggleTheme={() => setTheme((value) => (value === 'dark' ? 'light' : 'dark'))}
      />
      {policy ? <PrivacyPolicyDocument policy={policy} /> : <PrivacyPolicyIndex />}
      <PrivacyFooter />
    </div>
  );
}

export default PrivacyPolicy;
