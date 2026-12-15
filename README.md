# Quer sair comigo?

Uma pequena página interativa e bem-humorada para fazer um convite para um encontro. A pessoa pode aceitar pelo botão **Sim**; o botão **Não** tenta escapar pela tela, enquanto a página exibe frases divertidas. Ao aceitar, aparece uma mensagem de comemoração com confetes.

## Como funciona

- Fundo em degradê animado, cartão translúcido e elementos decorativos flutuantes.
- O botão **Não** se move quando o cursor ou o toque se aproxima e muda a frase de incentivo.
- A cada tentativa, o botão **Sim** aumenta um pouco, até um limite.
- Ao clicar em **Sim**, a pergunta é substituída pela mensagem de confirmação e uma chuva de confetes aparece.
- O layout se adapta a telas menores, incluindo celulares na horizontal.

## Tecnologias

O projeto usa HTML, CSS e JavaScript puro, sem etapa de compilação ou dependências de instalação. As fontes Pacifico e Quicksand são carregadas do Google Fonts.

## Como executar

Abra `index.html` em um navegador. Para servir a página localmente, você também pode iniciar um servidor HTTP na pasta do projeto, por exemplo:

```bash
python -m http.server 8000
```

Depois, acesse `http://localhost:8000`.

## Estrutura

```text
├── index.html       # Estrutura da página
├── css/
│   └── styles.css   # Estilos, layout e animações
├── js/
│   └── script.js    # Interações dos botões e efeitos
└── medias/
    └── favicon.ico  # Ícone da página
```

## Licença

Consulte o arquivo [LICENSE](LICENSE) para os termos de uso e distribuição.
