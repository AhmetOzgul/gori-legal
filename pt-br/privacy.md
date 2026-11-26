---
layout: default
lang: pt-br
doc: privacy
title: Política de Privacidade
permalink: /pt-br/privacy/
updated: 2026-11-26
---

# Política de Privacidade

Esta Política de Privacidade explica quais dados pessoais o app de iOS Gori ("Gori", "o app") trata, para quais finalidades e com quais bases legais, quem os recebe e quais são os seus direitos. Ela contém as informações exigidas pela Lei Geral de Proteção de Dados ("LGPD", Lei n.º 13.709/2018), pelos artigos 13 e 14 do Regulamento Geral sobre a Proteção de Dados da UE ("RGPD") e pelo artigo 10 da Lei turca de Proteção de Dados Pessoais n.º 6698 ("KVKK").

> **Em resumo**
> - O Gori não exige cadastro. Você usa o app com uma conta anônima. Não pedimos seu nome, e-mail ou telefone.
> - O Gori armazena seus dados de treino e corporais para mostrar seu progresso, sincronizá-los e fazer os recursos funcionarem. Dados corporais e de condicionamento físico são dados de saúde (dados pessoais sensíveis) e só são tratados com o seu **consentimento específico e destacado**.
> - Os recursos de IA enviam à OpenAI os dados necessários para gerar uma resposta. Nunca são enviados seu nome, e-mail ou dados de contato, porque não os temos.
> - Sem publicidade, sem rastreamento entre apps ou sites, e nunca vendemos seus dados.
> - A análise de uso e os relatórios de falhas só funcionam se você permitir.
> - Até você dar seu consentimento na primeira tela, o app não envia dados pessoais para nós nem para nenhum fornecedor e não armazena dados de saúde, exceto uma verificação anônima de se a sua versão do app ainda é compatível.
> - Você pode excluir sua conta e todos os dados a qualquer momento no app: Perfil › Excluir conta.

## 1. Controlador

O controlador dos dados descritos aqui é **Ahmet Özgül**, desenvolvedor independente estabelecido na República da Turquia.

Endereço: Hançerli Mahallesi, Atatürk Bulvarı No: 112/9, İlkadım/Samsun, Türkiye

Contato para qualquer assunto de privacidade (inclusive como canal do encarregado): **[info@getgori.com](mailto:info@getgori.com)**

## 2. Como sua conta funciona

Depois que você dá seu consentimento na primeira tela, o app cria uma **conta anônima** no nosso servidor. Ela fica vinculada a um identificador de dispositivo aleatório que o app gera e guarda nas Chaves (Keychain) do seu dispositivo. Você não precisa de usuário, senha ou e-mail.

Se você apagar o app e instalá-lo de novo no mesmo dispositivo, esse identificador reconecta você à sua conta e seus dados voltam. Como não há login por e-mail, **seus dados não são transferidos quando você troca de dispositivo.**

## 3. Quais dados tratamos

| Categoria | Exemplos | Origem |
|---|---|---|
| Identificadores de conta e dispositivo | ID de usuário anônimo, identificador de dispositivo gerado pelo app, ID de inscrição em notificações | gerados pelo app e por nossos fornecedores |
| Dados de conexão e dispositivo | endereço IP, modelo do dispositivo, versão do sistema operacional, versão do app | enviados automaticamente pelo seu dispositivo quando o app se conecta ao nosso servidor (Supabase), à OneSignal, à RevenueCat e, só com consentimento, ao Firebase |
| Registros de consentimento | quais consentimentos você deu ou alterou e quando, idioma, versão e impressão digital (hash) dos textos de consentimento exibidos, versão do app | o app, quando você dá ou altera um consentimento |
| Perfil | gênero, data de nascimento (usamos sua idade), objetivo, nível de experiência, unidades, idioma, tema | você |
| **Dados de saúde e condicionamento físico** | peso corporal, medidas corporais (ex.: cintura, percentual de gordura, massa magra), treinos, exercícios, séries, repetições, cargas, descanso e duração, programas, notas, passos diários, lesões ou limitações que você mencionar à IA | você. Os passos vêm do sensor de movimento do seu iPhone. |
| Conteúdo do coach de IA | mensagens enviadas ao coach de IA, resumos anexados (resumo de treino, métricas corporais, programa, evolução de força, resumo semanal) e as respostas | você e a IA |
| Respostas do coach denunciadas | se você denunciar uma resposta do coach: essa resposta, sua mensagem anterior, o motivo escolhido, sua observação opcional e o horário da denúncia | você |
| Resumos semanais | estatísticas semanais calculadas a partir dos seus treinos, peso e passos, e o comentário escrito pela IA | calculados pelo nosso servidor |
| Dados de notificações | permissão de notificações, horário do lembrete, fuso horário, idioma, versão do app | seu dispositivo e ajustes |
| Dados de compra | status da assinatura, produto, datas de compra e renovação, identificadores de transação da loja. Nunca recebemos dados do seu cartão ou pagamento. | Apple, por meio da RevenueCat |
| Diagnóstico (só com consentimento) | relatórios de falhas, modelo do dispositivo, versão do sistema e do app, registros de erro sem conteúdo pessoal | o app |
| Análise de uso (só com consentimento) | eventos do app como "treino concluído" ou "tela exibida", idioma do app e do dispositivo, status premium, país (derivado do endereço IP) | o app |

