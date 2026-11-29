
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


 // LOBBY — SISTEMA DE SALA

const lobbyPanel = document.getElementById("lobbyPanel");
const roomCodeDisplay = document.getElementById("roomCodeDisplay");
const playerCount = document.getElementById("playerCount");
const playerList = document.getElementById("playerList");
const startGameButton = document.getElementById("startGameButton");
const lobbyStatus = document.getElementById("lobbyStatus");

let currentRoomId = null;
let currentRoomCode = null;
let lobbyChannel = null;


 // CORE HUB — MOTOR 3D

let hubScene3D = null;
let hubCamera = null;
let hubRenderer = null;
let hubAnimationId = null;
let hubPortal = null;

function initializeHub() {
  const container = document.getElementById("hubScene");
  const coreHub = document.getElementById("coreHub");

  if (!container || !coreHub || !window.THREE) {
    console.error("No se pudo iniciar el universo 3D.");
    return;
  }

  if (hubRenderer) return;

  coreHub.hidden = false;

  const THREE = window.THREE;

  hubScene3D = new THREE.Scene();
  hubScene3D.background = new THREE.Color(0x050713);
  hubScene3D.fog = new THREE.Fog(0x050713, 12, 35);

  hubCamera = new THREE.PerspectiveCamera(
    65,
    coreHub.clientWidth / coreHub.clientHeight,
    0.1,
    100
  );

  hubCamera.position.set(0, 5, 12);
  hubCamera.lookAt(0, 2, 0);

  hubRenderer = new THREE.WebGLRenderer({
    antialias: false,
    alpha: false
  });

  hubRenderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 1.5)
  );

  hubRenderer.setSize(
    coreHub.clientWidth,
    coreHub.clientHeight
  );

  container.appendChild(hubRenderer.domElement);

  // ILUMINACIÓN

  const ambientLight = new THREE.AmbientLight(
    0x8999ff,
    2
  );

  hubScene3D.add(ambientLight);

  const portalLight = new THREE.PointLight(
    0x7c45ff,
    30,
    18
  );

  portalLight.position.set(0, 3, 0);
  hubScene3D.add(portalLight);

  // PLATAFORMA CENTRAL

  const platformGeometry = new THREE.CylinderGeometry(
    5,
    5.5,
    0.5,
    64
  );

  const platformMaterial = new THREE.MeshStandardMaterial({
    color: 0x171b3d,
    metalness: 0.8,
    roughness: 0.35
  });

  const platform = new THREE.Mesh(
    platformGeometry,
    platformMaterial
  );

  platform.position.y = 0;
  hubScene3D.add(platform);

  // ANILLO LUMINOSO DE LA PLATAFORMA

  const floorRing = new THREE.Mesh(
    new THREE.TorusGeometry(4.7, 0.045, 8, 80),
    new THREE.MeshBasicMaterial({
      color: 0x45b8ff
    })
  );

  floorRing.rotation.x = Math.PI / 2;
  floorRing.position.y = 0.28;
  hubScene3D.add(floorRing);

  // PORTAL CENTRAL

  hubPortal = new THREE.Group();
  hubPortal.position.set(0, 2.8, 0);

  const portalRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.65, 0.12, 16, 80),
    new THREE.MeshStandardMaterial({
      color: 0x9b65ff,
      emissive: 0x632cff,
      emissiveIntensity: 3,
      metalness: 0.5,
      roughness: 0.2
    })
  );

  hubPortal.add(portalRing);

  const innerRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.35, 0.035, 8, 80),
    new THREE.MeshBasicMaterial({
      color: 0x45b8ff
    })
  );

  hubPortal.add(innerRing);

  const portalCore = new THREE.Mesh(
    new THREE.CircleGeometry(1.4, 64),
    new THREE.MeshBasicMaterial({
      color: 0x25105c,
      transparent: true,
      opacity: 0.7,
      side: THREE.DoubleSide
    })
  );

  hubPortal.add(portalCore);
  hubScene3D.add(hubPortal);

  // ESTRELLAS

  const starGeometry = new THREE.BufferGeometry();
  const starPositions = [];

  for (let i = 0; i < 700; i++) {
    starPositions.push(
      (Math.random() - 0.5) * 70,
      Math.random() * 35,
      (Math.random() - 0.5) * 70
    );
  }

  starGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(starPositions, 3)
  );

  const stars = new THREE.Points(
    starGeometry,
    new THREE.PointsMaterial({
      color: 0xc3caff,
      size: 0.055
    })
  );

  hubScene3D.add(stars);

  // ANIMACIÓN

  function animateHub() {
    hubAnimationId = requestAnimationFrame(animateHub);

    hubPortal.rotation.y += 0.003;
    hubPortal.children[1].rotation.z += 0.008;
    stars.rotation.y += 0.00015;

    hubRenderer.render(hubScene3D, hubCamera);
  }

  animateHub();

  // ADAPTACIÓN A PANTALLAS

  window.addEventListener("resize", () => {
    if (!hubRenderer || !coreHub.clientWidth) return;

    hubCamera.aspect =
      coreHub.clientWidth / coreHub.clientHeight;

    hubCamera.updateProjectionMatrix();

    hubRenderer.setSize(
      coreHub.clientWidth,
      coreHub.clientHeight
    );

    hubRenderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 1.5)
    );
  });

  console.log("LÚMINA CORE: núcleo 3D inicializado.");
}


