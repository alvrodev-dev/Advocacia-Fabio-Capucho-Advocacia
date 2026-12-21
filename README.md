# Fábio Capucho Advogado

Demonstração não oficial desenvolvida por Álvaro José. Projeto independente sem backend.

## Ambiente local

No terminal da pasta, execute `npm.cmd ci` em uma instalação nova. Inicie com `npm.cmd run dev` e abra http://127.0.0.1:5175/. O Vite usa apenas o endereço de loopback e porta fixa. Ctrl+C encerra esse servidor.

- Com o servidor ativo, `npm.cmd test` usa o Microsoft Edge via Playwright. Atualiza screenshots, incluindo duas telas móveis adicionais para a apresentação.
- Revise as capturas e execute `npm.cmd run slides`. PptxGenJS grava as duas versões editáveis em apresentacao. A versão de primeiro contato omite o investimento.
- Exporte os PDFs no PowerPoint ou use scripts/export.ps1 no Windows com PowerPoint instalado e execução de scripts permitida. O script exporta os slides em documentacao e verifica limites das caixas de texto.
- Para ver as miniaturas execute `node scripts/proof.cjs`. Para os slides, passe a pasta de renderizações e o nome da folha de revisão como argumentos.
- scripts/assets.mjs prepara fotos, vetores, ícones e fontes. A execução sobrescreve os recursos gerados. Os originais selecionados estão em scripts/originais.

## Edição

Dados, perfil, menu, áreas, jornada, perguntas, textos de artigos e contatos do desenvolvedor estão em config.js. Use apenas conteúdo local confiável. As páginas de leitura usam a ordem de dados.artigos. Para adicionar publicações, crie o HTML correspondente em artigos e forneça a imagem local. Rótulos de interface e metadados ficam no HTML, estilos em assets/css e os textos e condições dos slides em scripts/slides.mjs. A proposta usa Georgia e Arial para compatibilidade com PowerPoint. Textos são editáveis e as telas e marcas são imagens.

Mantenha DEMO_MODE ativo. Não publicar. O formulário descarta os valores sem transmissão. O WhatsApp é simulado e o mapa abre externamente apenas por clique. O campo mapa é reservado para uma futura URL de incorporação autorizada. Desativar o modo de demonstração não ativa um backend nem remove noindex.

Confirmar com o advogado o endereço, o CEP, o telefone, os horários, a localização, as áreas, as modalidades, o registro profissional, a formação, o histórico, o e-mail e a foto autorizada. Validar textos, política de privacidade, imagens e identidade antes de qualquer uso público. As fotografias são ilustrativas. Os exemplos não constituem parecer jurídico.

## Fontes e licenças

[Publicidade na advocacia, OAB](https://www.oab.org.br/leisnormas/legislacao/provimentos/205-2021), [LGPD](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm) e [licença comercial do Pexels](https://help.pexels.com/hc/en-us/articles/360042295214-Can-I-use-the-photos-and-videos-for-a-commercial-project). Consulta em 20/12/2026. A revisão editorial não equivale à validação jurídica.

Fotos Pexels em ordem de arquivo [0.webp](https://images.pexels.com/photos/417273/pexels-photo-417273.jpeg), [1.webp](https://images.pexels.com/photos/210158/pexels-photo-210158.jpeg), [2.webp](https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg), [3.webp](https://images.pexels.com/photos/273209/pexels-photo-273209.jpeg), [4.webp](https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg), [5.webp](https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg), [6.webp](https://images.pexels.com/photos/3184460/pexels-photo-3184460.jpeg), [7.webp](https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg), [8.webp](https://images.pexels.com/photos/2883049/pexels-photo-2883049.jpeg). Licenças de fontes e Lucide em documentacao.