**Não coletamos:** nome, e-mail, telefone, localização precisa ou aproximada (o Analytics deduz só o país a partir do seu endereço IP, e só com consentimento), contatos, fotos, identificador de publicidade (IDFA) nem dados do app Saúde da Apple.

**Armazenado só no seu dispositivo:** o histórico do chat com o coach de IA e os dados do widget. As mensagens ao coach passam pelo nosso servidor até a OpenAI para gerar a resposta (veja a seção 5), mas o histórico em si não é armazenado no nosso servidor. **Exceção:** se você denunciar uma resposta do coach (toque longo › Denunciar), essa resposta e sua mensagem anterior, junto com o motivo e a observação que você adicionar, são enviadas ao nosso servidor e armazenadas com seu ID de conta para que possamos analisá-las.

## 4. Finalidades e bases legais

| Finalidade | Dados | Base legal (LGPD) | Base legal (RGPD / KVKK) |
|---|---|---|---|
| Prestar o app: registrar treinos, acompanhar progresso, sincronizar, programas, relatórios, widgets | conta, perfil, dados de saúde e condicionamento físico | **consentimento específico e destacado** para dados de saúde (art. 11, I). Para os demais, execução de contrato (art. 7, V). | consentimento explícito (RGPD art. 9.2.a; KVKK art. 6), contrato (RGPD art. 6.1.b; KVKK art. 5.2.c) |
| Recursos de IA: chat com o coach, programa com IA, comentário de peso, resumo semanal | os dados da seção 5 | consentimento (art. 11, I), contrato (art. 7, V) | consentimento explícito, contrato |
| Lembretes de treino e notificações do resumo semanal | dados de notificações, ID da conta | execução de contrato (art. 7, V). Só depois que você permitir as notificações no iOS. | contrato |
| Assinaturas: verificar e restaurar o status premium | dados de compra, ID da conta | contrato (art. 7, V), obrigação legal (art. 7, II) | contrato, obrigação legal |
| Prevenção de abusos: moderação do texto livre enviado à IA, limites de uso, impedir o uso repetido do teste gratuito | entradas de IA, ID da conta, hash unidirecional do identificador do dispositivo, número de mensagens gratuitas usadas | legítimo interesse (art. 7, IX) e prevenção à fraude e segurança do titular (art. 11, II, g) | legítimo interesse (RGPD art. 6.1.f; KVKK art. 5.2.f) |
| Segurança: analisar as respostas do coach que você denuncia, lidar com abusos e tornar o coach mais seguro | respostas do coach denunciadas, ID da conta | legítimo interesse (art. 7, IX); consentimento (art. 11, I) para os dados de saúde que contiverem | legítimo interesse (RGPD art. 6.1.f; KVKK art. 5.2.f); consentimento explícito para os dados de saúde que contiverem |
| Relatórios de falhas e análise de uso para corrigir erros e melhorar o app | diagnóstico, análise de uso | **consentimento** (art. 7, I) | consentimento (RGPD art. 6.1.a; KVKK art. 5.1) |
| Comprovar que você deu seu consentimento, quando e a qual texto | registros de consentimento | cumprimento de obrigação legal, pois cabe a nós provar o consentimento (art. 7, II, e art. 8, § 2º), exercício regular de direitos (art. 7, VI) | obrigação legal de demonstrar o consentimento (RGPD art. 6.1.c com art. 7.1); constituição, exercício ou defesa de um direito (KVKK art. 5.2.e) |
| Responder às suas solicitações e cumprir a lei | sua mensagem, ID da conta | obrigação legal (art. 7, II), exercício regular de direitos (art. 7, VI) | obrigação legal, defesa de direitos |

