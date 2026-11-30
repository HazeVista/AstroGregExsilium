
//#region items
ServerEvents.tags('item', event => {



    //#region remove item tags
    const itemsToStrip = [
        'ad_astra:steel_rod', 'ad_astra:steel_block', 'ad_astra:steel_plate',
        'ad_astra:steel_nugget', 'ad_astra:steel_ingot', 'ad_astra:iron_rod',
        'ad_astra:iron_plate', 'ad_astra:iron_nugget', 'ad_astra:moon_desh_ore',
        'ad_astra:deepslate_desh_ore', 'ad_extendra:raw_plutonium',
        'ad_extendra:plutonium_nugget', 'ad_extendra:uraninium_nugget',
        'ad_extendra:uraninium_ingot', 'ad_extendra:uraninium_plate',
        'ad_extendra:raw_uranium', 'ad_extendra:uranium_ingot',
        'ad_extendra:uranium_nugget', 'gtceu:skystone_dust',
        'create:iron_plate', 'create:iron_sheet', 'create:brass_sheet',
        'create:copper_sheet', 'create:golden_sheet', 'create:brass_ingot',
        'create:brass_nugget', 'create:zinc_nugget', 'create:zinc_ingot',
        'create:dough', 'create:red_sand_paper', 'createaddition:zinc_sheet',
        'createaddition:zinc_nugget', 'createaddition:electrum_sheet',
        'createaddition:electrum_nugget', 'createaddition:electrum_ingot',
        'createaddition:copper_rod', 'createaddition:gold_rod',
        'createaddition:iron_rod', 'createaddition:electrum_rod',
        'createaddition:electrum_block', 'createaddition:brass_rod',
        'createaddition:diamond_grit', 'createaddition:diamond_grit_sandpaper',
        'farmersdelight:wheat_dough', 'powah:uraninite_raw',
        'ae2:ender_dust', 'powah:crystal_niotic', 'create:wheat_flour',
        'powah:crystal_spirited', 'powah:crystal_blazing',
        'powah:crystal_nitro', 'ad_extendra:glacian_sapling',
        'create:blaze_cake', 'create:creative_blaze_cake',
        'create:blaze_cake_base', 'createaddition:cake_base',
        'createaddition:cake_base_baked', 'create:builders_tea',
        'createaddition:bioethanol_bucket', 'botania:mana_glass',
        'botania:elf_glass', 'botania:mana_glass_pane',
        'botania:elf_glass_pane', 'gtceu:wood_plate',
        'gtceu:treated_wood_plate', 'ae2:certus_quartz_crystal',
        'botania:bifrost_perm', 'create:powdered_obsidian',
        'create:sturdy_sheet', 'ad_extendra:uranium_plate',
        'ad_extendra:plutonium_ingot', 'ad_extendra:neptunium_ingot',
        'ad_astra:wrench', 'powah:wrench', 'ad_extendra:neptunium_nugget',
        'ad_extendra:plutonium_block', 'ad_extendra:neptunium_block',
        'ae2:certus_quartz_dust', 'ad_extendra:juperium_ingot',
        'ad_extendra:juperium_plate', 'ad_extendra:saturlyte_ingot',
        'ad_extendra:saturlyte_plate', 'delightful:source_berry_cookie',
        'astrogreg:small_sky_stone_dust', 'astrogreg:tiny_sky_stone_dust',
        'expandedae:dual_cell_housing', 'expandedae:mega_dual_cell_housing',
        'expatternprovider:silicon_block', 'create:experience_nugget',
        'ad_extendra:radium_nugget', 'minecraft:suspicious_stew',
        'createaddition:seed_oil_bucket', 'delightful:animal_oil_bottle',
        'delightful:long_prickly_pear_juice', 'delightful:prickly_pear_juice',
        'delightful:azalea_tea', 'delightful:lavender_tea',
        'delightful:venison_stew', 'delightful:coconut_curry',
        'delightful:aged_fish_roe', 'delightful:aged_prawn_roe',
        'delightful:cactus_soup_cup', 'delightful:chunkwich',
        'delightful:crab_rangoon', 'delightful:venison_stew_cup',
        'delightful:sinigang_cup', 'minecraft:pitcher_pod', 
        'minecraft:pitcher_plant', 'minecraft:torchflower', 
        'minecraft:torchflower_seeds', 'astrogreg:double_andesite_alloy_plate',
        'astrogreg:double_flux_plate', 'exposure:interplanar_projector',
        'betternether:nether_ruby_block', 'betternether:nether_ruby',
    ]

        //wildcard removals
        event.removeAllTagsFrom(/ad_extendra:electrolyte_.*/)
        event.removeAllTagsFrom(/farmersdelight:.*_knife/)
        event.removeAllTagsFrom(/botania:rune_.*/)
        event.removeAllTagsFrom(/delightful:.*_knife/)
        event.removeAllTagsFrom(/gtceu:uev_.*/)
        event.removeAllTagsFrom(/gtceu:uiv_.*/)
        event.removeAllTagsFrom(/gtceu:uxv_.*/)
        event.removeAllTagsFrom(/gtceu:opv_.*/)

    //#endregion
    


    //#region add item tags
    const itemTagAdditions = {
        'botania:elvenwood': 
            ['botanicadds:elvenwood', 'botanicadds:elvenwood_log'],

        'minecraft:logs_that_burn': 
            ['botanicadds:elvenwood', 'botanicadds:elvenwood_log'],

        'minecraft:logs': 
            ['botanicadds:elvenwood', 'botanicadds:elvenwood_log'],

        'forge:lenses': 
            ['botania:lens_normal', 'botania:terra_lens', 'botania:pixie_lens', 'botania:gaia_lens'],
            
        'forge:rods/wooden': 
            ['botania:livingwood_twig'],

        'botania:runes': 
            ['botania:air_rune', 'botania:fire_rune', 'botania:water_rune',
            'botania:earth_rune', 'botania:spring_rune', 'botania:summer_rune',
            'botania:autumn_rune', 'botania:winter_rune', 'botania:mana_rune',
            'botania:lust_rune', 'botania:gluttony_rune', 'botania:greed_rune',
            'botania:sloth_rune', 'botania:wrath_rune', 'botania:envy_rune',
            'botania:pride_rune', 'botania:energy_rune', 'botania:space_rune',
            'botania:life_rune', 'botania:mercury_rune', 'botania:venus_rune',
            'botania:gaia_rune', 'botania:mars_rune', 'botania:ceres_rune', 
            'botania:jupiter_rune', 'botania:saturn_rune', 'botania:uranus_rune', 
            'botania:neptune_rune'],

        'forge:grass': 
            ['minecraft:grass', 'farmersdelight:sandy_shrub', 'minecraft:tall_grass', 
            'astrogreg:scorch_grass', 'astrogreg:cryo_grass', 'betternether:nether_grass',
            'betternether:swamp_grass', 'betternether:soul_grass', 'betternether:bone_grass',
            'betternether:sepia_bone_grass'],

        'forge:fruit_slice': 
            ['minecraft:melon_slice', 'farmersdelight:melon_slice', 'farmersdelight:apple_slice'],

        'forge:fruits':
            ['farmersdelight:apple_slice'],
            
        'forge:fruits/sweet':
            ['farmersdelight:apple_slice'],
        
        'c:glass_panes': 
            ['botania:managlass_pane'],
            
        'trashcans:trash_cans': 
            ['trashcans:liquid_trash_can', 'trashcans:energy_trash_can',
            'trashcans:item_trash_can', 'trashcans:ultimate_trash_can'],

        'create:pulpifiable': 
            ['farmersdelight:tree_bark', 'betternether:nether_reed_stem'],

        'forge:meat': 
            ['minecraft:beef', 'minecraft:chicken', 'minecraft:mutton', 'farmersdelight:sporkchop',
            'minecraft:porkchop', 'minecraft:rabbit', 'delightful:raw_goat'],

        'forge:meat_small': 
            ['farmersdelight:minced_beef', 'farmersdelight:chicken_cuts',
            'farmersdelight:bacon', 'farmersdelight:cod_slice', 'farmersdelight:raw_spacon',
            'farmersdelight:salmon_slice', 'farmersdelight:mutton_chops'],

        'forge:sweetener': 
            ['minecraft:sugar'],
        
        'forge:lenses/light_blue':
            ['astrogreg:mana_diamond_lens'],
 
        'forge:lenses/purple':
            ['astrogreg:fluix_lens'],
                    
        'forge:lenses/pink':
            ['astrogreg:dragonstone_lens'],

        'forge:stone_dusts':
            ['gtceu:stone_dust', 'astrogreg:asteroid_stone_dust', 'astrogreg:mercury_stone_dust', 
            'astrogreg:venus_stone_dust', 'astrogreg:moon_stone_dust', 'astrogreg:mars_stone_dust', 
            'astrogreg:ceres_stone_dust', 'astrogreg:jupiter_stone_dust', 'astrogreg:saturn_stone_dust',
            'astrogreg:uranus_stone_dust', 'astrogreg:neptune_stone_dust', 'astrogreg:pluto_stone_dust',
            'gtceu:blackstone_dust', 'gtceu:soapstone_dust', 'gtceu:endstone_dust'],
        
        'forge:vegetables':
            ['farmersdelight:tomato_slice'],
        
        'forge:crops':
            ['farmersdelight:tomato_slice'],
        
        'forge:crops/tomatoes':
            ['farmersdelight:tomato', 'farmersdelight:tomato_slice'],

        'forge:stone':
            ['astrogreg:asteroid_stone', 'astrogreg:hard_asteroid_stone'],
        
        'create:non_movable':
            ['#create:toolboxes'],

        'create:gearboxes':
            ['create:gearbox', 'create:vertical_gearbox'],

        'create:shafts':
            ['create:shaft', 'copycats:copycat_shaft'],

        'forge:cakes': 
            ['minecraft:cake', 'createaddition:chocolate_cake', 'createaddition:honey_cake'],

        'forge:pies': 
            ['minecraft:pumpkin_pie', 'delightful:salmonberry_pie', 'farmersdelight:apple_pie', 
                'farmersdelight:chocolate_pie', 'farmersdelight:sweet_berry_cheesecake'],     

        'forge:smooth_stone':
            ['minecraft:smooth_stone', 'astrogreg:smooth_asteroid_stone'],

        'forge:slime_ball':
            ['minecraft:slime_ball', 'astrogreg:kuiper_slime_ball'],

        'minecraft:stone_tool_materials':
            ['astrogreg:cobbled_asteroid_stone'],

        'minecraft:stone_crafting_materials':
            ['astrogreg:cobbled_asteroid_stone'],

        'minecraft:smelts_to_glass':
            ['astrogreg:asteroid_sand'],

        'forge:sand':
            ['astrogreg:asteroid_sand'],

        'forge:gravel':
            ['astrogreg:asteroid_gravel'],

        'minecraft:stone_bricks':
            ['astrogreg:asteroid_stone_bricks'],

        'forge:mushrooms':
            ['ad_extendra:aeronos_mushroom', 'ad_extendra:strophar_mushroom', 'minecraft:warped_fungus', 
            'minecraft:crimson_fungus', 'betternether:orange_mushroom', 'betternether:hook_mushroom',
            'betternether:jellyfish_mushroom_sapling', 'betternether:mushroom_fir_sapling'],

        'forge:cacti':
            ['minecraft:cactus', 'betternether:barrel_cactus', 'betternether:nether_cactus'],

        'forge:seeds': 
            ['astrogreg:plutonian_shrub_seeds', 'astrogreg:resinwort_seeds']
    }

    //#endregion

    

    //modular circuits
    const tiers = ['ulv', 'lv', 'mv', 'hv', 'ev', 'iv', 'luv', 'zpm', 'uv', 'uhv']

    tiers.forEach(tier => {
        event.add(`gtceu:circuits/${tier}`, `astrogreg:${tier}_modular_circuit`)
    })

    //machine components
    const componentTypes = [
        'electric_motor',
        'electric_pump',
        'fluid_regulator',
        'conveyor_module',
        'electric_piston',
        'robot_arm',
        'field_generator',
        'emitter',
        'sensor'
    ]

    tiers.forEach(tier => {
        componentTypes.forEach(type => {
            event.add(`gtceu:components/${tier}`, `gtceu:${tier}_${type}`)
            event.add(`gtceu:components/${type}`, `gtceu:${tier}_${type}`)
        })
        
        event.add(`gtceu:components/${tier}`, `astrogreg:${tier}_stabilizer`)
        event.add(`gtceu:components/stabilizer`, `astrogreg:${tier}_stabilizer`)
    })
    

    //helpers
    itemsToStrip.forEach(item => event.removeAllTagsFrom(item))

    Object.entries(itemTagAdditions).forEach(([tag, items]) => {items.forEach(item => event.add(tag, item))})

})
//#endregion



