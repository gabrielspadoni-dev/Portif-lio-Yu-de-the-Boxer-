# YU — The Embodiment of Death

Portfólio editorial e análise de personagem sobre Yu, protagonista de **The Boxer**, obra criada por JH.

## Conceito

O projeto investiga a hipótese simbólica de Yu como personificação da morte, K como expressão da vontade humana de exercer poder sobre a vida e J como contraponto associado à possibilidade de vínculo, sentido e retorno à existência.

A leitura é autoral. Ela não é apresentada como interpretação oficial de JH. A narrativa da obra, as informações compiladas por comunidades de fãs e a análise crítica são tratadas como camadas diferentes.

## Estrutura

```text
YU-PORTFOLIO/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/
    └── images/
        ├── yu-shadow.png
        ├── yu-profile.png
        ├── k-architect.png
        ├── j-sun.png
        └── ring-after.png
```

## Recursos

- Layout responsivo para celular, tablet e desktop.
- Imagens locais em PNG, com caminhos relativos e carregamento direto para maior compatibilidade com previews móveis.
- As fontes web são opcionais: sem internet, o navegador utiliza as alternativas de sistema definidas no CSS; imagens, layout e interações continuam locais.
- Navegação móvel com controle de acessibilidade.
- Indicador de progresso de leitura.
- Animações de entrada com `IntersectionObserver` e respeito à preferência por movimento reduzido.
- Galeria com visualização ampliada em `dialog`.
- Navegação por âncoras, hierarquia semântica e textos alternativos.
- Seção de fontes e nota metodológica.


## Verificação técnica desta versão

- Os cinco arquivos de imagem (`yu-shadow.png`, `yu-profile.png`, `k-architect.png`, `j-sun.png` e `ring-after.png`) estão presentes e foram validados como PNGs legíveis.
- Todas as referências locais de imagem no HTML e na galeria apontam para arquivos existentes. Não foi necessário inventar nem recuperar imagens ausentes.
- Os textos que descrevem as ilustrações no HTML são textos alternativos (`alt`) para acessibilidade; eles não substituem imagens.
- O carregamento `lazy` foi removido das imagens locais para reduzir incompatibilidades em WebViews e previews móveis, como o Acode Preview.
- O interlúdio, o retrato e as miniaturas da galeria preservam a proporção das ilustrações, evitando cortes involuntários.
- O visualizador ampliado só recebe um caminho de imagem quando é aberto e limpa esse caminho ao fechar.
- Os caminhos de CSS, JavaScript, imagens e âncoras internas foram conferidos. O JavaScript passou na verificação sintática do Node.js.
- As fontes do Google continuam sendo um aprimoramento opcional; se estiver sem internet, o CSS já prevê fontes alternativas locais do sistema.

## Tecnologias

HTML5, CSS3 e JavaScript puro.

## Fontes de pesquisa

- [WEBTOON — The Boxer](https://www.webtoons.com/en/sports/the-boxer/list?title_no=2027)
- [The Boxer Wiki — Yu](https://the-boxer.fandom.com/wiki/Yu)
- [The Boxer Wiki — K](https://the-boxer.fandom.com/wiki/K)
- [The Boxer Wiki — J](https://the-boxer.fandom.com/wiki/J)
- [The Boxer Wiki — Takeda Yuto](https://the-boxer.fandom.com/wiki/Takeda_Yuto)
- [The Boxer Wiki — Jean-Pierre Manuel](https://the-boxer.fandom.com/wiki/Jean-Pierre_Manuel)
- [The Boxer Wiki — Viktor Grigoryevich](https://the-boxer.fandom.com/wiki/Viktor_Grigoryevich)
- [Manhwazine — The Boxer review](https://www.manhwazine.uk/manhwa/the-boxer/)

A Wiki Fandom é uma fonte comunitária e secundária. Para detalhes de enredo, a obra original deve ser considerada a referência principal. A interpretação simbólica é uma análise desenvolvida para este projeto.

## Créditos e direitos

`The Boxer` e seus personagens pertencem aos respectivos titulares e ao criador JH. Este é um projeto acadêmico/fan-made, sem vínculo oficial com WEBTOON ou JH. As imagens PNG incluídas são composições gráficas originais criadas para este portfólio, não são painéis oficiais nem reproduções da arte do manhwa.


## Compatibilidade reforçada com Acode Preview

Nesta edição, as imagens exibidas pelo HTML e pela galeria usam URIs de dados PNG incorporadas diretamente no `index.html`. Isso evita que o WebView dependa da resolução de caminhos relativos para as imagens. Os cinco PNGs originais continuam preservados em `assets/images/` para edição e manutenção. O CSS e o JavaScript permanecem em arquivos locais.

**Como abrir:** extraia o ZIP e abra o `index.html` que fica na raiz da pasta extraída (não abra um `index.html` de uma cópia antiga).


### Imagens fornecidas nesta correção

As cinco artes enviadas foram inseridas diretamente no HTML (data URI) para reduzir a dependência de resolução de caminhos no Acode Preview. Cópias locais também estão em `assets/images/`: `yu-profile.png`, `yu-shadow.png`, `k-architect.png`, `j-sun.png` e `ring-after.webp`.
