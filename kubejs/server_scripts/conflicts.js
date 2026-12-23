{
    let conflictingItems = [
        /^quark:.*calcite/,
        /^quark:.*chest/,
        `nomansland:sconce_torch`,
        `nomansland:sconce_soul_torch`,
        /createcasing:.*shaft/,
        /copperoverthrow:.*copper_chain/,
    ]
    let conflictingIDs = [
        'minecraft:furnace',
        /^handcrafted:.*trim/,
        'quark:tweaks/crafting/glass/mixed_dirty_glass',
        'malum:runic_tainted_rock_bricks_wall',
        'malum:runic_tainted_rock_tiles_wall',
        'malum:runic_twisted_rock_tiles_wall',
        'malum:runic_twisted_rock_bricks_wall',
        'malum:runic_small_twisted_rock_bricks_wall',
        'malum:runic_small_tainted_rock_bricks_wall',
        'ars_nouveau:smooth_sourcestone_to_sourcestone',
        'minecraft:cake',
        'vanillabackport:cake',
        'immersiveengineering:crafting/ingot_silver_to_storage_silver',
        'eidolon_repraised:raw_silver_block',
        'immersiveengineering:crafting/nugget_lead_to_ingot_lead',
        'minecraft:pumpkin_pie',
        'vanillabackport:pumpkin_pie',
        'create_connected:crafting/kinetics/item_silo',
        'quark:tweaks/crafting/utility/misc/charcoal_to_black_dye',
        'vanillabackport:mushroom_stew',
        'immersiveengineering:crafting/ingot_lead_to_storage_lead',
        'handcrafted:wood_plate',
        'immersiveengineering:crafting/nugget_silver_to_ingot_silver',
        'immersiveengineering:crafting/raw_lead_to_raw_block_lead',
        'quark:tweaks/smelting/bone_meal_utility',
        "/^spectrum:smelting/blackslag_ores/.*/",
        'occultism:smelting/silver_ingot_from_dust',
        'mekanism:processing/uranium/ingot/from_ore_smelting',
        'immersiveengineering:smelting/ingot_lead3',
        'immersiveengineering:smelting/ingot_lead2',
        'mekanism:processing/lead/ingot/from_ore_smelting',
        'mekanism:processing/lead/ingot/from_dust_smelting',
        'immersiveengineering:smelting/ingot_silver',
        'immersiveengineering:smelting/ingot_silver3',
        'immersiveengineering:smelting/ingot_lead',
        'mekanism:processing/lead/ingot/from_ore_blasting',
        'immersiveengineering:smelting/ingot_lead_from_blasting',
        'occultism:blasting/silver_ingot_from_dust',
        'mekanism:processing/uranium/ingot/from_ore_blasting',
        'immersiveengineering:smelting/ingot_silver_from_blasting3',
        "/^spectrum:blasting/blackslag_ores/.*/",
        'mekanism:processing/lead/ingot/from_dust_blasting',
        'immersiveengineering:smelting/ingot_silver_from_blasting',
        'immersiveengineering:smelting/ingot_lead_from_blasting3',


    ]
    ServerEvents.recipes(event => {
        // Remove Conflicting Recipes via conflictingItems array
        conflictingItems.forEach(item => {
            event.remove({ output: item })
        })
        // Remove Conflicting Recipes via conflictingIDs array
        conflictingIDs.forEach(id => {
            event.remove({ id: id })
        })
        // Sheet Adjustment
        event.remove({ id: /^handcrafted:.*sheet/ })
        let colors = [
            'white', 'orange', 'magenta', 'light_blue',
            'yellow', 'lime', 'pink', 'gray',
            'light_gray', 'cyan', 'purple', 'blue',
            'brown', 'green', 'red', 'black'
        ]

        colors.forEach(color => {
            let sheet = `handcrafted:${color}_sheet`
            let wool = `minecraft:${color}_wool`
            event.shaped(Item.of(sheet, 8), [
                ' W ',
                'W W'
            ], {
                W: wool
            }).id(`thecatlord:${color}_sheet`)
        })
        // Chisel Adjustment
        event.remove({ output: 'rechiseled:chisel' })
        event.shaped('rechiseled:chisel', [
            'I',
            'S'
        ],
            {
                I: `createdeco:industrial_iron_sheet`,
                S: `#c:rods/wooden`
            })
        // Copper Trapdoor Adjustment
        event.remove({ output: 'minecraft:copper_trapdoor' })
        event.shaped('minecraft:copper_trapdoor', [
            'CC',
            'CC'
        ],
            {
                C: `minecraft:copper_ingot`
            })
        // Beautify Bookstack Adjustment
        event.remove({ output: 'beautify:bookstack' })
        event.shaped('beautify:bookstack', [
            'BBB'
        ],
            {
                B: `minecraft:book`
            })
        // Eidolon Candle Adjustment
        event.remove({ output: 'eidolon_repraised:candle' })
        event.shaped('eidolon_repraised:candle', [
            'S',
            'T',
            'T'
        ],
            {
                S: `minecraft:string`,
                T: `#c:tallow`
            })
            // Cataclysm Stone Tiles Adjustment
        event.remove({ id: 'cataclysm:stone_tiles' })
        event.shaped(Item.of('cataclysm:stone_tiles', 6), [
            'SS',
            'SS'
        ],
            {
                S: `supplementaries:stone_tile`
            })
    })

    RecipeViewerEvents.removeEntries('item', event => {
        // Remove Conflicting Recipes via conflictingItems array
        conflictingItems.forEach(item => {
            Ingredient.of(item).itemIds.forEach(id => {
                event.remove(id)
            })
        })
    })
}