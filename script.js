
// LÚMINA CORE — Interactive experience

document.addEventListener("DOMContentLoaded", () => {
  const core = document.querySelector(".core");
  const enterButton = document.querySelector(".enter-button");
  const discoverSection = document.querySelector("#discover");

  // El núcleo responde al movimiento del usuario
  if (core) {
    core.addEventListener("pointermove", (event) => {
      const rect = core.getBoundingClientRect();

      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;

      core.style.background = `
        radial-gradient(
          circle at ${x * 100}% ${y * 100}%,
          #ffffff,
          #b8a0ff 17%,
          #7550df 42%,
          #202b7e 72%,
          #080c27 100%
        )
      `;
    });

    core.addEventListener("pointerleave", () => {
      core.style.background = "";
    });
  }

  // Entrada suave a la sección de descubrimiento
  if (enterButton && discoverSection) {
    enterButton.addEventListener("click", (event) => {
      event.preventDefault();

      discoverSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  }

  // Aparición progresiva de la tarjeta
  const card = document.querySelector(".experience-card");

  if (card && "IntersectionObserver" in window) {
    card.style.opacity = "0";
    card.style.transform = "translateY(25px)";
    card.style.transition = "opacity 0.8s ease, transform 0.8s ease";

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          card.style.opacity = "1";
          card.style.transform = "translateY(0)";
          observer.unobserve(card);
        }
      });
    }, { threshold: 0.2 });

    observer.observe(card);
  }

  console.log("Lúmina Core: universo inicializado.");
});
// THE UNKNOWN - PANEL

const openUnknownButton = document.getElementById("openUnknownButton");
const unknownPanel = document.getElementById("unknownPanel");

if (openUnknownButton && unknownPanel) {
  openUnknownButton.addEventListener("click", () => {
    unknownPanel.hidden = false;

    unknownPanel.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  });
}
// LÚMINA CORE - SUPABASE CONNECTION

const SUPABASE_URL = "https://xjmxcmqyujqvlwlhyzti.supabase.co/rest/v1/";
const SUPABASE_KEY = "sb_publishable_auqVmgbdEG6_HqVMW9rJPw_yKooS1Kb";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);
// LÚMINA CORE - ANONYMOUS AUTH

async function initializePlayerSession() {
  try {
    const { data: sessionData } = await supabaseClient.auth.getSession();

    if (sessionData.session) {
      console.log("Lúmina Core: sesión existente.");
      return;
    }

    const { data, error } = await supabaseClient.auth.signInAnonymously();

    if (error) throw error;

    console.log("Lúmina Core: jugador conectado.");

  } catch (error) {
    console.error("Error de autenticación:", error.message);
  }
}

// LÚMINA CORE - CONNECTION STATUS

initializePlayerSession().then(async () => {
  const roomMessage = document.getElementById("roomMessage");

  if (!roomMessage) return;

  const { data, error } = await supabaseClient.auth.getSession();

  if (error || !data.session) {
    roomMessage.textContent = "No se pudo conectar con Lúmina Core.";
    return;
  }

  roomMessage.textContent = "Conexión establecida. Universo listo.";
});
