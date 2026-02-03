class FamiliaScene extends Phaser.Scene {
    constructor() {
        super("FamiliaScene");
    }

    preload() {
        this.load.image("mama", "assets/familia/mama.png");
        this.load.image("papa", "assets/familia/papa.png");
        this.load.image("abuelos", "assets/familia/abuelos.png");
        this.load.image("hermanos", "assets/familia/hermanos.png");
        this.load.image("tios", "assets/familia/tios.png");

        // =========================
        // AUDIOS POR OPCIÓN
        // =========================
        this.load.audio("audio_mama",     "assets/familia/audio/mama.mp3");
        this.load.audio("audio_papa",     "assets/familia/audio/papa.mp3");
        this.load.audio("audio_abuelos",  "assets/familia/audio/abuelos.mp3");
        this.load.audio("audio_hermanos", "assets/familia/audio/hermanos.mp3");
        this.load.audio("audio_tios",     "assets/familia/audio/tios.mp3");

        // =========================
        // AUDIO INTRO DE PANTALLA (NUEVO)
        // =========================
        // crea este archivo, por ejemplo: "Vivo con mi familia..."
        this.load.audio("audio_familia_intro", "assets/familia/audio/familia.mp3");
    }

    create() {

        const w = this.cameras.main.width;
        const h = this.cameras.main.height;

        // =========================
        // TÍTULO
        // =========================
        this.add.text(w / 2, 40, "🏡 Con quién vivo", {
            font: "30px Arial",
            color: "#000"
        }).setOrigin(0.5);

        // TEXTO CONFIRMACIÓN
        this.textoSeleccion = this.add.text(
            w / 2,
            90,
            "Selecciona una opción",
            {
                font: "20px Arial",
                color: "#444"
            }
        ).setOrigin(0.5);

        this.familiaSeleccionada = [];
        this.familiaSprites = [];

        // =========================
        // MAPA DE AUDIO
        // =========================
        this.mapaAudioFamilia = {
            "Mamá":      "audio_mama",
            "Papá":      "audio_papa",
            "Abuelos":   "audio_abuelos",
            "Hermanos":  "audio_hermanos",
            "Tíos":      "audio_tios"
        };

        // para detener el audio de opción
        this.sonidoActual = null;
        // para detener el audio de introducción (nuevo)
        this.sonidoIntro = null;

        // ESCALA FIJA
        const escala = 0.30;

        // =========================
        // OPCIONES DE FAMILIA
        // =========================
        const familia = [
            { key: "mama",     nombre: "Mamá",      x: w / 2 - 260, y: 230 },
            { key: "papa",     nombre: "Papá",      x: w / 2 + 260, y: 230 },
            { key: "abuelos",  nombre: "Abuelos",   x: w / 2,       y: 390 },
            { key: "hermanos", nombre: "Hermanos",  x: w / 2 - 260, y: 560 },
            { key: "tios",     nombre: "Tíos",      x: w / 2 + 260, y: 560 }
        ];

        familia.forEach(fam => {

            // FONDO AMARILLO (OCULTO)
            const fondo = this.add.rectangle(
                fam.x,
                fam.y,
                220,
                220,
                0xfff3a0
            ).setVisible(false);

            // IMAGEN
            let ancho = 160;
            let alto = 160;

            // Mamá y Papá tamaño medio
            if (fam.key === "mama" || fam.key === "papa") {
                ancho = 100;
                alto = 200;
            }

            // Abuelos y Hermanos más grandes
            if (fam.key === "abuelos" || fam.key === "hermanos") {
                ancho = 254;
                alto = 254;
            }

            const sprite = this.add.image(
                fam.x,
                fam.y,
                fam.key
            )
            .setDisplaySize(ancho, alto)
            .setInteractive({ useHandCursor: true });

            sprite.on("pointerdown", () => {
                this.toggleFamilia(fam.nombre);
            });

            this.familiaSprites.push({
                nombre: fam.nombre,
                sprite,
                fondo,
                seleccionado: false
            });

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
            this.scene.start("FinalScene");
        });

        this.btnTexto.on("pointerdown", () => {
            this.scene.start("FinalScene");
        });

        // =========================
        // BOTÓN AUDIO INTRO (IZQUIERDA) – NUEVO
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
            this.sonidoIntro = this.sound.add("audio_familia_intro");
            this.sonidoIntro.play();
        };

        btnAudioFondo.on("pointerdown", reproducirIntro);
        btnAudioTexto.on("pointerdown", reproducirIntro);
    }

    // =========================
    // SELECCIÓN MÚLTIPLE FAMILIA
    // =========================
    toggleFamilia(nombre) {

        let fueSeleccionadoAhora = null; // para saber cuál se activó

        this.familiaSprites.forEach(obj => {

            if (obj.nombre === nombre) {

                // Cambiar estado
                obj.seleccionado = !obj.seleccionado;

                // Mostrar / ocultar fondo
                obj.fondo.setVisible(obj.seleccionado);

                if (obj.seleccionado) {
                    this.familiaSeleccionada.push(nombre);
                    fueSeleccionadoAhora = nombre; // se acaba de seleccionar
                } else {
                    this.familiaSeleccionada =
                        this.familiaSeleccionada.filter(n => n !== nombre);
                }
            }
        });

        // Texto dinámico
        if (this.familiaSeleccionada.length > 0) {
            this.textoSeleccion.setText(
                "Vives con: " + this.familiaSeleccionada.join(", ")
            );

            // Mostrar botón
            this.btnFondo.setVisible(true);
            this.btnTexto.setVisible(true);
        } else {
            this.textoSeleccion.setText("Selecciona una opción");

            // Ocultar botón
            this.btnFondo.setVisible(false);
            this.btnTexto.setVisible(false);
        }

        console.log("Familia seleccionada:", this.familiaSeleccionada);

        // si estaba sonando la intro, la paramos para que no se mezcle
        if (this.sonidoIntro) {
            this.sonidoIntro.stop();
            this.sonidoIntro.destroy();
            this.sonidoIntro = null;
        }

        // =========================
        // REPRODUCIR AUDIO DE ESA OPCIÓN
        // (solo cuando se selecciona, no al deseleccionar)
        // =========================
        if (fueSeleccionadoAhora) {

            // detener audio anterior si había
            if (this.sonidoActual) {
                this.sonidoActual.stop();
                this.sonidoActual.destroy();
                this.sonidoActual = null;
            }

            const keyAudio = this.mapaAudioFamilia[fueSeleccionadoAhora];

            if (keyAudio) {
                this.sonidoActual = this.sound.add(keyAudio);
                this.sonidoActual.play();
            }
        }
    }

    // =========================
    // SELECCIONAR FAMILIA (POR SI LA USAS LUEGO)
    // =========================
    seleccionarFamilia(familia, fondoSeleccionado) {

        // Ocultar fondos anteriores
        this.familiaSprites.forEach(obj => {
            obj.fondo.setVisible(false);
        });

        // Mostrar fondo amarillo
        fondoSeleccionado.setVisible(true);

        this.familiaSeleccionada = familia;
        this.textoSeleccion.setText("Vives con: " + familia);

        // Mostrar botón siguiente
        this.btnFondo.setVisible(true);
        this.btnTexto.setVisible(true);

        console.log("Familia seleccionada:", familia);
    }
}
