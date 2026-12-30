const ItemAttributeModifiers = Java.loadClass('net.minecraft.world.item.component.ItemAttributeModifiers')

const damage = 'minecraft:generic.attack_damage'
const manaRegeneration = 'irons_spellbooks:mana_regen'
const spellResist = 'irons_spellbooks:spell_resist'
const arsDamageResist = 'ars_nouveau:sauce.perk.spell_resistance'
const cooldownReduction = 'irons_spellbooks:cooldown_reduction'
const castTimeReduction = 'irons_spellbooks:cast_time_reduction'
const manaSteal = 'aces_spell_utils:mana_steal'
const manaRend = 'aces_spell_utils:mana_rend'
const lifeSteal = 'apothic_attributes:life_steal'
const critChance = 'critical_strike:chance'
const critDamage = 'critical_strike:damage'
const ammoChance = 'irons_artifice:ammo_consume_chance'
const seeking = 'irons_artifice:seeking'
const projDamage = 'irons_lib:projectile_damage'
const fireRate = 'irons_artifice:fire_rate'
const drawSpeed = 'apothic_attributes:draw_speed'
const ricochet = 'irons_artifice:ricochet'
const bulletCount = 'irons_artifice:projectile_count'
const fullAuto = 'irons_artifice:force_auto_fire'
const bulletSpeed = 'irons_artifice:bullet_speed'
const blowBack = 'irons_artifice:character_blowback'
const health = 'minecraft:generic.max_health'
const kbResist = 'minecraft:generic.knockback_resistance'
const toughness = 'minecraft:generic.armor_toughness'
const armor = 'minecraft:generic.armor'
const attackSpeed = 'minecraft:generic.attack_speed'
const goliath = 'aces_spell_utils:goliath_slayer'
const healing = 'malum:healing_received'
const currentHP = 'apothic_attributes:current_hp_damage'
const armorPierce = 'apothic_attributes:armor_shred'
const coldDamage = 'apothic_attributes:cold_damage'
const fireDamage = 'apothic_attributes:fire_damage'