//#region blocks
ServerEvents.tags('block', event => {



    //#region remove block tags
    const blocksToStrip = [
        'ad_extendra:raw_plutonium_block', 'ad_extendra:plutonium_block',
        'ad_extendra:uraninium_block', 'ad_extendra:raw_uranium_block',
        'createaddition:electrum_block', '#create:toolboxes'
    ]

    event.removeAllTagsFrom(/ad_extendra:.b_.*/)
    //#endregion



    //#region add block tags
    const blockTagAdditions = {
        'create:gearboxes':
            ['create:gearbox', 'create:vertical_gearbox'],

        'minecraft:sand':
            ['astrogreg:asteroid_sand'],

        'minecraft:mineable/shovel':
            ['astrogreg:asteroid_sand', 'astrogreg:asteroid_gravel'],

        'minecraft:mineable/pickaxe':
            ['astrogreg:cobbled_asteroid_stone', 'astrogreg:smooth_asteroid_stone'],

        'ad_astra:destroyed_in_space':
            ['#minecraft:saplings', '#minecraft:leaves', '#minecraft:flowers'],

        'forge:cobblestone': 
            ['#forge:stone_crafting_materials']
    }

    // wildcard additions
    event.add('create:non_movable', /astrogreg:.*_drum/)
    event.add('create:non_movable', /astrogreg:.*_crate/)
    event.add('create:non_movable', /gtceu:.*_drum/)
    event.add('create:non_movable', /gtceu:.*_crate/)
    event.add('create:non_movable', /gtceu:.*_chest/)
    event.add('create:non_movable', /gtceu:.*_tank/)
    //#endregion 



    //helpers
    blocksToStrip.forEach(block => event.removeAllTagsFrom(block))
    
    Object.entries(blockTagAdditions).forEach(([tag, items]) => {
        items.forEach(item => event.add(tag, item))
    })

})
//#endregion



//#region fluids
ServerEvents.tags('fluid', event => {



    //#region remove fluid tags
    const fluidsToStrip = [
        'ad_astra:hydrogen', 'ad_astra:cryo_fuel', 'ad_astra:oxygen',
        'ad_astra:oil', 'ad_astra:fuel', 'createaddition:bioethanol',
        'createaddition:seed_oil', 'manafluid:mana', 'gtbotania:aether'
    ]



    //#region remove single fluid tag
    const fluidTagRemovals = {
        'create:bottomless/allow':
            ['minecraft:lava', 'minecraft:water']
    }
    //#endregion
    //#endregion



    //#region add fluid tags
    const fluidTagAdditions = {
        'forge:exotic_matter':
            ['manafluid:mana', 'gtbotania:aether']
    }
    //#endregion 


    
    //helpers
    fluidsToStrip.forEach(fluid => event.removeAllTagsFrom(fluid))

    Object.entries(fluidTagAdditions).forEach(([tag, items]) => {items.forEach(item => event.add(tag, item))})
    Object.entries(fluidTagRemovals).forEach(([tag, items]) => {items.forEach(item => event.remove(tag, item))})

})
//#endregion