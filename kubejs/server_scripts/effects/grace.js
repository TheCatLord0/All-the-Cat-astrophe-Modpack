const $RL = Java.loadClass('net.minecraft.resources.ResourceLocation')
const $Registries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
const $Effect = Java.loadClass('net.minecraft.world.effect.MobEffectInstance')
const $DamageEvent = Java.loadClass('net.neoforged.neoforge.event.entity.living.LivingIncomingDamageEvent')

const effect = (namespace, path) => $Registries.MOB_EFFECT.getHolder($RL.fromNamespaceAndPath(namespace, path)).get()
const GRACE = effect('cat_tweaks', 'grace')

function mana(player) {
  player.addEffect(new $Effect('irons_spellbooks:instant_mana', 10, 255, false, false, false))
}
EntityEvents.afterHurt(event => {
  if (event.source.player) {
    let player = event.source.player
    if (player && player.hasEffect(GRACE)) {
      mana(player)
    }
  }
})
