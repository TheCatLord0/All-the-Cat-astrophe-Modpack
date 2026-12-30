ServerEvents.recipes(event => {
    event.replaceInput(
        {output: 'malum:spirit_crucible'},
        'malum:hex_ash',
        'ars_nouveau:source_gem'
    )
    event.remove({id:"occultism:spirit_fire/otherworld_ashes"})
    event.custom({
        type: "malum:spirit_focusing",
        durabilityCost: 0,
        input: {
            tag: "occultism:otherworld_logs"
        },
        result: {
            count: 1,
            id: "occultism:otherworld_ashes"
        },
        spirits: [
            {
                type: "malum:infernal",
                count: 1
            },
            {
                type: "malum:arcane",
                count: 1
            }
        ],
        time: 300
    })
})