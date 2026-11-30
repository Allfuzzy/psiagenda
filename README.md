# PsiAgenda

Sistema demonstrativo de organização de solicitações e horários de um serviço-escola de Psicologia.

## Tecnologias
- HTML5
- CSS3
- JavaScript
- LocalStorage (persistência local demonstrativa)
- Lucide (ícones via CDN)

## Como executar
1. Extraia a pasta `psiagenda`.
2. Abra a pasta no Visual Studio Code.
3. Instale a extensão **Live Server**.
4. Clique com o botão direito em `index.html` e selecione **Open with Live Server**.

Também é possível abrir `index.html` diretamente no navegador, mas o Live Server é recomendado.

## Funcionalidades demonstrativas
- Dashboard com indicadores atualizados.
- Lista de agendamentos e filtros por nome/status.
- Cadastro de solicitação.
- Aprovação, rejeição e cancelamento.
- Verificação de conflito de horário por responsável.
- Agenda semanal demonstrativa.
- Persistência no LocalStorage do navegador.

## Dados e segurança
Todos os nomes e agendamentos incluídos são fictícios. Este protótipo não deve receber dados reais de pacientes, prontuários, diagnósticos ou relatos clínicos. O LocalStorage não sincroniza dados entre dispositivos e não é uma solução de autenticação segura. Para uso real, seria necessário backend, controle de acesso, banco de dados, políticas de privacidade e avaliação institucional/jurídica.

## Publicar no GitHub Pages
1. Crie um repositório público chamado `psiagenda`.
2. Envie todos os arquivos e pastas mantendo a estrutura.
3. No GitHub, acesse **Settings → Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**.
5. Selecione `main` e `/ (root)`, depois salve.
6. Aguarde o endereço ser publicado.

## Sugestão de roteiro no Figma
Crie um arquivo com estas páginas:
1. **Design system** — cores, tipografia, botões, campos e badges.
2. **Dashboard desktop** — sidebar, topbar, cards de indicadores e tabela.
3. **Agendamentos** — tabela, filtros e estados.
4. **Novo agendamento** — modal/formulário.
5. **Disponibilidade** — grade semanal.
6. **Mobile** — versão responsiva do dashboard.

Frame recomendado: Desktop 1440 × 1024 e Mobile 390 × 844.
Paleta: #6855A5, #514184, #F0EDFA, #F8F8FB, #28263A, #258765.
Fontes: Manrope para títulos e DM Sans para interface.
