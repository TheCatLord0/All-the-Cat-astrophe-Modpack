ServerEvents.recipes(event => {
    event.remove({output: /fusion_shrine/})
    const fusionShrines = ['calcite', 'basalt']
    fusionShrines.forEach(type => {
        event.custom({
            type: "spectrum:pedestal",
            group: "fusion_shrines",
            time: 600,
            tier: "simple",
            colors: {
                "spectrum:cyan": 4,
                "spectrum:magenta": 4,
                "spectrum:yellow": 4
            },
            experience: 2.0,
            pattern: [
                "GCG",
                "XAX",
                "BTB"
            ],
            key: {
                T: "spectrum:polished_topaz",
                A: "spectrum:polished_amethyst",
                C: "spectrum:polished_citrine",
                B: `spectrum:polished_${type}`,
                X: "spectrum:polished_calcite",
                G: "malum:hallowed_gold_ingot"
            },
            result: {
                id: `spectrum:fusion_shrine_${type}`,
                count: 1
            },
            required_advancement: "spectrum:unlocks/blocks/fusion_shrine",
            disable_yield_upgrades: true
        })
    })
    event.custom({
        type: "spectrum:fusion_shrine",
        time: 40,
        fluid: {
            fluid: "minecraft:water"
        },
        ingredients: [
            "minecraft:diamond",
            {item: "eidolon_repraised:soul_shard", count: 2},
            "eidolon_repraised:death_essence",
        ],
        result: {
            id: "eidolon_repraised:shadow_gem",
        }
    })
    event.custom({
        type: "spectrum:fusion_shrine",
        time: 40,
        fluid: {
            fluid: "minecraft:water"
        },
        ingredients: [
            "spectrum:blue_pigment",
            "spectrum:black_pigment",
            "minecraft:glass_bottle",
        ],
        result: {
            id: "eidolon_repraised:magic_ink",
            count: 2
        }
    })
    event.custom({
        type: "spectrum:fusion_shrine",
        time: 40,
        fluid: {
            fluid: "minecraft:water"
        },
        ingredients: [
            {item: "minecraft:gold_ingot", count: 2},
            {item: "minecraft:redstone", count: 2},
            "eidolon_repraised:arcane_gold_ingot",
        ],
        result: {
            id: "eidolon_repraised:shadow_gem",
            count: 4
        }
    })
    event.custom({
        type: "spectrum:fusion_shrine",
        time: 40,
        fluid: {
            fluid: "minecraft:water"
        },
        ingredients: [
            "minecraft:rotten_flesh",
            "minecraft:bone_meal",
            "minecraft:charcoal",
        ],
        result: {
            id: "eidolon_repraised:death_essence",
            count: 2
        }
    })
    event.custom({
        type: "spectrum:fusion_shrine",
        time: 40,
        fluid: {
            fluid: "minecraft:water"
        },
        ingredients: [
            "minecraft:ender_pearl",
            "eidolon_repraised:enchanted_ash",
        ],
        result: {
            id: "eidolon_repraised:ender_calx",
            count: 4
        }
    })
    event.custom({
        type: "spectrum:fusion_shrine",
        time: 40,
        fluid: {
            fluid: "minecraft:water"
        },
        ingredients: [
            "minecraft:quartz",
            {item: "eidolon_repraised:soul_shard", count: 2},
            "minecraft:redstone",
            "minecraft:lapis_lazuli",
        ],
        result: {
            id: "eidolon_repraised:lesser_soul_gem",
        }
    })
    event.custom({
        type: "spectrum:fusion_shrine",
        time: 100,
        fluid: {
            fluid: "minecraft:water"
        },
        ingredients: [
            {item: "spectrum:gray_pigment", count: 2},
            "irons_spellbooks:arcane_essence",
        ],
        result: {
            id: "irons_spellbooks:common_ink"
        }
    })
    event.custom({
        type: "spectrum:fusion_shrine",
        time: 100,
        fluid: {
            fluid: "minecraft:water"
        },
        ingredients: [
            {item: "irons_spellbooks:common_ink", count: 2},
            {item: "spectrum:green_pigment", count: 2},
            "minecraft:copper_ingot",
        ],
        result: {
            id: "irons_spellbooks:uncommon_ink"
        }
    })
    event.custom({
        type: "spectrum:fusion_shrine",
        time: 100,
        fluid: {
            fluid: "minecraft:water"
        },
        ingredients: [
            {item: "irons_spellbooks:uncommon_ink", count: 2},
            {item: "spectrum:light_blue_pigment", count: 2},
            "ars_nouveau:source_gem",
        ],
        result: {
            id: "irons_spellbooks:rare_ink"
        }
    })
    event.custom({
        type: "spectrum:fusion_shrine",
        time: 100,
        fluid: {
            fluid: "minecraft:water"
        },
        ingredients: [
            {item: "irons_spellbooks:rare_ink", count: 2},
            {item: "spectrum:purple_pigment", count: 2},
            "eidolon_repraised:arcane_gold_ingot",
        ],
        result: {
            id: "irons_spellbooks:epic_ink"
        }
    })
    event.custom({
        type: "spectrum:fusion_shrine",
        time: 100,
        fluid: {
            fluid: "minecraft:water"
        },
        ingredients: [
            {item: "irons_spellbooks:epic_ink", count: 2},
            {item: "spectrum:orange_pigment", count: 2},
            "malum:malignant_pewter_nugget",
        ],
        result: {
            id: "irons_spellbooks:legendary_ink"
        }
    })
    event.custom({
        type: "spectrum:fusion_shrine",
        required_advancement: "cataclysm:kill_ignis",
        time: 500,
        fluid: {
            fluid: "minecraft:lava"
        },
        ingredients: [
            {item: "minecraft:netherite_scrap", count: 2},
            {item: "minecraft:gold_ingot", count: 4},
        ],
        result: {
            id: "minecraft:netherite_ingot"
        }
    })
})