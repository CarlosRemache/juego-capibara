class AvatarScene extends Phaser.Scene {
    constructor() {
        super("AvatarScene");
    }

    preload() {

        // BASE
        this.load.image("base", "assets/avatar/base.png");

        // -------------------------
        // ACCESORIOS
        // -------------------------
        this.load.image("accesorio_moño", "assets/avatar/accesorios/accesorio_mujer/moño.png");
        this.load.image("accesorio_lentesmujer", "assets/avatar/accesorios/accesorio_mujer/lentes_mujer.png");

        this.load.image("accesorio_gorra", "assets/avatar/accesorios/accesorio_hombre/gorra.png");
        this.load.image("accesorio_lentes", "assets/avatar/accesorios/accesorio_hombre/lentes.png");

        // -------------------------
        // PELO
        // -------------------------
        this.load.image("pelo_hombre", "assets/avatar/pelo/pelo_hombre/pelo1_hombre.png");
        this.load.image("pelo_hombre2", "assets/avatar/pelo/pelo_hombre/pelo2_hombre.png");

        this.load.image("pelo_mujer2", "assets/avatar/pelo/pelo_mujer/pelo2_mujer.png");
        this.load.image("pelo_mujer3", "assets/avatar/pelo/pelo_mujer/pelo3_mujer.png");

        // -------------------------
        // ROPA
        // -------------------------
        this.load.image("ropa_hombre", "assets/avatar/ropa/ropa_hombre/ropa1.png");
        this.load.image("ropa_mujer", "assets/avatar/ropa/ropa_mujer/ropa2.png");

        // -------------------------
        // ZAPATOS
        // -------------------------
        this.load.image("zapatos_hombre", "assets/avatar/zapatos/zapato_hombre/zapatos_hombre.png");
        this.load.image("zapatos_mujer", "assets/avatar/zapatos/zapatos_mujer/zapatos_mujer.png");

        // =========================
        // AUDIO AVATAR (NUEVO)
        // =========================
        this.load.audio("audio_avatar", "assets/avatar/audio/asimeveo.mp3");
    }

    create() {

        const w = this.cameras.main.width;
        const h = this.cameras.main.height;

        // TÍTULO
        this.add.text(w / 2, 40, "Así me veo", {
            font: "30px Arial",
            color: "#000"
        }).setOrigin(0.5);

        // BOTONES HOMBRE / MUJER
        this.crearBoton(120, 100, "Hombre", () => this.seleccionarGenero("hombre"));
        this.crearBoton(260, 100, "Mujer", () => this.seleccionarGenero("mujer"));

        // BASE SIEMPRE VISIBLE
        this.avatarBase = this.add.image(w / 2, h * 0.55, "base").setScale(0.55);

        // CAPAS (OCULTAS)
        this.pelo = this.add.image(w / 5, h * 0.85, "").setScale(0.80).setVisible(false);
        this.pelo2 = this.add.image(w / 5, h * 0.55, "").setScale(0.25).setVisible(false);
        this.pelo3 = this.add.image(w / 5, h * 0.55, "").setScale(0.25).setVisible(false);

        this.ropahombre = this.add.image(w / 1.20, h * 0.55, "").setScale(0.75).setVisible(false);
        this.ropamujer = this.add.image(w / 1.20, h * 0.45, "").setScale(0.25).setVisible(false);
        this.zapatos = this.add.image(w / 1.20, h * 0.80, "").setScale(0.75).setVisible(false);

        this.accesorio = this.add.image(w / 5, h * 0.25, "").setScale(0.75).setVisible(false);
        this.gorra = this.add.image(w / 5, h * 0.25, "").setScale(0.75).setVisible(false);
        this.lentes = this.add.image(w / 1.20, h * 0.25, "").setScale(0.75).setVisible(false);
        this.lentesmujer = this.add.image(w / 1.20, h * 0.25, "").setScale(0.75).setVisible(false);

        // HACER ARRASTRABLES
        this.hacerArrastrable(this.pelo);
        this.hacerArrastrable(this.pelo2);
        this.hacerArrastrable(this.pelo3);
        this.hacerArrastrable(this.ropahombre);
        this.hacerArrastrable(this.ropamujer);
        this.hacerArrastrable(this.zapatos);
        this.hacerArrastrable(this.accesorio);
        this.hacerArrastrable(this.gorra);
        this.hacerArrastrable(this.lentes);
        this.hacerArrastrable(this.lentesmujer);

        // MOVIMIENTO
        this.input.on("drag", (pointer, obj, dragX, dragY) => {
            obj.x = dragX;
            obj.y = dragY;
        });

        // =========================
        // BOTÓN SIGUIENTE
        // =========================
        const btnNextX = w - 140;
        const btnNextY = h - 60;

        const btnFondo = this.add.rectangle(
            btnNextX,
            btnNextY,
            200,
            55,
            0x28a745
        ).setInteractive().setDepth(10);

        const btnTexto = this.add.text(
            btnNextX,
            btnNextY,
            "Siguiente ➜",
            {
                font: "22px Arial",
                color: "#ffffff"
            }
        ).setOrigin(0.5).setInteractive().setDepth(11);

        btnFondo.on("pointerdown", () => {
            this.scene.start("EmocionesScene");
        });

        btnTexto.on("pointerdown", () => {
            this.scene.start("EmocionesScene");
        });

        // =========================
        // BOTÓN AUDIO (A LA IZQUIERDA) – NUEVO
        // =========================
        this.sonidoAvatar = null;

        const btnAudioX = btnNextX - 230; // un poco a la izquierda del “Siguiente”
        const btnAudioY = btnNextY;

        const btnAudioFondo = this.add.rectangle(
            btnAudioX,
            btnAudioY,
            200,
            55,
            0x0077cc
        ).setInteractive().setDepth(10);

        const btnAudioTexto = this.add.text(
            btnAudioX,
            btnAudioY,
            "🔊 Escuchar",
            {
                font: "20px Arial",
                color: "#ffffff"
            }
        ).setOrigin(0.5).setInteractive().setDepth(11);

        const reproducirAudioAvatar = () => {
            if (this.sonidoAvatar) {
                this.sonidoAvatar.stop();
                this.sonidoAvatar.destroy();
                this.sonidoAvatar = null;
            }
            this.sonidoAvatar = this.sound.add("audio_avatar");
            this.sonidoAvatar.play();
        };

        btnAudioFondo.on("pointerdown", reproducirAudioAvatar);
        btnAudioTexto.on("pointerdown", reproducirAudioAvatar);
    }

    // -------------------------
    // SELECCIÓN DE GÉNERO
    // -------------------------
    seleccionarGenero(genero) {
        this.pelo3.setVisible(true);
        this.pelo2.setVisible(true);
        this.pelo.setVisible(true);
        this.ropahombre.setVisible(true);
        this.ropamujer.setVisible(true);
        this.zapatos.setVisible(true);
        this.gorra.setVisible(true);
        this.lentes.setVisible(true);
        this.lentesmujer.setVisible(true);

        if (genero === "hombre") {
            this.pelo2.setTexture("pelo_hombre2");
            this.pelo.setTexture("pelo_hombre");
            this.ropahombre.setTexture("ropa_hombre");
            this.zapatos.setTexture("zapatos_hombre");
            this.gorra.setTexture("accesorio_gorra");
            this.lentes.setTexture("accesorio_lentes");

            this.pelo3.setVisible(false);
            this.accesorio.setVisible(false);
            this.ropamujer.setVisible(false);
            this.lentesmujer.setVisible(false);
        }

        if (genero === "mujer") {

            this.pelo.setTexture("pelo_mujer2"); 
            this.pelo3.setTexture("pelo_mujer3");
            this.zapatos.setTexture("zapatos_mujer");
            this.ropamujer.setTexture("ropa_mujer");
            this.lentesmujer.setTexture("accesorio_lentesmujer");

            this.accesorio.setTexture("accesorio_moño");
            this.accesorio.setVisible(true);

            this.gorra.setVisible(false);
            this.lentes.setVisible(false);
            this.pelo2.setVisible(false);
            this.ropahombre.setVisible(false);
        }
    }

    crearBoton(x, y, texto, accion) {
        const fondo = this.add.rectangle(x, y, 120, 40, 0x00aaff).setInteractive();
        const txt = this.add.text(x, y, texto, {
            font: "14px Arial",
            color: "#fff"
        }).setOrigin(0.5).setInteractive();

        fondo.on("pointerdown", accion);
        txt.on("pointerdown", accion);
    }

    hacerArrastrable(obj) {
        obj.setInteractive({ draggable: true });
    }
}
