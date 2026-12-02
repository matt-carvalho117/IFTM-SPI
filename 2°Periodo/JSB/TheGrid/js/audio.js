const audio = {
    musicaIntro: new Howl({
        src: ["assets/audio/intro.mp3"],
        loop: false,
        autoplay: false,
        volume: 1
    }),
    renegade: new Howl({
        src: ["assets/audio/renagade.m4a"],
        loop: false,
        autoplay: false,
        volume: 1
    }),
    cruelSummer: new Howl({
        src: ["assets/audio/cruel-summer.m4a"],
        loop: false,
        autoplay: false,
        volume: 1
    }),
    menu: new Howl({
        src: ["assets/audio/menu.m4a"],
        loop: true,
        autoplay: false,
        volume: 0.7
    }),
    hover: new Howl({
        src: ["assets/audio/hover.wav"],
        loop: false,
        autoplay: false,
        volume: 1
    }),
    select: new Howl({
        src: ["assets/audio/select.wav"],
        loop: false,
        autoplay: false,
        volume: 1
    })

}
export default audio;