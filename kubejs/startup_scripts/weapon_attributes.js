// Copied from config/gear_balancer/rules/editor.json.
// Values are displayed totals before player bonuses. Omitted stats stay unchanged.
// Restart Minecraft after editing this startup script.
ItemEvents.modification(event => {
    const Modifiers = Java.loadClass('net.minecraft.world.item.component.ItemAttributeModifiers')
    const attackDamage = 'minecraft:generic.attack_damage'
    const attackSpeed = 'minecraft:generic.attack_speed'

    const weapons = {
        'cataclysm:gauntlet_of_bulwark': { damage: 16, speed: 3 },
        'cataclysm:gauntlet_of_guard': { damage: 16, speed: 3 },
        'cataclysm:gauntlet_of_maelstrom': { damage: 16, speed: 3 },
        'cataclysm:the_incinerator': { damage: 18 },
        'cataclysm:soul_render': { damage: 20, speed: 1.4 },
        'cataclysm:astrape': { damage: 18, speed: 1.6 },
        'cataclysm:brontes': { damage: 20, speed: 1.2 },
        'cataclysm:void_forge': { damage: 20 },
        'cataclysm:infernal_forge': { speed: 1.2 },
        'cataclysm:the_annihilator': { damage: 18 },
        'cataclysm:the_immolator': { damage: 18 },
        'cataclysm:ancient_spear': { damage: 18 },
        'cataclysm:tidal_claws': { damage: 15 },
        'cataclysm:ceraunus': { damage: 30, speed: 1 },
        'block_factorys_bosses:ice_gauntlet': { damage: 10 },
        'block_factorys_bosses:kraken_trident': { damage: 15 },
        'block_factorys_bosses:knight_sword': { damage: 20 }
    }

    Object.entries(weapons).forEach(([itemID, stats]) => {
        event.modify(itemID, item => {
            const original = Item.of(item.item().id).attributeModifiers
            const attributes = Modifiers.builder()

            original.modifiers().forEach(entry => {
                const id = String(entry.attribute().unwrapKey().get().location())
                const mainhand = entry.slot().getSerializedName() === 'mainhand'

                if (mainhand && id === attackDamage && stats.damage !== undefined) return
                if (mainhand && id === attackSpeed && stats.speed !== undefined) return

                attributes.add(entry.attribute(), entry.modifier(), entry.slot())
            })

            if (stats.damage !== undefined) {
                attributes.add(attackDamage, {
                    id: 'minecraft:base_attack_damage',
                    amount: stats.damage - 1,
                    operation: 'add_value'
                }, 'mainhand')
            }

            if (stats.speed !== undefined) {
                attributes.add(attackSpeed, {
                    id: 'minecraft:base_attack_speed',
                    amount: stats.speed - 4,
                    operation: 'add_value'
                }, 'mainhand')
            }

            item.setAttributeModifiersWithTooltip(attributes.build().modifiers())
        })
    })
})
