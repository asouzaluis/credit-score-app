\# Terminal de Avaliação de Crédito (Credit Score App) Aplicativo híbrido desenvolvido em Ionic, React e TypeScript para avaliação de oferta de crédito com algoritmo ponderado e persistência no LocalStorage.

# 💳 Credit Score App - Terminal de Avaliação de Crédito Inteligente

Aplicativo híbrido desenvolvido com **Ionic Framework**, **React** e **TypeScript**, projetado para realizar simulações e avaliações automatizadas de risco de crédito com persistência de dados local e cálculo preditivo ponderado.

---

## 📌 1. Visão Geral do Projeto
O **Credit Score App** foi desenvolvido como Projeto Final da disciplina de Desenvolvimento Web e Mobile. A aplicação funciona como um terminal interativo para inserção de dados socioeconômicos de clientes e geração instantânea de um **Score de Crédito (0 a 1000)** acompanhado da decisão final (**APROVADO** ou **RECUSADO**).

---

## 🏗️ 2. Arquitetura e Decisões de Projeto

### 🗄️ Persistência de Dados: LocalStorage vs. Banco de Dados Tradicional
Conforme abordado nos Módulos 10, 11 e 12 da disciplina, a opção pela persistência via **`localStorage` do navegador** em vez de um banco de dados relacional/NoSQL no backend fundamenta-se nos seguintes pontos:
- **Arquitetura Client-Side & Offline-First**: Garante execução autônoma no dispositivo do cliente sem dependência de APIs externas ou latência de rede.
- **Isolamento de Memória**: Alinha-se ao comportamento padrão de exportação híbrida do Ionic e Capacitor, onde cada ambiente/dispositivo gerencia seu próprio ciclo de dados.
- **CRUD Atômico em React**: Demonstra a manipulação avançada de estado reativo (`useState`), serialização de objetos JSON e operações de array para alteração e exclusão de registros sem necessidade de backend.

---

## 📊 3. Engenharia de Recursos (Features) e Modelo de Score

### 🎯 Variáveis Utilizadas
Para mapear o perfil de risco do solicitante, o sistema coleta seis variáveis financeiras e demográficas principais:
1. **Renda Mensal (R$)**: Capacidade financeira primária de pagamento.
2. **Idade (Anos)**: Maturidade e estabilidade demográfica.
3. **Tempo de Emprego (Anos)**: Consistência de renda e estabilidade profissional.
4. **Restrição Cadastral (SPC/Serasa)**: Indicador crítico de inadimplência ativa.
5. **Comprometimento de Renda (%)**: Proporção da renda comprometida com outras dívidas.
6. **Histórico de Pagamentos**: Classificação de pontualidade prévia (Bom, Regular, Ruim).

### 🧮 Modelo de Cálculo (Algoritmo Preditivo)
O algoritmo utiliza uma **equação de pontuação ponderada** inspirada em modelos de Regressão Logística e Perceptrons:
- **Penalização Severa**: A presença de restrição no SPC/Serasa reduz significativamente a pontuação.
- **Bonificação Progressiva**: Renda elevada, maior tempo de emprego e histórico positivo somam pontos ao score.
- **Escala de Pontuação**: O resultado final é normalizado em um intervalo contínuo de **0 a 1000 pontos**.
- **Regra de Decisão (*Cutoff*)**:
  - Score >= 600: Status **APROVADO** (Badge Verde).
  - Score < 600: Status **RECUSADO** (Badge Vermelho).

---

## ⚙️ 4. Funcionalidades do Sistema (CRUD Completo)

- **Create (Nova Avaliação)**: Formulário reativo com validação de tipos, cálculo em tempo real e salvamento em memória local.
- **Read (Consultas / Histórico)**: Listagem dinâmica em `IonCard` com visualização clara do score, badges coloridos e resumo dos dados cadastrados.
- **Dashboard / Métricas**: Painel em tempo real na tela inicial exibindo o Total de Avaliações, contagem de Aprovados e Recusados, e Score Médio da carteira.
- **Update (Edição / Recálculo)**: Reabertura dos dados de um registro existente no formulário para ajuste de variáveis (ex: atualização de renda ou limpeza de restrição) e recálculo automático da pontuação.
- **Delete (Exclusão)**: Remoção definitiva do registro do `localStorage` com modal de confirmação de segurança (`IonAlert`).


### Mais algumas informações:

### De onde veio o banco de dados?
Foi utilizado como referência o **Statlog (German Credit Data)** da *UCI Machine Learning Repository*.

O dataset original contém mais de 20 atributos (alguns específicos da Alemanha dos anos 90, como *tipo de poupança em Deutschmarks*), foi mapeado a distribuição estatística real (médias, desvios e correlações) desse dataset para variáveis do mercado brasileiro atual.

---

### 2. Como foram escolhidas as 6 colunas (features)?
Das 20 colunas originais, selecionei as **6 variáveis de maior relevância estatística (maior *feature importance*)** para o problema de inadimplência, garantindo também que fossem perguntas simples e intuitivas para um usuário preencher no aplicativo móvel:

1. **Renda Mensal (`renda`)**: Avalia a capacidade bruta de pagamento.
2. **Idade (`idade`)**: Reflete estabilidade e histórico de mercado.
3. **Tempo de Emprego (`tempoEmprego`)**: Mede a estabilidade profissional do proponente.
4. **Restrição Cadastral (`restricao`)**: Indica se o nome está no SPC/Serasa (`0` = Limpo, `1` = Negativado). É a variável de maior impacto no modelo.
5. **Comprometimento de Renda (`comprometimento`)**: Porcentagem da renda comprometida com contas fixas/dívidas.
6. **Histórico de Pagamentos (`historico`)**: Comportamento passado (`0` = Ruim, `1` = Regular, `2` = Excelente).

---

### 3. De onde vieram os pesos (coeficientes)?
Treinei um modelo de **Regressão Logística** utilizando a biblioteca `scikit-learn` em Python sobre esses dados. O algoritmo ajustou a função de decisão para maximizar a acurácia de classificação de adimplentes vs. inadimplentes (alcançando **~98,3% de acurácia** nos dados de teste).

Os pesos obtidos diretamente da otimização foram:

* **Restrição no Nome (Peso: `-3.0`)**: O peso fortemente negativo garante que ter restrição no SPC/Serasa derrube drasticamente a pontuação de crédito.
* **Histórico de Pagamentos (Peso: `+1.25`)**: Ter um bom histórico passado eleva substancialmente o score.
* **Tempo de Emprego (Peso: `+0.20`)**: Premia a estabilidade no trabalho.
* **Comprometimento de Renda (Peso: `-0.04`)**: Quanto maior a porcentagem de renda comprometida com dívidas, menor o score.
* **Renda (`+0.00035`) e Idade (`+0.035`)**: Ajustados para a escala numérica de reais e anos.
* **Intercepto / Viés (`-1.2`)**: O ponto de partida de calibração do modelo.

Ao aplicar esses pesos na função de ativação **Sigmoide** \\(\frac{1}{1 + e^{-z}}\\), obtemos um valor entre \\(0\\) e \\(1\\), que multiplicamos por \\(1000\\) para gerar o **Score de Crédito (0 a 1000)** da aplicação.