// ===============================
// JARVIS NAVIGATION
// ===============================

function showPage(pageName) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    const target = document.getElementById(pageName);

    if (target) {
        target.classList.add("active");
    }

    if (pageName === "models") {
        renderModelLibrary();
    }
}


// ===============================
// MODEL STORAGE
// ===============================

let models = [];

try {
    models = JSON.parse(
        localStorage.getItem("jarvisModels") || "[]"
    );
} catch (error) {
    models = [];
}


// ===============================
// MODEL LIBRARY
// ===============================

function renderModelLibrary() {

    const grid = document.getElementById("modelGrid");

    if (!grid) return;

    grid.innerHTML = "";


    // CREATE MODEL CARD

    const createCard = document.createElement("div");

    createCard.className = "model-card";

    createCard.innerHTML = `
        <div class="model-preview">+</div>

        <div>
            <div class="model-name">CREATE MODEL</div>
            <div class="model-type">NEW 3D MODEL</div>
        </div>
    `;

    createCard.onclick = function() {
        showPage("create");
    };

    grid.appendChild(createCard);


    // EXISTING MODELS

    models.forEach(function(model) {

        const card = document.createElement("div");

        card.className = "model-card";

        card.innerHTML = `
            <div class="model-preview">◆</div>

            <div>
                <div class="model-name">
                    ${escapeHTML(model.name)}
                </div>

                <div class="model-type">
                    ${escapeHTML(model.type || "3D MODEL")}
                </div>
            </div>
        `;

        card.onclick = function() {
            openModel(model);
        };

        grid.appendChild(card);
    });
}


// ===============================
// CREATE MODEL
// ===============================

function createModel() {

    const name =
        document.getElementById("modelName").value.trim();

    const description =
        document.getElementById("modelDescription").value.trim();


    if (!name) {
        alert("MODEL NAME REQUIRED");
        return;
    }


    const model = {

        id: Date.now(),

        name: name,

        description:
            description || "No description provided.",

        type:
            detectModelType(description)

    };


    models.push(model);


    localStorage.setItem(
        "jarvisModels",
        JSON.stringify(models)
    );


    openModel(model);
}


// ===============================
// OPEN MODEL
// ===============================

function openModel(model) {

    document.getElementById("viewerTitle").textContent =
        model.name;

    document.getElementById("viewerDescription").textContent =
        model.description;


    showPage("viewer");


    setTimeout(function() {
        create3DModel(model);
    }, 100);
}


// ===============================
// MODEL TYPE
// ===============================

function detectModelType(description) {

    const text =
        description.toLowerCase();


    if (text.includes("earth")) {
        return "PLANET";
    }

    if (text.includes("sphere")) {
        return "SPHERE";
    }

    if (text.includes("cube")) {
        return "CUBE";
    }

    if (text.includes("robot")) {
        return "ROBOT";
    }

    return "3D MODEL";
}


// ===============================
// THREE.JS VIEWER
// ===============================

let scene;
let camera;
let renderer;
let currentObject;


function create3DModel(model) {

    const container =
        document.getElementById("threeContainer");

    if (!container) return;


    container.innerHTML = "";


    // SCENE

    scene = new THREE.Scene();

    scene.background =
        new THREE.Color(0x02060a);


    // CAMERA

    camera =
        new THREE.PerspectiveCamera(
            45,
            container.clientWidth /
            container.clientHeight,
            0.1,
            100
        );

    camera.position.z = 4;


    // RENDERER

    renderer =
        new THREE.WebGLRenderer({
            antialias: true
        });

    renderer.setSize(
        container.clientWidth,
        container.clientHeight
    );

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
    );


    container.appendChild(
        renderer.domElement
    );


    // LIGHT

    const ambient =
        new THREE.AmbientLight(
            0xffffff,
            0.7
        );

    scene.add(ambient);


    const directional =
        new THREE.DirectionalLight(
            0xffffff,
            1
        );

    directional.position.set(5, 5, 5);

    scene.add(directional);


    // OBJECT

    let geometry;

    let material =
        new THREE.MeshStandardMaterial({
            color: 0x00eaff,
            roughness: 0.5
        });


    if (model.type === "PLANET") {

        geometry =
            new THREE.SphereGeometry(
                1.2,
                64,
                64
            );

        material =
            new THREE.MeshStandardMaterial({
                color: 0x1677ff,
                roughness: 0.8
            });

    } else if (model.type === "SPHERE") {

        geometry =
            new THREE.SphereGeometry(
                1,
                48,
                48
            );

    } else if (model.type === "CUBE") {

        geometry =
            new THREE.BoxGeometry(
                1.7,
                1.7,
                1.7
            );

    } else {

        geometry =
            new THREE.IcosahedronGeometry(
                1.2,
                1
            );
    }


    currentObject =
        new THREE.Mesh(
            geometry,
            material
        );


    scene.add(currentObject);


    // ANIMATION

    function animate() {

        requestAnimationFrame(animate);

        if (currentObject) {

            currentObject.rotation.y += 0.005;

            currentObject.rotation.x += 0.002;
        }

        renderer.render(
            scene,
            camera
        );
    }


    animate();
}


// ===============================
// ESCAPE HTML
// ===============================

function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;
}


