ServerEvents.recipes(event => {
    let removedID = [
        "ars_nouveau:novice_spell_book",
        "ars_nouveau:novice_spellbook_alt",
        "ars_nouveau:apprentice_spell_book",
        "ars_nouveau:apprentice_book_upgrade",
        "ars_nouveau:archmage_spell_book",
        "ars_nouveau:archmage_book_upgrade",
        'not_enough_glyphs:spell_binder'
    ]
    removedID.forEach(removedID => {
        event.remove({id: removedID})
    })
    event.custom({
        type: "ars_nouveau:enchanting_apparatus",
        keepNbtOfReagent: true,
        pedestalItems: [
            {
                item: "minecraft:iron_sword"
            },
            {
                item: "minecraft:iron_axe"
            },
            {
                item: "minecraft:iron_pickaxe"
            },
            {
                item: "minecraft:iron_shovel"
            },
            {
                item: "malum:soulwoven_silk"
            },
            {
                item: "malum:soulwoven_silk"
            },
            {
                item: "ars_nouveau:source_gem"
            },
            {
                item: "ars_nouveau:source_gem"
            }
        ],
        reagent: {
            item: "minecraft:book"
        },
        result: {
            count: 1,
            id: "ars_nouveau:novice_spell_book",
        },
        sourceCost: 10000
    })
    event.custom({
        type: "ars_nouveau:enchanting_apparatus",
        keepNbtOfReagent: true,
        pedestalItems: [
            {
                item: "malum:soulwoven_silk"
            },
            {
                item: "eidolon_repraised:shadow_gem"
            },
            {
                item: "malum:hallowed_gold_ingot"
            },
            {
                item: "malum:hallowed_gold_ingot"
            },
            {
                item: "malum:soulwoven_silk"
            },
            {
                item: "occultism:spirit_attuned_gem"
            },
            {
                item: "minecraft:blaze_rod"
            },
            {
                item: "minecraft:blaze_rod"
            }
        ],
        reagent: {
            item: "ars_nouveau:novice_spell_book"
        },
        result: {
            count: 1,
            id: "ars_nouveau:apprentice_spell_book",
        },
        sourceCost: 50000
    })
    event.custom({
        type: "ars_nouveau:enchanting_apparatus",
        keepNbtOfReagent: true,
        pedestalItems: [
            {
                item: "malum:fused_consciousness"
            },
            {
                item: "occultism:afrit_essence"
            },
            {
                item: "minecraft:nether_star"
            },
            {
                item: "ars_nouveau:wilden_tribute"
            },
            {
                item: "minecraft:echo_shard"
            },
            {
                item: "minecraft:echo_shard"
            }
        ],
        reagent: {
            item: "ars_nouveau:apprentice_spell_book"
        },
        result: {
            count: 1,
            id: "ars_nouveau:archmage_spell_book",
        },
        sourceCost: 100000
    })
    event.custom({
        type: "ars_nouveau:enchanting_apparatus",
        keepNbtOfReagent: true,
        pedestalItems: [
            {
                item: "irons_spellbooks:hogskin"
            },
            {
                item: "malum:soulwoven_silk"
            },
            {
                item: "irons_spellbooks:hogskin"
            },
            {
                item: "malum:soulwoven_silk"
            },
            {
                item: "irons_spellbooks:hogskin"
            },
            {
                item: "malum:soulwoven_silk"
            },
            {
                item: "irons_spellbooks:hogskin"
            },
            {
                item: "malum:soulwoven_silk"
            }
        ],
        reagent: {
            item: "minecraft:book"
        },
        result: {
            count: 1,
            id: "not_enough_glyphs:spell_binder",
        },
        sourceCost: 0
    })
})