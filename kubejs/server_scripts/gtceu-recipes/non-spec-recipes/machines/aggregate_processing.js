// To add a planet: add ONE entry to PLANETS. ores/gems are [material id, weight].

var BASE_INPUT_AMOUNT = 256
var BASE_DURATION_TICKS = 3600
var ENERGY_PER_TICK = 90
var SAND_OUTPUT_AMOUNT = 64
var MINIMUM_TOTAL_OUTPUT = 64
var MAXIMUM_TOTAL_OUTPUT = 96

function crushedOreItemId(materialId) {
    var parts = materialId.split(':')
    return parts[0] + ':crushed_' + parts[1] + '_ore'
}

function impureDustItemId(materialId) {
    var parts = materialId.split(':')
    return parts[0] + ':impure_' + parts[1] + '_dust'
}

var PLANETS = {
    
    kuiper: {
        gravelItem: 'astrogreg:asteroid_gravel',
        sandItem: 'astrogreg:asteroid_sand',
        sandOutputItem: 'astrogreg:asteroid_sand',
        ores: [
            ['gtceu:iron', 60], ['gtceu:copper', 50], ['astrogreg:desh', 30],
            ['gtceu:sphalerite', 25], ['gtceu:cassiterite', 20], ['gtceu:galena', 20],
            ['gtceu:silver', 15], ['gtceu:realgar', 15], ['gtceu:garnierite', 10],
            ['gtceu:pyrolusite', 10], ['gtceu:gold', 5]
        ],
        gems: [
            ['gtceu:nether_quartz', 25], ['gtceu:redstone', 20], ['gtceu:sulfur', 15],
            ['gtceu:ruby', 10], ['gtceu:sapphire', 10], ['gtceu:diamond', 3],
            ['gtceu:apatite', 2], ['gtceu:emerald', 2]
        ]
    },

    // pluto: {
    //     gravelItem: 'astrogreg:pluto_gravel',
    //     sandItem: 'ad_extendra:pluto_sand',
    //     sandOutputItem: 'ad_extendra:pluto_sand',
    //     ores: [
    //         ['gtceu:bauxite', 21], ['astrogreg:desh', 17], ['gtceu:ilmenite', 14],
    //         ['gtceu:pyrolusite', 10], ['astrogreg:ostrum', 8.5], ['gtceu:magnetite', 8.5],
    //         ['gtceu:chromite', 6.7], ['gtceu:iron', 6], ['astrogreg:carnotite', 5],
    //         ['gtceu:tantalite', 3.3], ['gtceu:uraninite', 3.3], ['gtceu:pitchblende', 1.7]
    //     ],
    //     gems: [
    //         ['gtceu:topaz', 12.5], ['gtceu:grossular', 10], ['gtceu:blue_topaz', 8.3],
    //         ['gtceu:apatite', 4.2]
    //     ]
    // }
}

function sumWeights(weightedList) {
    var total = 0
    for (var index = 0; index < weightedList.length; index++) {
        total += weightedList[index][1]
    }
    return total
}

ServerEvents.recipes(function (event) {

    var gregtech = event.recipes.gtceu

        function addRecipe(recipeId, inputItem, weightedList, sandOutputItem, toOutputItemId) {
        var recipeBuilder = gregtech.aggregate_processing(recipeId)
            .itemInputs(BASE_INPUT_AMOUNT + 'x ' + inputItem)
            .duration(BASE_DURATION_TICKS)
            .EUt(ENERGY_PER_TICK)

        if (sandOutputItem) {
            recipeBuilder.itemOutputs(SAND_OUTPUT_AMOUNT + 'x ' + sandOutputItem)
        }

        var totalWeight = sumWeights(weightedList)
        for (var index = 0; index < weightedList.length; index++) {
            var share = weightedList[index][1] / totalWeight
            var minimumCount = Math.max(1, Math.round(MINIMUM_TOTAL_OUTPUT * share))
            var maximumCount = Math.max(minimumCount, Math.round(MAXIMUM_TOTAL_OUTPUT * share))
            recipeBuilder["outputItemsRanged(net.minecraft.world.item.ItemStack,int,int)"](
                Item.of(toOutputItemId(weightedList[index][0])), minimumCount, maximumCount)
        }
    }

    for (var planetId in PLANETS) {
        var planet = PLANETS[planetId]
        addRecipe('aggregate_' + planetId + '_gravel', planet.gravelItem, planet.ores, planet.sandOutputItem, crushedOreItemId)
        addRecipe('aggregate_' + planetId + '_sand', planet.sandItem, planet.gems, null, impureDustItemId)
    }




    //#region Controllers & Hatch
    
    const gt = event.recipes.gtceu

    gt.shaped('astrogreg:rounds_hatch', [
        'ABA', 
        'CDE',
        'FGF'
    ], {
        A: 'gtceu:steel_screw',
        B: 'gtceu:wood_drum',
        C: '#forge:tools/hammers',
        D: 'gtceu:lv_machine_hull',
        E: '#forge:tools/screwdrivers',
        F: 'gtceu:small_steel_gear',
        G: 'gtceu:tin_single_cable'
    })
    .addMaterialInfo()

    gt.assembler('aggregate_processing_mill')
        .itemInputs('gtceu:heatproof_machine_casing', '4x gtceu:lv_electric_motor', '2x gtceu:lv_conveyor_module', 
            '2x gtceu:lv_electric_piston', '16x gtceu:item_filter', '2x #gtceu:circuits/lv', '4x gtceu:tin_single_cable')
        .inputFluids('gtceu:soldering_alloy 144')
        .itemOutputs('astrogreg:aggregate_processing_mill')
        .circuit(1)
        .duration(200)
        .EUt(20)
        .addMaterialInfo(true)

    gt.assembly_line('aggregate_processing_plant')
        .itemInputs('gtceu:high_temperature_smelting_casing')
        .itemInputs('4x gtceu:iv_electric_motor')
        .itemInputs('2x gtceu:iv_electric_piston')
        .itemInputs('2x gtceu:iv_conveyor_module')
        .itemInputs('64x gtceu:item_filter')
        .itemInputs('4x #gtceu:circuits/iv')
        .itemInputs('2x gtceu:platinum_double_cable')
        .inputFluids('gtceu:soldering_alloy 288')
        .itemOutputs('astrogreg:aggregate_processing_plant')
        .duration(400)
        .EUt(6000)
        .addMaterialInfo(true)
        ["scannerResearch(java.util.function.UnaryOperator)"]
        (b => b
            .researchStack("astrogreg:aggregate_processing_mill")
            .duration(600)
            .EUt(6000)
        )
    //#endregion

})