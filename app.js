/* =========================================================
   J.A.R.V.I.S. — MAIN APPLICATION
   ========================================================= */


/* =========================================================
   PAGE NAVIGATION
   ========================================================= */

function showPage(pageName) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.remove("active");
    });


    const target =
        document.getElementById(pageName);


    if (!target) {
        console.error("JARVIS: Page not found:", pageName);
        return;
    }


    target.classList.add("active");


    /* Update activity */

    const activity =
        document.getElementById("activityText");


    if (activity) {

        const names = {

            home: "System initialized.",

            models: "Model library opened.",

            create: "Model creation interface opened.",

            viewer: "3D model viewer opened.",

            projects: "Project system opened.",

            system: "System diagnostics opened."

        };


        activity.textContent =
            names[pageName] || "System ready.";

    }


    /* Render model library whenever opened */

    if (pageName === "models") {
        renderModelLibrary();
    }
}


/* =========================================================
   NAVIGATION BUTTONS
   ========================================================= */

document.addEventListener("click", function(event) {

    const button =
        event.target.closest("[data-page]");


    if (!button) return;


    const page =
        button.getAttribute("data-page");


    if (page) {
        showPage(page);
    }

});


/* =========================================================
   MODEL STORAGE
   ========================================================= */

let models = [];


function loadModels() {

    try {

        const saved =
            localStorage.getItem("jarvisModels");


        if (saved) {

            const parsed =
                JSON.parse(saved);


            if (Array.isArray(parsed)) {
                models = parsed;
            }

        }

    } catch (error) {

        console.error(
            "JARVIS: Could not load models.",
            error
        );

        models = [];

    }

}


function saveModels() {

    try {

        localStorage.setItem(
            "jarvisModels",
            JSON.stringify(models)
        );

    } catch (error) {

        console.error(
            "JARVIS: Could not save models.",
            error
        );

    }

}


/* =========================================================
   MODEL TYPE DETECTION
   ========================================================= */

function detectModelType(description) {

    const text =
        (description || "").toLowerCase();


    if (
        text.includes("earth") ||
        text.includes("planet")
    ) {
        return "PLANET";
    }


    if (text.includes("moon")) {
        return "MOON";
    }


    if (text.includes("sphere")) {
        return "SPHERE";
    }


    if (text.includes("cube")) {
        return "CUBE";
    }


    if (
        text.includes("robot") ||
        text.includes("android")
    ) {
        return "ROBOT";
    }


    if (text.includes("cylinder")) {
        return "CYLINDER";
    }


    return "3D MODEL";

}


/* =========================================================
   MODEL ICON
   ========================================================= */

function getModelIcon(type) {

    switch (type) {

        case "PLANET":
            return "◉";

        case "MOON":
            return "☾";

        case "SPHERE":
            return "○";

        case "CUBE":
            return "◇";

        case "ROBOT":
            return "▣";

        case "CYLINDER":
            return "◍";

        default:
            return "◆";

    }

}


/* =========================================================
   MODEL LIBRARY
   ========================================================= */

function renderModelLibrary() {

    const grid =
        document.getElementById("modelGrid");


    if (!grid) return;


    grid.innerHTML = "";


    /* -----------------------------------------
       CREATE MODEL CARD
       ----------------------------------------- */

    const createCard =
        document.createElement("div");


    createCard.className =
        "model-card";


    createCard.innerHTML = `

        <div class="model-preview">
            ＋
        </div>

        <div>

            <div class="model-name">
                CREATE MODEL
            </div>

            <div class="model-type">
                NEW 3D ASSET
            </div>

        </div>

    `;


    createCard.addEventListener(
        "click",
        function() {

            showPage("create");

        }
    );


    grid.appendChild(createCard);


    /* -----------------------------------------
       EXISTING MODELS
       ----------------------------------------- */

    models.forEach(function(model) {

        const card =
            document.createElement("div");


        card.className =
            "model-card";


        card.innerHTML = `

            <div class="model-preview">

                ${getModelIcon(model.type)}

            </div>

            <div>

                <div class="model-name">

                    ${escapeHTML(model.name)}

                </div>

                <div class="model-type">

                    ${escapeHTML(
                        model.type || "3D MODEL"
                    )}

                </div>

            </div>

        `;


        card.addEventListener(
            "click",
            function() {

                openModel(model);

            }
        );


        grid.appendChild(card);

    });

}


