# Guia do Google Analytics — site da Bruna Barros

## 1. Criar a conta (uma vez, pela Bruna)

A conta deve ser de um e-mail Google da própria Bruna, que fica como administradora.

1. Acesse https://analytics.google.com e entre com esse e-mail.
2. Crie a conta e a propriedade **Bruna Barros — Site**, fuso **(GMT-03:00) São Paulo**, moeda Real.
3. Leia e aceite os termos (só a titular deve fazer isso).
4. Crie um fluxo de dados **Web** para `https://psicobrunabarros.github.io/`.
5. No fluxo, **desligue a "Medição otimizada"** inteira. Ligada, ela enviaria o link completo do WhatsApp, com o número e a mensagem.
6. Copie o **ID de medição** (`G-XXXXXXXXXX`) e envie para quem cuida do site.

## 2. Ajustes de privacidade, em Administrador

Os nomes dos menus podem variar um pouco.

- Coleta de dados: **Google Signals desativado**.
- **Dados fornecidos pelo usuário: desativado**, também nas configurações da tag do fluxo de dados. Ligado, o Google procuraria e-mail, telefone e endereço na página.
- Configurações da conta: compartilhamento de dados com o Google **desmarcado**.
- Retenção de dados: **2 meses**, nos dados de eventos e nos de usuário.
- Nas configurações da tag: em **Gerenciar detecção automática de eventos**, tudo desligado.
- Na tag "Google Analytics", parâmetro de configuração `send_page_view` = `false`. Sem isso, cada visita é registrada duas vezes, uma delas com o endereço completo.
- Mudanças na tag só valem depois de **Enviar → Publicar**.
- Fluxo de dados → Ocultar dados: ative a ocultação de e-mail e de parâmetros de URL.
- Não vincule o Google Ads e não ative User-ID nem recursos de publicidade.

## 3. Onde consultar

Escolha o período no canto superior direito.

| O que ver | Caminho |
|---|---|
| Visitas por período | Relatórios → Aquisição → Visão geral |
| Origem e campanha | Relatórios → Aquisição → Aquisição de tráfego (dimensões "Origem / mídia da sessão" e "Campanha da sessão") |
| País, região e cidade | Relatórios → Usuário → Atributos do usuário → Detalhes demográficos |
| Celular, computador, navegador, sistema | Relatórios → Usuário → Tecnologia → Detalhes da tecnologia |
| Visualizações e engajamento | Relatórios → Engajamento → Páginas e telas |
| Cliques no WhatsApp | Relatórios → Engajamento → Eventos → `click_whatsapp` |
| Tempo real | Relatórios → Tempo real |

### Posição do botão
Em Administrador → Definições personalizadas, crie uma dimensão com nome **Posição do botão**, escopo **Evento**, parâmetro `posicao`. Ela passa a valer a partir da criação.

| Valor | Onde está |
|---|---|
| `topo` | Abertura |
| `meio_1` | "Talvez você se reconheça" |
| `meio_2` | "Como começamos" |
| `meio_3` | "Onde nos encontramos" (online) |
| `final_botao` | Botão de contato no fim |
| `final_numero` | Número escrito no fim |

### Evento principal (opcional)
Em Administrador → Exibição de dados → Eventos, marque a estrela de `click_whatsapp`. Ele aparece na lista depois do primeiro clique registrado.

## 4. Como ler os números

- **Usuário:** um navegador que visitou, não uma pessoa confirmada. A mesma pessoa no celular e no computador conta duas vezes.
- **Sessão:** um período de visita. Uma pessoa pode ter várias.
- **Evento:** cada ação registrada, como uma visualização ou um clique.
- **Clique no WhatsApp é intenção de contato.** Não confirma conversa, mensagem enviada nem agendamento.
- Os relatórios podem levar de **24 a 48 horas**. O Tempo real mostra os últimos 30 minutos.

## 5. O que os dados não mostram

- Só entra quem **aceita** os cookies. Os totais ficam abaixo das visitas reais.
- Bloqueadores e restrições de navegador reduzem a contagem.
- Parte das visitas aparece como **direta** ou sem origem, por exemplo quando o link é aberto a partir de um app.
- Se a pessoa aceitar só em uma visita posterior, a origem da primeira se perde.
- O GA4 pode ocultar linhas com poucos visitantes.
- A cidade é aproximada e pode estar errada.
- Nada anterior à ativação é recuperado.

## 6. Links para divulgar

Use só palavras genéricas, sem nomes de pessoas nem temas de saúde. Letras sem acento, números, `-` ou `_`.

- Bio do Instagram:
  `https://psicobrunabarros.github.io/?utm_source=instagram&utm_medium=social&utm_campaign=bio`
- Stories:
  `https://psicobrunabarros.github.io/?utm_source=instagram&utm_medium=social&utm_campaign=stories`
- WhatsApp:
  `https://psicobrunabarros.github.io/?utm_source=whatsapp&utm_medium=mensagem&utm_campaign=divulgacao`

## 7. Visitas de teste

Abra o site com `?utm_source=teste&utm_medium=teste&utm_campaign=teste`. Nos relatórios, filtre ou desconsidere a origem `teste`. Para depurar, use o Tag Assistant (https://tagassistant.google.com) junto com o DebugView em Administrador.

## 8. Quando o domínio próprio for conectado

1. No mesmo fluxo de dados, troque o endereço para `https://psicologabrunabarros.com.br`. Não crie outra propriedade: o ID e o histórico continuam.
2. O domínio já está na lista `hosts` de `analytics.js`.
3. Atualize no site: `canonical`, `og:url`, `og:image`, dados estruturados, `sitemap.xml` e `robots.txt`.
4. Atualize os links da bio e as mensagens salvas.
5. No texto de privacidade, troque a menção ao GitHub Pages se a hospedagem mudar.
6. Quem já visitou verá o aviso de cookies de novo e contará como usuário novo.

## Para quem cuida do site

A configuração fica no início de `analytics.js`: `measurementId` e `medicaoOtimizadaDesligada`. A coleta só liga com os dois preenchidos e somente nos endereços listados em `hosts`. Para desligar tudo, apague o ID.
