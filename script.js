const treinosBase = [
  {
    dia: "Segunda",
    titulo: "Peito e tríceps",
    grupo: "Peito, tríceps e ombros",
    categoria: "forca",
    img: "./assets/img/peito.jpg",
    video: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Bench_press_-_exercise_demonstration_video.webm",
    videoTipo: "video/webm",
    credito: "Video: FitnessScape / Wikimedia Commons / CC BY 3.0",
    tempo: "55 min",
    kcal: 420,
    nivel: "Intermediário",
    foco: "Hipertrofia superior",
    desc: "Supino reto, crucifixo, flexão e tríceps na corda com foco em força, postura e contração controlada.",
    execucao: [
      "Aqueça ombros e cotovelos antes da primeira série.",
      "Desça a carga com controle e suba sem perder a linha do movimento.",
      "Mantenha escápulas firmes no supino e evite tirar o quadril do banco."
    ],
    dicas: [
      "Use carga que permita completar as repetições com técnica limpa.",
      "Priorize amplitude antes de aumentar peso.",
      "Finalize com tríceps na corda em movimento completo."
    ]
  },
  {
    dia: "Terça",
    titulo: "Costas e bíceps",
    grupo: "Dorsal, bíceps e antebraço",
    categoria: "forca",
    img: "./assets/img/costas.jpg",
    video: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Bent-over_row_-_exercise_demonstration_video.webm",
    videoTipo: "video/webm",
    credito: "Video: FitnessScape / Wikimedia Commons / CC BY 3.0",
    tempo: "50 min",
    kcal: 390,
    nivel: "Intermediário",
    foco: "Densidade de costas",
    desc: "Puxada frontal, remada curvada, serrote e rosca direta para construir costas largas e braços fortes.",
    execucao: [
      "Comece puxando com as costas, não apenas com os braços.",
      "Na remada, mantenha tronco firme e coluna neutra.",
      "Controle a descida da rosca para aumentar o tempo sob tensão."
    ],
    dicas: [
      "Evite balançar o corpo para roubar repetição.",
      "Pense em levar os cotovelos para trás nas remadas.",
      "Faça pausa curta no pico de contração."
    ]
  },
  {
    dia: "Quarta",
    titulo: "Pernas e glúteos",
    grupo: "Quadríceps, posterior e glúteos",
    categoria: "forca",
    img: "./assets/img/pernas.jpg",
    video: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Squat_-_exercise_demonstration_video.webm",
    videoTipo: "video/webm",
    credito: "Video: FitnessScape / Wikimedia Commons / CC BY 3.0",
    tempo: "60 min",
    kcal: 480,
    nivel: "Avançado",
    foco: "Base e potência",
    desc: "Agachamento, leg press, avanço e mesa flexora em um treino pesado para pernas e glúteos.",
    execucao: [
      "Aqueça joelhos, quadril e tornozelos antes das cargas principais.",
      "No agachamento, mantenha o peito aberto e joelhos alinhados.",
      "No leg press, não trave totalmente os joelhos no topo."
    ],
    dicas: [
      "Use progressão de carga semanal, mas sem perder amplitude.",
      "Controle a fase de descida em todos os exercícios.",
      "Descanse mais nas séries pesadas."
    ]
  },
  {
    dia: "Quinta",
    titulo: "Cardio HIIT",
    grupo: "Condicionamento completo",
    categoria: "cardio",
    img: "./assets/img/cardio.jpg",
    video: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Jumping_jacks_and_burpees.webm",
    videoTipo: "video/webm",
    credito: "Video: Taco Fleur / Wikimedia Commons / CC BY-SA 4.0",
    tempo: "30 min",
    kcal: 360,
    nivel: "Todos",
    foco: "Queima calórica",
    desc: "Corrida intervalada, bike, polichinelo e burpee para elevar o gasto calórico e melhorar o fôlego.",
    execucao: [
      "Alterne blocos intensos com recuperação curta.",
      "Mantenha respiração forte, mas sem perder a postura.",
      "Reduza impacto se sentir desconforto nos joelhos."
    ],
    dicas: [
      "Não comece no máximo; cresça a intensidade ao longo do treino.",
      "Use tênis adequado para exercícios de impacto.",
      "Finalize com caminhada leve para desacelerar."
    ]
  },
  {
    dia: "Sexta",
    titulo: "Ombros e abdômen",
    grupo: "Deltoides, trapézio e core",
    categoria: "forca",
    img: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Girl_doing_dumbbell_shoulder_press_02.jpg",
    video: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Shoulder_press_-_exercise_demonstration_video.webm",
    videoTipo: "video/webm",
    credito: "Video: FitnessScape / Wikimedia Commons / CC BY 3.0",
    tempo: "45 min",
    kcal: 310,
    nivel: "Intermediário",
    foco: "Postura e definição",
    desc: "Desenvolvimento, elevação lateral, prancha e abdominal infra para ombros mais fortes e core estável.",
    execucao: [
      "No desenvolvimento, mantenha punhos alinhados e abdômen firme.",
      "Na elevação lateral, suba até a linha dos ombros sem impulso.",
      "Na prancha, mantenha quadril alinhado com tronco."
    ],
    dicas: [
      "Use cargas moderadas para proteger os ombros.",
      "Faça repetições lentas nas elevações.",
      "Respire de forma constante nos exercícios de abdômen."
    ]
  }
];