/* =========================================================
   CREATE MODEL
   ========================================================= */

function createModel() {

    const nameInput =
        document.getElementById("modelName");


    const descriptionInput =
        document.getElementById(
            "modelDescription"
        );


    if (!nameInput || !descriptionInput) {
        return;
    }


    const name =
        nameInput.value.trim();


    const description =
        descriptionInput.value.trim();


    if (!name) {

        alert("MODEL NAME REQUIRED");

        nameInput.focus();

        return;

    }


    const model = {

        id: Date.now(),

        name: name,

        description:
            description ||
            "Custom 3D model",

        type:
            detectModelType(description),

        created:
            new Date().toISOString()

    };


    models.push(model);

    saveModels();


    /* Clear form */

    nameInput.value = "";

    descriptionInput.value = "";


    /* Open model */

    openModel(model);

}


/* =========================================================
   CREATE BUTTON
   ========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        const createButton =
            document.getElementById(
                "createModelButton"
            );


        if (createButton) {

            createButton.addEventListener(
                "click",
                createModel
            );

        }

    }
);


/* =========================================================
   OPEN MODEL
   ========================================================= */

function openModel(model) {

    const title =
        document.getElementById(
            "viewerTitle"
        );


    const description =
        document.getElementById(
            "viewerDescription"
        );


    if (title) {
        title.textContent =
            model.name;
    }


    if (description) {
        description.textContent =
            model.description;
    }


    showPage("viewer");


    /*
       Give the browser a moment to make
       the viewer visible before creating
       the WebGL renderer.
    */

    setTimeout(
        function() {

            create3DModel(model);

        },
        100
    );

}


/* =========================================================
   THREE.JS VARIABLES
   ========================================================= */

let scene = null;

let camera = null;

let renderer = null;

let currentObject = null;

let animationID = null;


/* =========================================================
   CREATE 3D MODEL
   ========================================================= */

