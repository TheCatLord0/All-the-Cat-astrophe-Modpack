// Banned items
let bannedItems = [
  'easy_villagers:auto_trader',
  'easy_villagers:iron_farm',
  "mekanism:jetpack",
  "mekanism:jetpack_armored",
  "mekanism:module_jetpack_unit",
  "mekanism:cardboard_box",
  "sophisticatedbackpacks:feeding_upgrade",
  "sophisticatedbackpacks:advanced_feeding_upgrade",
  "sophisticatedbackpacks:compacting_upgrade",
  "sophisticatedbackpacks:advanced_compacting_upgrade",
  "sophisticatedbackpacks:inception_upgrade",
  "ars_nouveau:glyph_explosion",
  "mekanism:module_gravitational_modulating_unit",
  "occultism:trinity_gem",
  "ars_additions:source_spawner",
  "ars_additions:ender_source_jar",
  "sophisticatedbackpacks:mob_catcher_upgrade",
  "sophisticatedbackpacks:advanced_mob_catcher_upgrade",
  "ars_nouveau:drygmy_charm",
  'advanced_ae:quantum_helmet',
  'advanced_ae:quantum_chestplate',
  'advanced_ae:quantum_leggings',
  'advanced_ae:quantum_boots',
  'advanced_ae:quantum_upgrade_base',
  'ars_nouveau:ritual_flight',
  'immersiveengineering:toolbox',
  'spectrum:cotton_cloud_boots',
  'mekanism:upgrade_anchor',
  'eidolon_repraised:angels_sight',
  'simplyswords:wickpiercer',
  'simplyswords:waxweaver'
]

PlayerEvents.inventoryChanged(event => {
  let player = event.player;
  let inventory = player.inventory.items; // NeoForge inventory access

  if (!bannedItems.includes(event.item.id)) return;

  // Alert the player
  player.tell([
    Text.darkRed("[Alert] ").bold(),
    Text.gold(event.item.id).bold(),
    Text.gray(" has been deleted."),
    "\n",
    Text.green("If you have questions why, ask thecatlord0 on Discord.")
  ])

  // Remove all instances of the banned item
  for (let i = 0; i < inventory.length; i++) {
    let slotItem = inventory[i];
    if (slotItem && slotItem.id === event.item.id) {
      slotItem.count = 0 // Clears the stack
    }
  }
})
ServerEvents.tags('item', event => {
  bannedItems.forEach(bannedItems => {
    event.add('cat:removal', bannedItems)
  })
})
LootJS.modifiers(event => {
  event.addTableModifier(/.*/).removeLoot('#cat:removal')
})
ServerEvents.recipes(event => {
  event.remove({ output: '#cat:removal' })
})

