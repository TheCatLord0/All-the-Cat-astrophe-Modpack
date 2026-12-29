const StructureGates = {
    'irons_spellbooks:catacombs': [['block_factorys_bosses:yeti', 'block_factorys_bosses:sandworm']],
    'block_factorys_bosses:underworld_arena': [['block_factorys_bosses:yeti', 'block_factorys_bosses:sandworm']]
}
const BossGates = {
    'irons_spellbooks:dead_king': [['block_factorys_bosses:yeti', 'block_factorys_bosses:sandworm']],
    'block_factorys_bosses:kraken': [['block_factorys_bosses:yeti', 'block_factorys_bosses:sandworm'], ['block_factorys_bosses:pirate_captain']],
    'ars_nouveau:wilden_boss': [['block_factorys_bosses:yeti', 'block_factorys_bosses:sandworm']],
    'minecraft:wither': [['irons_spellbooks:dead_king']],
    'aquamirae:captain_cornelia': [['irons_spellbooks:dead_king']],
    'block_factorys_bosses:underworld_knight': [['block_factorys_bosses:yeti', 'block_factorys_bosses:sandworm']],
    'cataclysm:netherite_monstrosity': [['block_factorys_bosses:underworld_knight']],
    'cataclysm:the_harbinger': [['minecraft:wither'], ['cataclysm:netherite_monstrosity']],
    'cataclysm:ignis': [['cataclysm:netherite_monstrosity']],
    'block_factorys_bosses:infernal_dragon': [['cataclysm:netherite_monstrosity']],
    'cataclysm:the_leviathan': [['cataclysm:netherite_monstrosity']],
    'cataclysm:ancient_remnant': [['cataclysm:netherite_monstrosity']],
    'irons_spellbooks:fire_boss': [['cataclysm:ignis'], ['irons_spellbooks:dead_king']],
    'discerning_the_eldritch:blood_matriarch': [['irons_spellbooks:fire_boss'], ['irons_spellbooks:dead_king']],
    'discerning_the_eldritch:ascended_one': [['discerning_the_eldritch:blood_matriarch']],
    'cataclysm:maledictus': [['irons_spellbooks:fire_boss'], ['cataclysm:the_leviathan', 'cataclysm:ancient_remnant', 'block_factorys_bosses:infernal_dragon']],
    'minecraft:ender_dragon': [['irons_spellbooks:fire_boss'], ['cataclysm:the_leviathan', 'cataclysm:ancient_remnant', 'block_factorys_bosses:infernal_dragon']],
    'cataclysm:scylla': [['minecraft:ender_dragon'], ['cataclysm:the_leviathan']],
    'cataclysm:ender_guardian': [['minecraft:ender_dragon']],
}
EntityEvents.death(event => {
    const player = event.source.player
    if (player) {
        player.persistentData.putBoolean(String(event.entity.type), true)
    }
})

function locked(player) {
    if (!player || !player.isPlayer()) return false
    if (player.isCreative() || player.isSpectator()) return false

    for (const structure in StructureGates) {
        if (StructureGates[structure].every(group => group.some(boss => player.persistentData.getBoolean(boss)))) continue

        player.runCommandSilent('tag @s remove locked_area')
        player.runCommandSilent(`execute at @s if predicate {"condition":"minecraft:location_check","predicate":{"structures":"${structure}"}} run tag @s add locked_area`)
        if (player.getTags().contains('locked_area')) return true
    }
    return false
}

NativeEvents.onEvent(DamageEvent, event => {
    const source = event.getSource()
    if (source.is(DamageTypes.GENERIC_KILL)) return

    const attacker = source.player
    const player = attacker || (event.entity.isPlayer() ? event.entity : null)
    if (!player) return
    const boss = attacker ? event.entity : source.actual
    const spawn = player.server.overworld().sharedSpawnPos

    if (player && !player.isCreative() && !player.isSpectator() && boss) {
        let requirements = BossGates[String(boss.type)]
        if (requirements && !requirements.every(group => group.some(id => player.persistentData.getBoolean(id)))) {
            event.setCanceled(true)
            player.displayClientMessage(Text.of('Defeat the required bosses first.').red(), true)
            if (String(boss.type) === 'minecraft:ender_dragon') {
                player.runCommandSilent(`execute in minecraft:overworld run tp @s ${spawn.x + 0.5} ${spawn.y} ${spawn.z + 0.5}`)
            } else if (!String(boss.type).startsWith('cataclysm') && String(boss.type) !== 'discerning_the_eldritch:ascended_one') {
                boss.discard()
            }
            return
        }
    }
    if (locked(source.player)) {
        event.setCanceled(true)
    } else if (event.getAmount() > 0 && locked(event.entity)) {
        event.setCanceled(true)
        player.runCommandSilent(`execute in minecraft:overworld run tp @s ${spawn.x + 0.5} ${spawn.y} ${spawn.z + 0.5}`)
    }
})
NativeEvents.onEvent(DimensionTravel, event => {
    const player = event.entity

    if (!player.isPlayer()) return
    if (player.isCreative() || player.isSpectator()) return
    if (String(event.getDimension().location()) !== 'minecraft:the_nether') return

    if (player.persistentData.getBoolean('block_factorys_bosses:yeti') || player.persistentData.getBoolean('block_factorys_bosses:sandworm')) return

    event.setCanceled(true)
    player.displayClientMessage(Text.of('Defeat Skor or Sirok before entering the Nether.').red(), true)
})

