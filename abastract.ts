//interface diea
// interface MediaPlayer {
//     play():void;
//     pause():void;
//     stop():void;
// }

// class MusicPlayer implements MediaPlayer{
//     play() {
//         console.log('jksfdkjashfdkjh')
//     }
//     pause() {
//         console.log('12345')
//     }
//     stop() {
//         console.log('AAAAAAAAAA')
//     }
// }

// const Mes = new MusicPlayer()
// Mes.play()
// arakta dewa jai idea diea

abstract class MediaPlayer{
    abstract play():void
    abstract push():void
    abstract stop():void
}

class Sajid extends MediaPlayer{
    play() {
         console.log('jksfdkjashfdkjh')
    }
    push() {
         console.log('12345')
    }
    stop(){
        console.log('AAAAAAAAAA')
    }
}

const Mes = new Sajid()
Mes.play()