**Seu consentimento.** Antes de armazenar qualquer dado de saúde, o app pede o seu consentimento específico e destacado para tratá-lo e transferi-lo ao exterior (seção 7). Separadamente, pergunta se você permite a análise de uso e os relatórios de falhas. Você pode revogar o consentimento de análise a qualquer momento em Ajustes › Privacidade. Os dados de saúde são essenciais para o Gori, então esse consentimento é revogado com a exclusão da conta (Perfil › Excluir conta). A revogação não afeta o tratamento realizado antes dela. Cada vez que você dá ou altera um consentimento, o app armazena um registro de consentimento no nosso servidor (o que você escolheu, quando, em qual idioma e uma impressão digital dos textos exatos exibidos) para que possamos comprovar o seu consentimento. Ele não contém endereço IP nem identificador do dispositivo e não pode ser alterado depois.

**Nada antes do seu consentimento.** Até você dar seu consentimento na primeira tela, o app não envia dados pessoais para nós nem para nenhum fornecedor e não armazena dados de saúde. Ele não cria sua conta, não se conecta à OneSignal, à RevenueCat nem ao Firebase e mantém as respostas das primeiras telas só na memória. A única exceção é uma verificação anônima de se a sua versão do app ainda é compatível (e, enquanto o app acha que está offline, um teste de conexão anônimo). Como qualquer requisição pela internet, elas revelam seu endereço IP ao nosso servidor, mas não levam nenhum identificador de conta ou de dispositivo.

**Sem consentimento.** O Gori não funciona sem dados de saúde e condicionamento físico, por isso não é possível usar o app sem esse consentimento. Recusar a análise de uso não afeta nenhum recurso.

**Sem decisões automatizadas.** Não tomamos decisões baseadas unicamente em tratamento automatizado que afetem seus interesses (LGPD art. 20; RGPD art. 22). Sugestões da IA são só sugestões. Mudanças de programa propostas pela IA só são aplicadas depois que você confirma.

## 5. Recursos de IA

Os recursos de IA do Gori usam modelos da OpenAI. O app nunca se comunica diretamente com a OpenAI. As solicitações passam pelo nosso servidor, que verifica limites, modera o texto livre e encaminha só o que cada recurso precisa:

- **Chat com o coach:** suas mensagens e anexos, a conversa recente (até 20 mensagens) e, para usuários premium, um contexto breve: objetivo, experiência, idade, dias desde o último treino e a última pesagem, e seu programa ativo.
- **Programa com IA:** objetivo, experiência, dias por semana, equipamentos disponíveis e as lesões e notas que você digitar.
- **Comentário de peso:** seu peso atual e anterior e, se registrados, gordura corporal e massa magra.
- **Resumo semanal:** estatísticas semanais que nosso servidor calcula a partir dos seus treinos, peso e passos. Roda automaticamente uma vez por semana e pode ser desativado em Ajustes.
- **Moderação:** o texto livre enviado à IA passa antes pelo serviço de moderação da OpenAI para bloquear conteúdo nocivo.

A OpenAI trata esses dados como nossa operadora. Pelos termos da API da OpenAI vigentes quando esta política foi escrita, os dados enviados pela API **não são usados para treinar os modelos**, e a OpenAI pode mantê-los por até 30 dias para detectar abusos antes de excluí-los, salvo exigência legal. Não enviamos à OpenAI seu ID de conta, o identificador do dispositivo, seu nome ou dados de contato.

As respostas da IA podem estar erradas e **não são aconselhamento médico** (veja os [Termos de Uso]({{ '/pt-br/terms/' | relative_url }})). Não compartilhe no chat informações que identifiquem você ou outras pessoas.

## 6. Com quem compartilhamos

