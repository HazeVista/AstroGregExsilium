ServerEvents.recipes(event => {

    const gt = event.recipes.gtceu

    event.shapeless('4x betternether:black_apple_seed', ['#forge:tools/knives', 'betternether:black_apple'])

    event.smelting('minecraft:slime_ball', 'betternether:agave_leaf')

    event.shaped('2x gtceu:small_glowstone_dust', [
        'A',
        'B'
    ], {
        A: 'betternether:golden_vine',
        B: '#forge:tools/mortars'
    })

    gt.macerator('string_from_gray_mold')
        .itemInputs('betternether:gray_mold')
        .itemOutputs('minecraft:string')
        .duration(80)
        .EUt(2)

    gt.extractor('slime_from_agave')
        .itemInputs('betternether:agave_leaf')
        .itemOutputs('2x minecraft:slime_ball')
        .duration(100)
        .EUt(4)

    gt.macerator('glowstone_from_golden_vine')
        .itemInputs('betternether:golden_vine')
        .itemOutputs('gtceu:small_glowstone_dust')
        .chancedOutput('gtceu:plant_ball', 1000, 0)
        .duration(250)
        .EUt(7)

})