class EmocionesScene extends Phaser.Scene {
    constructor() {
        super("EmocionesScene");
    }

    preload() {
        this.load.image("alegria", "assets/emociones/alegria.png");
        this.load.image("tristeza", "assets/emociones/tristeza.png");
        this.load.image("furia", "assets/emociones/furia.png");
        this.load.image("desagrado", "assets/emociones/desagrado.png");
        this.load.image("temor", "assets/emociones/temor.png");

        // =========================
        // AUDIOS POR EMOCIÓN
        // =========================
        this.load.audio("audio_alegria",   "assets/emociones/audio/alegria.mp3");
        this.load.audio("audio_tristeza",  "assets/emociones/audio/tristeza.mp3");
        this.load.audio("audio_furia",     "assets/emociones/audio/furia.mp3");
        this.load.audio("audio_desagrado", "assets/emociones/audio/desagrado.mp3");
        this.load.audio("audio_temor",     "assets/emociones/audio/temor.mp3");

        // =========================
        // AUDIO GENERAL DE LA PANTALLA (NUEVO)
        // =========================
        // crea este archivo, por ejemplo: "Me siento de diferentes maneras..."
        this.load.audio("audio_emociones_intro", "assets/emociones/audio/asimesiento.mp3");
    }

    create() {

        const w = this.cameras.main.width;
        const h = this.cameras.main.height;

        // TÍTULO
        this.add.text(w / 2, 50, "😊 Así me siento", {
            font: "30px Arial",
            color: "#000"
        }).setOrigin(0.5);

        this.emocionSeleccionada = null;
        this.emocionesSprites = [];

        // =========================
        // MAPA DE AUDIO
        // =========================
        this.mapaAudio = {
            "Alegría":   "audio_alegria",
            "Tristeza":  "audio_tristeza",
            "Furia":     "audio_furia",
            "Desagrado": "audio_desagrado",
            "Temor":     "audio_temor"
        };

        // para detener el audio de la emoción
        this.sonidoActual = null;
        // para detener el audio de introducción (nuevo)
        this.sonidoIntro = null;

        // ESCALA FIJA
        const escala = 0.28;

        // POSICIONES
        const emociones = [
            { key: "alegria", nombre: "Alegría",    x: w / 2 - 260, y: 170 },
            { key: "furia",   nombre: "Furia",      x: w / 2 + 260, y: 170 },
            { key: "temor",   nombre: "Temor",      x: w / 2,       y: 350 },
            { key: "tristeza",nombre: "Tristeza",   x: w / 2 - 260, y: 530 },
            { key: "desagrado",nombre: "Desagrado", x: w / 2 + 260, y: 530 }
        ];

        emociones.forEach(emo => {

            let escalaFinal = escala;

            if (emo.key === "temor") {
                escalaFinal = 0.60; // Temor grande
            }

            if (emo.key === "desagrado") {
                escalaFinal = 0.18; // Desagrado más pequeño
            }

            // FONDO AMARILLO (OCULTO)
            const fondo = this.add.rectangle(
                emo.x,
                emo.y,
                220,
                220,
                0xfff3a0
            ).setVisible(false);

            // IMAGEN
            const sprite = this.add.image(
                emo.x,
                emo.y,
                emo.key
            )
            .setScale(escalaFinal)
            .setInteractive({ useHandCursor: true });

            sprite.on("pointerdown", () => {
                this.seleccionarEmocion(emo.nombre, fondo);
            });

            // Guardamos referencia
            this.emocionesSprites.push({ sprite, fondo });
        });

        // BOTÓN SIGUIENTE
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
            this.scene.start("GustosScene");
        });

        btnTexto.on("pointerdown", () => {
            this.scene.start("GustosScene");
        });

        // TEXTO DE CONFIRMACIÓN
        this.textoSeleccion = this.add.text(
            w / 2,
            90,
            "Selecciona una emoción",
            {
                font: "20px Arial",
                color: "#444"
            }
        ).setOrigin(0.5);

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
            // detener intro anterior si la hubiera
            if (this.sonidoIntro) {
                this.sonidoIntro.stop();
                this.sonidoIntro.destroy();
                this.sonidoIntro = null;
            }
            this.sonidoIntro = this.sound.add("audio_emociones_intro");
            this.sonidoIntro.play();
        };

        btnAudioFondo.on("pointerdown", reproducirIntro);
        btnAudioTexto.on("pointerdown", reproducirIntro);
    }

    // =========================
    // SELECCIONAR EMOCIÓN
    // =========================
    seleccionarEmocion(emocion, fondoSeleccionado) {

        // Ocultar todos los fondos
        this.emocionesSprites.forEach(obj => {
            obj.fondo.setVisible(false);
        });

        // Mostrar fondo amarillo del seleccionado
        fondoSeleccionado.setVisible(true);

        this.emocionSeleccionada = emocion;
        this.textoSeleccion.setText("Has seleccionado: " + emocion);

        console.log("Emoción seleccionada:", emocion);

        // Si estaba sonando la intro, la detenemos para que no se mezcle
        if (this.sonidoIntro) {
            this.sonidoIntro.stop();
            this.sonidoIntro.destroy();
            this.sonidoIntro = null;
        }

        // =========================
        // REPRODUCIR AUDIO DE ESA EMOCIÓN
        // =========================
        if (this.sonidoActual) {
            this.sonidoActual.stop();
            this.sonidoActual.destroy();
            this.sonidoActual = null;
        }

        const keyAudio = this.mapaAudio[emocion];

        if (keyAudio) {
            this.sonidoActual = this.sound.add(keyAudio);
            this.sonidoActual.play();
        }
    }
}