Não vendemos nem alugamos seus dados pessoais e não os compartilhamos para publicidade. Usamos os seguintes fornecedores (operadores). Exceto a Apple (veja abaixo), eles tratam os dados só para nos prestar seus serviços, sob contratos de tratamento de dados que fazem parte dos seus termos de uso:

| Fornecedor | Finalidade | Local |
|---|---|---|
| Supabase, Inc. (infraestrutura: Amazon Web Services) | banco de dados, autenticação, funções de servidor | banco de dados na UE (Irlanda). As funções de servidor podem rodar na região mais próxima de você. |
| OpenAI (OpenAI, L.L.C. e afiliadas) | recursos de IA e moderação de conteúdo | EUA |
| Google (Firebase Crashlytics, Google Analytics for Firebase) | relatórios de falhas e análise de uso, só com consentimento | EUA e outros países |
| OneSignal, Inc. | envio de notificações push | EUA |
| RevenueCat, Inc. | gestão de assinaturas e verificação premium | EUA |
| Apple Inc. | compras na App Store e entrega de notificações (APNs) | EUA e outros países |

A Apple trata os dados de compra e pagamento como controladora independente, conforme sua própria política de privacidade. Também podemos divulgar dados quando a lei exigir, a autoridades com direito de solicitá-los ou para o exercício regular de direitos em processos.

## 7. Transferência internacional

Alguns fornecedores ficam fora do Brasil, da Turquia e do Espaço Econômico Europeu (EEE), principalmente nos EUA, ou tratam dados lá.

- **Usuários no Brasil:** as transferências se baseiam nos mecanismos do art. 33 da LGPD, em especial o seu consentimento específico e destacado (art. 33, VIII) e as cláusulas contratuais padrão dos contratos de tratamento de dados dos fornecedores.
- **Usuários no EEE, Reino Unido e Suíça:** as transferências se baseiam na decisão de adequação da Comissão Europeia para o EU-U.S. Data Privacy Framework, quando o fornecedor é certificado, ou nas Cláusulas Contratuais Padrão (art. 46 RGPD) dos contratos de tratamento de dados dos fornecedores.
- **Usuários na Turquia:** as transferências seguem o art. 9 da KVKK com base no **consentimento explícito** que você dá na tela de consentimento, em uma caixa separada, antes que qualquer dado saia do seu dispositivo. Com esses fornecedores **não há contrato padrão** da KVKK nem outra garantia do art. 9. Os contratos de tratamento de dados os obrigam a proteger os dados, mas não são uma garantia do art. 9. Você pode revogar esse consentimento excluindo sua conta (Perfil › Excluir conta); o app não funciona sem esses fornecedores.

## 8. Por quanto tempo guardamos

- **Dados de conta, perfil, saúde e condicionamento físico:** enquanto sua conta existir. Ao excluir a conta no app, eles são apagados imediatamente do nosso banco de dados (exceto os registros de consentimento, abaixo).
- **Respostas do coach denunciadas:** enquanto sua conta existir; são apagadas do nosso banco de dados ao excluir a conta.
- **Registros de consentimento:** enquanto sua conta existir. Ao excluir a conta, adicionamos um registro de que você revogou o consentimento e depois separamos os registros da sua conta: fica com eles só um hash unidirecional do seu ID de conta, para que ainda possam ser encontrados se você nos enviar seu ID de conta. Nós os guardamos por **3 anos** após a exclusão como prova do seu consentimento em caso de disputa (art. 16, I, LGPD; art. 5.2.e KVKK) e depois eles são apagados automaticamente. Não contêm dados de saúde.
- **Registros técnicos de exclusão** (quais registros foram apagados, para manter dispositivos e backups consistentes): apagados após 30 dias.
- **Backups** do provedor de infraestrutura: sobrescritos no ciclo do provedor, em no máximo 30 dias.
- **Resumos semanais:** apagados automaticamente após 12 semanas.
- **Contador do teste gratuito:** após a exclusão da conta, guardamos um hash unidirecional do identificador do dispositivo e o número de mensagens gratuitas de IA já usadas, para que reinstalar não reinicie o teste. Ele não contém dados de saúde e não leva aos seus dados excluídos.
- **Dados de compra na RevenueCat:** seu cadastro de cliente na RevenueCat é excluído quando você exclui a conta. A Apple guarda registros de compra conforme sua política e a lei.
- **Dados de notificações no OneSignal:** seu cadastro de usuário no OneSignal é excluído quando você exclui a conta.
- **Relatórios de falhas:** 90 dias. **Análise de uso:** no máximo 14 meses, depois o Google exclui automaticamente.
- **Dados compartilhados com a OpenAI:** veja a seção 5 (até 30 dias).
- **Dados no seu dispositivo:** até você excluir a conta ou o app.
- **Solicitações de privacidade e respostas:** pelo tempo necessário para comprovar o atendimento e pelos prazos legais de prescrição.

