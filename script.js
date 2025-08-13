const faces = ["", "⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
const dado1 = document.getElementById("dado1");
const dado2 = document.getElementById("dado2");
const btn = document.getElementById("btn-rolar");
const saida = document.getElementById("resultado");

function numeroAleatorio(){
  return Math.floor(Math.random() * 6) + 1;
}

function rolarUmDado(el){
  el.classList.add("rolando");
  const shaker = setInterval(()=>{
    el.textContent = faces[numeroAleatorio()];
  }, 50); // mais rápido pra animação

  return new Promise(resolve=>{
    setTimeout(()=>{
      clearInterval(shaker);
      const resultado = numeroAleatorio();
      el.textContent = faces[resultado];
      el.classList.remove("rolando");
      resolve(resultado);
    }, 1000); // duração da rolagem
  });
}

async function rolar(){
  btn.disabled = true;
  saida.textContent = "Rolando…";
  const [r1, r2] = await Promise.all([rolarUmDado(dado1), rolarUmDado(dado2)]);
  const soma = r1 + r2;
  saida.textContent = `Resultado: ${r1} + ${r2} = ${soma}`;
  btn.disabled = false;
}

btn.addEventListener("click", rolar);
btn.addEventListener("keyup", (e)=>{
  if(e.key === "Enter" || e.code === "Space") rolar();
});