ItemEvents.modification(event => {
  const attributeAddition = (itemID, slot, additions) => {
    event.modify(itemID, item => {
      let attributes = Item.of(item.item().id).attributeModifiers

      additions.forEach(([attribute, value, operation]) => {
        attributes = attributes.withModifierAdded(attribute, {
          amount: value, id: `thecatlord:${attribute.replace(':', '_')}_${itemID.replace(':', '_')}`,
          operation: operation
        }, slot)
      })

      item.setAttributeModifiersWithTooltip(attributes.modifiers())
    })
  }
  const attributeReplace = (itemID, slot, replacements) => {
    const modifierItem = itemID.replace(':', '_')
    event.modify(itemID, item => {
      const entry = Item.of(item.item().id).attributeModifiers
      const replacedAttributes = replacements.map(replacement => replacement[0])
      const keptModifiers = entry.modifiers().filter(modifier => {
        const modifierAttribute = modifier.attribute().unwrapKey().get().location().toString()
        return !replacedAttributes.includes(modifierAttribute)
      })
      let attributes = ItemAttributeModifiers.builder()
      keptModifiers.forEach(modifier => {
        attributes.add(
          modifier.attribute(),
          modifier.modifier(),
          modifier.slot()
        )
      })
      replacements.forEach(replacement => {
        const attribute = replacement[0]
        const value = replacement[1]
        const operation = replacement[2]
        const modifierAttribute = attribute.replace(':', '_')
        attributes.add(
          attribute,
          {
            amount: value,
            id: `thecatlord:${modifierAttribute}_${modifierItem}`,
            operation: operation
          },
          slot
        )
      })
      item.setAttributeModifiersWithTooltip(attributes.build().modifiers())
    })
  }
  const armorSlots = [['helmet', 'head'], ['chestplate', 'chest'], ['leggings', 'legs'], ['boots', 'feet']]
  armorSlots.forEach(([piece, slot]) => {
    attributeAddition(`malum:malignant_stronghold_${piece}`, slot, [[manaSteal, 0.125, 'add_value'], [manaRend, 0.125, 'add_value'], [lifeSteal, 0.0625, 'add_value'], [critChance, 12.5, 'add_value'], [critDamage, 10.0, 'add_value']])
    attributeAddition(`immersiveengineering:armor_steel_${piece}`, slot, [[health, 4, 'add_value'], [kbResist, 0.1, 'add_value'], [toughness, 2, 'add_value']])
    attributeAddition(`block_factorys_bosses:knight_${piece}`, slot, [[damage, 0.1, 'add_multiplied_base'], [attackSpeed, 0.1, 'add_multiplied_base'], [goliath, 0.1, 'add_value'], [currentHP, 0.0125, 'add_value']])
    attributeAddition(`aquamirae:terrible_${piece}`, slot, [[damage, 0.125, 'add_multiplied_base'], [armorPierce, 0.05, 'add_value'], [coldDamage, 1, 'add_value'], [currentHP, 0.0125, 'add_value']])
    attributeAddition(`irons_spellbooks:paladin_chestplate`, 'chest', [[health, 0.5, 'add_multiplied_total'], [healing, 1.0, 'add_value'], [damage, 0.15, 'add_multiplied_base']])
    attributeAddition(`aquamirae:abyssal_heaume`, 'head', [[damage, 0.075, 'add_multiplied_base'], [critChance, 5, 'add_value'], [critDamage, 50, 'add_value']])
    attributeAddition(`aquamirae:abyssal_brigandine`, 'chest', [[damage, 0.075, 'add_multiplied_base'], [critChance, 5, 'add_value'], [critDamage, 50, 'add_value']])
    attributeAddition(`aquamirae:abyssal_leggings`, 'legs', [[damage, 0.075, 'add_multiplied_base'], [critChance, 5, 'add_value'], [critDamage, 50, 'add_value']])
    attributeAddition(`aquamirae:abyssal_boots`, 'feet', [[damage, 0.075, 'add_multiplied_base'], [critChance, 5, 'add_value'], [critDamage, 50, 'add_value']])
    attributeAddition(`spectrum:bedrock_${piece}`, slot, [[damage, 0.075, 'add_multiplied_base'], [toughness, 3, 'add_value'], [toughness, 0.1, 'add_multiplied_base'], [armor, 0.1, 'add_multiplied_base'], [spellResist, 0.25, 'add_value']])
    attributeAddition(`cataclysm:ignitium_${piece}`, slot, [[damage, 0.2, 'add_multiplied_base'], [armorPierce, 0.1, 'add_value'], [fireDamage, 2, 'add_value'], [currentHP, 0.025, 'add_value']])
    attributeAddition(`cataclysm:ignitium_elytra_chestplate`, 'chest', [[damage, 0.2, 'add_multiplied_base'], [armorPierce, 0.1, 'add_value'], [fireDamage, 2, 'add_value'], [currentHP, 0.025, 'add_value']])

    attributeAddition(`cataclysm:cursium_${piece}`, slot, [[ammoChance, -0.05, 'add_value'], [seeking, 0.15, 'add_value'], [projDamage, 0.1, 'add_value']])
    attributeAddition(`malum:soul_hunter_cloak`, 'head', [[ammoChance, -0.05, 'add_value'], [seeking, 0.1, 'add_value'], [projDamage, 0.075, 'add_value']])
    attributeAddition(`malum:soul_hunter_robe`, 'chest', [[ammoChance, -0.05, 'add_value'], [seeking, 0.1, 'add_value'], [projDamage, 0.075, 'add_value']])
    attributeAddition(`malum:soul_hunter_leggings`, 'legs', [[ammoChance, -0.05, 'add_value'], [seeking, 0.1, 'add_value'], [projDamage, 0.075, 'add_value']])
    attributeAddition(`malum:soul_hunter_boots`, 'feet', [[ammoChance, -0.05, 'add_value'], [seeking, 0.1, 'add_value'], [projDamage, 0.075, 'add_value']])
    attributeAddition(`immersiveengineering:armor_faraday_${piece}`, slot, [[ammoChance, -0.05, 'add_value'], [ricochet, 1, 'add_value'], [bulletCount, 2, 'add_value'], [fullAuto, 1, 'add_value'], [projDamage, 0.075, 'add_value']])
    attributeAddition('block_factorys_bosses:dragon_skull', 'head', [[ammoChance, -0.05, 'add_value'], [bulletSpeed, 0.1, 'add_value'], [projDamage, 0.125, 'add_value']])
    attributeAddition('block_factorys_bosses:dragon_bones_chestplate', 'chest', [[ammoChance, -0.05, 'add_value'], [bulletSpeed, 0.1, 'add_value'], [projDamage, 0.125, 'add_value']])
    attributeAddition('block_factorys_bosses:dragon_bones_leggings', 'legs', [[ammoChance, -0.05, 'add_value'], [bulletSpeed, 0.1, 'add_value'], [projDamage, 0.125, 'add_value']])
    attributeAddition('block_factorys_bosses:dragon_bones_boots', 'feet', [[ammoChance, -0.05, 'add_value'], [bulletSpeed, 0.1, 'add_value'], [projDamage, 0.125, 'add_value']])
    attributeAddition('cataclysm:bone_reptile_helmet', 'head', [[ammoChance, -0.1, 'add_value'], [fireRate, 0.1, 'add_value'], [drawSpeed, 0.2, 'add_value'], [projDamage, 0.075, 'add_value']])
    attributeAddition('cataclysm:bone_reptile_chestplate', 'chest', [[ammoChance, -0.1, 'add_value'], [fireRate, 0.1, 'add_value'], [drawSpeed, 0.2, 'add_value'], [projDamage, 0.075, 'add_value']])
    attributeAddition('irons_spellbooks:speed_boots', 'feet', [[ammoChance, -0.2, 'add_value'], [blowBack, 1, 'add_value']])

    attributeReplace('cataclysm:gauntlet_of_guard', 'mainhand', [
      ['minecraft:generic.attack_damage', 16, 'add_value'],
      ['minecraft:generic.attack_speed', -1, 'add_value']
    ])
    attributeReplace('cataclysm:gauntlet_of_bulwark', 'mainhand', [
      ['minecraft:generic.attack_damage', 16, 'add_value'],
      ['minecraft:generic.attack_speed', -1, 'add_value']
    ])
    attributeReplace('cataclysm:gauntlet_of_maelstrom', 'mainhand', [
      ['minecraft:generic.attack_damage', 16, 'add_value'],
      ['minecraft:generic.attack_speed', -1, 'add_value']
    ])
    attributeReplace('cataclysm:the_incinerator', 'mainhand', [
      ['minecraft:generic.attack_damage', 18, 'add_value']
    ])
    attributeReplace('cataclysm:soul_render', 'mainhand', [
      ['minecraft:generic.attack_damage', 20, 'add_value'],
      ['minecraft:generic.attack_speed', -2.6, 'add_value']
    ])
    attributeReplace('cataclysm:astrape', 'mainhand', [
      ['minecraft:generic.attack_damage', 18, 'add_value'],
      ['minecraft:generic.attack_speed', -2.4, 'add_value']
    ])
    attributeReplace('cataclysm:brontes', 'mainhand', [
      ['minecraft:generic.attack_damage', 20, 'add_value'],
      ['minecraft:generic.attack_speed', -2.8, 'add_value']
    ])
    attributeReplace('cataclysm:void_forge', 'mainhand', [
      ['minecraft:generic.attack_damage', 20, 'add_value'],
      ['minecraft:generic.attack_speed', -2.8, 'add_value']
    ])
    attributeReplace('cataclysm:infernal_forge', 'mainhand', [
      ['minecraft:generic.attack_damage', 12, 'add_value'],
      ['minecraft:generic.attack_speed', -2.8, 'add_value']
    ])
    attributeReplace('cataclysm:the_immolator', 'mainhand', [
      ['minecraft:generic.attack_damage', 18, 'add_value']
    ])
    attributeReplace('cataclysm:the_immolator', 'mainhand', [
      ['minecraft:generic.attack_damage', 18, 'add_value']
    ])
    attributeReplace('cataclysm:astrape', 'mainhand', [
      ['minecraft:generic.attack_damage', 18, 'add_value'],
      ['minecraft:generic.attack_speed', -2.4, 'add_value']
    ])
    attributeReplace('cataclysm:tidal_claws', 'mainhand', [
      ['minecraft:generic.attack_damage', 15, 'add_value']
    ])
    attributeReplace('cataclysm:ceraunus', 'mainhand', [
      ['minecraft:generic.attack_damage', 30, 'add_value'],
      ['minecraft:generic.attack_speed', -3, 'add_value']
    ])
    attributeReplace('block_factorys_bosses:kraken_trident', 'mainhand', [
      ['minecraft:generic.attack_damage', 15, 'add_value']
    ])
    attributeReplace('block_factorys_bosses:knight_sword', 'mainhand', [
      ['minecraft:generic.attack_damage', 20, 'add_value']
    ])
  })
})

