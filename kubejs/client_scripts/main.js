KeyBindJSEvents.modify(event => {
    event.remove('key.ars_nouveau.qc1')
    event.remove('key.ars_nouveau.qc2')
    event.remove('key.ars_nouveau.qc3')
    event.remove('key.ars_nouveau.qc4')
    event.remove('key.ars_nouveau.qc5')
    event.remove('key.ars_nouveau.qc6')
    event.remove('key.ars_nouveau.qc7')
    event.remove('key.ars_nouveau.qc8')
    event.remove('key.ars_nouveau.qc9')
    event.remove('key.ars_nouveau.qc10')
})
ItemEvents.modifyTooltips(event => {
    const levelBonus = Text.of('+1 level to ').yellow()
    event.modify('irons_spellbooks:villager_spell_book', tooltip => {
        tooltip.insert(3, [
            Text.empty()
                .append(levelBonus)
                .append(Text.of('Blessing of Life, Fortify, Guiding Bolt').gold())
        ])
    })
    event.modify('irons_spellbooks:dragonskin_spell_book', tooltip => {
        tooltip.insert(3, [
            Text.empty()
                .append(levelBonus)
                .append(Text.of('Teleport, Dragon\'s Breath, Shadow Slash').darkPurple())
        ])
    })
    event.modify('irons_spellbooks:druidic_spell_book', tooltip => {
        tooltip.insert(3, [
            Text.empty()
                .append(levelBonus)
                .append(Text.of('Root, Oakskin, Firefly Swarm').darkGreen())
        ])
    })
    event.modify('irons_spellbooks:ice_spell_book', tooltip => {
        tooltip.insert(3, [
            Text.empty()
                .append(levelBonus)
                .append(Text.of('Icicle, Ice Spikes, Frostwave').blue())
        ])
    })
    event.modify('irons_spellbooks:blaze_spell_book', tooltip => {
        tooltip.insert(3, [
            Text.empty()
                .append(levelBonus)
                .append(Text.of('Blaze Storm, Fire Arrow, Fireball').red())
        ])
    })
    event.modify('irons_spellbooks:evoker_spell_book', tooltip => {
        tooltip.insert(4, [
            Text.empty()
                .append(levelBonus)
                .append(Text.of('Invisibility, Summon Vex, Firework').white())
        ])
    })
})