// Remove
let removedRecipe = ['irons_spellbooks:scroll_forge', 'minecraft:netherite_ingot', '@cat_weaponry', "@cats_patreons"
]
ServerEvents.recipes(event => {
  removedRecipe.forEach(removedRecipe => {
    event.remove({ output: removedRecipe })
  })
  let removedID = ["occultism:ritual/resurrect_mob", "mekanism:processing/steel/enriched_iron_to_dust"
  ]
  removedID.forEach(removedID => {
    event.remove({ id: removedID })
  })
})
ServerEvents.recipes(event => {
  // Replacement recipes!
  event.shapeless('minecraft:netherite_ingot', ['6x minecraft:netherite_scrap', '3x minecraft:gold_ingot'])
  event.replaceInput({output: 'mekanism:alloy_infused'}, 'minecraft:copper_ingot', 'create:andesite_alloy')
  event.replaceInput({output: 'create:precision_mechanism'}, 'create:golden_sheet', '#c:plates/steel')
  event.replaceInput({output: 'mekanism:energy_tablet'}, 'mekanism:alloy_infused', 'create:electron_tube')
  event.replaceInput({output: 'mekanism:energy_tablet'}, 'minecraft:redstone', 'mekanism:alloy_infused')
  event.replaceInput({output: 'mekanism:energy_tablet'}, 'minecraft:gold_ingot', 'immersiveengineering:ingot_electrum'
  )
  // New recipes!
  event.recipes.create.compacting('create:refined_radiance', ['minecraft:white_dye', 'create:andesite_alloy']).superheated()
  event.recipes.create.compacting('create:shadow_steel', ['minecraft:black_dye', 'create:andesite_alloy']).superheated()
  event.smithing('cats_patreons:blue_reverberation', 'aquamirae:terrible_upgrade_smithing_template', 'irons_spellbooks:decrepit_scythe', 'cataclysm:essence_of_the_storm')
  {
    const t = 'create:iron_sheet'
    event.recipes.create.sequenced_assembly(
        ['32x irons_artifice:bullet'],
        t,
        [
          event.recipes.create.deploying(t, [t, Ingredient.of('irons_artifice:blackpowder')]),
          event.recipes.create.cutting(t, t),
          event.recipes.create.pressing(t, t),
        ]
    )
        .transitionalItem(t)
        .loops(1)
  }
  event.recipes.create.mixing('4x irons_artifice:blackpowder', [Ingredient.of('#c:charcoal'),Ingredient.of('#c:charcoal')])
  {
    const t = 'create:copper_sheet'
    event.recipes.create.sequenced_assembly(
        ['64x immersiveengineering:bullet_casull'],
        t,
        [
          event.recipes.create.deploying(t, [t, Ingredient.of('minecraft:gunpowder')]),
          event.recipes.create.pressing(t, t),
          event.recipes.create.deploying(t, [t, Ingredient.of('create:copper_sheet')]),
          event.recipes.create.cutting(t, t),
          event.recipes.create.pressing(t, t),
        ]
    )
        .transitionalItem(t)
        .loops(4)
  }
})
// Entity Tag
ServerEvents.tags("entity_type", (event) => {
  event.add("ars_nouveau:jar_blacklist", ["minecraft:warden", "@cataclysm", "@irons_spellbooks"])
})

// Global Loot
LootJS.modifiers(event => {
  event.addTableModifier(/chests/).removeLoot(["minecraft:netherite_scrap", "minecraft:netherite_ingot", "minecraft:ancient_debris", "minecraft:diamond", 'ars_additions:codex_entry'])
  event.addEntityModifier(['cataclysm:ignis', 'cataclysm:netherite_monstrosity'])
      .matchPlayerCustom(player => player.persistentData.getBoolean('irons_spellbooks:fire_boss'))
      .killedByPlayer()
      .addLoot('irons_spellbooks:pyrium_ingot')
  event.addEntityModifier(['cataclysm:netherite_monstrosity'])
      .matchPlayerCustom(player => player.persistentData.getBoolean('cataclysm:ignis'))
      .randomChance(0.1)
      .killedByPlayer()
      .addLoot('cat_weaponry:laevateinn')
  event.addEntityModifier(['discerning_the_eldritch:blood_matriarch'])
      .randomChance(0.25)
      .killedByPlayer()
      .pool(pool => {
        pool.rolls(1)
        pool.addEntry('cat_weaponry:mimicry')
        pool.addEntry('cat_weaponry:tibia')
      })
  event.addEntityModifier(['irons_spellbooks:dead_king'])
      .matchPlayerCustom(player => player.persistentData.getBoolean('discerning_the_eldritch:blood_matriarch'))
      .randomChance(0.1)
      .killedByPlayer()
      .addLoot('cat_weaponry:first_blade')
      .addLoot('cat_weaponry:mark_of_cain')
  event.addEntityModifier(['cataclysm:netherite_monstrosity', 'cataclysm:the_harbinger', 'cataclysm:ignis', 'cataclysm:ancient_remnant', 'cataclysm:the_leviathan', 'cataclysm:maledictus', 'cataclysm:scylla', 'cataclysm:ender_guardian'])
      .matchDamageSource({
        tags: [{id: 'thecatlord:soul', expected: true}]
      })
      .randomChance(0.1)
      .killedByPlayer()
      .addLoot('cat_weaponry:stompeez')
  event.addEntityModifier(['cataclysm:netherite_monstrosity', 'cataclysm:the_harbinger', 'cataclysm:ignis', 'cataclysm:ancient_remnant', 'cataclysm:the_leviathan', 'cataclysm:maledictus', 'cataclysm:scylla', 'cataclysm:ender_guardian'])
      .matchDamageSource({
        tags: [{id: 'irons_spellbooks:holy_magic', expected: true}]
      })
      .randomChance(0.1)
      .killedByPlayer()
      .pool(pool => {
        pool.rolls(1)
        pool.addEntry('cats_patreons:justice')
        pool.addEntry('cats_patreons:splendor')
      })
  event.addEntityModifier(['block_factorys_bosses:sandworm'])
      .matchPlayerCustom(player => player.persistentData.getBoolean('block_factorys_bosses:infernal_dragon'))
      .randomChance(0.1)
      .killedByPlayer()
      .addLoot('cats_patreons:earthshaker')
})

