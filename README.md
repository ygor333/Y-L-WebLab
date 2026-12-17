# Y&L WebLab — L&Y Lab

Site institucional da L&Y Lab, desenvolvido como uma vitrine digital para apresentar a empresa, seus serviços, diferenciais e canais de contato.

## 1. Visão geral

O projeto é um site estático, com tema escuro e detalhes em roxo. Foi construído com:

- HTML5 para a estrutura das páginas;
- CSS3 para a identidade visual e os estilos;
- JavaScript para interações e animações;
- Bootstrap 5.3.3 para componentes e layout responsivo;
- Bootstrap Icons para os ícones;
- AOS para animações durante a rolagem;
- Lenis para rolagem suave.

**Não utiliza banco de dados nem backend.**

## 2. Estrutura de pastas

```text
Y-L-WebLab-main/
├── README.md
└── ly-lab-site/
    ├── index.html
    ├── css/
    │   └── style.css
    └── js/
        └── main.js
```

## 3. Como executar

1. Extraia o arquivo ZIP.
2. Abra a pasta `Y-L-WebLab-main/ly-lab-site/`.
3. Abra o arquivo `index.html` em um navegador atualizado.
4. Para testar em diferentes tamanhos de tela, utilize a visualização responsiva do navegador ou abra o site em um celular.

Não é necessário instalar dependências ou configurar um servidor para a visualização local básica.

## 4. Seções do site

- **Início:** apresentação da L&Y Lab e chamada para solicitar orçamento.
- **Serviços:** criação de sites, lojas virtuais, sistemas web, suporte de TI, hospedagem e manutenção.
- **Sobre:** apresentação institucional e informações da empresa.
- **Diferenciais:** benefícios e características do atendimento.
- **Processo:** etapas de trabalho, do briefing à entrega.
- **Contato:** formulário e informações de contato.
- **Rodapé:** navegação e links para redes sociais.

## 5. Identidade visual

O projeto utiliza uma identidade tecnológica com tema escuro e roxo como cor de destaque.

- Fundo principal: `#08080D`
- Roxo principal: `#7C3AED`
- Tipografia: Montserrat
- Interface adaptável a diferentes larguras de tela.

## 6. Contato e personalização

O número de WhatsApp utilizado no botão de chamada para ação é:

**(12) 99633-6729**

O link correspondente está no arquivo `ly-lab-site/index.html`:

```text
https://wa.me/5512996336729
```

Para alterar o número, atualize o endereço `wa.me` nos links de WhatsApp do HTML.

Também é possível personalizar:

- textos e títulos: `ly-lab-site/index.html`;
- cores, espaçamentos e aparência: `ly-lab-site/css/style.css`;
- animações e comportamentos: `ly-lab-site/js/main.js`;
- links de Instagram, LinkedIn e GitHub: atributos `href` dos respectivos links no HTML.

## 7. Atenção sobre o formulário

Na versão atual, o formulário valida os campos no navegador e exibe uma mensagem de confirmação visual. **Ele não envia os dados para a empresa, não abre uma conversa no WhatsApp e não armazena informações**, pois o projeto não possui backend ou integração de envio.

Para receber mensagens, será necessário integrar o formulário a um serviço externo de formulários ou adaptar o JavaScript para montar uma mensagem e abrir o WhatsApp.

## 8. Dependência de internet

O Bootstrap, Bootstrap Icons, AOS, Lenis e a fonte Montserrat são carregados por CDNs e pelo Google Fonts. Por isso, é necessária uma conexão com a internet para carregar esses recursos externos corretamente.

## 9. Publicação

Por ser um site estático, pode ser publicado em serviços de hospedagem de sites estáticos ou em uma hospedagem web tradicional.

Envie a pasta `ly-lab-site` (ou o conteúdo dela, conforme a plataforma de hospedagem) para o diretório público do serviço. O arquivo principal é `index.html`.

---

© 2026 L&Y Lab. Todos os direitos reservados.
