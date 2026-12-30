ServerEvents.recipes(event => {
    let removedID = [
        "irons_spellbooks:iron_spell_book",
        "irons_spellbooks:gold_spell_book",
        "irons_spellbooks:scroll_forge",
    ]
    removedID.forEach(removedID => {
        event.remove({id: removedID})
    })
    event.shaped('irons_spellbooks:scroll_forge', [
            'DDD',
            ' C ',
            'ECE'
        ],
        {
            D: `minecraft:polished_deepslate`,
            C: `minecraft:crying_obsidian`,
            E: `eidolon_repraised:ender_calx`,
        })
    event.replaceInput(
        {output: 'irons_spellbooks:arcane_anvil'},
        'minecraft:diamond',
        'occultism:spirit_attuned_gem'
    )
    const armorEssence = {
        pyromancer: 'ars_nouveau:fire_essence',
        cryomancer: 'ars_nouveau:water_essence',
        electromancer: 'ars_nouveau:air_essence',
        plagued: 'ars_nouveau:earth_essence',
        shadowwalker: 'ars_nouveau:abjuration_essence',
        priest: 'ars_nouveau:conjuration_essence',
        archevoker: 'ars_nouveau:manipulation_essence',
        cultist: 'ars_elemental:anima_essence',
    }
    Object.entries(armorEssence).forEach(([armor, essence]) =>
        event.replaceInput(
            {output: new RegExp(`^irons_spellbooks:${armor}_.*$`)},
            'irons_spellbooks:arcane_essence',
            essence
        ))
    const inkUpgrade = {
        legendary: ['irons_spellbooks:epic_ink', 'malum:malignant_pewter_nugget'],
        epic: ['irons_spellbooks:rare_ink', 'eidolon_repraised:arcane_gold_ingot'],
        rare: ['irons_spellbooks:uncommon_ink', 'ars_nouveau:source_gem']
    }
    Object.entries(inkUpgrade).forEach(([ink, [reagent, item]]) => {
            event.remove({id: `irons_spellbooks:alchemist_cauldron/brew_${ink}_ink`})

                event.custom({
                    type: "irons_spellbooks:alchemist_cauldron_brew",
                    base_fluid: {
                        amount: 1000,
                        id: reagent
                    },
                    input: {
                        item: item
                    },
                    results: [
                        {
                            amount: 250,
                            id: `irons_spellbooks:${ink}_ink`
                        }
                    ]
                })
        }
    )
    event.replaceInput(
        {output: /irons_spellbooks:wizard_.*/},
        'irons_spellbooks:magic_cloth',
        'malum:soulwoven_silk'
    )
    event.shaped('irons_spellbooks:iron_spell_book', [
            'CRL',
            'CPP',
            'CRL'
        ],
        {
            C: `minecraft:chain`,
            L: `#c:leathers `,
            P: `minecraft:paper`,
            R: `irons_spellbooks:blank_rune`
        })
    event.shaped('irons_spellbooks:gold_spell_book', [
            'GSH',
            'TPP',
            'GSH'
        ],
        {
            G: `eidolon_repraised:arcane_gold_ingot`,
            H: `irons_spellbooks:hogskin`,
            T: `malum:soul_stained_steel_ingot`,
            P: `minecraft:paper`,
            S: `malum:soulwoven_silk`
        })
    event.replaceInput(
        {output: 'irons_spellbooks:diamond_spell_book'},
        'minecraft:diamond',
        'eidolon_repraised:shadow_gem'
    )
    event.replaceInput(
        {output: 'irons_spellbooks:diamond_spell_book'},
        'irons_spellbooks:magic_cloth',
        'malum:paracausal_flame'
    )
    event.replaceInput(
        {output: 'irons_spellbooks:netherite_spell_book'},
        'irons_spellbooks:magic_cloth',
        'malum:large_strange_crystal'
    )
    event.replaceInput(
        {output: 'irons_spellbooks:netherite_spell_book'},
        'irons_spellbooks:lightning_bottle',
        'malum:fused_consciousness'
    )
    event.replaceInput(
        {output: 'irons_spellbooks:netherite_spell_book'},
        'irons_spellbooks:blood_vial',
        'occultism:afrit_essence'
    )
})