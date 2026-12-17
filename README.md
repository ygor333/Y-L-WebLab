# L&Y WebLab

Site institucional da L&Y Lab para apresentar os serviços, diferenciais, processo de trabalho e canais de contato.

## Estrutura do projeto

```text
Y-L-WebLab/
├── README.md
└── site/
    ├── index.html
    ├── css/
    │   └── style.css
    └── js/
        └── main.js
```

O `README.md` fica na raiz do projeto. Todo o código necessário para executar o site está organizado dentro da pasta `site/`.

## Como visualizar

1. Extraia o arquivo ZIP.
2. Entre na pasta `site`.
3. Abra `index.html` em um navegador.
4. Para publicar, envie o conteúdo da pasta `site` para a hospedagem escolhida.

O projeto é estático e não exige banco de dados ou backend para funcionar. É necessário ter internet para carregar as bibliotecas, ícones, animações e fontes externas utilizadas pelo site.

## Tecnologias

- HTML5
- CSS3
- JavaScript
- Bootstrap 5.3.3
- Bootstrap Icons
- AOS
- Lenis
- Google Fonts (Montserrat)

## Como funciona o formulário de contato

O formulário da seção **Contato** segue estas etapas:

1. O visitante preenche nome, telefone, e-mail (opcional), serviço desejado e detalhes do projeto.
2. Ao clicar em **Enviar pelo WhatsApp**, o navegador valida os campos obrigatórios e mostra uma revisão das informações.
3. O visitante pode voltar e editar os dados ou clicar em **Confirmar e abrir WhatsApp**.
4. O WhatsApp abre uma conversa com o número configurado e a mensagem já preenchida.
5. O visitante ainda precisa conferir a conversa e tocar em **Enviar** no próprio WhatsApp.

**Importante:** o site não envia mensagens automaticamente, não armazena os dados e não possui backend. A mensagem só é enviada se o próprio visitante confirmar o envio dentro do WhatsApp.

## Configurações de contato

O número usado pelo formulário está no arquivo `site/js/main.js`, na constante `WHATSAPP`:

```js
const WHATSAPP = '5512996336729';
```

Use o formato internacional: `55` + DDD + número, somente números.

Os links diretos de WhatsApp dos botões de chamada também estão no arquivo `site/index.html`. Se alterar o número, atualize esses links para manter todos os botões apontando para o mesmo contato.

## Serviços apresentados

O site apresenta criação de sites institucionais, lojas virtuais e sistemas de gerenciamento sob medida para controle interno de informações. Não são oferecidos serviços de hospedagem, suporte de TI ou infraestrutura.

## Redes sociais

- Instagram: https://www.instagram.com/lyl.webdev/
- GitHub: https://github.com/ygor333/Y-L-WebLab

## Personalização

- **Textos, seções e links:** `site/index.html`
- **Cores, tipografia, espaçamentos e responsividade:** `site/css/style.css`
- **Animações, navegação e formulário:** `site/js/main.js`
- **Redes sociais:** substitua os `href="#"` pelos endereços reais dos perfis.

A cor principal da identidade visual está definida pela variável `--accent` no início de `site/css/style.css`.

## Publicação

O site pode ser publicado em serviços de hospedagem de páginas estáticas, como Cloudflare Pages ou Netlify, ou em uma hospedagem tradicional. Para publicar, utilize os arquivos que estão dentro de `site/` como raiz pública do site.

---

© 2026 L&Y Lab. Todos os direitos reservados.
