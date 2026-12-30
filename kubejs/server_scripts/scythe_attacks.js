ItemEvents.rightClicked(event => {
    const scythes = [/.*scythe.*/, 'irons_spellbooks:hellrazor', 'cats_patreons:blue_reverberation']

    const player = event.entity
    const item = event.item
    const level = player.level

    if (level.isClientSide()) return
    if (String(item.id).startsWith('malum:') || String(item.id).startsWith('ars_hex:')) return
    if (!Ingredient.of(scythes).test(item)) return
    if (player.getCooldowns().isOnCooldown(item.item)) return

    if (MalumEnchantments.getEnchantmentLevel(level, MalumEnchantments.REBOUND, item) > 0) {
        ReboundHandler.throwScythe(level, player, event.hand, item)

    } else if (MalumEnchantments.getEnchantmentLevel(level, MalumEnchantments.ASCENSION, item) > 0) {
        const isUppercut = MalumScytheItem.isEnhanced(player)
        const jumpPower = player.getAttributeValue(Attributes.JUMP_STRENGTH)
        const motion = player.getDeltaMovement()
        AscensionHandler.triggerAscension(level, player, event.hand, item)
        if (player.isCrouching()) return
        player.setDeltaMovement(motion.add(0, jumpPower * 2 - motion.y, 0))
        if (player.isSprinting()) {
            const rotation = player.yaw * Math.PI / 180
            const x = -Math.sin(rotation)
            const z = Math.cos(rotation)
            let newMotion = player.getDeltaMovement()
            if (isUppercut) {
                newMotion = newMotion.subtract(x * 0.4, 0, z * 0.4)
            } else {
                newMotion = newMotion.add(x * 0.75, 0, z * 0.75)
            }
            player.setDeltaMovement(newMotion)
        }
        player.hurtMarked = true
    }
})