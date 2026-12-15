      const sim = document.getElementById("sim");
      const nao = document.getElementById("nao");
      const sortear = (min, max) => min + Math.random() * (max - min);
      const escolher = (lista) =>
        lista[Math.floor(Math.random() * lista.length)];

      function criar(classe, simbolo, duracao, atraso) {
        const el = document.createElement("span");
        el.className = classe;
        el.textContent = simbolo;
        el.setAttribute("aria-hidden", "true");
        el.style.left = sortear(0, 95) + "vw";
        el.style.fontSize = sortear(14, 34) + "px";
        el.style.animationDuration = duracao + "s";
        el.style.animationDelay = atraso + "s";
        document.body.appendChild(el);
        return el;
      }

      // Corações subindo no fundo
      for (let i = 0; i < 22; i++) {
        criar(
          "flutuante",
          escolher(["💗", "💕", "🌸", "✨"]),
          sortear(7, 15),
          sortear(-15, 0),
        );
      }

      const frases = [
        "Ei, volta aqui! 😳",
        "Errou o botão, né? 🤭",
        "Tem certeza disso? 🥺",
        'O "Sim" tá bem ali ó 👉',
        "Vai ter comida boa... 🍕",
        "E sobremesa também! 🍨",
        "Eu deixo você escolher o filme 🎬",
        "Assim você me magoa 💔",
        "Esse botão tá com defeito 🙈",
        "Desiste, ele é mais rápido 🏃💨",
        "Só um encontrinho, vai? 🌹",
        "Aceita logo, vai! 💕",
      ];
      let fugas = 0;
      let ultimaFuga = 0;

      function fugir(evento) {
        if (evento) evento.preventDefault();
        // um toque dispara vários eventos: conta só uma fuga por vez
        if (Date.now() - ultimaFuga < 250) return;
        ultimaFuga = Date.now();

        // Na primeira fuga, o botão passa a flutuar pela tela
        if (!nao.classList.contains("fugindo")) {
          const r = nao.getBoundingClientRect();
          document.body.appendChild(nao);
          nao.classList.add("fugindo");
          nao.style.left = r.left + "px";
          nao.style.top = r.top + "px";
          nao.offsetWidth; // aplica a posição inicial antes de animar
        }

        // Troca a frase a cada fuga (quando acabam, recomeça)
        document.getElementById("frase").textContent =
          frases[fugas % frases.length];
        fugas++;

        // O "Sim" cresce um pouco a cada fuga, até no máximo 1,6x
        const escala = Math.min(1 + fugas * 0.08, 1.6);
        sim.style.setProperty("--escala", escala);

        const margem = 10;
        const maxX = window.innerWidth - nao.offsetWidth - margem;
        const maxY = window.innerHeight - nao.offsetHeight - margem;
        // Área que o "Sim" vai ocupar depois de crescer
        const caixa = sim.getBoundingClientRect();
        const cx = caixa.left + caixa.width / 2,
          cy = caixa.top + caixa.height / 2;
        const meiaL = (sim.offsetWidth * escala) / 2,
          meiaA = (sim.offsetHeight * escala) / 2;
        const s = {
          left: cx - meiaL,
          right: cx + meiaL,
          top: cy - meiaA,
          bottom: cy + meiaA,
        };
        const atual = nao.getBoundingClientRect();
        let x,
          y,
          tentativas = 0,
          ruim;

        // Sorteia um lugar longe do dedo/mouse e que não cubra o "Sim"
        do {
          x = sortear(margem, maxX);
          y = sortear(margem, maxY);
          const cobreSim =
            x < s.right + 10 &&
            x + nao.offsetWidth > s.left - 10 &&
            y < s.bottom + 10 &&
            y + nao.offsetHeight > s.top - 10;
          const muitoPerto = Math.hypot(x - atual.left, y - atual.top) < 120;
          ruim = cobreSim || muitoPerto;
        } while (ruim && ++tentativas < 100);

        nao.style.left = x + "px";
        nao.style.top = y + "px";
      }

      nao.addEventListener("pointerenter", fugir); // mouse chegando perto
      nao.addEventListener("pointerdown", fugir); // toque no celular
      nao.addEventListener("click", fugir); // garantia extra

      sim.addEventListener("click", () => {
        document.getElementById("pergunta").classList.add("escondido");
        nao.classList.add("escondido");
        document.getElementById("resposta").classList.remove("escondido");

        // Chuva de confete
        for (let i = 0; i < 90; i++) {
          const c = criar(
            "confete",
            escolher(["🎉", "💖", "💘", "✨", "🌹"]),
            sortear(2.5, 5),
            sortear(0, 2),
          );
          c.addEventListener("animationend", () => c.remove());
        }
      });
