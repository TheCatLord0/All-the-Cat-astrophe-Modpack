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
  'eidolon_repraised:angels_sight'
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

let removedRecipe = [
  "occultism:miner_marid_master",
  "occultism:miner_ancient_eldritch",
]
ServerEvents.recipes(event => {
  removedRecipe.forEach(removedRecipe => {
    event.remove({ output: removedRecipe })
  })
  let removedID = [
    "ars_nouveau:novice_spell_book",
    "ars_nouveau:novice_spellbook_alt",
    "ars_nouveau:apprentice_spell_book",
    "ars_nouveau:apprentice_book_upgrade",
    "ars_nouveau:archmage_spell_book",
    "ars_nouveau:archmage_book_upgrade",
    "occultism:ritual/resurrect_mob",
    "createdieselgenerators:crushing/wood_chip_logs"
  ]
  removedID.forEach(removedID => {
    event.remove({ id: removedID })
  })
})
// Item Tags
ServerEvents.tags('item', event => {
  event.add('malum:scythe', [
    'eidolon_repraised:reaper_scythe',
    'eidolon_repraised:deathbringer_scythe',
    'irons_spellbooks:decrepit_scythe',
    'irons_spellbooks:hellrazor'])
  event.add('c:dusts/salt', 'ratatouille:salt')
})
// Item Tags
ServerEvents.tags('block', event => {
  event.add('ars_nouveau:gravity_blacklist',
    ['ae2:flawless_budding_quartz'])
})
// Replacement recipes
ServerEvents.recipes(event => {
  event.replaceInput(
    { output: 'minecraft:lodestone' },
    'minecraft:netherite_ingot',
    'minecraft:iron_ingot')
  event.replaceInput(
    { output: "mekanism:digital_miner" },
    ["mekanism:basic_control_circuit"],
    "ae2:quantum_entangled_singularity")
  event.replaceInput(
    { output: "mekanism:digital_miner" },
    ["mekanism:logistical_sorter"],
    "ae2:quantum_link")
  event.replaceInput(
    { output: "fluxnetworks:flux_dust" },
    ["minecraft:redstone"],
    "create:powdered_obsidian")
  event.replaceInput(
    { output: "fluxnetworks:flux_controller" },
    ["fluxnetworks:flux_dust"],
    "ae2:quantum_entangled_singularity")
  event.replaceInput(
    { output: "fluxnetworks:flux_core" },
    ["minecraft:ender_eye"],
    "mekanism:ultimate_control_circuit")
  event.replaceInput(
    { output: "ae2:wireless_receiver" },
    ["ae2:quartz_fiber"],
    "mekanism:teleportation_core")
  event.replaceInput(
    { output: "ae2:quantum_link" },
    ["#ae2:smart_dense_cable"],
    "mekanism:teleportation_core")
  event.replaceInput(
    { output: "ars_technica:glyph_fuse" },
    ["ars_nouveau:manipulation_essence"],
    "create:blaze_burner")
  event.replaceInput(
    { output: "ars_technica:glyph_fuse" },
    ["ars_nouveau:fire_essence"],
    "create:blaze_cake")
  event.replaceInput(
    { output: "ars_technica:glyph_obliterate" },
    ["minecraft:diamond_block", "minecraft:anvil"],
    "create:crushing_wheel")
  event.replaceInput(
    { output: "ars_technica:glyph_pack" },
    ["minecraft:iron_block"],
    "create:mechanical_press")
  event.replaceInput(
    { output: "ars_technica:glyph_whirl" },
    ["ars_nouveau:air_essence"],
    "create:encased_fan")
  event.replaceInput(
    { output: "mekanismgenerators:heat_generator" },
    ["mekanism:ingot_osmium"],
    "create:blaze_burner")
  event.replaceInput(
    { output: "eidolon_repraised:soul_enchanter" },
    ["minecraft:diamond"],
    "spectrum:stratine_gem")
  event.recipes.ars_nouveau.enchanting_apparatus(
    [
      "minecraft:bow",
      "minecraft:iron_sword",
      "minecraft:iron_axe",
      "minecraft:iron_pickaxe",
      "minecraft:iron_shovel",
      "ars_nouveau:source_gem_block",
    ], // input items
    ["ars_nouveau:worn_notebook", "minecraft:book"], // reagent
    "ars_nouveau:novice_spell_book", // output
    10000, // source cost
    // true // NBT
  )
  event.recipes.ars_nouveau.enchanting_apparatus(
    [
      "create:blaze_burner",
      "ars_nouveau:source_gem_block",
      "minecraft:diamond",
      "minecraft:diamond",
      "minecraft:quartz_block",
      "minecraft:quartz_block",
      "minecraft:obsidian",
      "malum:soul_stained_steel_ingot",
    ], // input items
    "ars_nouveau:novice_spell_book", // reagent
    "ars_nouveau:apprentice_spell_book", // output
    50000, // source cost
    true // NBT
  )
  event.recipes.ars_nouveau.enchanting_apparatus(
    [
      "ars_nouveau:wilden_tribute",
      "minecraft:nether_star",
      "minecraft:totem_of_undying",
      "malum:malignant_pewter_ingot",
      "irons_spellbooks:pyrium_ingot",
      "minecraft:echo_shard",
      "cataclysm:void_core",
      "minecraft:dragon_breath",
    ], // input items
    "ars_nouveau:apprentice_spell_book", // reagent
    "ars_nouveau:archmage_spell_book", // output
    100000, // source cost
    true // NBT
  )

  // New recipes!
  event.recipes.ars_nouveau.imbuement(
    '#minecraft:wool',
    'irons_spellbooks:magic_cloth',
    500,
    []
  )
  event.recipes.create.filling('minecraft:ender_pearl', [Fluid.of('minecraft:water', 500), 'create:powdered_obsidian'])
  event.recipes.create.compacting('create:refined_radiance', ['minecraft:white_dye', 'create:andesite_alloy']).superheated()
  event.recipes.create.compacting('create:shadow_steel', ['minecraft:black_dye', 'create:andesite_alloy']).superheated()
})

