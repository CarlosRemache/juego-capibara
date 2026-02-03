class GustosScene extends Phaser.Scene {
    constructor() {
        super("GustosScene");
    }

    preload() {
        this.load.image("pintar", "assets/gustos/pintar.png");
        this.load.image("bailar", "assets/gustos/bailar.png");
        this.load.image("jugar", "assets/gustos/jugar.png");
        this.load.image("leer", "assets/gustos/leer.png");
        this.load.image("peliculas", "assets/gustos/peliculas.png");

        // =========================
        // AUDIOS POR GUSTO
        // =========================
        this.load.audio("audio_pintar",    "assets/gustos/audio/pintar.mp3");
        this.load.audio("audio_bailar",    "assets/gustos/audio/bailar.mp3");
        this.load.audio("audio_jugar",     "assets/gustos/audio/jugar.mp3");
        this.load.audio("audio_leer",      "assets/gustos/audio/leer.mp3");
        this.load.audio("audio_peliculas", "assets/gustos/audio/peliculas.mp3");

        // =========================
        // AUDIO INTRO PANTALLA GUSTOS (NUEVO)
        // =========================
        // crea este archivo, por ejemplo: "Me gusta pintar, bailar, jugar..."
        this.load.audio("audio_gustos_intro", "assets/gustos/audio/loquemegusta.mp3");
    }

    create() {

        const w = this.cameras.main.width;
        const h = this.cameras.main.height;

        // =========================
        // TÍTULO
        // =========================
        this.add.text(w / 2, 50, "🎨 Lo que me gusta hacer", {
            font: "30px Arial",
            color: "#000"
        }).setOrigin(0.5);

        // TEXTO CONFIRMACIÓN
        this.textoSeleccion = this.add.text(
            w / 2,
            90,
            "Selecciona una actividad",
            {
                font: "20px Arial",
                color: "#444"
            }
        ).setOrigin(0.5);

        this.gustoSeleccionado = null;
        this.gustosSprites = [];

        // =========================
        // MAPA DE AUDIO
        // =========================
        this.mapaAudioGustos = {
            "Pintar":        "audio_pintar",
            "Bailar":        "audio_bailar",
            "Jugar":         "audio_jugar",
            "Leer":          "audio_leer",
            "Ver películas": "audio_peliculas"
        };

        // para detener el audio anterior del gusto
        this.sonidoActual = null;
        // para detener el audio de introducción (nuevo)
        this.sonidoIntro = null;

        // ESCALA FIJA
        const escala = 0.28;

        // =========================
        // GUSTOS (DISTRIBUCIÓN)
        // =========================
        const gustos = [
            { key: "pintar",     nombre: "Pintar",        x: w / 2 - 260, y: 200 },
            { key: "bailar",     nombre: "Bailar",        x: w / 2 + 260, y: 200 },
            { key: "jugar",      nombre: "Jugar",         x: w / 2,       y: 360 },
            { key: "leer",       nombre: "Leer",          x: w / 2 - 260, y: 520 },
            { key: "peliculas",  nombre: "Ver películas", x: w / 2 + 260, y: 530 }
        ];

        gustos.forEach(gusto => {

            let escalaFinal = escala;

            if (gusto.key === "peliculas") {
                escalaFinal = 0.15;
            }

            if (gusto.key === "leer") {
                escalaFinal = 0.25;
            }

            // FONDO AMARILLO (OCULTO)
            const fondo = this.add.rectangle(
                gusto.x,
                gusto.y,
                220,
                220,
                0xfff3a0
            ).setVisible(false);

            // IMAGEN
            const sprite = this.add.image(
                gusto.x,
                gusto.y,
                gusto.key
            )
            .setScale(escalaFinal)
            .setInteractive({ useHandCursor: true });

            sprite.on("pointerdown", () => {
                this.seleccionarGusto(gusto.nombre, fondo);
            });

            this.gustosSprites.push({ sprite, fondo });
        });

        // =========================
        // BOTÓN SIGUIENTE
        // =========================
        const btnNextX = w - 140;
        const btnNextY = h - 60;

        this.btnFondo = this.add.rectangle(
            btnNextX,
            btnNextY,
            200,
            55,
            0x28a745
        ).setInteractive().setDepth(10).setVisible(false);

        this.btnTexto = this.add.text(
            btnNextX,
            btnNextY,
            "Siguiente ➜",
            {
                font: "22px Arial",
                color: "#ffffff"
            }
        ).setOrigin(0.5).setInteractive().setDepth(11).setVisible(false);

        this.btnFondo.on("pointerdown", () => {
            this.scene.start("FamiliaScene");
        });

        this.btnTexto.on("pointerdown", () => {
            this.scene.start("FamiliaScene");
        });

        // =========================
        // BOTÓN AUDIO INTRO (IZQUIERDA DE SIGUIENTE) – NUEVO
        // =========================
        const btnAudioX = btnNextX - 230;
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

        const reproducirIntro = () => {
            if (this.sonidoIntro) {
                this.sonidoIntro.stop();
                this.sonidoIntro.destroy();
                this.sonidoIntro = null;
            }
            this.sonidoIntro = this.sound.add("audio_gustos_intro");
            this.sonidoIntro.play();
        };

        btnAudioFondo.on("pointerdown", reproducirIntro);
        btnAudioTexto.on("pointerdown", reproducirIntro);
    }

    // =========================
    // SELECCIONAR GUSTO
    // =========================
    seleccionarGusto(gusto, fondoSeleccionado) {

        // Ocultar fondos anteriores
        this.gustosSprites.forEach(obj => {
            obj.fondo.setVisible(false);
        });

        // Mostrar fondo amarillo
        fondoSeleccionado.setVisible(true);

        this.gustoSeleccionado = gusto;
        this.textoSeleccion.setText("Te gusta: " + gusto);

        // MOSTRAR BOTÓN SIGUIENTE
        this.btnFondo.setVisible(true);
        this.btnTexto.setVisible(true);

        console.log("Gusto seleccionado:", gusto);

        // Si estaba sonando la intro, la detenemos para que no se mezcle
        if (this.sonidoIntro) {
            this.sonidoIntro.stop();
            this.sonidoIntro.destroy();
            this.sonidoIntro = null;
        }

        // =========================
        // REPRODUCIR AUDIO DEL GUSTO
        // =========================
        if (this.sonidoActual) {
            this.sonidoActual.stop();
            this.sonidoActual.destroy();
            this.sonidoActual = null;
        }

        const keyAudio = this.mapaAudioGustos[gusto];

        if (keyAudio) {
            this.sonidoActual = this.sound.add(keyAudio);
            this.sonidoActual.play();
        }
    }

}