// ===============================
// START
// ===============================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        showPage("home");

        console.log(
            "JARVIS ONLINE"
        );

    }
);
    grid.innerHTML = "";

    // CREATE MODEL CARD
    const createCard = document.createElement("div");

    createCard.className = "model-card";

    createCard.innerHTML = `
        <div class="model-preview">+</div>

        <div>
            <div class="model-name">CREATE MODEL</div>
            <div class="model-type">NEW 3D MODEL</div>
        </div>
    `;

    createCard.onclick = () => {
        showPage("create");
    };

    grid.appendChild(createCard);


    // EXISTING MODELS
    models.forEach(model => {

        const card = document.createElement("div");

        card.className = "model-card";

        card.innerHTML = `
            <div class="model-preview">
                ${getModelIcon(model.type)}
            </div>

            <div>
                <div class="model-name">
                    ${escapeHTML(model.name)}
                </div>

                <div class="model-type">
                    ${escapeHTML(model.type)}
                </div>
            </div>
        `;

        card.onclick = () => {
            openModel(model);
        };

        grid.appendChild(card);
    });
}


// ===============================
// CREATE MODEL
// ===============================

function createModel() {

    const nameInput = document.getElementById("modelName");
    const descriptionInput =
        document.getElementById("modelDescription");

    const name = nameInput.value.trim();
    const description = descriptionInput.value.trim();


    if (!name) {

        alert("MODEL NAME REQUIRED");

        return;
    }


    const model = {

        id: Date.now(),

        name: name,

        description:
            description || "No description provided.",

        type: detectModelType(description),

        created:
            new Date().toISOString()
    };


    models.push(model);

    saveModels();


    // Clear fields

    nameInput.value = "";
    descriptionInput.value = "";


    // Open newly created model

    openModel(model);
}


// ===============================
// OPEN MODEL
// ===============================

function openModel(model) {

    document.getElementById("viewerTitle").textContent =
        model.name;

    document.getElementById("viewerDescription").textContent =
        model.description;


    showPage("viewer");


    // Wait until viewer is visible

    setTimeout(() => {

        create3DModel(model);

    }, 50);
}


// ===============================
// MODEL TYPE
// ===============================

function detectModelType(description) {

    const text = description.toLowerCase();

    if (text.includes("earth")) {
        return "PLANET";
    }

    if (text.includes("sphere")) {
        return "SPHERE";
    }

    if (text.includes("cube")) {
        return "CUBE";
    }

    if (text.includes("robot")) {
        return "ROBOT";
    }

    return "3D MODEL";
}


function getModelIcon(type) {

    switch (type) {

        case "PLANET":
            return "◉";

        case "SPHERE":
            return "○";

        case "CUBE":
            return "◇";

        case "ROBOT":
            return "▣";

        default:
            return "◆";
    }
}


// ===============================
// THREE.JS
// ===============================

let scene;
let camera;
let renderer;
let animationID;


function create3DModel(model) {

    const container =
        document.getElementById("threeContainer");


    // Remove old renderer

    container.innerHTML = "";


    // Scene

    scene = new THREE.Scene();

    scene.background =
        new THREE.Color(0x02060a);


    // Camera

    camera = new THREE.PerspectiveCamera(

        45,

        container.clientWidth /
        container.clientHeight,

        0.1,

        1000
    );

    camera.position.z = 4;


    // Renderer

    renderer =
        new THREE.WebGLRenderer({
            antialias: true
        });


    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
    );


    renderer.setSize(
        container.clientWidth,
        container.clientHeight
    );


    container.appendChild(
        renderer.domElement
    );


    // Lighting

    const ambient =
        new THREE.AmbientLight(
            0xffffff,
            0.6
        );

    scene.add(ambient);


    const light =
        new THREE.DirectionalLight(
            0xffffff,
            1
        );

    light.position.set(
        5,
        5,
        5
    );

    scene.add(light);


    // Model

    let object;


    if (model.type === "PLANET") {

        const geometry =
            new THREE.SphereGeometry(
                1.2,
                64,
                64
            );

        const material =
            new THREE.MeshStandardMaterial({
                color: 0x1677ff,
                roughness: 0.7,
                metalness: 0.1
            });

        object =
            new THREE.Mesh(
                geometry,
                material
            );

    }

    else if (model.type === "SPHERE") {

        const geometry =
            new THREE.SphereGeometry(
                1,
                48,
                48
            );

        const material =
            new THREE.MeshStandardMaterial({
                color: 0x00eaff
            });

        object =
            new THREE.Mesh(
                geometry,
                material
            );

    }

    else if (model.type === "CUBE") {

        const geometry =
            new THREE.BoxGeometry(
                1.7,
                1.7,
                1.7
            );

        const material =
            new THREE.MeshStandardMaterial({
                color: 0x00eaff
            });

        object =
            new THREE.Mesh(
                geometry,
                material
            );

    }

    else {

        const geometry =
            new THREE.IcosahedronGeometry(
                1.2,
                1
            );

        const material =
            new THREE.MeshStandardMaterial({
                color: 0x00eaff,
                wireframe: true
            });

        object =
            new THREE.Mesh(
                geometry,
                material
            );
    }


    scene.add(object);


    // Animation

    function animate() {

        animationID =
            requestAnimationFrame(
                animate
            );


        if (object) {

            object.rotation.y += 0.005;

            object.rotation.x += 0.002;
        }


        renderer.render(
            scene,
            camera
        );
    }


    animate();
}


// ===============================
// RESIZE
// ===============================

window.addEventListener(
    "resize",
    () => {

        if (!renderer ||
            !camera) return;


        const container =
            document.getElementById(
                "threeContainer"
            );


        camera.aspect =
            container.clientWidth /
            container.clientHeight;


        camera.updateProjectionMatrix();


        renderer.setSize(
            container.clientWidth,
            container.clientHeight
        );
    }
);


// ===============================
// STORAGE
// ===============================

function saveModels() {

    localStorage.setItem(
        "jarvisModels",
        JSON.stringify(models)
    );
}


// ===============================
// SECURITY
// ===============================

function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;
}


// ===============================
// INITIALIZE
// ===============================

showPage("home");    */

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