ServerEvents.tags("entity_type", (event) => {
  event.add("ars_nouveau:jar_blacklist", ["minecraft:warden", "@cataclysm", "@irons_spellbooks"])
})

// Global Loot
LootJS.modifiers(event => {
  event.addTableModifier(/chests/).removeLoot(["minecraft:netherite_scrap", "minecraft:netherite_ingot", "minecraft:ancient_debris", "minecraft:diamond", 'ars_additions:codex_entry'])

  event.addEntityModifier("cataclysm:ender_guardian")
    .addLoot("cataclysm:void_core")
})

// Item Tags
ServerEvents.tags("item", (event) => {
  event.remove("ars_nouveau:magic_food", "@ars_nouveau")
  event.remove("curios:face", "spectrum:glow_vision_goggles")
  event.add("curios:head", "spectrum:glow_vision_goggles")
  event.add("curios:ring", "cataclysm:ring_of_grudged")
  event.remove("curios:rings", "cataclysm:ring_of_grudged")
  event.add("curios:belt", "cataclysm:belt_of_beginner")
  event.remove("curios:waist", "cataclysm:belt_of_beginner")
  event.add("curios:belt", "cataclysm:belt_of_monstrosity")
  event.remove("curios:waist", "cataclysm:belt_of_monstrosity")
})
// Damage Tags
ServerEvents.tags("damage_type", (event) => {
  event.remove('minecraft:bypasses_cooldown', 'malum:voodoo')
})
// EMI Information

const LivingIncomingDamageEvent = Java.loadClass('net.neoforged.neoforge.event.entity.living.LivingIncomingDamageEvent')
const LivingDamagePre = Java.loadClass('net.neoforged.neoforge.event.entity.living.LivingDamageEvent$Pre')

// Shared by the Tyros spawn and damage handlers.
const TYROS_FLAMEBEARERS = ['irons_spellbooks:ancient_knight', 'irons_spellbooks:ancient_knight', 'irons_spellbooks:ancient_knight', 'irons_spellbooks:ancient_knight']

// Tyros summons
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
  if (entity.getType().toString() == 'irons_spellbooks:fire_boss' && health <= maxHealth * 0.5) {
    let entities = entity.level.getEntities(null, entity.boundingBoxForCulling.inflate(32))
    if (entities.some(e => e.isAlive() && TYROS_FLAMEBEARERS.includes(e.type.toString()))) {
      event.setNewDamage(0)
      if (player) {
        player.displayClientMessage(Text.of("Tyros is protected by the flamebearers.").color(Color.RED), true)
      }
    }
  }
})
