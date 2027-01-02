LootJS.modifiers(event => {
    const plushies = [['cat', 'TheCatLord0'], ['odin', 'Odinshi'], ['forest', 'ForestQueen558'], ['rex', 'Rex_The_Knight555'], ['void', 'VoidHex_']]

    plushies.forEach(([plush, playerName]) => {
        event.addEntityModifier(['minecraft:player', 'minecraft:snow_golem'])
            .matchEntityCustom(entity => entity != null && entity.getName().getString() === playerName)
            .killedByPlayer()
            .addLoot(`kubejs:${plush}_plush`)
    })
})