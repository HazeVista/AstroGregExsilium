//#region helpers
const applyNotConsumableItem = global.applyNotConsumableItem;
const applyItemInput = global.applyItemInput;
const applyFluidInput = global.applyFluidInput;
const applyItemOutput = global.applyItemOutput;
//#endregion

ServerEvents.recipes(event => {
    
    const greg = event.recipes.gtceu

//#region trees
const trees = [
        ["minecraft:oak_sapling", "minecraft:oak_log", "minecraft:oak_leaves"],
        ["minecraft:dark_oak_sapling", "minecraft:dark_oak_log", "minecraft:dark_oak_leaves"],
        ["minecraft:spruce_sapling", "minecraft:spruce_log", "minecraft:spruce_leaves"],
        ["minecraft:birch_sapling", "minecraft:birch_log", "minecraft:birch_leaves"],
        ["minecraft:acacia_sapling", "minecraft:acacia_log", "minecraft:acacia_leaves"],
        ["minecraft:jungle_sapling", "minecraft:jungle_log", "minecraft:jungle_leaves"],
        ["gtceu:rubber_sapling", "gtceu:rubber_log", "gtceu:rubber_leaves"],
        ["minecraft:cherry_sapling", "minecraft:cherry_log", "minecraft:cherry_leaves"],
        ["minecraft:mangrove_propagule", "minecraft:mangrove_log", "minecraft:mangrove_leaves"],
        ["betternether:rubeus_sapling", "betternether:rubeus_log", "betternether:rubeus_leaves"],
        ["betternether:willow_sapling", "betternether:willow_log", "betternether:willow_leaves"],
        ["betternether:anchor_tree_sapling", "betternether:anchor_tree_log", "betternether:anchor_tree_leaves"],
        ["betternether:nether_sakura_sapling", "betternether:nether_sakura_log", "betternether:nether_sakura_leaves"],
    ]

trees.forEach((tree) => {
    const sapling = tree[0]
    const log = tree[1]
    const leaf = tree[2]

    let rubber= '';
    if (sapling == 'gtceu:rubber_sapling') {
        rubber = 'gtceu:sticky_resin'
    }

    const GreenHouseHelperTree = (notConsumableItem, Item1, Fluid1, Circuit, Duration, Affix) => {
        
        let RecipeName = sapling;
        if (Affix != '') {
            RecipeName = `${sapling}_${Affix}`;
        }

        const greenhouse_tree_base = greg.greenhouse_trees(RecipeName)
            .notConsumable(sapling)
            .perTick(true)                
            .chancedFluidInput('minecraft:water 1', 2500, 0)
            .perTick(false)
            .itemOutputs(`16x ${log}`, `4x ${leaf}`)
            .chancedOutput(`${sapling}`, 5000, 0)
            .circuit(Circuit)
            .duration(Duration)
            .EUt(30)
        
        AstroRecipeSchemaBindings.isOxygenated(greenhouse_tree_base, true)
        applyItemOutput(greenhouse_tree_base, rubber);
        applyNotConsumableItem(greenhouse_tree_base, notConsumableItem);
        applyItemInput(greenhouse_tree_base, Item1);
        applyFluidInput(greenhouse_tree_base, Fluid1);
    }

    // GreenHouseHelper(Non Consumable, Consumable Item, Consumable Fluid, Circuit Number, Duration, Name Affix)
    GreenHouseHelperTree('', '', '', 1, 320, '');
    GreenHouseHelperTree('', '4x gtceu:fertilizer', '', 2, 240, 'fertilizer');
    GreenHouseHelperTree('botania:overgrowth_seed', '', '', 3, 240, 'overgrowth');
    GreenHouseHelperTree('', '', 'gtceu:carbon_dioxide 1000', 4, 240, 'carbon_dioxide');
    GreenHouseHelperTree('', '4x gtceu:fertilizer', 'gtceu:carbon_dioxide 1000', 5, 200, 'fertilizer_carbon_dioxide');
    GreenHouseHelperTree('botania:overgrowth_seed', '', 'gtceu:carbon_dioxide 1000', 6, 200, 'overgrowth_carbon_dioxide');
})
    //#endregion


    
    //#region flowers
    const flowers = [
        'minecraft:dandelion', 'minecraft:poppy', 'minecraft:blue_orchid', 'minecraft:allium',
        'minecraft:azure_bluet', 'minecraft:red_tulip', 'minecraft:orange_tulip', 'minecraft:white_tulip', 'minecraft:pink_tulip', 
        'minecraft:oxeye_daisy', 'minecraft:cornflower', 'minecraft:lily_of_the_valley', 'minecraft:wither_rose', 
        'botania:blue_mystical_flower', 'botania:light_blue_mystical_flower', 'botania:brown_mystical_flower', 'botania:cyan_mystical_flower', 
        'botania:gray_mystical_flower', 'botania:green_mystical_flower', 'botania:white_mystical_flower', 'botania:yellow_mystical_flower', 
        'botania:light_gray_mystical_flower', 'botania:orange_mystical_flower', 'botania:red_mystical_flower', 'botania:purple_mystical_flower', 
        'botania:magenta_mystical_flower','botania:lime_mystical_flower', 'minecraft:sunflower', 'minecraft:rose_bush', 'minecraft:lilac',
        'minecraft:peony', 'betternether:soul_lily_sapling'
    ]

    flowers.forEach((flower) => {
        const GreenHouseHelperFlower = (notConsumableItem, Item1, Circuit, Duration, Affix) => {

            let RecipeName = flower;
            if (Affix != '') {
                RecipeName = `${flower}_${Affix}`;
            }
            const greenhouse_flower_base = greg.greenhouse_flowers(RecipeName)
                .notConsumable(flower)
                .perTick(true)                
                .chancedFluidInput('minecraft:water 1', 2500, 0)
                .perTick(false)
                .itemOutputs(`8x ${flower}`)
                .duration(Duration)
                .EUt(30)
                .circuit(Circuit)
            
            AstroRecipeSchemaBindings.isOxygenated(greenhouse_flower_base, true)
            applyNotConsumableItem(greenhouse_flower_base, notConsumableItem);
            applyItemInput(greenhouse_flower_base, Item1);
        }

        // GreenhouseHelperFlower(Not Consumable Item, Item Input, Circuit, Duration, Affix) ## the affix is for the recipe name 
        GreenHouseHelperFlower('', '', 1, 200, '')
        GreenHouseHelperFlower('', 'gtceu:fertilizer', 2, 150, 'fertilizer')
        GreenHouseHelperFlower('botania:overgrowth_seed', '', 3, 150, 'overgrowth')
    })
    //#endregion



    //#region crops
    const crops = [
        ['minecraft:beetroot_seeds', 'minecraft:beetroot'],
        ['minecraft:melon_seeds', 'minecraft:melon'],
        ['minecraft:pumpkin_seeds', 'minecraft:pumpkin'],
        ['minecraft:wheat_seeds', 'minecraft:wheat'],
        ['farmersdelight:cabbage_seeds', 'farmersdelight:cabbage'],
        ['botania:grass_seeds', 'minecraft:grass'],
        ['botania:podzol_seeds', 'minecraft:red_mushroom'],
        ['minecraft:sugar_cane', 'minecraft:sugar_cane'],
        ['minecraft:cactus', 'minecraft:cactus'],
        ['minecraft:carrot', 'minecraft:carrot'],
        ['minecraft:potato', 'minecraft:potato'],
        ['minecraft:bamboo', 'minecraft:bamboo'],
        ['minecraft:chorus_fruit', 'minecraft:chorus_fruit'],
        ['minecraft:nether_wart', 'minecraft:nether_wart'],
        ['farmersdelight:tomato_seeds', 'farmersdelight:tomato'],
        ['farmersdelight:rice', 'farmersdelight:rice_panicle'],
        ['farmersdelight:onion', 'farmersdelight:onion'],
        ['delightful:salmonberry_pips', 'delightful:salmonberries'],
        ['delightful:cantaloupe_seeds', 'delightful:cantaloupe'],
        ['minecraft:cocoa_beans', 'minecraft:cocoa_beans']
        // ['botania:mycelium_seeds', 'minecraft:brown_mushroom'],
    ]

    crops.forEach((crop) => {
        const seed = crop[0]
        const plant = crop[1]

        const GreenHouseHelperCrop = (notConsumableItem, Item1, Circuit, Duration, Affix) => {

            let RecipeName = plant;
            if (Affix != '') {
                RecipeName = `${plant}_${Affix}`;
            }
            const greenhouse_crop_base = greg.greenhouse_crops(RecipeName)
                .notConsumable(seed)
                .perTick(true)
                .chancedFluidInput('minecraft:water 1', 2500, 0)
                .perTick(false)
                .itemOutputs(`16x ${plant}`)
                .chancedOutput(`${seed}`, 5000, 0)
                .duration(Duration)
                .EUt(30)
                .circuit(Circuit)

            AstroRecipeSchemaBindings.isOxygenated(greenhouse_crop_base, true)
            applyItemInput(greenhouse_crop_base, Item1);
            applyNotConsumableItem(greenhouse_crop_base, notConsumableItem);
        }

        // GreenhouseHelperCrop(Not Consumable Item, Item Input, Circuit, Duration, Affix) ## the affix is for the recipe name 
        GreenHouseHelperCrop('', '', 1, 800, '')
        GreenHouseHelperCrop('', 'gtceu:fertilizer', 2, 600, 'fertilizer')
        GreenHouseHelperCrop('botania:overgrowth_seed', '', 3, 600, 'overgrowth')
    })
    //#endregion



    //#region space crops
    const spaceCrops = [
        ['astrogreg:resinwort_seeds', 'astrogreg:resinwort_pod'],
        ['astrogreg:plutonian_shrub_seeds', 'astrogreg:plutonian_shrub'],
        ['betternether:black_apple_seed', 'betternether:black_apple'],
        ['betternether:agave', 'betternether:agave_leaf'],
        ['betternether:nether_reed_stem', 'betternether:nether_reed_stem'],
        ['betternether:barrel_cactus', 'betternether:barrel_cactus'],
        ['betternether:nether_cactus', 'betternether:nether_cactus'],
        ['betternether:black_bush', 'betternether:black_bush'],
        ['betternether:stalagnate_seed', 'betternether:stalagnate_stem']
    ]

    spaceCrops.forEach((crop) => {
        const seed = crop[0]
        const plant = crop[1]

        const GreenHouseHelperCrop = (notConsumableItem, Item1, Circuit, Duration, Affix) => {

            let RecipeName = plant;
            if (Affix != '') {
                RecipeName = `${plant}_${Affix}`;
            }
            const greenhouse_spacecrop_base = greg.greenhouse_crops(RecipeName)
                .notConsumable(seed)
                .perTick(true)
                .chancedFluidInput('minecraft:water 1', 2500, 0)
                .perTick(false)
                .itemOutputs(`16x ${plant}`)
                .chancedOutput(`${seed}`, 5000, 0)
                .duration(Duration)
                .EUt(30)
                .circuit(Circuit)

            AstroRecipeSchemaBindings.isOxygenated(greenhouse_spacecrop_base, false)
            applyItemInput(greenhouse_spacecrop_base, Item1);
            applyNotConsumableItem(greenhouse_spacecrop_base, notConsumableItem);
        }

        // GreenhouseHelperCrop(Not Consumable Item, Item Input, Circuit, Duration, Affix) ## the affix is for the recipe name 
        GreenHouseHelperCrop('', '', 1, 800, '')
        GreenHouseHelperCrop('', 'gtceu:fertilizer', 2, 600, 'fertilizer')
        GreenHouseHelperCrop('botania:overgrowth_seed', '', 3, 600, 'overgrowth')
    })
    //#endregion



    //#region controllers
    event.recipes.gtceu.shaped('gtceu:greenhouse', [
        'EBF',
        'DAD',
        'CBG'
    ], {
        A: 'gtceu:lv_machine_hull',
        B: '#gtceu:circuits/lv',
        C: 'gtceu:lv_electric_pump',
        D: 'gtceu:lv_robot_arm',
        E: 'gtceu:steel_axe',
        F: 'gtceu:steel_scythe',
        G: 'gtceu:lv_conveyor_module'
    })
    .addMaterialInfo()

    event.recipes.gtceu.shaped('gtceu:conservatory', [
        'EBF',
        'DAD',
        'CBG'
    ], {
        A: 'gtceu:iv_machine_hull',
        B: '#gtceu:circuits/iv',
        C: 'gtceu:iv_electric_pump',
        D: 'gtceu:iv_robot_arm',
        E: 'gtceu:tungsten_steel_axe',
        F: 'gtceu:tungsten_steel_scythe',
        G: 'gtceu:iv_conveyor_module'
    })
    .addMaterialInfo()
    //#endregion

})