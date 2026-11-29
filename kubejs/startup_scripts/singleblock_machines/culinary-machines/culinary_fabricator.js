GTCEuStartupEvents.registry('gtceu:machine', event => {
    event.create('culinary_fabricator', 'simple')
        .tiers(GTValues.LV, GTValues.MV, GTValues.HV, GTValues.EV, GTValues.IV, GTValues.LuV, GTValues.ZPM, GTValues.UV)
            .definition((tier, builder) => {
                return builder
                    .recipeType('culinary_fabricator')
                    .workableTieredHullModel('astrogreg:block/machines/culinary_fabricator')
    })
})