let treinosAtuais = [...treinosBase];
let filtroAtual = "todos";

const $ = (id) => document.getElementById(id);
let toastTimer;

function showNotice(message, type = "info") {
  const toast = $("toast");
  toast.textContent = message;
  toast.className = `toast show ${type}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.className = "toast";
  }, 3600);
}

function showScreen(section) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active-screen"));
  $("perfil").classList.remove("profile-focus");
  const target = $(section);
  if (target && target.classList.contains("screen")) target.classList.add("active-screen");

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.section === section);
  });

  const titles = {
    dashboard: "Dashboard",
    treinos: "Treinos",
    evolucao: "Evolução",
    metas: "Metas",
    perfil: "Perfil"
  };

  $("pageTitle").textContent = titles[section] || "Dashboard";

  if (section === "perfil") {
    $("dashboard").classList.add("active-screen");
    $("perfil").classList.add("profile-focus");
    $("perfil").scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

function camposFichaPreenchidos() {
  const nome = $("nome").value.trim();
  const idade = parseNumero($("idade").value);
  const peso = parseNumero($("peso").value);
  const altura = parseNumero($("altura").value);
  return Boolean(nome && idade && peso && altura);
}

function parseNumero(valor) {
  return Number(String(valor).replace(",", ".").trim());
}

function focarPrimeiroCampoVazio() {
  const campos = [$("nome"), $("idade"), $("peso"), $("altura")];
  const campoVazio = campos.find((campo) => !campo.value.trim());
  if (campoVazio) campoVazio.focus();
}

function irParaFormulario() {
  showScreen("perfil");
  setTimeout(focarPrimeiroCampoVazio, 350);
}

function atualizarFichaRapido() {
  if (camposFichaPreenchidos()) {
    gerarFicha({ silent: true });
    $("resultadoTitulo").scrollIntoView({ behavior: "smooth", block: "center" });
    showNotice("Ficha atualizada com sucesso.", "success");
    return;
  }

  irParaFormulario();
  showNotice("Preencha nome, idade, peso e altura para atualizar a ficha.", "warning");
}

function classificarIMC(imc) {
  if (imc < 18.5) return "Abaixo do peso";
  if (imc < 25) return "Peso normal";
  if (imc < 30) return "Sobrepeso";
  return "Obesidade";
}

function textoObjetivo(objetivo, peso) {
  const calorias = Math.round(peso * 32);
  const textos = {
    emagrecer: {
      plano: "Déficit calórico controlado",
      texto: `Para emagrecer, mantenha alimentação com aproximadamente ${calorias - 400} kcal por dia, priorize proteína e faça cardio 3 vezes na semana.`,
      rec: ["Cardio HIIT 3 vezes por semana", "Musculação de segunda a sexta", "Evitar ultraprocessados"]
    },
    definir: {
      plano: "Definição muscular",
      texto: `Para definir, mantenha treino intenso, proteína alta e calorias próximas de ${calorias - 200} kcal por dia.`,
      rec: ["Treino com carga", "Abdômen 3 vezes na semana", "Sono de 7 a 8 horas"]
    },
    ganhar: {
      plano: "Ganho de massa",
      texto: `Para ganhar massa, use superávit calórico leve: aproximadamente ${calorias + 300} kcal por dia e aumente cargas aos poucos.`,
      rec: ["Progressão de carga", "Refeições completas", "Descanso muscular"]
    },
    resistencia: {
      plano: "Resistência física",
      texto: `Para resistência, combine musculação moderada com treinos cardiovasculares e mantenha cerca de ${calorias} kcal por dia.`,
      rec: ["Circuitos funcionais", "Cardio progressivo", "Mobilidade semanal"]
    }
  };

  return textos[objetivo];
}

function gerarFicha(options = {}) {
  const nome = $("nome").value.trim();
  const idade = parseNumero($("idade").value);
  const peso = parseNumero($("peso").value);
  const altura = parseNumero($("altura").value);
  const objetivo = $("objetivo").value;
  const nivel = $("nivel").value;

  if (!nome || !idade || !peso || !altura) {
    irParaFormulario();
    showNotice("Preencha nome, idade, peso e altura para gerar sua ficha.", "warning");
    return;
  }

  const imc = peso / (altura * altura);
  const agua = peso * 0.035;
  const proteina = peso * 2;
  const calorias = Math.round(peso * 32);
  const plano = textoObjetivo(objetivo, peso);

  const ficha = { nome, idade, peso, altura, objetivo, nivel, imc, agua, proteina, calorias, data: new Date().toLocaleDateString("pt-BR") };
  localStorage.setItem("acafFicha", JSON.stringify(ficha));

  $("planoSidebar").textContent = plano.plano;
  $("mPeso").textContent = `${peso.toFixed(1)} kg`;
  $("mPesoMsg").textContent = `${idade} anos · ${nivel}`;
  $("mImc").textContent = imc.toFixed(1);
  $("mImcMsg").textContent = classificarIMC(imc);
  $("mAgua").textContent = `${agua.toFixed(2)} L`;
  $("mProteina").textContent = `${Math.round(proteina)} g`;
  $("mCalorias").textContent = `${calorias} kcal`;
  $("heroCalorias").textContent = calorias;
  $("heroNivel").textContent = nivel;
  $("resultadoTitulo").textContent = `${nome}, sua ficha ACAF foi criada com sucesso.`;
  $("resultadoTexto").textContent = plano.texto;

  $("recomendacoes").innerHTML = plano.rec
    .map((item) => `<div class="rec"><strong>✓</strong><p>${item}</p></div>`)
    .join("");

  $("melhorias").innerHTML = `
    <li>Organização de treino de segunda a sexta.</li>
    <li>Meta de água e proteína calculada automaticamente.</li>
    <li>Plano ajustado para o objetivo: ${objetivo}.</li>
  `;

  $("pontosMelhorar").innerHTML = `
    <li>Registrar peso toda semana para acompanhar evolução.</li>
    <li>Manter consistência mínima de 5 treinos semanais.</li>
    <li>Aumentar carga aos poucos, sem perder a execução correta.</li>
  `;

  renderTreinos(objetivo);
  renderGrafico();
  showScreen("dashboard");
  if (!options.silent) showNotice("Ficha gerada com sucesso.", "success");
}

function renderTreinos(objetivo = "emagrecer") {
  let treinos = treinosBase.map((treino) => ({ ...treino }));

  if (objetivo === "emagrecer") {
    treinos[3].desc = "Corrida intervalada, bike, polichinelo e burpee. Treino forte para secar gordura com intensidade segura.";
  }

  if (objetivo === "ganhar") {
    treinos[0].desc = "Supino reto, inclinado e tríceps para estímulo de hipertrofia e ganho muscular.";
    treinos[2].desc = "Agachamento, leg press e stiff com foco em hipertrofia de pernas.";
  }

  if (objetivo === "resistencia") {
    treinos[3].tempo = "35 min";
    treinos[4].desc = "Ombros, core e exercícios em circuito para melhorar resistência física.";
  }

  treinosAtuais = treinos.filter((treino) => filtroAtual === "todos" || treino.categoria === filtroAtual);

  $("listaTreinos").innerHTML = treinosAtuais.map((t, index) => `
    <article class="workout">
      <div class="media" onmouseenter="previewVideo(this)" onmouseleave="pararPreview(this)">
        <img src="${t.img}" alt="Treino ${t.titulo}" onerror="mediaFallback(this, 'Imagem do treino ${t.titulo}')" />
        <video class="preview-video" muted loop playsinline preload="metadata" poster="${t.img}" onerror="videoPreviewErro(this)">
          <source src="${t.video}" type="${t.videoTipo || "video/mp4"}" />
        </video>
        <span class="media-badge">Vídeo real</span>
      </div>

      <div class="workout-content">
        <span class="workout-day">${t.dia}</span>
        <h4>${t.titulo}</h4>
        <p>${t.desc}</p>
        <div class="muscle-line">${t.grupo}</div>
        <div class="tags">
          <span>${t.tempo}</span>
          <span>${t.kcal} kcal</span>
          <span>${t.nivel}</span>
          <span>${t.foco}</span>
        </div>
      </div>

      <button class="watch" onclick="abrirVideo(${index})"><span>▶</span> Assistir execução</button>
    </article>
  `).join("");
}

function previewVideo(box) {
  const video = box.querySelector("video");
  if (!video) return;
  video.style.opacity = "1";
  video.play().catch(() => {});
}

function pararPreview(box) {
  const video = box.querySelector("video");
  if (!video) return;
  video.pause();
  video.currentTime = 0;
  video.style.opacity = "0";
}

function mediaFallback(img, texto) {
  const box = document.createElement("div");
  box.className = "fallback";
  box.textContent = `${texto} não encontrada. Coloque o arquivo certo dentro de assets/img.`;
  img.replaceWith(box);
}

function videoPreviewErro(video) {
  video.style.display = "none";
}

function listaHtml(itens) {
  return itens.map((item) => `<li>${item}</li>`).join("");
}

function abrirVideo(index) {
  const treino = treinosAtuais[index];
  if (!treino) return;

  $("modalTitulo").textContent = `${treino.dia} - ${treino.titulo}`;
  $("modalGrupo").textContent = treino.grupo;
  $("modalNivel").textContent = treino.nivel;
  $("modalDescricao").textContent = treino.desc;
  $("modalCredito").textContent = treino.credito || "";
  $("modalExecucao").innerHTML = listaHtml(treino.execucao);
  $("modalDicas").innerHTML = listaHtml(treino.dicas);
  $("videoPlayer").poster = treino.img;
  $("videoPlayer").innerHTML = `<source src="${treino.video}" type="${treino.videoTipo || "video/mp4"}" />`;
  $("videoPlayer").load();
  $("videoPlayer").loop = true;
  $("videoPlayer").muted = true;
  $("modalVideo").classList.add("show");
  $("modalVideo").setAttribute("aria-hidden", "false");
  $("videoPlayer").play().catch(() => {
    showNotice("Clique no play do vídeo para assistir à execução.", "info");
  });
}

function fecharVideo() {
  $("videoPlayer").pause();
  $("videoPlayer").innerHTML = "";
  $("videoPlayer").load();
  $("modalVideo").classList.remove("show");
  $("modalVideo").setAttribute("aria-hidden", "true");
}

function renderGrafico() {
  const dias = ["Seg", "Ter", "Qua", "Qui", "Sex"];
  const valores = [55, 70, 82, 60, 76];
  $("grafico").innerHTML = dias
    .map((dia, i) => `<div class="bar" style="height:${valores[i]}%"><span>${dia}</span></div>`)
    .join("");
}

function carregarFicha() {
  const saved = localStorage.getItem("acafFicha");
  renderTreinos();
  renderGrafico();

  if (!saved) return;

  const f = JSON.parse(saved);
  $("nome").value = f.nome || "";
  $("idade").value = f.idade || "";
  $("peso").value = f.peso || "";
  $("altura").value = f.altura || "";
  $("objetivo").value = f.objetivo || "emagrecer";
  $("nivel").value = f.nivel || "iniciante";
  gerarFicha({ silent: true });
}

document.querySelectorAll("[data-section]").forEach((btn) => {
  btn.addEventListener("click", () => showScreen(btn.dataset.section));
});

document.querySelectorAll("[data-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    filtroAtual = btn.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach((item) => item.classList.toggle("active", item === btn));
    renderTreinos($("objetivo").value);
  });
});

$("btnGerar").addEventListener("click", gerarFicha);
$("btnAtualizarFicha").addEventListener("click", atualizarFichaRapido);
$("btnMontarFicha").addEventListener("click", irParaFormulario);
$("btnLimpar").addEventListener("click", () => {
  localStorage.removeItem("acafFicha");
  location.reload();
});
$("btnSemana").addEventListener("click", () => showNotice("Plano semanal: segunda a sexta com vídeos e foco por grupo muscular.", "info"));
$("fecharModal").addEventListener("click", fecharVideo);
$("modalVideo").addEventListener("click", (e) => {
  if (e.target.id === "modalVideo") fecharVideo();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") fecharVideo();
});

carregarFicha();