## 9. Segurança

As conexões são criptografadas (TLS). O acesso ao banco de dados é restrito por segurança em nível de linha, de modo que cada conta acessa só os próprios registros. Segredos do servidor nunca ficam no app, e nossos fornecedores criptografam os dados armazenados. Os registros (logs) não contêm dados de saúde, conteúdo de mensagens nem tokens. Nenhum sistema é totalmente seguro, mas adotamos medidas técnicas e administrativas razoáveis. Em caso de incidente de segurança que possa gerar risco ou dano relevante, comunicaremos a ANPD e os titulares afetados conforme a lei.

## 10. Seus direitos

Você pode ver e editar a maior parte dos seus dados diretamente no app e apagar tudo a qualquer momento em **Perfil › Excluir conta**. Para exercer os direitos abaixo, escreva para [info@getgori.com](mailto:info@getgori.com) e inclua o **ID da conta** exibido no app (Ajustes › Privacidade), pois não conseguimos identificar uma conta anônima de outra forma. Respondemos gratuitamente em até 15 dias para usuários no Brasil e em até 30 dias nos demais casos.

### Brasil (LGPD art. 18)
Confirmação da existência de tratamento; acesso; correção de dados incompletos, inexatos ou desatualizados; anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em desconformidade; portabilidade; eliminação dos dados tratados com consentimento; informação sobre com quem compartilhamos; informação sobre a possibilidade de não consentir e suas consequências; revogação do consentimento; e revisão de decisões automatizadas (art. 20). Você também pode peticionar à Autoridade Nacional de Proteção de Dados (ANPD).

### EEE, Reino Unido e Suíça (RGPD / UK GDPR / LPD)
Acesso (art. 15), retificação (art. 16), apagamento (art. 17), limitação (art. 18), portabilidade (art. 20), **oposição** ao tratamento baseado em interesse legítimo (art. 21) e revogação do consentimento. Reclamação à autoridade de proteção de dados do seu país.

### Turquia (KVKK art. 11)
Saber se seus dados são tratados e obter informações, conhecer a finalidade e os destinatários no país e no exterior, correção, exclusão ou destruição, notificação disso aos destinatários, oposição a resultados exclusivamente automatizados e indenização. Resposta em 30 dias. Reclamação ao Conselho de Proteção de Dados da Turquia.

### Califórnia e outros estados dos EUA
Não vendemos informações pessoais nem as "compartilhamos" para publicidade comportamental. Usamos informações sensíveis (dados de saúde) só para prestar o serviço que você solicita. Você tem direito de saber, excluir e corrigir suas informações sem discriminação.

## 11. Permissões do dispositivo

- **Movimento e Preparo Físico:** só para contar seus passos diários. Pode ser desativado em Ajustes do iOS › Privacidade e Segurança › Movimento e Preparo Físico.
- **Notificações:** para lembretes de treino, resumos semanais e metas de passos. Podem ser desativadas em Ajustes do iOS › Notificações › Gori.

## 12. Crianças e adolescentes

O Gori é destinado a pessoas **com 18 anos ou mais**. O app não é direcionado a crianças nem adolescentes, e não tratamos intencionalmente dados de menores de 18 anos. Se você acredita que um menor está usando o Gori, entre em contato e excluiremos os dados.

## 13. Alterações

Podemos atualizar esta política quando o app ou a lei mudarem. A data no topo indica a versão atual. Avisaremos sobre mudanças relevantes no app e, quando a lei exigir, pediremos seu consentimento novamente.

## 14. Idioma

Esta política está disponível em inglês, turco, alemão, espanhol e português do Brasil. Se as versões divergirem, prevalece a versão em português para usuários no Brasil, a turca para usuários na Turquia e a inglesa para os demais, salvo disposição em contrário da lei imperativa do seu país.
