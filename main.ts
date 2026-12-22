namespace SpriteKind {
    export const Asteroide = SpriteKind.create()
    export const Asteroid = SpriteKind.create()
}
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    projectile2 = sprites.createProjectileFromSprite(assets.image`Laser2`, Ship1, 0, -200)
    music.play(music.melodyPlayable(music.pewPew), music.PlaybackMode.UntilDone)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    projectile = sprites.createProjectileFromSprite(assets.image`Laser`, Ship1, 0, -200)
    music.play(music.melodyPlayable(music.pewPew), music.PlaybackMode.UntilDone)
})
sprites.onOverlap(SpriteKind.Asteroid, SpriteKind.Player, function (sprite, otherSprite) {
    sprites.destroy(sprite, effects.fire, 500)
    info.changeLifeBy(-1)
    scene.cameraShake(4, 500)
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(otherSprite, effects.fire, 500)
    info.changeScoreBy(10)
})
let Asteroid: Sprite = null
let Ship2: Sprite = null
let projectile: Sprite = null
let projectile2: Sprite = null
let Ship1: Sprite = null
game.splash("The history is continue now!")
game.splash("Welcome to Space Hunt 2!")
game.splash("You can use the \"a\" or \"b\" button for destroy the ememys")
game.splash("Warning⚠️: Watch out for the asteroids, there are many of them.")
game.splash("Let's go!")
effects.starField.startScreenEffect()
Ship1 = sprites.create(assets.image`Ship1`, SpriteKind.Player)
controller.moveSprite(Ship1, 200, 200)
Ship1.setPosition(78, 110)
Ship1.setStayInScreen(true)
info.setLife(6)
info.setScore(0)
game.onUpdateInterval(2000, function () {
    Ship2 = sprites.createProjectileFromSide(assets.image`Ship2`, 0, 30)
    Ship2.x = randint(10, 150)
    Ship2.setKind(SpriteKind.Enemy)
})
game.onUpdateInterval(1000, function () {
    Asteroid = sprites.createProjectileFromSide(assets.image`Asteroid`, 0, 20)
    Asteroid.x = randint(10, 150)
    Asteroid.setKind(SpriteKind.Asteroid)
})
forever(function () {
    if (info.score() == 1000) {
        game.gameOver(true)
        game.setGameOverMessage(true, "Winner")
        game.setGameOverEffect(true, effects.confetti)
    }
})
