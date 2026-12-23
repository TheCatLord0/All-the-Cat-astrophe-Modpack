const SpellCasterRegistry = Java.loadClass('com.hollingsworth.arsnouveau.api.registry.SpellCasterRegistry')
const SpellCastEvent = Java.loadClass('com.hollingsworth.arsnouveau.api.event.SpellCastEvent')

const GLYPH_COOLDOWNS = {
    'toomanyglyphs:glyph_ray': 4,
    'ars_elemental:glyph_homing_projectile': 8,
    'ars_elemental:glyph_arc_projectile': 8,
    'ars_elemental:glyph_propagator_arc': 4,
    'ars_elemental:glyph_propagator_homing': 8,
    'not_enough_glyphs:glyph_propagate_plane': 8,
    'not_enough_glyphs:glyph_trail': 40,

    // More Spells
    'ars_nouveau:glyph_burst': 20,
    'ars_nouveau:glyph_wall': 20,
    'ars_nouveau:glyph_linger': 20,
    'ars_nouveau:glyph_orbit': 20,

    //Recipe
    'ars_nouveau:glyph_cut': 2,
    'ars_nouveau:glyph_crush': 2,

    // Raw Damage
    'ars_nouveau:glyph_harm': 3,
    'ars_nouveau:glyph_wind_shear': 4,
    'ars_elemental:glyph_spike': 12,
    'ars_nouveau:glyph_fangs': 15,
    'ars_nouveau:glyph_lightning': 15,

    // Self Bonus
    'ars_elemental:glyph_cavitate': 6,
    'ars_nouveau:glyph_heal': 8,

    // Summons
    'ars_nouveau:glyph_summon_wolves': 10,
    'ars_nouveau:glyph_summon_vex': 10,
    'ars_nouveau:glyph_summon_undead': 10,
    'ars_elemental:glyph_summon_bee': 10,
    'ars_elemental:glyph_summon_slime': 10,

    // Status
    'ars_nouveau:glyph_ignite': 2,
    'ars_nouveau:glyph_freeze': 2,
    'ars_elemental:glyph_spark': 2,
    'ars_elemental:glyph_envenom': 2,
    'ars_nouveau:glyph_snare': 2,
    'ars_nouveau:glyph_hex': 2,
    'ars_nouveau:glyph_wither': 2,

    // Conditionals
    'ars_nouveau:glyph_flare': 10,
    'ars_elemental:glyph_conflagrate': 10,
    'ars_nouveau:glyph_cold_snap': 10,
    'ars_elemental:glyph_discharge': 10,
    'ars_elemental:glyph_poison_spores': 10,

    // Obstructions
    'ars_elemental:glyph_water_jet': 10,
    'ars_nouveau:glyph_bubble': 10,

    'ars_nouveau:glyph_amplify': 2,
    'ars_nouveau:glyph_aoe': 2,
    'ars_nouveau:glyph_pierce': 2,
    'ars_nouveau:glyph_split': 4,
    'ars_nouveau:glyph_accelerate': 1,
    'ars_nouveau:glyph_extend_time': 1
}

const BOOKS = [
    'ars_nouveau:novice_spell_book',
    'ars_nouveau:apprentice_spell_book',
    'ars_nouveau:archmage_spell_book',
    'ars_nouveau:creative_spell_book',
    'not_enough_glyphs:spell_binder'
]

const spellCooldown = spell => {
    let ticks = 0
    if (spell) {
        spell.serializeRecipe().forEach(id => {
            ticks += GLYPH_COOLDOWNS[String(id)] || 0
        })
    }
    return Math.max(0, ticks)
}

NativeEvents.onEvent(SpellCastEvent, event => {
    if (event.isCanceled()) return
    const player = event.getEntity(), context = event.context
    if (!player || !player.isPlayer() || player.level.isClientSide()) return
    if (!context || context.getPreviousContext()) return

    const item = context.getCasterTool()
    if (!BOOKS.includes(String(item.id))) return

    const itemType = item.getItem()
    if (player.getCooldowns().isOnCooldown(itemType)) {
        event.setCanceled(true)
        return
    }

    const ticks = spellCooldown(event.spell)
    if (ticks > 0) player.addItemCooldown(itemType, ticks)
})
