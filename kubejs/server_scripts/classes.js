// priority: 100
const LivingDamagePre = Java.loadClass('net.neoforged.neoforge.event.entity.living.LivingDamageEvent$Pre')
const DamageEvent = Java.loadClass('net.neoforged.neoforge.event.entity.living.LivingIncomingDamageEvent')
const DamageTypes = Java.loadClass('net.minecraft.world.damagesource.DamageTypes')
const DimensionTravel = Java.loadClass('net.neoforged.neoforge.event.entity.EntityTravelToDimensionEvent')
const ReboundHandler = Java.loadClass('com.sammy.malum.core.handlers.enchantment.ReboundHandler')
const AscensionHandler = Java.loadClass('com.sammy.malum.core.handlers.enchantment.AscensionHandler')
const MalumEnchantments = Java.loadClass('com.sammy.malum.registry.common.enchantment.EnchantmentKeys')
const MalumScytheItem = Java.loadClass('com.sammy.malum.common.item.curiosities.weapons.scythe.MalumScytheItem')
const Attributes = Java.loadClass('net.minecraft.world.entity.ai.attributes.Attributes')
Java.loadClass('net.acetheeldritchking.discerning_the_eldritch.effects.BloodRotPotionEffect').DAMAGE_SOURCE = null