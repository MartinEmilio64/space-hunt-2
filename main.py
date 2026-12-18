@namespace
class SpriteKind:
    Asteroide = SpriteKind.create()

def on_on_overlap(sprite, otherSprite):
    pass
sprites.on_overlap(SpriteKind.player, SpriteKind.player, on_on_overlap)

Asteroide2: Sprite = None
effects.star_field.start_screen_effect()
Ship1 = sprites.create(assets.image("""
    Ship1
    """), SpriteKind.player)
controller.move_sprite(Ship1, 500, 500)
Ship1.set_position(78, 110)
Ship1.set_stay_in_screen(True)
info.set_life(6)
info.set_score(0)

def on_update_interval():
    global Asteroide2
    Asteroide2 = sprites.create_projectile_from_side(assets.image("""
        Asteroide
        """), 0, 20)
    Asteroide2.x = randint(10, 150)
    Asteroide2.set_kind(SpriteKind.Asteroide)
game.on_update_interval(5000, on_update_interval)