async function openLobby(roomId, roomCode) {
  currentRoomId = roomId;
  currentRoomCode = roomCode;

  if (lobbyPanel) {
    lobbyPanel.hidden = false;
  }

  if (roomCodeDisplay) {
    roomCodeDisplay.textContent = roomCode;
  }

  if (lobbyPanel) {
    lobbyPanel.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }

  await refreshLobby();

  if (lobbyChannel) {
    await supabaseClient.removeChannel(lobbyChannel);
  }

  lobbyChannel = supabaseClient
    .channel("lobby-" + roomId)
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "room_players",
        filter: "room_id=eq." + roomId
      },
      () => refreshLobby()
    )
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "rooms",
        filter: "id=eq." + roomId
      },
      () => refreshLobby()
    )
    .subscribe((status) => {
      if (status === "SUBSCRIBED") {
        if (lobbyStatus) {
          lobbyStatus.textContent =
            "Conectado. Esperando participantes...";
        }
      }
    });
}

async function refreshLobby() {
  if (!currentRoomId || !supabaseClient) return;

  try {
    const { data: room, error: roomError } =
      await supabaseClient
        .from("rooms")
        .select("id, code, host_id, status, max_players")
        .eq("id", currentRoomId)
        .single();

    if (roomError) throw roomError;

    const { data: players, error: playersError } =
      await supabaseClient
        .from("room_players")
        .select("user_id, player_name")
        .eq("room_id", currentRoomId)
        .order("joined_at", { ascending: true });

    if (playersError) throw playersError;

    const { data: userData, error: userError } =
      await supabaseClient.auth.getUser();

    if (userError) throw userError;

    const userId = userData.user.id;
    const isHost = room.host_id === userId;

    if (roomCodeDisplay) {
      roomCodeDisplay.textContent = room.code;
    }

    if (playerCount) {
      playerCount.textContent =
        players.length + " / " + room.max_players + " jugadores";
    }

    if (playerList) {
      playerList.replaceChildren();

      players.forEach((player) => {
        const item = document.createElement("div");

        item.style.cssText = `
          display:flex;
          align-items:center;
          justify-content:space-between;
          padding:14px;
          border:1px solid rgba(155,101,255,0.2);
          background:rgba(155,101,255,0.06);
          border-radius:12px;
          color:#f4f0ff;
        `;

        const name = document.createElement("span");
        name.textContent = player.player_name;

        item.appendChild(name);

        if (player.user_id === room.host_id) {
          const hostLabel = document.createElement("span");

          hostLabel.textContent = "ANFITRIÓN";
          hostLabel.style.cssText = `
            color:#45b8ff;
            font-size:0.75rem;
            letter-spacing:1px;
          `;

          item.appendChild(hostLabel);
        }

        playerList.appendChild(item);
      });
    }

    if (startGameButton) {
      startGameButton.hidden =
        !isHost || room.status !== "waiting";
    }

    if (lobbyStatus) {
      if (room.status === "playing") {
        lobbyStatus.textContent =
          "La experiencia ha comenzado.";
      } else if (room.status === "finished") {
        lobbyStatus.textContent =
          "Esta sala ha finalizado.";
      } else {
        lobbyStatus.textContent = isHost
          ? "Eres el anfitrión. Puedes iniciar cuando haya al menos 2 jugadores."
          : "Esperando a que el anfitrión inicie la experiencia...";
      }
    }
    
// TRANSICIÓN AL CORE HUB

if (room.status === "playing") {
  if (lobbyPanel) {
    lobbyPanel.hidden = true;
  }

  initializeHub();
}


  } catch (error) {
    console.error("Error actualizando lobby:", error);

    if (lobbyStatus) {
      lobbyStatus.textContent =
        "No se pudo actualizar la sala.";
    }
  }
}

// INICIAR EXPERIENCIA

if (startGameButton) {
  startGameButton.addEventListener("click", async () => {
    startGameButton.disabled = true;

    if (lobbyStatus) {
      lobbyStatus.textContent = "Iniciando experiencia...";
    }

    try {
      const { error } = await supabaseClient.rpc(
        "start_room",
        {
          p_room_id: currentRoomId
        }
      );

      if (error) throw error;

      await refreshLobby();

    } catch (error) {
      console.error("Error iniciando sala:", error);

      if (lobbyStatus) {
        lobbyStatus.textContent =
          "No se pudo iniciar: " + error.message;
      }

    } finally {
      startGameButton.disabled = false;
    }
  });
}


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
      await openLobby(room.room_id, room.room_code);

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
      await openLobby(data[0].room_id, roomCode);

    } catch (error) {
      console.error("Error al unirse:", error);

      roomMessage.textContent =
        "No se pudo entrar: " + error.message;

    } finally {
      joinRoomButton.disabled = false;
    }
  });
}

