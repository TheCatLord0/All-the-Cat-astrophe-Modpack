ServerEvents.recipes(event => {
    {
        const t = 'create:empty_blaze_burner'
        event.recipes.create.sequenced_assembly(
            ['create:blaze_burner'],
            t,
            [
                event.recipes.create.deploying(t, [t, Ingredient.of('#c:plates/steel')]),
                event.recipes.create.filling(t, [t, Fluid.of('minecraft:lava', 1000)]),
                event.recipes.create.pressing(t, t),
                event.recipes.create.deploying(t, [t, Ingredient.of('#c:plates/steel')]),
            ]
        )
            .transitionalItem(t)
            .loops(4)
    }
})