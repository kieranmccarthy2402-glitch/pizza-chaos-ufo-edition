namespace SpriteKind {
    export const Pizza = SpriteKind.create()
    export const Bomb = SpriteKind.create()
    export const GoldenPizza = SpriteKind.create()
}

scene.setBackgroundColor(9)

info.setScore(0)
info.setLife(3)

let speed = 40

// Player
let chef = sprites.create(img`
    . . . f f . . .
    . . f 5 5 f . .
    . f 5 5 5 5 f .
    . f 5 f f 5 f .
    . f 5 5 5 5 f .
    . . f 5 5 f . .
    . f f f f f f .
    f . f . . f . f
`, SpriteKind.Player)

chef.setPosition(80, 110)
controller.moveSprite(chef, 120, 0)
chef.setStayInScreen(true)

// Pizza
game.onUpdateInterval(700, function () {
    let pizza = sprites.create(img`
        . . 2 2 2 . .
        . 2 4 4 4 2 .
        2 4 2 4 2 4 2
        2 4 4 4 4 4 2
        2 2 2 2 2 2 2
        . 2 2 2 2 2 .
    `, SpriteKind.Pizza)

    pizza.setPosition(randint(10, 150), 0)
    pizza.vy = speed + randint(0, 30)
})

// Bombs
game.onUpdateInterval(1100, function () {
    let bomb = sprites.create(img`
        . . 1 1 . .
        . 1 9 9 1 .
        1 9 9 9 9 1
        1 9 9 9 9 1
        . 1 9 9 1 .
        . . 8 8 . .
    `, SpriteKind.Bomb)

    bomb.setPosition(randint(10, 150), 0)
    bomb.vy = speed + 10
})

// Golden Pizza
game.onUpdateInterval(5000, function () {
    let gold = sprites.create(img`
        . . 5 5 5 . .
        . 5 4 4 4 5 .
        5 4 5 4 5 4 5
        5 4 4 4 4 4 5
        5 5 5 5 5 5 5
        . 5 5 5 5 5 .
    `, SpriteKind.GoldenPizza)

    gold.setPosition(randint(10, 150), 0)
    gold.vy = speed + 20
})

// Catch pizza
sprites.onOverlap(SpriteKind.Player, SpriteKind.Pizza, function (player, pizza) {
    pizza.destroy(effects.confetti, 100)
    info.changeScoreBy(1)
})

// Hit bomb
sprites.onOverlap(SpriteKind.Player, SpriteKind.Bomb, function (player, bomb) {
    bomb.destroy(effects.fire, 200)
    scene.cameraShake(4, 200)
    info.changeLifeBy(-1)
})

// Golden pizza
sprites.onOverlap(SpriteKind.Player, SpriteKind.GoldenPizza, function (player, gold) {
    gold.destroy(effects.hearts, 200)
    info.changeScoreBy(10)
    info.changeLifeBy(1)
})

// Destroy objects that leave screen
game.onUpdate(function () {
    for (let value of sprites.allOfKind(SpriteKind.Pizza)) {
        if (value.y > 130) {
            value.destroy()
        }
    }

    for (let value of sprites.allOfKind(SpriteKind.Bomb)) {
        if (value.y > 130) {
            value.destroy()
        }
    }

    for (let value of sprites.allOfKind(SpriteKind.GoldenPizza)) {
        if (value.y > 130) {
            value.destroy()
        }
    }
})

// Increase difficulty
game.onUpdateInterval(15000, function () {
    speed += 15
    game.splash("The UFOs got faster!")
})

// Win condition
game.onUpdate(function () {
    if (info.score() >= 100) {
        game.over(true, effects.confetti)
    }
})
