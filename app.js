let models = JSON.parse(
    localStorage.getItem("jarvisModels") || "[]"
);


/* =========================
   PAGE NAVIGATION
========================= */

function showPage(page) {

    document.querySelectorAll(".page").forEach(section => {
        section.classList.remove("active");
    });

    document.getElementById(page).classList.add("active");

    if (page === "models") {
        renderModelLibrary();
    }
}


/* =========================
   MODEL LIBRARY
========================= */

function renderModelLibrary() {

    const grid = document.getElementById("modelGrid");

    grid.innerHTML = "";

    /*
       Default Earth model
       only added the first time
    */

    if (models.length === 0) {

        models.push({
            name: "Earth1.0",
            description: "Demo Earth model",
            type: "planet",
            demo: true
        });

        saveModels();
    }


    models.forEach((model, index) => {

        const card = document.createElement("div");

        card.className = "model-card";

        card.innerHTML = `
            <div class="model-preview">
                ${model.type === "planet" ? "🌍" : "◇"}
            </div>

            <div>
                <div class="model-name">
                    ${model.name}
                </div>

                <div class="model-type">
                    ${model.description || "3D MODEL"}
                </div>
            </div>
        `;

        card.onclick = () => openModel(index);

        grid.appendChild(card);
    });


    /* CREATE CARD */

    const createCard = document.createElement("div");

    createCard.className = "model-card";

    createCard.innerHTML = `
        <div class="model-preview">＋</div>

        <div>
            <div class="model-name">
                CREATE MODEL
            </div>

            <div class="model-type">
                NEW 3D ASSET
            </div>
        </div>
    `;

    createCard.onclick = () => showPage("create");

    grid.appendChild(createCard);
}


/* =========================
   CREATE MODEL
========================= */

function createModel() {

    const name =
        document.getElementById("modelName").value.trim();

    const description =
        document.getElementById("modelDescription").value.trim();


    if (!name) {

        alert("Enter a model name.");

        return;
    }


    models.push({

        name: name,

        description:
            description || "Custom 3D model",

        type: "custom",

        demo: false

    });


    saveModels();

    document.getElementById("modelName").value = "";
    document.getElementById("modelDescription").value = "";

    showPage("models");
}


/* =========================
   SAVE
========================= */

function saveModels() {

    localStorage.setItem(
        "jarvisModels",
        JSON.stringify(models)
    );
}


/* =========================
   OPEN MODEL
========================= */

function openModel(index) {

    const model = models[index];

    document.getElementById("viewerTitle").textContent =
        model.name;

    document.getElementById("viewerDescription").textContent =
        model.description;

    showPage("viewer");

    if (model.type === "planet") {

        setTimeout(() => {

            createEarth();

        }, 50);

    } else {

        document.getElementById("threeContainer").innerHTML = `
            <div style="
                display:flex;
                height:100%;
                align-items:center;
                justify-content:center;
                opacity:.5;
            ">
                MODEL ASSET NOT GENERATED YET
            </div>
        `;
    }
}


/* =========================
   THREE.JS EARTH DEMO
========================= */

let renderer;
let scene;
let camera;
let earth;
let animationID;


function createEarth() {

    const container =
        document.getElementById("threeContainer");

    container.innerHTML = "";

    cancelAnimationFrame(animationID);


    scene = new THREE.Scene();


    camera = new THREE.PerspectiveCamera(
        45,
        container.clientWidth / container.clientHeight,
        0.1,
        100
    );

    camera.position.z = 3;


    renderer = new THREE.WebGLRenderer({
        antialias: true
    });

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 1.5)
    );

    renderer.setSize(
        container.clientWidth,
        container.clientHeight
    );

    container.appendChild(renderer.domElement);


    /* EARTH */

    const geometry =
        new THREE.SphereGeometry(1, 48, 48);


    const material =
        new THREE.MeshStandardMaterial({
            color: 0x2277cc,
            roughness: 0.7
        });


    earth =
        new THREE.Mesh(
            geometry,
            material
        );


    scene.add(earth);


    /* LIGHT */

    const light =
        new THREE.DirectionalLight(
            0xffffff,
            2
        );

    light.position.set(3, 2, 4);

    scene.add(light);


    const ambient =
        new THREE.AmbientLight(
            0xffffff,
            0.4
        );

    scene.add(ambient);


    animateEarth();
}


function animateEarth() {

    animationID =
        requestAnimationFrame(
            animateEarth
        );


    if (earth) {

        earth.rotation.y += 0.003;

    }


    renderer.render(
        scene,
        camera
    );
}


/* =========================
   START
========================= */

showPage("home");

document.getElementById("mainMessage").textContent =
    "How may I assist?";

document.getElementById("subMessage").textContent =
    "Awaiting command.";