// Item Tags
ServerEvents.tags("item", (event) => {
  event.remove("ars_nouveau:magic_food", "@ars_nouveau")
  // Curio Combination
  event.remove("curios:face", "spectrum:glow_vision_goggles")
  event.add("curios:head", "spectrum:glow_vision_goggles")
  event.add("curios:ring", "cataclysm:ring_of_grudged")
  event.remove("curios:rings", "cataclysm:ring_of_grudged")
  event.add("curios:belt", "cataclysm:belt_of_beginner")
  event.remove("curios:waist", "cataclysm:belt_of_beginner")
  event.add("curios:belt", "cataclysm:belt_of_monstrosity")
  event.remove("curios:waist", "cataclysm:belt_of_monstrosity")
  // Curios swapping
  event.add('curios:back', 'cat_weaponry:stompeez')
  event.remove('curios:belt', 'cat_weaponry:stompeez')
  // Extra tags
  event.add('malum:scythe', [/scythe/, 'irons_spellbooks:hellrazor', 'cats_patreons:blue_reverberation'])
  event.add('irons_spellbooks:upgrade_whitelist', '#minecraft:swords')
  event.add('irons_spellbooks:imbue_whitelist', '#minecraft:swords')
  event.add('irons_spellbooks:imbue_whitelist', '#minecraft:swords')
})
// Damage Tags
ServerEvents.tags("item", (event) => {
  event.add("thecatlord:soul", "irons_artifice:soul")
})
// Block Tags
ServerEvents.tags('block', event => {
  event.add('ars_nouveau:gravity_blacklist',
      ['ae2:flawless_budding_quartz'])
})

// Tyros Buff
const TYROS_FLAMEBEARERS = ['irons_spellbooks:citadel_keeper', 'irons_spellbooks:citadel_keeper', 'irons_spellbooks:citadel_keeper', 'irons_spellbooks:citadel_keeper']
EntityEvents.spawned(event => {
  let entity = event.entity
  const x = entity.x + (Math.random() * 4 - 2)
  const z = entity.z + (Math.random() * 4 - 2)
  if (entity.getType().toString() == 'irons_spellbooks:fire_boss') {
    TYROS_FLAMEBEARERS.forEach(entityID => {
      let mob = event.level.createEntity(entityID)
      mob.setPos(x, entity.y, z)
      mob.spawn()
    }
    )
  }
})
NativeEvents.onEvent(LivingDamagePre, event => {
  let entity = event.entity
  let health = entity.getHealth()
  let maxHealth = entity.getMaxHealth()
  let source = event.getSource()
  let player = source.getPlayer()
  let damageTypeKey = source.typeHolder().unwrapKey()
  if (damageTypeKey.isEmpty()) return
  let damageTypeId = damageTypeKey.get().location().toString()
  if (damageTypeId === 'minecraft:generic_kill') return
  if (entity.getType().toString() === 'irons_spellbooks:fire_boss' && health <= maxHealth * 0.5) {
    let entities = entity.level.getEntities(null, entity.boundingBoxForCulling.inflate(32))
    if (entities.some(e => e.isAlive() && TYROS_FLAMEBEARERS.includes(e.type.toString()))) {
      event.setNewDamage(0)
      if (player) {
        player.displayClientMessage(Text.of("Tyros is protected by the flamebearers.").color(Color.RED), true)
      }
    }
  }
})
// Reload Better Combat
ServerEvents.commandRegistry(event => {
  event.register(event.commands.literal('reloadcombat')
      .requires(source => source.hasPermission(2))
      .executes(ctx => {
        Java.loadClass('net.bettercombat.BetterCombatMod')
            .loadWeaponAttributes(ctx.source.server)
        return 1
      }))
})