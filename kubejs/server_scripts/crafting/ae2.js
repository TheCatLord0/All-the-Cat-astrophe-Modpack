ServerEvents.recipes(event => {
    event.replaceInput(
        {output: 'appflux:insulating_resin'},
        'minecraft:slime_ball',
        'mekanism:dust_lithium'
    )
    event.replaceInput(
        {output: 'appflux:insulating_resin'},
        ['minecraft:cactus', 'minecraft:bone_meal'],
        'minecraft:moss_block'
    )
    {
        const t = 'ae2:logic_processor'
        event.recipes.create.sequenced_assembly(
            ['ae2:cell_component_1k'],
            t,
            [
                event.recipes.create.deploying(t, [t, 'ae2:certus_quartz_crystal']),
                event.recipes.create.deploying(t, [t, 'minecraft:redstone']),
                event.recipes.create.cutting(t, t),
            ]
        )
            .transitionalItem(t)
            .loops(2)
    }
    {
        const t = 'ae2:calculation_processor'
        event.recipes.create.sequenced_assembly(
            ['ae2:cell_component_4k'],
            t,
            [
                event.recipes.create.deploying(t, [t, 'ae2:cell_component_1k']),
                event.recipes.create.deploying(t, [t, 'minecraft:redstone']),
                event.recipes.create.cutting(t, t),
                event.recipes.create.cutting(t, t),
            ]
        )
            .transitionalItem(t)
            .loops(2)
    }
    {
        const t = 'ae2:calculation_processor'
        event.recipes.create.sequenced_assembly(
            ['ae2:cell_component_16k'],
            t,
            [
                event.recipes.create.deploying(t, [t, 'ae2:cell_component_4k']),
                event.recipes.create.deploying(t, [t, 'minecraft:glowstone_dust']),
                event.recipes.create.cutting(t, t),
                event.recipes.create.cutting(t, t),
            ]
        )
            .transitionalItem(t)
            .loops(2)
    }
    {
        const t = 'ae2:calculation_processor'
        event.recipes.create.sequenced_assembly(
            ['ae2:cell_component_64k'],
            t,
            [
                event.recipes.create.deploying(t, [t, 'ae2:cell_component_16k']),
                event.recipes.create.deploying(t, [t, 'minecraft:glowstone_dust']),
                event.recipes.create.cutting(t, t),
                event.recipes.create.filling(t, [t, Fluid.of('minecraft:water', 500)]),
                event.recipes.create.cutting(t, t),
            ]
        )
            .transitionalItem(t)
            .loops(2)
    }
    {
        const t = 'ae2:calculation_processor'
        event.recipes.create.sequenced_assembly(
            ['ae2:cell_component_256k'],
            t,
            [
                event.recipes.create.deploying(t, [t, 'ae2:cell_component_64k']),
                event.recipes.create.deploying(t, [t, 'ae2:sky_dust']),
                event.recipes.create.pressing(t, t),
                event.recipes.create.filling(t, [t, Fluid.of('minecraft:lava', 500)]),
                event.recipes.create.cutting(t, t),
                event.recipes.create.pressing(t, t),
            ]
        )
            .transitionalItem(t)
            .loops(2)
    }
    {
        const t = 'megacells:accumulation_processor'
        event.recipes.create.sequenced_assembly(
            ['megacells:cell_component_1m'],
            t,
            [
                event.recipes.create.deploying(t, [t, 'ae2:cell_component_256k']),
                event.recipes.create.deploying(t, [t, 'ae2:sky_dust']),
                event.recipes.create.deploying(t, [t, 'ae2:sky_dust']),
                event.recipes.create.filling(t, [t, Fluid.of('minecraft:lava', 1000)]),
                event.recipes.create.filling(t, [t, Fluid.of('minecraft:water', 1000)]),
                event.recipes.create.pressing(t, t),
            ]
        )
            .transitionalItem(t)
            .loops(2)
    }
    {
        const t = 'megacells:accumulation_processor'
        event.recipes.create.sequenced_assembly(
            ['megacells:cell_component_4m'],
            t,
            [
                event.recipes.create.deploying(t, [t, 'megacells:cell_component_1m']),
                event.recipes.create.deploying(t, [t, 'ae2:ender_dust']),
                event.recipes.create.deploying(t, [t, 'ae2:ender_dust']),
                event.recipes.create.filling(t, [t, Fluid.of('minecraft:lava', 1000)]),
                event.recipes.create.filling(t, [t, Fluid.of('minecraft:water', 1000)]),
                event.recipes.create.pressing(t, t),
            ]
        )
            .transitionalItem(t)
            .loops(2)
    }
    {
        const t = 'megacells:accumulation_processor'
        event.recipes.create.sequenced_assembly(
            ['megacells:cell_component_16m'],
            t,
            [
                event.recipes.create.deploying(t, [t, 'megacells:cell_component_4m']),
                event.recipes.create.deploying(t, [t, 'ae2:ender_dust']),
                event.recipes.create.deploying(t, [t, 'ae2:ender_dust']),
                event.recipes.create.filling(t, [t, Fluid.of('minecraft:lava', 1000)]),
                event.recipes.create.filling(t, [t, Fluid.of('minecraft:water', 1000)]),
                event.recipes.create.pressing(t, t),
            ]
        )
            .transitionalItem(t)
            .loops(2)
    }
    {
        const t = 'megacells:accumulation_processor'
        event.recipes.create.sequenced_assembly(
            ['megacells:cell_component_64m'],
            t,
            [
                event.recipes.create.deploying(t, [t, 'megacells:cell_component_16m']),
                event.recipes.create.deploying(t, [t, 'ae2:matter_ball']),
                event.recipes.create.deploying(t, [t, 'ae2:matter_ball']),
                event.recipes.create.filling(t, [t, Fluid.of('minecraft:lava', 1000)]),
                event.recipes.create.filling(t, [t, Fluid.of('minecraft:water', 1000)]),
                event.recipes.create.pressing(t, t),
            ]
        )
            .transitionalItem(t)
            .loops(2)
    }
    {
        const t = 'megacells:accumulation_processor'
        event.recipes.create.sequenced_assembly(
            ['megacells:cell_component_256m'],
            t,
            [
                event.recipes.create.deploying(t, [t, 'megacells:cell_component_64m']),
                event.recipes.create.deploying(t, [t, 'ae2:matter_ball']),
                event.recipes.create.deploying(t, [t, 'ae2:matter_ball']),
                event.recipes.create.filling(t, [t, Fluid.of('minecraft:lava', 1000)]),
                event.recipes.create.filling(t, [t, Fluid.of('minecraft:water', 1000)]),
                event.recipes.create.pressing(t, t),
            ]
        )
            .transitionalItem(t)
            .loops(2)
    }
})