function create3DModel(model) {

    const container =
        document.getElementById(
            "threeContainer"
        );


    if (!container) return;


    /* Make sure THREE loaded */

    if (
        typeof THREE ===
        "undefined"
    ) {

        container.innerHTML = `

            <div style="
                display:flex;
                height:100%;
                align-items:center;
                justify-content:center;
                text-align:center;
                opacity:.6;
                padding:30px;
            ">

                THREE.JS FAILED TO LOAD

            </div>

        `;

        return;

    }


    /* Stop previous animation */

    if (animationID) {

        cancelAnimationFrame(
            animationID
        );

        animationID = null;

    }


    /* Dispose old renderer */

    if (renderer) {

        renderer.dispose();

        renderer = null;

    }


    container.innerHTML = "";


    /* =====================================================
       SCENE
       ===================================================== */

    scene =
        new THREE.Scene();


    scene.background =
        new THREE.Color(
            0x02060a
        );


    /* =====================================================
       CAMERA
       ===================================================== */

    const width =
        Math.max(
            container.clientWidth,
            1
        );


    const height =
        Math.max(
            container.clientHeight,
            1
        );


    camera =
        new THREE.PerspectiveCamera(

            45,

            width / height,

            0.1,

            1000

        );


    camera.position.set(
        0,
        0,
        4
    );


    /* =====================================================
       RENDERER
       ===================================================== */

    renderer =
        new THREE.WebGLRenderer({

            antialias: true,

            alpha: false

        });


    renderer.setPixelRatio(
        Math.min(
            window.devicePixelRatio || 1,
            1.5
        )
    );


    renderer.setSize(
        width,
        height
    );


    container.appendChild(
        renderer.domElement
    );


    /* =====================================================
       LIGHTING
       ===================================================== */

    const ambient =
        new THREE.AmbientLight(
            0xffffff,
            0.65
        );


    scene.add(
        ambient
    );


    const keyLight =
        new THREE.DirectionalLight(
            0xffffff,
            1.5
        );


    keyLight.position.set(
        5,
        4,
        5
    );


    scene.add(
        keyLight
    );


    const fillLight =
        new THREE.DirectionalLight(
            0x00eaff,
            0.5
        );


    fillLight.position.set(
        -4,
        1,
        2
    );


    scene.add(
        fillLight
    );


    /* =====================================================
       MODEL
       ===================================================== */

    let geometry;

    let material;


    switch (model.type) {


        /* EARTH / PLANET */

        case "PLANET":

            geometry =
                new THREE.SphereGeometry(
                    1.2,
                    48,
                    48
                );


            material =
                new THREE.MeshStandardMaterial({

                    color:
                        0x1976d2,

                    roughness:
                        0.75,

                    metalness:
                        0.05

                });

            break;


        /* MOON */

        case "MOON":

            geometry =
                new THREE.SphereGeometry(
                    1.1,
                    48,
                    48
                );


            material =
                new THREE.MeshStandardMaterial({

                    color:
                        0x999999,

                    roughness:
                        1

                });

            break;


        /* SPHERE */

        case "SPHERE":

            geometry =
                new THREE.SphereGeometry(
                    1,
                    40,
                    40
                );


            material =
                new THREE.MeshStandardMaterial({

                    color:
                        0x00eaff,

                    roughness:
                        0.4,

                    metalness:
                        0.2

                });

            break;


        /* CUBE */

        case "CUBE":

            geometry =
                new THREE.BoxGeometry(
                    1.7,
                    1.7,
                    1.7
                );


            material =
                new THREE.MeshStandardMaterial({

                    color:
                        0x00eaff,

                    roughness:
                        0.4,

                    metalness:
                        0.2

                });

            break;


        /* CYLINDER */

        case "CYLINDER":

            geometry =
                new THREE.CylinderGeometry(
                    0.8,
                    0.8,
                    1.8,
                    40
                );


            material =
                new THREE.MeshStandardMaterial({

                    color:
                        0x00eaff

                });

            break;


        /* ROBOT / UNKNOWN */

        default:

            geometry =
                new THREE.IcosahedronGeometry(
                    1.2,
                    1
                );


            material =
                new THREE.MeshStandardMaterial({

                    color:
                        0x00eaff,

                    wireframe:
                        true

                });

            break;

    }


    currentObject =
        new THREE.Mesh(
            geometry,
            material
        );


    scene.add(
        currentObject
    );


    /* =====================================================
       ANIMATION
       ===================================================== */

    function animate() {

        animationID =
            requestAnimationFrame(
                animate
            );


        if (currentObject) {

            currentObject.rotation.y +=
                0.005;


            currentObject.rotation.x +=
                0.001;

        }


        renderer.render(
            scene,
            camera
        );

    }


    animate();

}


/* =========================================================
   RESIZE 3D VIEWER
   ========================================================= */

window.addEventListener(
    "resize",
    function() {

        if (
            !renderer ||
            !camera
        ) {
            return;
        }


        const container =
            document.getElementById(
                "threeContainer"
            );


        if (!container) return;


        const width =
            Math.max(
                container.clientWidth,
                1
            );


        const height =
            Math.max(
                container.clientHeight,
                1
            );


        camera.aspect =
            width / height;


        camera.updateProjectionMatrix();


        renderer.setSize(
            width,
            height
        );

    }
);


/* =========================================================
   HTML ESCAPING
   ========================================================= */

function escapeHTML(value) {

    const div =
        document.createElement(
            "div"
        );


    div.textContent =
        String(value);


    return div.innerHTML;

}


/* =========================================================
   JARVIS STARTUP
   ========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        loadModels();


        showPage(
            "home"
        );


        const mainMessage =
            document.getElementById(
                "mainMessage"
            );


        const subMessage =
            document.getElementById(
                "subMessage"
            );


        if (mainMessage) {

            mainMessage.textContent =
                "How may I assist?";

        }


        if (subMessage) {

            subMessage.textContent =
                "Awaiting command.";

        }


        console.log(
            "J.A.R.V.I.S. ONLINE"
        );

    }
);