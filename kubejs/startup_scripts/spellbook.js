ItemEvents.modification(event => {
    event.modify('irons_spellbooks:villager_spell_book', item => {
        item.set('irons_spellbooks:affinity_data', {
            bonuses: {
                'irons_spellbooks:blessing_of_life': 1,
                'irons_spellbooks:fortify': 1,
                'irons_spellbooks:guiding_bolt': 1
            }
        })
    })
    event.modify('irons_spellbooks:dragonskin_spell_book', item => {
        item.set('irons_spellbooks:affinity_data', {
            bonuses: {
                'irons_spellbooks:dragon_breath': 1,
                'irons_spellbooks:shadow_slash': 1,
                'irons_spellbooks:teleport': 1
            }
        })
    })
    event.modify('irons_spellbooks:druidic_spell_book', item => {
        item.set('irons_spellbooks:affinity_data', {
            bonuses: {
                'irons_spellbooks:root': 1,
                'irons_spellbooks:oakskin': 1,
                'irons_spellbooks:firefly_swarm': 1
            }
        })
    })
    event.modify('irons_spellbooks:ice_spell_book', item => {
        item.set('irons_spellbooks:affinity_data', {
            bonuses: {
                'irons_spellbooks:icicle': 1,
                'irons_spellbooks:ice_spikes': 1,
                'irons_spellbooks:frostwave': 1
            }
        })
    })
    event.modify('irons_spellbooks:blaze_spell_book', item => {
        item.set('irons_spellbooks:affinity_data', {
            bonuses: {
                'irons_spellbooks:fireball': 1,
                'irons_spellbooks:blaze_storm': 1,
                'irons_spellbooks:fire_arrow': 1
            }
        })
    })
    event.modify('irons_spellbooks:evoker_spell_book', item => {
        item.set('irons_spellbooks:affinity_data', {
            bonuses: {
                'irons_spellbooks:firework': 1,
                'irons_spellbooks:invisibility': 1,
                'irons_spellbooks:summon_vex': 1
            }
        })
    })
})
