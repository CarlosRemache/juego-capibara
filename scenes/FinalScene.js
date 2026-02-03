class FinalScene extends Phaser.Scene {
    constructor() {
        super("FinalScene");
    }

    preload() {
        this.load.video("capibaraVideo", "assets/videofinal.mp4");
    }

    create() {

        const w = this.cameras.main.width;
        const h = this.cameras.main.height;

        // =========================
        // TÍTULO FINAL
        // =========================
        this.add.text(
            w / 2,
            50,
            "🌈 Resultado final",
            {
                font: "28px Arial",
                color: "#000",
                align: "center"
            }
        ).setOrigin(0.5);

        // =========================
        // VIDEO CAPIBARA (NO AUTO PLAY)
        // =========================
        this.video = this.add.video(
            w / 2,
            h * 0.45,
            "capibaraVideo"
        );

        this.video.setDisplaySize(
            w * 0.35,
            h * 0.45
        );

        this.video.setVolume(1);
        this.video.setLoop(false);
        this.video.stop(); 

        // =========================
        // BOTÓN ▶ VER
        // =========================
        const btnVerX = w / 2 - 160;
        const btnVerY = h * 0.82;

        const btnVerFondo = this.add.rectangle(
            btnVerX,
            btnVerY,
            180,
            60,
            0x00aaff
        ).setInteractive();

        const btnVerTexto = this.add.text(
            btnVerX,
            btnVerY,
            "▶ Ver video",
            {
                font: "24px Arial",
                color: "#ffffff"
            }
        ).setOrigin(0.5).setInteractive();

        const reproducirVideo = () => {
            this.video.setCurrentTime(0);
            this.video.play();

            // Ocultar botón VER mientras reproduce
            btnVerFondo.setVisible(false);
            btnVerTexto.setVisible(false);
        };

        btnVerFondo.on("pointerdown", reproducirVideo);
        btnVerTexto.on("pointerdown", reproducirVideo);

        // =========================
        // BOTÓN VOLVER AL INICIO (OCULTO)
        // =========================
        const btnInicioX = w / 2;
        const btnInicioY = h * 0.93; // MÁS ABAJO



        const btnInicioFondo = this.add.rectangle(
            btnInicioX,
            btnInicioY,
            280,
            60,
            0x28a745
        ).setInteractive().setVisible(false);

        const btnInicioTexto = this.add.text(
            btnInicioX,
            btnInicioY,
            "Volver al inicio ➜",
            {
                font: "22px Arial",
                color: "#ffffff"
            }
        ).setOrigin(0.5).setInteractive().setVisible(false);

        // Mostrar botón al terminar el video
        this.video.on("complete", () => {
            btnInicioFondo.setVisible(true);
            btnInicioTexto.setVisible(true);
        });

        btnInicioFondo.on("pointerdown", () => {
            this.scene.start("IntroScene");
        });

        btnInicioTexto.on("pointerdown", () => {
            this.scene.start("IntroScene");
        });
    }
}
