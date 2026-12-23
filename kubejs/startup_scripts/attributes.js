const ItemAttributeModifiers = Java.loadClass('net.minecraft.world.item.component.ItemAttributeModifiers')

const damage = 'minecraft:generic.attack_damage'
const maxMana = 'irons_spellbooks:max_mana'
const manaRegeneration = 'irons_spellbooks:mana_regen'
const spellPower = 'irons_spellbooks:spell_power'
const spellResist = 'irons_spellbooks:spell_resist'
const arsDamageResist = 'ars_nouveau:sauce.perk.spell_resistance'
const fireSpellPower = 'irons_spellbooks:fire_spell_power'
const enderSpellPower = 'irons_spellbooks:ender_spell_power'
const eldritchSpellPower = 'irons_spellbooks:eldritch_spell_power'
const bloodSpellPower = 'irons_spellbooks:blood_spell_power'
const occultSpellPower = 'discerning_the_eldritch:ritual_spell_power'
const cooldownReduction = 'irons_spellbooks:cooldown_reduction'
const castTimeReduction = 'irons_spellbooks:cast_time_reduction'
const manaSteal = 'aces_spell_utils:mana_steal'
const manaRend = 'aces_spell_utils:mana_rend'
const vigorReap = 'aces_spell_utils:vigor_reap'
const lifeSteal = 'apothic_attributes:life_steal'

ItemEvents.modification(event => {
  const attributeAddition = (itemID, slot, attribute, value, operation) => {
    const modifierAttribute = attribute.replace(':', '_')
    const modifierItem = itemID.replace(':', '_')
    event.modify(itemID, item => {
      const entry = Item.of(item.item().id).attributeModifiers
      const attributes = entry.withModifierAdded(
        attribute,
        {
          amount: value,
          id: `thecatlord:${modifierAttribute}_${modifierItem}`,
          operation: operation
        },
        slot
      )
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

  attributeAddition('malum:malignant_stronghold_helmet', 'head', manaSteal, 0.125, 'add_value')
  attributeAddition('malum:malignant_stronghold_chestplate', 'chest', manaSteal, 0.125, 'add_value')
  attributeAddition('malum:malignant_stronghold_leggings', 'legs', manaSteal, 0.125, 'add_value')
  attributeAddition('malum:malignant_stronghold_boots', 'feet', manaSteal, 0.125, 'add_value')
  attributeAddition('malum:malignant_stronghold_helmet', 'head', manaRend, 0.125, 'add_value')
  attributeAddition('malum:malignant_stronghold_chestplate', 'chest', manaRend, 0.125, 'add_value')
  attributeAddition('malum:malignant_stronghold_leggings', 'legs', manaRend, 0.125, 'add_value')
  attributeAddition('malum:malignant_stronghold_boots', 'feet', manaRend, 0.125, 'add_value')
  attributeAddition('malum:malignant_stronghold_helmet', 'head', lifeSteal, 0.0625, 'add_value')
  attributeAddition('malum:malignant_stronghold_chestplate', 'chest', lifeSteal, 0.0625, 'add_value')
  attributeAddition('malum:malignant_stronghold_leggings', 'legs', lifeSteal, 0.0625, 'add_value')
  attributeAddition('malum:malignant_stronghold_boots', 'feet', lifeSteal, 0.0625, 'add_value')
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
