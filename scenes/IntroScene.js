class IntroScene extends Phaser.Scene {
    constructor() {
        super("IntroScene");
    }

    preload() {
        this.load.video("introVideo", "assets/video.mp4");
    }

    create() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        //  TÍTULO
        this.add.text(width / 2, 50, "Conozcamos al Capibara", {
            font: "26px Arial",
            color: "#000000",
            align: "center"
        }).setOrigin(0.5);

        // VIDEO
        this.video = this.add.video(width / 2, height * 0.42, "introVideo");

        const videoWidth = width * 0.3;
        const videoHeight = height * 0.40;
        this.video.setDisplaySize(videoWidth, videoHeight);

        this.video.stop();
        this.video.setVolume(1);
        this.video.setMute(false);
        this.video.setLoop(false);

        // TEXTO AYUDA
        this.add.text(
            width / 2,
            height * 0.84,
            "Toca el botón para ver al capibara",
            {
                font: "18px Arial",
                color: "#000",
                align: "center"
            }
        ).setOrigin(0.5);

        // BOTÓN VER VIDEO (NO CAMBIA NADA)
        const btnVerVideo_x = width * 0.35;
        const btnVerVideo_y = height * 0.91;

        const btnFondo = this.add.rectangle(
            btnVerVideo_x, btnVerVideo_y,
            180, 60,
            0x00aaff
        ).setInteractive();

        const btnTexto = this.add.text(
            btnVerVideo_x, btnVerVideo_y,
            "▶ Ver video",
            {
                font: "22px Arial",
                color: "#ffffff"
            }
        ).setOrigin(0.5).setInteractive();

        const reproducirVideo = () => {
            this.video.setCurrentTime(0);
            this.video.play();
        };

        btnFondo.on("pointerdown", reproducirVideo);
        btnTexto.on("pointerdown", reproducirVideo);

        // ⭐ AL TERMINAR VIDEO → mostrar botón "Siguiente ➜"
        this.video.on("complete", () => {

            // BOTÓN SIGUIENTE (AL LADO DEL BOTÓN VER VIDEO)
            const btnNext_x = width * 0.65;
            const btnNext_y = height * 0.91;

            const nextBtnFondo = this.add.rectangle(
                btnNext_x, btnNext_y,
                180, 60,
                0x28a745
            ).setInteractive();

            const nextBtnTexto = this.add.text(
                btnNext_x, btnNext_y,
                "Siguiente ➜",
                {
                    font: "22px Arial",
                    color: "#ffffff"
                }
            ).setOrigin(0.5).setInteractive();

            nextBtnFondo.on("pointerdown", () => {
                this.scene.start("AvatarScene");
            });

            nextBtnTexto.on("pointerdown", () => {
                this.scene.start("AvatarScene");
            });
        });
    }
}
