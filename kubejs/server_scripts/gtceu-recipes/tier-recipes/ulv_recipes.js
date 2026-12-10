ServerEvents.recipes(event => {

  const gt = event.recipes.gtceu

    //#region misc
    event.shapeless('minecraft:farmland', ['#forge:tools/scythes', 'minecraft:dirt'])
    event.shapeless('gtceu:tin_alloy_dust', ['gtceu:iron_dust', 'gtceu:tin_dust'])

    gt.assembler('till_dirt')
      .itemInputs('minecraft:dirt')
      .itemOutputs('minecraft:farmland')
      .duration(20)
      .EUt(1)

    event.shaped('gtceu:rubber_plate', [
      'A',
      'B',
      'B'
    ] , {
      A: '#forge:tools/hammers',
      B: 'gtceu:rubber_ingot'
    })

    gt.shaped('gtceu:ulv_machine_hull', [
      'ABA',
      'CDC'
    ], {
      A: 'gtceu:wood_plate',
      B: 'gtceu:wrought_iron_plate',
      C: 'gtceu:red_alloy_single_cable',
      D: 'gtceu:ulv_machine_casing'
    })
    .addMaterialInfo()

    gt.alloy_smelter('alloy_smelter_rose_quartz')
      .itemInputs('minecraft:quartz', '4x minecraft:redstone')
      .itemOutputs('create:rose_quartz')
      .duration(50)
      .EUt(30)

    event.campfireCooking('minecraft:glass', 'gtceu:glass_dust', 0, 160)
    event.campfireCooking('gtceu:wrought_iron_ingot', 'minecraft:iron_ingot', 0, 160)
    event.campfireCooking('gtceu:tempered_glass', 'minecraft:glass', 0, 600)
    event.campfireCooking('minecraft:paper', 'create:pulp', 0, 200)

    event.smelting('astrogreg:asteroid_stone', 'astrogreg:cobbled_asteroid_stone')
    event.smelting('astrogreg:smooth_asteroid_stone', 'astrogreg:asteroid_stone')
    event.smelting('minecraft:glass', 'gtceu:glass_dust')
    event.smelting('gtceu:annealed_copper_nugget', 'gtceu:copper_nugget')

    // removed due to being too simple and unrealistic
    // event.shaped('4x create:pulp', [
    // 'AAA',
    // 'ABA',
    // 'AAA'
    // ], {
    // A: 'gtceu:paper_dust',
    // B: 'minecraft:water_bucket'
    // }).replaceIngredient('minecraft:water_bucket', 'minecraft:bucket')

    event.shaped('3x dustrial_decor:gold_chain', [
      ' A ',
      'BA ',
      ' A '
    ], {
      A: 'gtceu:gold_ring',
      B: '#forge:tools/wrenches'
    })

    gt.assembler('assemble_gold_chain')
        .itemInputs('3x gtceu:gold_ring')
        .itemOutputs('9x dustrial_decor:gold_chain')
        .duration(40)
        .EUt(10)

    gt.mixer('mixing_energized_steel_dust')
        .itemInputs('astrogreg:desh_dust', 'gtceu:iron_dust', 'gtceu:red_alloy_dust')
        .itemOutputs('3x astrogreg:energized_steel_dust')
        .duration(200)
        .EUt(7)

    event.shaped('gtceu:nether_quartz_dust', [
      'A',
      'B'
    ], {
      A: 'minecraft:quartz',
      B: '#forge:tools/mortars'
    })

    event.shaped('gtceu:paper_dust', [
      'A',
      'B'
    ], {
      A: '#create:pulpifiable',
      B: '#forge:tools/mortars'
    })

    gt.macerator('macerate_paper_dust')
      .itemInputs('#create:pulpifiable')
      .itemOutputs('gtceu:paper_dust')
      .duration(98)
      .EUt(2)

    gt.compressor('compress_pulp')
      .itemInputs('create:pulp')
      .itemOutputs('minecraft:paper')
      .duration(80)
      .EUt(4)
    
    event.recipes.farmersdelight.cooking( 
      ['gtceu:paper_dust', 'gtceu:paper_dust', 
        'gtceu:paper_dust', 'gtceu:paper_dust', 'minecraft:water_bucket'], 
      '4x create:pulp', 
      0, 
      160, 
    )         

    gt.macerator('macerate_meat')
      .itemInputs('#forge:meat')
      .itemOutputs('gtceu:meat_dust')
      .chancedOutput('gtceu:meat_dust', 5000, 0)
      .itemOutputs('gtceu:tiny_bone_dust')
      .duration(102)
      .EUt(2)

    gt.macerator('macerate_meat_small')
      .itemInputs('#forge:meat_small')
      .itemOutputs('gtceu:meat_dust', 'gtceu:tiny_bone_dust')
      .duration(102)
      .EUt(2)    
      
    gt.compressor('compress_plant_ball_from_crops')
      .itemInputs('8x #forge:crops')
      .itemOutputs('gtceu:plant_ball')
      .duration(300)
      .EUt(2)
      
    gt.compressor('compress_plant_ball_from_mushrooms')
      .itemInputs('8x #forge:mushrooms')
      .itemOutputs('gtceu:plant_ball')
      .duration(300)
      .EUt(2)
      
    gt.compressor('compress_plant_ball_from_cacti')
      .itemInputs('8x #forge:cacti')
      .itemOutputs('gtceu:plant_ball')
      .duration(300)
      .EUt(2)

    gt.compressor('compress_straw_plant_ball')
      .itemInputs('8x farmersdelight:straw')
      .itemOutputs('gtceu:plant_ball')
      .duration(300)
      .EUt(2)

    gt.shaped('astrogreg:polyamide_imide_ring', [
      'A',
      'B'
    ], {
      A: '#forge:tools/knives',
      B: 'astrogreg:polyamide_imide_plate'
    })

    gt.shaped('3x gtceu:resin_circuit_board', [
      'AAA',
      'BBB',
      'AAA'
    ], {
      A: 'gtceu:sticky_resin',
      B: 'gtceu:wood_plate'
    })

    event.shapeless('gtceu:resin_circuit_board', ['gtceu:sticky_resin', 'gtceu:sticky_resin', 'gtceu:wood_plate'])

    gt.shaped('gtceu:powderbarrel', [
      'ABA',
      'CCC',
      'ACA'
    ], {
      A: 'gtceu:wood_plate',
      B: 'minecraft:string',
      C: 'minecraft:gunpowder'
    })

    gt.shaped('minecraft:flint_and_steel', [
      'A ',
      ' B'
    ], {
      A: 'gtceu:iron_rod',
      B: 'minecraft:flint'
    })

    gt.shaped('gtceu:primitive_blast_furnace', [
      'ABC',
      'DEB',
      'FBC'
    ], {
      A: '#forge:tools/hammers',
      B: 'gtceu:wrought_iron_rod',
      C: 'gtceu:wrought_iron_screw',
      D: 'gtceu:wrought_iron_plate',
      E: 'gtceu:firebricks',
      F: '#forge:tools/screwdrivers'
    })

    gt.shaped('astrogreg:large_primitive_composter', [
      'ABC',
      'GED',
      'FBC'
    ], {
      A: '#forge:tools/hammers',
      B: 'gtceu:iron_plate',
      C: 'gtceu:iron_screw',
      D: '#forge:tools/saws',
      E: 'gtceu:pump_deck',
      F: '#forge:tools/screwdrivers',
      G: 'gtceu:iron_rod'
    })

    gt.shaped('gtceu:obsidian_dust', [
      'A',
      'B'
    ], {
      A: 'minecraft:obsidian',
      B: '#forge:tools/mortars'
    })

    event.shapeless('minecraft:string', ['farmersdelight:straw', 'farmersdelight:straw'])
    //#endregion

    

    //#region gt delight
    event.recipes.farmersdelight.cooking(
      ['gtceu:raw_rubber_dust', 'gtceu:raw_rubber_dust', 'gtceu:raw_rubber_dust', 'gtceu:sulfur_dust'],
      'gtceu:formed_rubber_ingot',
      0,
      100,
      'gtceu:brick_wooden_form'
    )

    event.recipes.farmersdelight.cooking(
      ['astrogreg:desh_dust', 'gtceu:iron_dust', 'gtceu:red_alloy_dust'],
      'gtceu:formed_energized_steel_ingot',
      0,
      100,
      'gtceu:brick_wooden_form'
    )

    event.recipes.farmersdelight.cutting('#forge:glass/colorless', '#forge:tools/wire_cutters', [Item.of('gtceu:glass_tube').withChance(0.5)])


    event.shapeless('gtceu:rubber_ingot', 'gtceu:formed_rubber_ingot').replaceIngredient('gtceu:formed_rubber_ingot', 'gtceu:brick_wooden_form')
    event.shapeless('3x powah:steel_energized', 'gtceu:formed_energized_steel_ingot').replaceIngredient('gtceu:formed_energized_steel_ingot', 'gtceu:brick_wooden_form')

    gt.shaped('farmersdelight:stove', [
      'CCC',
      'A A',
      'ABA'
    ], {
      A: 'gtceu:firebrick',
      B: 'minecraft:campfire',
      C: 'gtceu:wrought_iron_plate'
    })
    .addMaterialInfo()

    gt.shaped('farmersdelight:skillet', [
      ' BB',
      ' BB',
      'A  '
    ], {
      A: 'gtceu:bronze_rod',
      B: 'gtceu:wrought_iron_plate'
    })
    .addMaterialInfo()

    gt.shaped('farmersdelight:cooking_pot', [
      'C C',
      'ABA',
      'AAA'
    ], {
      A: 'gtceu:wrought_iron_plate',
      B: 'minecraft:bucket',
      C: 'gtceu:bronze_rod'
    })
    .addMaterialInfo()
    //#endregion



    //#region water source
    gt.water_source('pump_water')
        .circuit(0)
        .outputFluids(Fluid.of('minecraft:water', 1000))
        .duration(20)
        
    gt.water_source('pump_water_alt')
        .circuit(1)
        .outputFluids(Fluid.of('minecraft:water', 100))
        .duration(2)

    gt.shaped('gtceu:ulv_water_source', [
        'ABA',
        'CDC',
        'ABA'
    ], {
      A: 'gtceu:wrought_iron_plate',
      B: 'gtceu:tempered_glass',
      C: 'minecraft:water_bucket',
      D: 'gtceu:wood_drum'
    })
    .replaceIngredient('minecraft:water_bucket', 'minecraft:bucket')
    .addMaterialInfo()
    //#endregion



    //#region stone crushing 
    event.recipes.farmersdelight.cutting('minecraft:cobblestone', '#forge:tools/hammers', 'minecraft:gravel')
    event.recipes.farmersdelight.cutting('astrogreg:cobbled_asteroid_stone', '#forge:tools/hammers', 'astrogreg:asteroid_gravel')
    event.recipes.farmersdelight.cutting('astrogreg:asteroid_stone', '#forge:tools/hammers', 'astrogreg:cobbled_asteroid_stone')
    event.recipes.farmersdelight.cutting('astrogreg:asteroid_gravel', '#forge:tools/hammers', ['astrogreg:asteroid_sand', Item.of('minecraft:flint').withChance(0.2)])
    event.recipes.farmersdelight.cutting('minecraft:gravel', '#forge:tools/hammers', ['minecraft:sand', Item.of('minecraft:flint').withChance(0.2)])

    gt.forge_hammer('forge_hammer_andesite')
        .itemInputs('minecraft:andesite')
        .itemOutputs('gtceu:andesite_dust')
        .duration(10)
        .EUt(16)

    gt.forge_hammer('forge_hammer_sand')
        .itemInputs('minecraft:gravel')
        .itemOutputs('minecraft:sand')
        .duration(10)
        .EUt(16)  

    gt.forge_hammer('forge_hammer_gravel')
        .itemInputs('minecraft:cobblestone')
        .itemOutputs('minecraft:gravel')
        .duration(10)
        .EUt(16)  

    gt.forge_hammer('forge_hammer_asteroid_sand')
        .itemInputs('astrogreg:asteroid_gravel')
        .itemOutputs('astrogreg:asteroid_sand')
        .duration(10)
        .EUt(16)

    gt.macerator('macerator_asteroid_flint')
        .itemInputs('astrogreg:asteroid_gravel')
        .itemOutputs('astrogreg:asteroid_stone_dust')
        .chancedOutput('minecraft:flint', 3300, 0)
        .duration(400)
        .EUt(2)

    gt.macerator('macerator_flint')
        .itemInputs('minecraft:gravel')
        .itemOutputs('gtceu:stone_dust')
        .chancedOutput('minecraft:flint', 3300, 0)
        .duration(400)
        .EUt(2)

    gt.forge_hammer('forge_hammer_asteroid_gravel')
        .itemInputs('astrogreg:cobbled_asteroid_stone')
        .itemOutputs('astrogreg:asteroid_gravel')
        .duration(10)
        .EUt(16)

    gt.forge_hammer('forge_hammer_asteroid_cobble')
        .itemInputs('astrogreg:asteroid_stone')
        .itemOutputs('astrogreg:cobbled_asteroid_stone')
        .duration(10)
        .EUt(16)

    gt.forge_hammer('forge_hammer_asteroid_stone')
        .itemInputs('astrogreg:hard_asteroid_stone')
        .itemOutputs('astrogreg:asteroid_stone')
        .duration(10)
        .EUt(16)

    gt.macerator('macerator_asteroid_dust')
        .itemInputs('astrogreg:hard_asteroid_stone')
        .itemOutputs('astrogreg:asteroid_stone_dust')
        .duration(98)
        .EUt(2)

    gt.macerator('macerator_asteroid_dust_1')
        .itemInputs('astrogreg:asteroid_stone')
        .itemOutputs('astrogreg:asteroid_stone_dust')
        .duration(98)
        .EUt(2)

    gt.macerator('macerator_asteroid_dust_2')
        .itemInputs('astrogreg:smooth_asteroid_stone')
        .itemOutputs('astrogreg:asteroid_stone_dust')
        .duration(98)
        .EUt(2)

    gt.macerator('macerator_asteroid_dust_3')
        .itemInputs('astrogreg:cobbled_asteroid_stone')
        .itemOutputs('astrogreg:asteroid_stone_dust')
        .duration(98)
        .EUt(2)

    event.shapeless('minecraft:gravel', [
      '#forge:tools/hammers',
      'minecraft:cobblestone'
    ])

    event.shapeless('minecraft:sand', [
      '#forge:tools/hammers',
      'minecraft:gravel'
    ])

    event.shapeless('astrogreg:asteroid_gravel', [
      '#forge:tools/hammers',
      'astrogreg:cobbled_asteroid_stone'
    ])

    event.shapeless('astrogreg:asteroid_sand', [
      '#forge:tools/hammers',
      'astrogreg:asteroid_gravel'
    ])

    event.shaped('astrogreg:asteroid_stone_dust', [
      'A',
      'B'
    ], {
      A: 'astrogreg:cobbled_asteroid_stone',
      B: '#forge:tools/mortars'
    })

    event.shaped('4x astrogreg:hard_asteroid_stone', [
      'AA ',
      'AA '
    ], {
      A: 'astrogreg:asteroid_stone'
    })

    gt.rock_breaker('rock_dupe_asteroid_hard')
      .notConsumable('astrogreg:hard_asteroid_stone')
      .itemOutputs('astrogreg:hard_asteroid_stone')
      .adjacentFluids('minecraft:water', 'minecraft:lava')
      .duration(16)
      .EUt(7)

    gt.rock_breaker('rock_dupe_asteroid_cobble')
      .notConsumable('astrogreg:cobbled_asteroid_stone')
      .itemOutputs('astrogreg:cobbled_asteroid_stone')
      .adjacentFluids('minecraft:water', 'minecraft:lava')
      .duration(16)
      .EUt(7)

    gt.rock_breaker('rock_dupe_asteroid_stone')
      .notConsumable('astrogreg:asteroid_stone')
      .itemOutputs('astrogreg:asteroid_stone')      
      .adjacentFluids('minecraft:water', 'minecraft:lava')
      .duration(16)
      .EUt(7)

    gt.shaped('astrogreg:coke_oven', [
      'ABA',
      'BCB',
      'ABA'
    ], {
      A: 'gtceu:coke_oven_bricks',
      B: 'gtceu:iron_plate',
      C: '#forge:tools/wrenches'
    })
    .addMaterialInfo()

    gt.shaped('astrogreg:charcoal_kiln', [
      ' A ',
      'BCB',
      'BCB'
    ], {
      A: '#forge:tools/hammers',
      B: 'gtceu:iron_plate',
      C: 'gtceu:firebricks'
    })
    .addMaterialInfo()

    gt.charcoal_kiln('charcoal_block_charcoal_kiln')
      .itemInputs('8x #minecraft:logs_that_burn')
      .itemOutputs('gtceu:charcoal_block', 'gtceu:dark_ash_dust')
      .duration(240)

    gt.charcoal_kiln('charcoal_stick_charcoal_kiln')
      .itemInputs('16x minecraft:stick')
      .itemOutputs('minecraft:charcoal')
      .duration(160)
    //#endregion

      

    //#region clay & bricks
    event.shaped(Item.of('8x gtceu:compressed_fireclay'), [
        'AAA',
        'ABA',
        'AAA'
    ], {
        'A': 'gtceu:fireclay_dust',
        'B': 'gtceu:brick_wooden_form'
    }).keepIngredient('gtceu:brick_wooden_form')

    event.shaped('4x minecraft:clay', [
      'BBB',
      'BAB',
      'BBB'
    ], {
      A: 'minecraft:water_bucket',
      B: '#minecraft:smelts_to_glass'
    }).replaceIngredient('minecraft:water_bucket', 'minecraft:bucket')

    event.recipes.create.pressing('gtceu:compressed_fireclay', 'gtceu:fireclay_dust')
    event.recipes.create.pressing('astrogreg:compressed_livingclay', 'astrogreg:livingclay_dust')
    event.recipes.create.pressing('gtceu:compressed_clay', 'minecraft:clay_ball')

    event.recipes.farmersdelight.cutting('#minecraft:smelts_to_glass', '#forge:tools/shovels', [Item.of('minecraft:clay_ball').withChance(0.8)])

    event.campfireCooking('minecraft:brick', 'gtceu:compressed_clay', 0, 160)
    event.campfireCooking('gtceu:firebrick', 'gtceu:compressed_fireclay', 0, 160)
    event.campfireCooking('astrogreg:livingbrick', 'astrogreg:compressed_livingclay', 0, 160)
    event.campfireCooking('gtceu:coke_oven_brick', 'gtceu:compressed_coke_clay', 0, 160)

    event.shaped('8x gtceu:compressed_clay', [
      'AAA',
      'ABA',
      'AAA'
    ], {
      A: 'minecraft:clay_ball',
      B: 'gtceu:brick_wooden_form'
    }).keepIngredient('gtceu:brick_wooden_form')

    gt.compressor('compress_clay_ball')
      .itemInputs('minecraft:clay_ball')
      .itemOutputs('gtceu:compressed_clay')
      .duration(80)
      .EUt(4)
    
    gt.compressor('compress_clay_dust')
      .itemInputs('gtceu:clay_dust')
      .itemOutputs('gtceu:compressed_clay')
      .duration(80)
      .EUt(4)

    gt.macerator('macerate_livingrock')
      .itemInputs('botania:livingrock')
      .itemOutputs('astrogreg:livingrock_dust')
      .duration(98)
      .EUt(2)

    gt.macerator('macerate_livingbrick')
      .itemInputs('astrogreg:livingbrick')
      .itemOutputs('astrogreg:livingclay_dust')
      .duration(98)
      .EUt(2)
      
    gt.macerator('macerate_livingbrick_alt')
      .itemInputs('astrogreg:livingbricks')
      .itemOutputs('4x astrogreg:livingclay_dust')
      .duration(98)
      .EUt(2)
      
    gt.macerator('macerate_livingbrick_alt1')
      .itemInputs('astrogreg:compressed_livingclay')
      .itemOutputs('astrogreg:livingclay_dust')
      .duration(98)
      .EUt(2)

    gt.macerator('macerate_livingbrickalt2')
      .itemInputs('astrogreg:shimmerbrick')
      .itemOutputs('astrogreg:livingclay_dust')
      .duration(98)
      .EUt(2)
      
    gt.macerator('macerate_livingbrick_alt3')
      .itemInputs('astrogreg:shimmerbricks')
      .itemOutputs('4x astrogreg:livingclay_dust')
      .duration(98)
      .EUt(2)

    gt.compressor('compress_livingbrick')
      .itemInputs('astrogreg:livingclay_dust')
      .itemOutputs('astrogreg:compressed_livingclay')
      .duration(80)
      .EUt(4)
    
    event.shaped('astrogreg:livingrock_dust', [
      'A',
      'B'
    ], {
      A: 'botania:livingrock',
      B: '#forge:tools/mortars'
    })

    event.shapeless('2x astrogreg:livingclay_dust', ['astrogreg:livingrock_dust', 'gtceu:clay_dust'])

    event.shaped('astrogreg:livingbricks', [
      'AA',
      'AA'
    ], {
      A: 'astrogreg:livingbrick'
    })

    event.shaped('astrogreg:shimmerbricks', [
      'AA',
      'AA'
    ], {
      A: 'astrogreg:shimmerbrick'
    })

    event.shaped('8x astrogreg:compressed_livingclay', [
      'AAA',
      'ABA',
      'AAA'
    ], {
      A: 'astrogreg:livingclay_dust',
      B: 'gtceu:brick_wooden_form'
    }).keepIngredient('gtceu:brick_wooden_form')

    gt.extractor('extract_livingbricks')
      .itemInputs('astrogreg:livingbricks')
      .itemOutputs('4x astrogreg:livingbrick')
      .duration(300)
      .EUt(2)
      
    gt.extractor('extract_shimmerbricks')
      .itemInputs('astrogreg:shimmerbricks')
      .itemOutputs('4x astrogreg:shimmerbrick')
      .duration(300)
      .EUt(2)

    gt.compressor('compress_shimmerbricks')
      .itemInputs('4x astrogreg:shimmerbrick')
      .itemOutputs('astrogreg:shimmerbricks')
      .duration(300)
      .EUt(2)

    gt.compressor('compress_livingbricks')
      .itemInputs('4x astrogreg:livingbrick')
      .itemOutputs('astrogreg:livingbricks')
      .duration(300)
      .EUt(2)

    gt.alloy_smelter('smelt_livingbrick')
      .itemInputs('astrogreg:livingrock_dust', 'gtceu:clay_dust')
      .itemOutputs('2x astrogreg:livingbrick')
      .duration(150)
      .EUt(7)

    event.smelting('astrogreg:livingbrick', 'astrogreg:compressed_livingclay')

    gt.centrifuge('separate_livingclay')
      .itemInputs('2x astrogreg:livingclay_dust')
      .itemOutputs('astrogreg:livingrock_dust', 'gtceu:clay_dust')
      .duration(98)
      .EUt(8)
    //#endregion



    //#region lava
    event.recipes.farmersdelight.cooking(
      ['#minecraft:stone_crafting_materials', '#minecraft:stone_crafting_materials', 
        '#minecraft:stone_crafting_materials', '#minecraft:stone_crafting_materials'],
      'minecraft:lava_bucket',
      0,
      160,
      'minecraft:bucket'
    )

    gt.extractor('extract_lava_from_stone')
      .itemInputs('#minecraft:stone_crafting_materials')
      .outputFluids('minecraft:lava 250')
      .duration(80)
      .EUt(2)

    event.recipes.create.mixing(Fluid.of('minecraft:lava', 250), '#minecraft:stone_crafting_materials').heatRequirement('lowheated')
    //#endregion

    

    //#region damascus steel
    gt.primitive_blast_furnace('dam_steel_charcoal')
        .itemInputs('gtceu:steel_ingot', 'minecraft:charcoal')
        .itemOutputs('gtceu:damascus_steel_ingot', 'gtceu:tiny_dark_ash_dust')
        .duration(1200)

    gt.primitive_blast_furnace('dam_steel_coal')
        .itemInputs('gtceu:steel_ingot', 'minecraft:coal')
        .itemOutputs('gtceu:damascus_steel_ingot', 'gtceu:tiny_dark_ash_dust')
        .duration(1200)

    gt.primitive_blast_furnace('dam_steel_coke')
        .itemInputs('gtceu:steel_ingot', 'gtceu:coke_gem')
        .itemOutputs('gtceu:damascus_steel_ingot', 'gtceu:tiny_dark_ash_dust')
        .duration(900)

    gt.primitive_blast_furnace('dam_steel_charcoal_dust')
        .itemInputs('gtceu:steel_ingot', 'gtceu:charcoal_dust')
        .itemOutputs('gtceu:damascus_steel_ingot', 'gtceu:tiny_dark_ash_dust')
        .duration(1200)

    gt.primitive_blast_furnace('dam_steel_coal_dust')
        .itemInputs('gtceu:steel_ingot', 'gtceu:coal_dust')
        .itemOutputs('gtceu:damascus_steel_ingot', 'gtceu:tiny_dark_ash_dust')
        .duration(1200)

    gt.primitive_blast_furnace('dam_steel_coke_dust')
        .itemInputs('gtceu:steel_ingot', 'gtceu:coke_dust')
        .itemOutputs('gtceu:damascus_steel_ingot', 'gtceu:tiny_dark_ash_dust')
        .duration(900)
    //#endregion



    //#region wood plates

    event.shaped('2x gtceu:wood_plate', [
      'AB'
    ], {
      A: '#forge:tools/saws',
      B: '#minecraft:planks'
    })

    gt.cutter('cut_planks')
      .itemInputs('#minecraft:planks')
      .itemOutputs('2x gtceu:wood_plate')
      .duration(200)
      .EUt(2)

    event.shaped('2x gtceu:treated_wood_plate', [
      'AB'
    ], {
      A: '#forge:tools/saws',
      B: 'gtceu:treated_wood_planks'
    })

    gt.cutter('cut_planks_treated')
      .itemInputs('gtceu:treated_wood_planks')
      .itemOutputs('2x gtceu:treated_wood_plate')
      .duration(200)
      .EUt(2)

    //#endregion



    //#region mortars
    const botMetals = [
      ['botania:manasteel_ingot', 'manasteel'], 
      ['botania:elementium_ingot', 'elementium'], 
      ['botania:terrasteel_ingot', 'terrasteel'], 
      ['botanicadds:gaiasteel_ingot', 'gaiasteel']
    ]

    botMetals.forEach(([id, metal]) => {
      gt.shaped(`gtbotania:${metal}_mortar`, [
        ' A ',
        'BAB',
        'BBB'
      ], {
        A: id,
        B: '#forge:stone'
      })
    })
    //#endregion



    //#region rune tablets 
    gt.shaped('astrogreg:unfired_rune_tablet', [
      'A',
      'B'
    ], {
      A: '#forge:tools/hammers',
      B: 'astrogreg:compressed_livingclay'
    })

    gt.bender('unfired_rune_tablet')
      .itemInputs('astrogreg:compressed_livingclay')
      .itemOutputs('astrogreg:unfired_rune_tablet')
      .duration(100)
      .EUt(7)
      .circuit(1)

    gt.forge_hammer('unfired_rune_tablet')
      .itemInputs('astrogreg:compressed_livingclay')
      .itemOutputs('astrogreg:unfired_rune_tablet')
      .duration(100)
      .EUt(7)

    gt.forming_press('unfired_rune_tablet')
      .itemInputs('astrogreg:livingclay_dust')
      .notConsumable('gtceu:cylinder_casting_mold')
      .itemOutputs('astrogreg:unfired_rune_tablet')
      .duration(100)
      .EUt(7)

    gt.alloy_smelter('rune_tablet')
      .itemInputs('astrogreg:livingclay_dust')
      .notConsumable('gtceu:cylinder_casting_mold')
      .itemOutputs('astrogreg:rune_tablet')
      .duration(100)
      .EUt(7)

    event.recipes.create.pressing('astrogreg:unfired_rune_tablet', 'astrogreg:compressed_livingclay')

    event.smelting('astrogreg:rune_tablet', 'astrogreg:unfired_rune_tablet')
    event.campfireCooking('astrogreg:rune_tablet', 'astrogreg:unfired_rune_tablet', 0, 160)
    
    gt.arc_furnace('rune_tablet')
      .itemInputs('astrogreg:unfired_rune_tablet')
      .inputFluids('gtceu:oxygen 63')
      .itemOutputs('astrogreg:rune_tablet')
      .duration(20)
      .EUt(30)

    gt.macerator('rune_tablet_to_dust')
      .itemInputs('astrogreg:rune_tablet')
      .itemOutputs('astrogreg:livingclay_dust')
      .duration(98)
      .EUt(2)

    gt.macerator('unfired_rune_tablet_to_dust')
      .itemInputs('astrogreg:unfired_rune_tablet')
      .itemOutputs('astrogreg:livingclay_dust')
      .duration(98)
      .EUt(2)
    //#endregion



    //#region concrete

    const DYES = [
        'white', 'red', 'orange', 'yellow', 'green', 'blue', 'purple', 'light_gray', 
        'gray', 'black', 'brown', 'light_blue', 'lime', 'cyan', 'magenta', 'pink'
    ]

    gt.shaped('astrogreg:concrete_plant', [
      'EDE', 
      'ACA', 
      'ABA'
      ], {
        A: 'gtceu:steel_normal_fluid_pipe',
        B: 'gtceu:block_casting_mold',
        C: 'gtceu:lv_mixer',
        D: '#gtceu:circuits/ulv',
        E: 'gtceu:steel_rotor'
    })
    .addMaterialInfo()

    function concreteRecipes3(id, a, b, c) {
        gt.concrete_plant('light_concrete_solid_' + id)
          .itemInputs(a, b, c).inputFluids('minecraft:water 8000')
          .itemOutputs('64x gtceu:light_concrete')
          .circuit(3).duration(800).EUt(7)

        gt.concrete_plant('dark_concrete_solid_' + id)
          .itemInputs(a, b, c).inputFluids('minecraft:water 8000')
          .itemOutputs('64x gtceu:dark_concrete')
          .circuit(4).duration(800).EUt(7)

        gt.concrete_plant('liquid_concrete_' + id)
          .itemInputs(a, b, c).inputFluids('minecraft:water 8000')
          .outputFluids('gtceu:concrete 9216')
          .circuit(2).duration(800).EUt(7)

        DYES.forEach((color) => {
            gt.concrete_plant(color + '_concrete_' + id)
              .itemInputs(a, b, c)
              .inputFluids('minecraft:water 1000', 'gtceu:' + color + '_dye 576')
              .itemOutputs('64x minecraft:' + color + '_concrete')
              .circuit(1).duration(800).EUt(7)
        })
    }

    function concreteRecipes2(id, a, b) {
        gt.concrete_plant('light_concrete_solid_' + id)
          .itemInputs(a, b).inputFluids('minecraft:water 8000')
          .itemOutputs('64x gtceu:light_concrete')
          .circuit(3).duration(800).EUt(7)

        gt.concrete_plant('dark_concrete_solid_' + id)
          .itemInputs(a, b).inputFluids('minecraft:water 8000')
          .itemOutputs('64x gtceu:dark_concrete')
          .circuit(4).duration(800).EUt(7)

        gt.concrete_plant('liquid_concrete_' + id)
          .itemInputs(a, b).inputFluids('minecraft:water 8000')
          .outputFluids('gtceu:concrete 9216')
          .circuit(2).duration(800).EUt(7)

        DYES.forEach((color) => {
            gt.concrete_plant(color + '_concrete_' + id)
              .itemInputs(a, b)
              .inputFluids('minecraft:water 1000', 'gtceu:' + color + '_dye 576')
              .itemOutputs('64x minecraft:' + color + '_concrete')
              .circuit(1).duration(800).EUt(7)
        })
    }

    concreteRecipes3('marble',  '16x #forge:stone_dusts', '8x gtceu:marble_dust',  '8x gtceu:gypsum_dust')
    concreteRecipes3('calcite', '16x #forge:stone_dusts', '8x gtceu:calcite_dust', '8x gtceu:gypsum_dust')
    concreteRecipes2('clay',    '16x gtceu:clay_dust',    '48x #forge:stone_dusts')
    //#endregion

    

    //#region kuiper slime
    gt.shaped('astrogreg:kuiper_slime_block', [
      'AAA',
      'AAA',
      'AAA'
    ], {
      A: 'astrogreg:kuiper_slime_ball'
    })

    gt.compressor('kuiper_slime_block')
      .itemInputs('9x astrogreg:kuiper_slime_ball')
      .itemOutputs('astrogreg:kuiper_slime_block')
      .duration(300)
      .EUt(2)

    gt.centrifuge('separate_slime_ball')
      .itemInputs('minecraft:slime_ball')
      .itemOutputs('gtceu:small_asbestos_dust')
      .outputFluids('gtceu:glue 100')
      .duration(200)
      .EUt(4)

    gt.centrifuge('separate_kuiper_slime_ball')
      .itemInputs('astrogreg:kuiper_slime_ball')
      .itemOutputs('gtceu:small_gallium_dust')
      .outputFluids('gtceu:glue 100')
      .duration(200)
      .EUt(4)

    gt.extractor('kuiper_slime_rubber')
      .itemInputs('astrogreg:kuiper_slime_ball')
      .itemOutputs('2x gtceu:raw_rubber_dust')
      .duration(150)
      .EUt(2)

    event.shapeless('9x astrogreg:kuiper_slime_ball', 'astrogreg:kuiper_slime_block')

    event.smelting('gtceu:sticky_resin', '#forge:slime_ball')

    event.campfireCooking('gtceu:raw_rubber_dust', '2x gtceu:sticky_resin', 0, 400)
    //#endregion



    //#region 
    event.shapeless('gtceu:sticky_resin', ['#forge:tools/knives', 'astrogreg:resinwort_pod']).replaceIngredient('astrogreg:resinwort_pod', 'astrogreg:resinwort_seeds')

    event.recipes.farmersdelight.cutting('astrogreg:resinwort_pod', '#forge:tools/knives', ['gtceu:sticky_resin', 'astrogreg:resinwort_seeds', Item.of('astrogreg:resinwort_seeds').withChance(0.5)])

    gt.centrifuge('resinwort_processing')
      .itemInputs('astrogreg:resinwort_pod')
      .itemOutputs('gtceu:sticky_resin')
      .chancedOutput('gtceu:sticky_resin', 5000, 0)
      .itemOutputs('astrogreg:resinwort_seeds')
      .chancedOutput('astrogreg:resinwort_seeds', 2500, 0)
      .duration(150)
      .EUt(7)
    //#endregion



    //#region handcrafted dusts
    event.shapeless('3x gtceu:bronze_dust', ['gtceu:tin_dust', 'gtceu:copper_dust', 'gtceu:copper_dust', 'gtceu:copper_dust'])
    event.shapeless('2x gtceu:invar_dust', ['gtceu:iron_dust', 'gtceu:iron_dust', 'gtceu:nickel_dust'])
    event.shapeless('gtceu:red_alloy_dust', ['gtceu:copper_dust', 'minecraft:redstone', 'minecraft:redstone', 'minecraft:redstone', 'minecraft:redstone'])
    event.shapeless('3x gtceu:brass_dust', ['gtceu:zinc_dust', 'gtceu:copper_dust', 'gtceu:copper_dust', 'gtceu:copper_dust'])
    event.shapeless('gtceu:electrum_dust', ['gtceu:gold_dust', 'gtceu:silver_dust'])
    //#endregion



    //#region item collectors
    gt.shaped('itemcollectors:basic_collector', [
      'B',
      'A'
    ], {
      A: 'gtceu:steel_plate',
      B: 'minecraft:ender_pearl'
    })

    gt.shaped('itemcollectors:advanced_collector', [
      'A',
      'B',
      'C'
    ], {
      A: 'gtceu:item_filter',
      B: 'itemcollectors:basic_collector',
      C: 'gtceu:obsidian_plate'
    })
    //#endregion



    //#region fermentation vat
    gt.shaped('astrogreg:primitive_fermentation_vat', [
      'ECE',
      'DAD',
      'EBE'
    ], {
      A: 'gtceu:pump_deck',
      B: 'gtceu:wood_normal_fluid_pipe',
      C: 'gtceu:copper_rotor',
      D: 'gtceu:tempered_glass',
      E: 'gtceu:copper_screw'
    })
    .addMaterialInfo()

    gt.primitive_fermentation_vat('ferment_salt_water')
      .notConsumable('gtceu:salt_dust')
      .inputFluids('minecraft:water 1000')
      .outputFluids('gtceu:salt_water 1000')
      .duration(120)

    gt.primitive_fermentation_vat('ferment_biomass_from_bio_chaff')
      .itemInputs('4x gtceu:bio_chaff')
      .inputFluids('minecraft:water 4000')
      .outputFluids('gtceu:fermented_biomass 5000')
      .duration(1800)

    gt.primitive_fermentation_vat('ferment_biomass_from_aeronos_mushroom')
      .itemInputs('ad_extendra:aeronos_mushroom')
      .inputFluids('minecraft:water 20')
      .outputFluids('gtceu:fermented_biomass 20')
      .duration(200)

    gt.primitive_fermentation_vat('ferment_biomass_from_strophar_mushroom')
      .itemInputs('ad_extendra:strophar_mushroom')
      .inputFluids('minecraft:water 20')
      .outputFluids('gtceu:fermented_biomass 20')
      .duration(200)

    const biomassFermentables = ['crimson_fungus', 'warped_fungus', 'glow_berries', 'potato', 'carrot', 'apple', 
      'sweet_berries', 'brown_mushroom', 'red_mushroom', 'kelp', 'sea_pickle', 'cactus']

    biomassFermentables.forEach((crop) => {

      gt.primitive_fermentation_vat(`ferment_biomass_from_${crop}`)
      .itemInputs(`minecraft:${crop}`)
      .inputFluids('minecraft:water 20')
      .outputFluids('gtceu:fermented_biomass 20')
      .duration(200)

    })
    //#endregion



    //#region fruit mash
    const mashFruits = [
      ['glow_berries', 'minecraft:', 'small_f'],
      ['sweet_berries', 'minecraft:', 'small_f'],
      ['melon_slice', 'minecraft:', 'small_f'],
      ['chorus_fruit', 'minecraft:', 'f'],
      ['melon', 'minecraft:', 'f'],
      ['apple', 'minecraft:', 'f'],
      ['cantaloupe_slice', 'delightful:', 'small_f'],
      ['cantaloupe', 'delightful:', 'f'],
      ['salmonberries', 'delightful:', 'small_f'],
      ['apple_slice', 'farmersdelight:', 'small_f'],
    ]
    
    mashFruits.forEach(([fruit, id, output]) => {

      gt.macerator('macerate_' + fruit + '_to_fruit_mash')
        .itemInputs( id + fruit )
        .itemOutputs(`astrogreg:${output}ruit_dust`)
        .duration(60)
        .EUt(2)

      event.recipes.create.milling( id + fruit , `astrogreg:${output}ruit_dust`)

    })

    // idk if i wanna make it this ez, still brainstorming
    // event.campfireCooking('minecraft:sugar', 'astrogreg:fruit_dust', 240, 0) 

    gt.centrifuge('centrifuge_fruit_mash')
      .itemInputs('astrogreg:fruit_dust')
      .chancedOutput('minecraft:sugar', 6000, 0)
      .chancedOutput('gtceu:bio_chaff', 2000, 0)
      .chancedOutput('gtceu:carbon_dust', 1000, 0)
      .outputFluids('minecraft:water 100')
      .duration(400)
      .EUt(7)
    //#endregion 
})


BlockEvents.rightClicked('minecraft:dirt', event => {
  if (event.item.id !== 'minecraft:bone_meal') return
    event.block.set('minecraft:grass_block')
    event.item.count--
    event.player.playSound('minecraft:item.bone_meal.use')
})