ItemEvents.modification(event => {
  const curiosFix = (itemID, attribute, value, operation) => {
    const entries = Array.isArray(attribute)
      ? attribute
      : [[attribute, value, operation]]

    const modifierItem = itemID.replace(':', '_')

    event.modify(itemID, item => {
      const builder = CuriosJSCapabilityBuilder.create()
        .modifyAttribute(context => {
          const slot = context.getSlotContext()
          const slotID = `${slot.identifier()}_${slot.index()}`

          entries.forEach((entry, index) => {
            const modifierAttribute = entry[0].replace(':', '_')

            context.modify(
              entry[0],
              `thecatlord:${modifierAttribute}_${modifierItem}_${slotID}_${index}`,
              entry[1],
              entry[2]
            )
          })
        })

      item.attachCuriosCapability(builder)
    })
  }
    event.modify('gaze:encyclopedia_unveiled', item => {
    item.attachCuriosCapability(
      CuriosJSCapabilityBuilder.create()
        .addAttribute(
          'irons_spellbooks:max_mana',
          'kubejs:gaze_mana',
          200,
          'add_value'
        )
        .addAttribute(
          'irons_spellbooks:spell_power',
          'kubejs:gaze_power',
          0.0,
          'add_value'
        )
        .addAttribute(
          'irons_spellbooks:ender_spell_power',
          'kubejs:gaze_ender',
          0.0,
          'add_value'
        )
        .addAttribute(
          'irons_spellbooks:eldritch_spell_power',
          'kubejs:gaze_eldritch',
          0.1,
          'add_value'
        )
        .canEquipFromUse((slotContext, stack) => false)
    )
  })

  curiosFix('irons_spellbooks:cooldown_ring', cooldownReduction, 0.1, 'add_value')


  curiosFix('eidolon_repraised:warded_mail', [
    [spellResist, 0.2, 'add_value'],
    [arsDamageResist, 0.1, 'add_value']
  ])

  curiosFix('discerning_the_eldritch:casters_mantle', [
    [castTimeReduction, 0.075, 'add_value'],
    [manaRegeneration, 0.075, 'add_value']
  ])
})
{
  EntityJSEvents.attributes(event => {
    const bossHP = {
      ['block_factorys_bosses:sandworm']: 200,
      ['block_factorys_bosses:yeti']: 200,
      ['cataclysm:amethyst_crab']: 100,
      ['block_factorys_bosses:pirate_captain']: 100,
      ['block_factorys_bosses:kraken']: 200,
      ['ars_nouveau:wilden_boss']: 200,
      ['block_factorys_bosses:underworld_knight']: 500,
      ['irons_spellbooks:dead_king']: 500,
      ['cataclysm:netherite_monstrosity']: 700,
      ['cataclysm:the_harbinger']: 700,
      ['cataclysm:ignis']: 1000,
      ['block_factorys_bosses:infernal_dragon']: 1000,
      ['cataclysm:the_leviathan']: 1000,
      ['cataclysm:ancient_remnant']: 1000,
      ['irons_spellbooks:fire_boss']: 1000,
      ['discerning_the_eldritch:blood_matriarch']: 1000,
      ['minecraft:ender_dragon']: 1500,
      ['cataclysm:maledictus']: 1250,
      ['discerning_the_eldritch:ascended_one']: 1500,
      ['cataclysm:ender_guardian']: 1750,
      ['cataclysm:scylla']: 1750,
    }
    Object.entries(bossHP).forEach(([boss, value]) => {
      event.modify(boss, attribute => {
        attribute.add('minecraft:generic.max_health', value)
      })
    })
  })
}