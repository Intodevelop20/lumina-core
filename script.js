
// LÚMINA CORE — Interactive experience

document.addEventListener("DOMContentLoaded", () => {
  const core = document.querySelector(".core");
  const enterButton = document.querySelector(".enter-button");
  const discoverSection = document.querySelector("#explore");

  // El núcleo responde al movimiento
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

  // Entrada a exploración
  if (enterButton && discoverSection) {
    enterButton.addEventListener("click", (event) => {
      event.preventDefault();
      discoverSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  }

  // Animación de tarjeta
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

// THE UNKNOWN — PANEL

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

// SUPABASE — CONFIGURACIÓN

const SUPABASE_URL = "https://xjmxcmqyujqvlwlhyzti.supabase.co";
const SUPABASE_KEY = "sb_publishable_auqVmgbdEG6_HqVMW9rJPw_yKooS1Kb";

const roomMessage = document.getElementById("roomMessage");
const createRoomButton = document.getElementById("createRoomButton");
const playerNameCreate = document.getElementById("playerNameCreate");

let supabaseClient = null;

// Comprobar biblioteca y credenciales
if (!window.supabase) {
  if (roomMessage) {
    roomMessage.textContent = "Error: no cargó la biblioteca de Supabase.";
  }
} else if (
  !SUPABASE_URL.startsWith("https://") ||
  !SUPABASE_URL.endsWith(".supabase.co") ||
  !SUPABASE_KEY
) {
  if (roomMessage) {
    roomMessage.textContent = "Error: revisa la configuración de Supabase.";
  }
} else {
  supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
  );
}

// AUTENTICACIÓN ANÓNIMA

async function initializePlayerSession() {
  try {
    if (!supabaseClient) {
      throw new Error("Supabase no está configurado.");
    }

    roomMessage.textContent = "Conectando con Lúmina Core...";

    const { data: sessionData, error: sessionError } =
      await supabaseClient.auth.getSession();

    if (sessionError) throw sessionError;

    if (sessionData.session) {
      roomMessage.textContent = "Conexión establecida. Universo listo.";
      return true;
    }

    const { data, error } =
      await supabaseClient.auth.signInAnonymously();

    if (error) throw error;

    if (!data.session) {
      throw new Error("No se pudo crear la sesión.");
    }

    roomMessage.textContent = "Conexión establecida. Universo listo.";
    console.log("Lúmina Core: jugador conectado.");

    return true;

  } catch (error) {
    console.error("Error de autenticación:", error);

    roomMessage.textContent =
      "Error de conexión: " + error.message;

    return false;
  }
}

const sessionReady = initializePlayerSession();

// CREAR SALA

if (createRoomButton) {
  createRoomButton.addEventListener("click", async () => {
    const playerName = playerNameCreate.value.trim();

    if (playerName.length < 2 || playerName.length > 20) {
      roomMessage.textContent =
        "Escribe un nombre de entre 2 y 20 caracteres.";
      return;
    }

    createRoomButton.disabled = true;
    roomMessage.textContent = "Creando tu sala...";

    try {
      const authenticated = await sessionReady;

      if (!authenticated) {
        throw new Error("No se pudo establecer tu sesión.");
      }

      const { data, error } = await supabaseClient.rpc(
        "create_room",
        {
          p_player_name: playerName
        }
      );

      if (error) throw error;

      if (!data || !data.length) {
        throw new Error("Supabase no devolvió los datos de la sala.");
      }

      const room = data[0];

      roomMessage.textContent =
        "¡Sala creada! Tu código de invitación es: " +
        room.room_code;

      console.log("Sala creada:", room.room_id, room.room_code);

    } catch (error) {
      console.error("Error al crear la sala:", error);

      roomMessage.textContent =
        "No se pudo crear la sala: " + error.message;

    } finally {
      createRoomButton.disabled = false;
    }
  });
}

// UNIRSE A UNA SALA

const joinRoomButton = document.getElementById("joinRoomButton");
const playerNameJoin = document.getElementById("playerNameJoin");
const roomCodeInput = document.getElementById("roomCodeInput");

if (joinRoomButton) {
  joinRoomButton.addEventListener("click", async () => {
    const playerName = playerNameJoin.value.trim();
    const roomCode = roomCodeInput.value.trim().toUpperCase();

    if (playerName.length < 2 || playerName.length > 20) {
      roomMessage.textContent =
        "Escribe un nombre de entre 2 y 20 caracteres.";
      return;
    }

    if (!/^[A-Z0-9]{6}$/.test(roomCode)) {
      roomMessage.textContent =
        "El código debe tener 6 caracteres.";
      return;
    }

    joinRoomButton.disabled = true;
    roomMessage.textContent = "Buscando sala...";

    try {
      const authenticated = await sessionReady;

      if (!authenticated) {
        throw new Error("No se pudo establecer tu sesión.");
      }

      const { data, error } = await supabaseClient.rpc(
        "join_room",
        {
          p_room_code: roomCode,
          p_player_name: playerName
        }
      );

      if (error) throw error;

      roomMessage.textContent =
        "¡Te has unido a la sala " + roomCode + "!";

      console.log("Jugador unido:", data);

    } catch (error) {
      console.error("Error al unirse:", error);

      roomMessage.textContent =
        "No se pudo entrar: " + error.message;

    } finally {
      joinRoomButton.disabled = false;
    }
  });
}

