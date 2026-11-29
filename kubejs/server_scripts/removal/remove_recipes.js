ServerEvents.recipes(event => {

    //#region remove input
    const toRemoveInput = new Set(['ad_astra:moon_desh_ore', 'ad_astra:deepslate_desh_ore', 'ad_astra:ostrum_plate', 'ad_astra:calorite_plate', 'ad_astra:desh_plate',
        'minecraft:netherite_upgrade_smithing_template', 'ad_astra:fan', 'ad_astra:steel_ingot', 'ad_astra:ice_shard', 'gtceu:gaiasteel_ingot', 'create:creative_blaze_cake',
        'create:blaze_cake_base', 'createaddition:cake_base_baked', 'create:blaze_cake', 'create:dough', 'astrogreg:small_sky_stone_dust', 'astrogreg:tiny_sky_stone_dust', 
        'expandedae:dual_cell_housing', 'expandedae:mega_dual_cell_housing', '#create:pulpifiable','astrogreg:flawless_fluix_pearl_gem', 'astrogreg:exquisite_fluix_pearl_gem',
        'delightful:animal_oil_bottle', 'minecraft:pitcher_pod', 'minecraft:pitcher_plant', 'minecraft:torchflower', 'minecraft:torchflower_seeds', 'astrogreg:flux_block', 
        'astrogreg:double_flux_plate', 'astrogreg:small_flux_dust', 'astrogreg:tiny_flux_dust', 'astrogreg:double_andesite_alloy_plate', 'betternether:cincinnasite_ingot',
        'betternether:cincinnasite_forged', 'betternether:cincinnasite_block', 'betternether:cincinnasite', 'betternether:nether_redstone_ore', 'betternether:nether_lapis_ore', 
        'betternether:cincinnasite_ore', 'betternether:nether_ruby_ore', 'betternether:nether_ruby', 'betternether:nether_ruby_block', 'betternether:glowstone_pile'
    ])
    //#endregion



    //#region remove output
    const toRemoveOutput = new Set(['ae2:charger', 'ae2:drive', 'ae2:chest', 'createdieselgenerators:pumpjack_hole', 'expatternprovider:ex_inscriber', 'ad:astra_oxygen', 'waystones:warp_dust',
        'expatternprovider:ex_charger', 'expatternprovider:crystal_fixer', 'expatternprovider:caner', 'exmachinis:item_buffer', 'ae2:crystal_resonance_generator', 'laserio:laser_node',
        'ae2:vibration_chamber', 'expatternprovider:circuit_cutter', 'minecraft:mycelium', 'create:brass_block', 'create:zinc_block', 'createaddition:straw', 'ad_astra:hydrogen',
        'create:andesite_alloy', 'ad_astra:desh_plate', 'create:controller_rail', 'create:dough', 'ad_astra:rocket_fin', 'expatternprovider:silicon_block', 'ae2:silicon',
        'functionalstorage:collector_upgrade', 'functionalstorage:pusher_upgrade', 'functionalstorage:puller_upgrade', 'create:shaft', 'create:blaze_cake_base', 'create:wheat_flour',
        'createaddition:alternator', 'createaddition:gold_rod', 'effortlessbuilding:golden_randomizer_bag', 'ad_astra:wheel', 'ad_astra:steel_engine', 'ad_astra:launch_pad',
        'createaddition:brass_rod', 'createaddition:copper_rod', 'createaddition:electrum_rod', 'createaddition:electric_motor', 'createaddition:capacitor', 'createaddition:tesla_coil',
        'createaddition:portable_energy_interface', 'createaddition:connector', 'createaddition:large_connector', 'createaddition:festive_spool', 'createaddition:diamond_grit_sandpaper',
        'effortlessbuilding:randomizer_bag', 'create:empty_blaze_burner', 'effortlessbuilding:diamond_randomizer_bag', 'laserio:laser_connector', 'laserio:filter_counting', 'delightful:_bottle',
        'buildinggadgets2:gadget_building', 'buildinggadgets2:gadget_destruction', 'buildinggadgets2:gadget_cut_paste', 'buildinggadgets2:gadget_copy_paste', 'buildinggadgets2:gadget_exchanging',
        'farmersdelight:pie_crust', 'create:water_wheel', 'create:large_water_wheel', 'create:brass_funnel', 'create:andesite_funnel', 'create:brass_tunnel', 'expatternprovider:assembler_matrix_frame',
        'create:andesite_tunnel', 'botania:glass_pickaxe', 'create:brass_nugget', 'minecraft:compass', 'createaddition:biomass', 'expatternprovider:assembler_matrix_wall', 'ad_extendra:b_sand',
        'create:cogwheel', 'create:large_cogwheel', 'fluxnetworks:flux_dust', 'createaddition:biomass_pellet', 'create:zinc_nugget', 'ad_astra:photovoltaic_etrium_cell', 'ad_astra:engine_frame',
        'ad_astra:photovoltaic_vesnium_cell', 'ad_astra:etrionic_capacitor', 'createaddition:electrum_ingot', 'ad_astra:iron_rod', 'ad_astra:steel_rod', 'ae2:sky_stone_tank',
        'farmersdelight:netherite_knife', 'create:netherite_backtank', 'create:netherite_diving_helmet', 'create:netherite_diving_boots', 'minecraft:netherite_upgrade_smithing_template',
        'ad_astra:fan', 'gtceu:cleaning_maintenance_hatch', 'ad_astra:steel_ingot', 'ad_astra:ice_shard', 'ad_astra:reinforced_door', 'ad_astra:ice_charge', 'gtceu:gravitation_engine_unit',
        'gtceu:solar_panel', 'create:red_sand_paper', 'botania:mana_powder', 'botania:monocle', 'botania:mana_glass_pane', 'botania:bifrost_pane', 'botania:red_string', 'botania:turntable',
        'botania:elf_glass_pane', 'botania:auto_crafting_halo', 'botania:thunder_sword', 'botania:gaia_ingot', 'botania:bifrost_perm', 'botania:starfield', 'dustrial_decor:cardboard_boots',
        'botania:elementium_shears', 'dustrial_decor:cardboard_leggings', 'botania:terrasteel_helmet', 'botania:open_bucket', 'botania:elementium_pickaxe', 'botania:elementium_shovel', 
        'botania:elementium_hoe', 'botania:elementium_axe', 'botania:gaia_spreader', 'ad_astra:steel_tank', 'ae2:quantum_entangled_singularity', 'minecraft:torchflower', 'minecraft:torchflower_seeds',
        'botania:elementium_sword', 'botania:ender_dagger', 'botania:manasteel_pick', 'botania:manasteel_shovel', 'botania:manasteel_hoe', 'botania:manasteel_axe', 'botania:manasteel_sword',
        'botania:crafting_halo', 'botania:laputa_shard', 'gtceu:ulv_solar_panel', 'dustrial_decor:cardboard_helmet', 'dustrial_decor:cardboard_chestplate', 'botania:terrasteel_chestplate',
        'botania:terrasteel_leggings', 'botania:terrasteel_boots', 'botania:terra_sword', 'botania:terra_axe', 'botania:terra_pick', 'botania:third_eye', 'botania:orechid_ignem',
        'botania:floating/heisei_dream', 'botania:vinculotus', 'botania:floating_vinculotus', 'create:tree_fertilizer', 'botania:agricarnation', 'botania:agricarnation_chibi', 'gtceu:fluid_filter',
        'botania:floating_agricarnation', 'botania:floating_agricarnation_chibi', 'botania:hyacidus', 'botania:floating_hyacidus', 'botania:labellia', 'botania:floating_labellia',
        'botania:loonium', 'botania:floating_loonium', 'botania:spectranthemum', 'botania:floating_spectranthemum', 'botania:daffomill', 'botania:floating_daffomill', 'botania:narslimmus',
        'botania:floating_narslimmus', 'botania:medumone', 'botania:floating_medumone', 'botania:shulk_me_not', 'botania:floating_shulk_me_not', 'botania:rafflowsia', 'botania:floating_rafflowsia',
        'botania:manastar', 'botania:floating_manastar', 'botania:tigerseye', 'botania:floating_tigerseye', 'botania:rannuncarpus', 'botania:floating_rannuncarpus', 'botania:rannuncarpus_chibi', 
        'botania:floating_rannuncarpus_chibi', 'botania:tangleberrie', 'botania:floating_tangleberrie', 'botania:vine_ball', 'botania:orechid', 'botania:endoflame', 'botania:hydroangeas',
        'create:builders_tea', 'create:chocolate_glazed_berries', 'create:bar_of_chocolate', 'ae2:not_so_mysterious_cube', 'ae2:quantum_link', 'ae2:quantum_ring', 'minecraft:recovery_compass',
        'botania:cell_block', 'expandedae:dual_cell_housing', 'expandedae:mega_dual_cell_housing', 'create:copper_diving_helmet', 'create:copper_diving_boots', 'gtceu:tungsten_grinding_head', 
        'gtceu:diamond_grinding_head', 'ad_astra:oxygen_gear', 'ad_astra:large_gas_tank', 'ad_astra:gas_tank', 'ad_astra:vent', 'ad_astra:wrench', 'expatternprovider:assembler_matrix_glass',
        'megacells:sky_steel_ingot', 'ae2:charged_staff', 'megacells:cell_dock', 'ae2:entropy_manipulator', 'functionalstorage:iron_downgrade', 'ae2wtlib:magnet_card', 'ae2:radio',
        'ae2netanalyser:network_analyser', 'ae2:basic_card', 'ae2:advanced_card', 'functionalstorage:void_upgrade', 'ad_astra:ti_69', 'ad_astra:cheese_block', 'gtceu:dough', 'minecraft:cookie',
        'ad_astra:cheese', 'delightful:nut_butter_bottle', 'farmersdelight:hot_cocoa', 'astrogreg:small_sky_stone_dust', 'astrogreg:tiny_sky_stone_dust', 'astrogreg:flawless_fluix_pearl_gem',
        'astrogreg:exquisite_fluix_pearl_gem', 'ae2:fluix_pickaxe', 'ae2:fluix_hoe', 'ae2:fluix_shovel', 'ae2:fluix_axe', 'ae2:fluix_sword', 'ae2:fluix_upgrade_smithing_template', 
        'ae2:certus_quartz_pickaxe', 'ae2:certus_quartz_hoe', 'ae2:certus_quartz_shovel', 'ae2:certus_quartz_axe', 'ae2:certus_quartz_sword','gtceu:uhv_electric_furnace', 'gtceu:uhv_rock_crusher', 
        'gtceu:uhv_gas_collector', 'gtceu:uhv_macerator', 'gtceu:uhv_circuit_assembler', 'gtceu:uhv_wiremill', 'gtceu:uhv_fluid_solidifier', 'gtceu:uhv_forge_hammer','gtceu:uhv_brewery', 
        'gtceu:uhv_thermal_centrifuge', 'gtceu:uhv_sifter', 'gtceu:uhv_laser_engraver', 'gtceu:uhv_extruder', 'gtceu:uhv_fermenter', 'gtceu:uhv_fluid_heater',  'gtceu:uhv_electromagnetic_separator',
        'gtceu:uhv_forming_press', 'gtceu:uhv_lathe', 'gtceu:uhv_scanner', 'gtceu:uhv_mixer', 'gtceu:uhv_ore_washer', 'gtceu:uhv_packer', 'gtceu:uhv_polarizer', 'gtceu:uhv_extractor',  
        'gtceu:uhv_electrolyzer', 'gtceu:uhv_distillery', 'gtceu:uhv_cutter', 'gtceu:uhv_compressor', 'gtceu:uhv_chemical_reactor', 'gtceu:uhv_chemical_bath', 'gtceu:uhv_centrifuge', 
        'gtceu:uhv_bender', 'gtceu:uhv_alloy_smelter', 'gtceu:uhv_arc_furnace', 'gtceu:uhv_assembler', 'gtceu:uhv_autoclave', 'gtceu:uhv_item_passthrough_hatch', 'gtceu:uhv_canner', 
        'gtceu:uhv_fluid_passthrough_hatch', 'gtceu:uhv_machine_hull', 'gtceu:uhv_muffler_hatch', 'minecraft:spyglass', 'botania:mana_fluxfield', 'gtceu:terminal', 'gtceu:ev_electric_pump',
        'gtceu:iv_electric_pump', 'gtceu:ev_electric_piston', 'gtceu:iv_electric_piston', 'gtceu:ev_emitter', 'gtceu:iv_emitter', 'gtceu:ev_sensor', 'gtceu:iv_sensor', 'gtceu:ev_field_generator',
        'gtceu:iv_field_generator', 'gtceu:ev_robot_arm', 'gtceu:iv_robot_arm', 'gtceu:ev_conveyor_module', 'gtceu:iv_conveyor_module', 'botania:vial', 'botania:flask', 'minecraft:pitcher_pod', 
        'minecraft:pitcher_plant', 'gtceuterminal:multi_structure_manager', 'gtceuterminal:schematic_interface', 'gtceu:lv_solar_panel', 'gtceu:coke_oven', 'expatternprovider:tag_storage_bus', 
        'expatternprovider:tag_export_bus', 'expatternprovider:mod_storage_bus', 'expatternprovider:mod_export_bus', 'gtceu:steam_grinder', 'gtceuterminal:dismantler', 'create:electron_tube',
        'astrogreg:double_flux_plate', 'astrogreg:small_flux_dust', 'astrogreg:tiny_flux_dust', 'astrogreg:double_andesite_alloy_plate', 'gtceu:wood_wall', 'gtceu:resin_circuit_board',
        'minecraft:powderbarrel', 'ad_astra:coal_generator', 'minecraft:crossbow', 'create:propeller', 'create:encased_fan', 'ae2:speed_card', 'minecraft:stonecutter', 'gtceuterminal:energy_analyzer',
        'gtceu:mv_buffer', 'gtceu:hv_buffer', 'gtceu:lv_buffer', 'exposure:interplanar_projector', 'minecraft:tinted_glass', 'minecraft:flint_and_steel', 'create:chute', 'ae2:nether_quartz_wrench',
        'ae2:certus_quartz_wrench', 'minecraft:composter', 'botania:open_crate', 'create_connected:kinetic_battery', 'create_connected:kinetic_bridge', 'create:encased_chain_drive',
        'expandedae:giga_pattern_provider_part', 'expandedae:giga_pattern_provider', 'expandedae:p2g_pattern_provider_upgrade', 'expandedae:exp2g_pattern_provider_upgrade',
        'expandedae:m2g_pattern_provider_upgrade', 'expandedae:ext2g_pattern_provider_upgrade', 'expandedae:greater_accel_card', 'gtceu:ender_fluid_link_cover', 'gtceu:ender_item_link_cover',
        'betternether:quartz_glass', 'betternether:quartz_glass_pane', 'betternether:nether_ruby_stairs', 'betternether:nether_ruby_slab', 'betternether:obsidian_glass', 
        'betternether:quartz_glass_framed_pane', 'betternether:blue_obsidian_glass', 'betternether:obsidian_glass_pane', 'betternether:blue_obsidian_glass_pane', 'minecraft:painting', 
        'betternether:glowstone_pile'
    ])
    //#endregion



    //#region remove recipe id
    const toRemoveId = (['create:haunting/crimson_fungus', 'create:haunting/warped_fungus', 'create:milling/compat/ae2/sky_stone_block', 'create:milling/compat/ae2/fluix_crystal', 'minecraft:coarse_dirt',
        'create:milling/compat/ae2/ender_pearl', 'create:milling/compat/ae2/certus_quartz', 'create:crushing/raw_platinum_ore', 'create:crushing/raw_platinum_block', 'farmersdelight:stove',
        'create:crushing/raw_uranium_ore', 'create:crushing/raw_uranium_block', 'create:crafting/appliances/slime_ball', 'minecraft:fire_charge', 'gtceu:shapeless/dust_bronze', 'farmersdelight:skillet',
        'gtceu:shapeless/dust_brass', 'create:mixing/brass_ingot',  'createaddition:crafting/rolling_mill', 'ae2:transform/certus_quartz_crystals', 'ae2:network/blocks/cell_workbench',
        'ae2:transform/damaged_budding_quartz', 'ae2:transform/chipped_budding_quartz', 'ae2:network/blocks/spatial_io_port', 'ae2:network/blocks/io_port', 'laserio:filter_basic', 'farmersdelight:cooking_pot',
        'ae2:transform/flawed_budding_quartz', 'ae2:transform/fluix_crystals', 'ae2:transform/fluix_crystal', 'ae2:network/blocks/interfaces_interface', 'ae2:network/blocks/io_condenser',
        'ae2:network/crafting/molecular_assembler', 'ae2:network/blocks/pattern_providers_interface', 'ae2:network/crafting/cpu_crafting_unit', 'ae2:network/blocks/energy_energy_acceptor',
        'laserio:filter_mod', 'laserio:filter_count', 'laserio:filter_tag', 'laserio:filter_mod', 'ad_astra:rocket_nose_cone', 'farmersdelight:apple_pie', 'delightful:cutting/salmonberry_pie',
        'botania:mana_infusion/netherrack_dupe', 'createaddition:mixing/netherrack', 'botania:mana_infusion/soul_sand_dupe', 'botania:mana_infusion/glowstone_dupe', 'botania:mana_infusion/redstone_dupe',
        'botania:mana_infusion/quartz_dupe', 'botania:mana_infusion/coal_dupe', 'botania:mana_infusion/gravel_dupe', 'minecraft:netherite_drill_smithing', 'create:crafting/kinetics/fluid_tank',
        'create:crafting/kinetics/white_sail', 'create:crafting/kinetics/fluid_valve', 'farmersdelight:rope', 'gtceu:autoclave/silicon_dioxide_to_quartzite_gem', 'gtceu:assembler/end_crystal',
        'gtceu:arc_furnace/arc_netherite_dust', 'gtceu:alloy_smelter/alloy_smelt_netherite_dust_to_block', 'gtceu:smelting/smelt_dust_netherite_to_ingot', 'laserio:logic_chip_raw', 'create:crafting/kinetics/spout',
        'laserio:card_fluid', 'laserio:card_item', 'laserio:card_redstone', 'laserio:card_energy', 'laserio:laser_wrench', 'travelanchors:travel_staff', 'travelanchors:travel_anchor', 'waystones:warp_stone',
        'create:crafting/curiosities/cake', 'farmersdelight:wheat_dough_from_water',  'functionalstorage:netherite_upgrade', 'functionalstorage:diamond_upgrade', 'functionalstorage:gold_upgrade', 
        'functionalstorage:void_upgrade', 'functionalstorage:fluid_1', 'functionalstorage:fluid_2', 'functionalstorage:fluid_4', 'functionalstorage:linking_tool', 'laserio:laser_connector_advanced',
        'functionalstorage:configuration_tool', 'functionalstorage:armory_cabinet', 'functionalstorage:framed_simple_compacting_drawer', 'functionalstorage:compacting_framed_drawer', 'create:crafting/kinetics/speedometer',
        'functionalstorage:framed_storage_controller', 'functionalstorage:simple_compacting_drawer', 'functionalstorage:compacting_drawer', 'megacells:cells/cell_component_64m', 'megacells:cells/cell_component_256m',
        'functionalstorage:framed_controller_extension', 'functionalstorage:copper_upgrade', 'functionalstorage:controller_extension', 'functionalstorage:storage_controller', 'merequester:requester', 
        'ae2:smelting/silicon_from_certus_quartz_dust', 'ae2:blasting/silicon_from_certus_quartz_dust', 'ae2:decorative/quartz_glass', 'ae2:network/parts/export_bus', 'ae2:network/blocks/interfaces_interface', 
        'ae2:decorative/quartz_vibrant_glass', 'ae2:network/crafting/patterns_blank', 'ae2:network/cables/glass_fluix', 'ae2:network/parts/quartz_fiber_part', 'ae2:misc/fluixpearl', 'ae2:network/parts/import_bus',
        'ae2:network/blocks/energy_vibration_chamber', 'ae2:network/crystal_resonance_generator', 'ae2:network/blocks/crystal_processing_growth_accelerator', 'ae2:network/blocks/inscribers', 
        'ae2:network/blocks/crystal_processing_charger', 'ae2:network/blocks/spatial_anchor', 'ae2:materials/cardcapacity', 'ae2:materials/annihilationcore', 'ae2:network/blocks/storage_drive',  
        'ae2:network/blocks/pattern_providers_interface', 'ae2:network/wireless_part', 'ae2:network/crafting/molecular_assembler', 'ae2:network/blocks/cell_workbench', 'ae2:network/blocks/controller',
        'ae2:network/blocks/energy_energy_acceptor', 'ae2:network/blocks/io_port', 'ae2:network/blocks/storage_chest', 'ae2:network/parts/tunnels_me', 'ae2:network/blocks/spatial_io_port', 
        'ae2:network/crafting/cpu_crafting_unit', 'ae2:network/cells/item_storage_components_cell_1k_part', 'ae2:network/cells/item_storage_components_cell_4k_part', 'create:crafting/kinetics/mechanical_saw',
        'ae2:network/cells/item_storage_components_cell_16k_part', 'ae2:network/cells/item_storage_components_cell_64k_part', 'ae2:network/cells/item_storage_components_cell_256k_part', 
        'ae2:network/blocks/io_condenser', 'ae2:misc/tiny_tnt', 'ae2:tools/misctools/entropy_manipulator', 'ae2:network/parts/annihilation_plane_alt', 'ae2:network/parts/annihilation_plane_alt2', 
        'ae2:network/parts/formation_plane_alt', 'ae2:network/parts/formation_plane', 'ae2:network/blocks/crank',  'expatternprovider:caner', 'expatternprovider:crystal_fixer', 'create:crafting/kinetics/mechanical_plough',
        'expatternprovider:ingredient_buffer', 'expatternprovider:tape', 'expatternprovider:ex_charger', 'expatternprovider:ex_inscriber', 'expatternprovider:oversize_interface', 'create:crafting/kinetics/whisk',
        'expatternprovider:wireless_tool', 'megacells:crafting/compression_card', 'megacells:crafting/decompression_module', 'megacells:crafting/mega_crafting_unit', 'create:crafting/kinetics/wrench',
        'megacells:cells/standard/fluid_storage_cell_64m', 'megacells:cells/standard/fluid_storage_cell_4m', 'megacells:cells/standard/fluid_storage_cell_16m', 'megacells:cells/standard/fluid_storage_cell_256m', 
        'megacells:cells/standard/fluid_storage_cell_1m', 'megacells:cells/standard/item_storage_cell_64m', 'megacells:cells/standard/item_storage_cell_4m', 'megacells:cells/standard/item_storage_cell_16m', 
        'megacells:cells/standard/item_storage_cell_256m', 'megacells:cells/standard/item_storage_cell_1m', 'megacells:cells/mega_fluid_cell_housing', 'megacells:cells/mega_item_cell_housing', 
        'megacells:cells/cell_component_1m', 'megacells:cells/cell_component_4m', 'megacells:cells/cell_component_16m', 'minecraft:shears', 'minecraft:ender_eye', 'minecraft:end_crystal', 
        'minecraft:netherite_ingot', 'minecraft:netherite_scrap', 'minecraft:netherite_scrap_from_blasting', 'create:crafting/kinetics/flywheel', 'create:crafting/kinetics/mechanical_harvester',
        'create:crafting/kinetics/mechanical_mixer', 'create:crafting/kinetics/deployer', 'create:crafting/kinetics/millstone', 'create:crafting/kinetics/mechanical_mixer', 'create:crafting/kinetics/mechanical_drill',
        'create:crafting/kinetics/steam_engine', 'create:crafting/kinetics/mechanical_press', 'create:crafting/kinetics/piston_extension_pole', 'create:crafting/kinetics/mechanical_crafter', 
        'create:crafting/kinetics/brass_hand', 'create:crafting/kinetics/hose_pulley', 'create:crafting/kinetics/rope_pulley', 'create:crafting/kinetics/elevator_pulley', 'create:crafting/appliances/chain_from_zinc',
        'farmersdelight:paper_from_tree_bark', 'create:mixing/chocolate', 'create:mixing/tea', 'create:mixing/lava_from_cobble', 'create:mixing/honey', 'create:splashing/crushed_raw_gold',
        'createaddition:mixing/electrum', 'create:milling/charcoal', 'create:milling/coal', 'create:splashing/crushed_raw_zinc', 'create:splashing/crushed_raw_copper', 'gtceu:macerator/macerate_steak',
        'create:splashing/crushed_raw_iron', 'createaddition:crafting/electrum_block', 'ad_astra:steel_block', 'ad_astra:raw_desh', 'farmersdelight:cutting/gravel', 'gtceu:forge_hammer/gravel_to_sand',
        'create:milling/gravel', 'gtceu:forge_hammer/cobblestone_to_gravel', 'gtceu:macerator/gravel_to_flint', 'create:splashing/sand', 'create:splashing/red_sand', 'minecraft:pumpkin_pie',
        'minecraft:bread', 'dustrial_decor:gold_chain', 'botania:cocoon', 'botania:fel_pumpkin', 'botania:terra_plate', 'botania:alfheim_portal', 'simplylight:illuminant_block_on', 'betternether:paper',
        'botania:virus_necrodermal', 'botania:virus_nullodermal', 'create:mixing/compat/ae2/fluix_crystal', 'minecraft:clock','botania:fabulous_pool', 'botania:mana_infusion/mana_bottle', 'botania:prism',
        'botania:avatar', 'botania:star_sword', 'botania:mana_infusion/managlass', 'botania:redstone_spreader', 'farmersdelight:honey_cookie', 'farmersdelight:sweet_berry_cookie', 'gtceu:macerator/macerate_pork_chop',
        'minecraft:cake', 'farmersdelight:cake_from_milk_bottle', 'botania:manasteel_shears', 'botania:lens_normal', 'simplylight:illuminant_slab', 'simplylight:walllamp', 'simplylight:rodlamp',
        'simplylight:bulb', 'simplylight:edge_light', 'simplylight:', 'simplylight:lamp_post', 'simplylight:illuminant_block', 'gtceu:shaped/nugget_assembling_gaiasteel', 'gtceu:shaped/block_compress_gaiasteel', 
        'gtceu:shapeless/nugget_disassembling_gaiasteel', 'gtceu:shapeless/block_decompress_gaiasteel', 'botania:thorn_chakram', 'gtceu:centrifuge/ender_air_separation', 'botania:lens_magnet',
        'botania:mana_spreader', 'botania:elven_spreader', 'botania:bauble_box', 'botania:fabulous_pool_upgrade', 'botania:shimmerrock', 'botania:forest_eye', 'botania:hourglass', 'botania:spawner_mover',
        'botania:slime_bottle', 'botania:world_seed', 'botania:spawner_claw', 'botania:sextant', 'botania:astrolabe', 'botania:black_hole_talisman', 'botania:spark_changer', 'botania:mana_distributor', 
        'botania:pump', 'botania:knockback_belt', 'botania:travel_belt', 'botania:super_travel_belt', 'botania:speed_up_belt', 'botania:flighttiara_0', 'botania:super_cloud_pendant', 'botania:super_lava_pendant',
        'botania:conjuration_catalyst', 'botania:alchemy_catalyst', 'botania:conjuration_catalyst', 'botania:redstone_root', 'botania:petal_apothecary/clayconia', 'pccard:item/card_programmed_circuit',
        'botania:mana_infusion/clayconia_chibi', 'botania:floating_clayconia', 'botania:floating_clayconia_chibi', 'minecraft:blaze_powder', 'gtceu:shapeless/pumpkin_pie_from_dough', 'farmersdelight:chicken_sandwich',
        'gtceu:shapeless/block_decompress_mana_diamond_gem', 'botania:mana_mirror', 'gtceu:shapeless/manadiamond_block_deconstruct', 'gtceu:shaped/block_compress_mana_diamond', 'createlowheated:mixing/chocolate',
        'gtceu:shapeless/dragonstone_block_deconstruct', 'gtceu:shaped/block_compress_mana_diamond', 'botania:spark', 'botania:petal_apothecary/vazkii_head', 'botania:runic_altar/head', 'betternether:chest_of_drawers',
        'botania:heisei_dream', 'gtceu:extruder/nan_certificate', 'gtceu:forming_press/pumpkin_pie', 'createaddition:mixing/bioethanol', 'createaddition:compacting/cake_base', 'botania:shimmerwood_planks',
        'botania:mana_infusion/flint_to_gunpowder', 'botania:mana_infusion/gunpowder_to_flint', 'gtceu:shapeless/block_decompress_mana_diamond', 'botania:pure_daisy/livingrock', 'minecraft:paper',
        'botania:pure_daisy/end_stone_to_cobbled_deepslate', 'gtceu:alloy_smelter/form_brick', 'createlowheated:mixing/builders_tea', 'ae2:network/cells/item_cell_housing', 'ae2:network/cells/fluid_cell_housing',
        'createaddition:compat/ae2/charged_certus_quartz', 'ae2:decorative/quartz_block', 'minecraft:iron_chestplate', 'minecraft:iron_helmet', 'minecraft:iron_boots', 'minecraft:iron_leggings',
        'minecraft:diamond_helmet', 'minecraft:diamond_chestplate', 'minecraft:diamond_leggings', 'minecraft:diamond_boots', 'minecraft:golden_boots', 'minecraft:golden_leggings', 'minecraft:golden_helmet', 
        'minecraft:golden_chestplate', 'botania:manasteel_boots', 'botania:manasteel_leggings', 'botania:manasteel_chestplate', 'botania:manasteel_helmet', 'botania:elementium_boots', 'botania:elementium_leggings',
        'botania:elementium_chestplate', 'botania:elementium_helmet', 'ae2:network/cells/view_cell', 'ae2:tools/network_memory_card', 'ae2:decorative/quartz_fixture', 'ae2:network/wireless_booster', 
        'ae2:network/parts/panels_semi_dark_monitor', 'buildinggadgets2:template_manager', 'gtceu:macerator/macerate_hay_block', 'gtceu:macerator/macerate_sugar_cane', 'farmersdelight:roasted_mutton_chops', 
        'delightful:melon_slice', 'delightful:cutting/pumpkin_pie', 'farmersdelight:cutting/apple_pie', 'farmersdelight:cutting/chocolate_pie', 'farmersdelight:cutting/sweet_berry_cheesecake', 'delightful:cutting/baklava',
        'gtceu:macerator/macerate_chicken', 'gtceu:macerator/macerate_rabbit', 'gtceu:macerator/macerate_mutton', 'gtceu:macerator/macerate_steak', 'gtceu:macerator/macerate_pork_chop', 'ad_extendra:saturlyte_nugget', 
        'ad_extendra:juperium_nugget', 'delightful:food_oven', 'delightful:food/sweet_berry_cheesecake_from_cheese', 'delightful:food/glow_jam_cookie', 'delightful:food/baklava_no_citrus', 'gtceu:compressor/sandstone',
        'delightful:food/nut_dough', 'delightful:food/salmonberry_pie', 'create:milling/cocoa_beans', 'gtceu:shaped/cake_from_dough', 'farmersdelight:sweet_berry_cheesecake', 'farmersdelight:cutting/cake',  
        'farmersdelight:sweet_berry_cheesecake_from_slices', 'farmersdelight:cake_from_slices', 'gtceu:shaped/small_dust_assembling_skystone', 'gtceu:shaped/tiny_dust_assembling_skystone', 'minecraft:sandstone',
        'delightful:food/matcha_milkshake', 'delightful:food/salmonberry_milkshake', 'delightful:food/matcha_ice_cream_no_neapolitan', 'delightful:food/salmonberry_ice_cream_no_neapolitan', 'gtceu:shaped/ulv_machine_hull',
        'gtceu:assembler/basic_data_access_hatch', 'gtceu:circuit_assembler/data_stick', 'gtceu:circuit_assembler/data_stick_soldering_alloy', 'create:crafting/kinetics/filter', 'create:crafting/kinetics/package_filter', 
        'create:crafting/kinetics/attribute_filter', 'gtceu:shaped/steam_oven_from_hp', 'gtceu:shaped/steam_grinder_from_hp', 'gtceu:large_chemical_reactor/styrene_from_ethylbenzene', 'gtceu:assembler/monitor_casing',
        'gtceu:chemical_reactor/styrene_from_ethylbenzene', 'ad_extendra:encased_electrolyte_block', 'gtceu:brewery/bacteria', 'gtceu:autoclave/agar', 'botania:mushroom_stew', 'minecraft:suspicious_stew', 'minecraft:bowl',
        'gtceu:shapeless/hay_block_to_hay', 'farmersdelight:rice', 'minecraft:brown_dye', 'minecraft:bone_meal', 'minecraft:black_dye', 'minecraft:blue_dye', 'gtceu:shapeless/lazurite_to_dye', 'dustrial_decor:cardboard',
        'gtceu:shapeless/sodalite_to_dye', 'gtceu:shapeless/brown_dye_from_metal_mixture', 'gtceu:shaped/passthrough_hatch_item', 'gtceu:shaped/passthrough_hatch_fluid', 'create:crafting/kinetics/crafter_slot_cover',
        'gtceu:forge_hammer/hammer_flux_to_plate', 'gtceu:shaped/plate_flux', 'gtceu:bender/bend_flux_to_plate', 'gtceu:shaped/stick_flux', 'gtceu:arc_furnace/arc_flux_dust', 'gtceu:smelting/smelt_dust_flux_to_ingot', 
        'gtceu:alloy_smelter/alloy_smelt_flux_dust_to_block', 'create:crafting/kinetics/super_glue', 'expatternprovider:active_formation_plane', 'expatternprovider:cobblestone_cell', 'expatternprovider:water_cell',
        'gtceu:assembler/cover_infinite_water', 'gtceu:shaped/mortar_manasteel', 'gtceu:shaped/mortar_terrasteel', 'gtceu:shaped/mortar_elementium', 'gtceu:shaped/mortar_gaiasteel', 'minecraft:sticky_piston',
        'gtceu:shaped/sticky_piston_resin', 'create:crafting/kinetics/sticky_mechanical_piston', 'exposure:album', 'exposure:camera', 'exposure:black_and_white_film', 'exposure:color_film', 'betternether:sugar',
        'functionalstorage:oak_drawer_alternate_1x', 'gtceu:centrifuge/mycelium_separation', 'gtceu:shaped/bronze_primitive_blast_furnace', 'gtceu:smelting/sticky_resin_from_slime', 'itemcollectors:basic_collector', 
        'itemcollectors:advanced_collector', 'copycats:crafting/copycat_shaft', 'botania:terra_plate/terrasteel_ingot', 'create_connected:crafting/kinetics/empty_fan_catalyst_from_withering', 'betternether:stick',
        'create_connected:crafting/kinetics/empty_fan_catalyst_from_sanding', 'create_connected:crafting/kinetics/empty_fan_catalyst_from_seething', 'create_connected:crafting/kinetics/empty_fan_catalyst_from_freezing',
        'create_connected:crafting/kinetics/empty_fan_catalyst', 'create_connected:crafting/kinetics/empty_fan_catalyst_from_ending_dragons_breath','create_connected:crafting/kinetics/empty_fan_catalyst_from_enriched',
        'create_connected:crafting/kinetics/sequenced_pulse_generator', 'gtceu:electrolyzer/apatite_electrolysis', 'gtceu:electrolyzer/decomposition_electrolyzing_clay', 'gtceu:assembler/basic_circuit_board',
        'gtceu:shaped/cleanroom', 'ae2:network/cables/covered_fluix', 'ae2:tools/network_tool', 'ae2:blasting/sky_stone_block', 'createaddition:compacting/seed_oil', 'betternether:copy_cincinnasite_diamond_upgrade',
        'betternether:nether_brewing_stand', 'betternether:glass_bottle', 'betternether:black_dye_smelting', 'betternether:bn_yellow_dye', 'betternether:red_dye', 'betternether:gray_dye', 'betternether:black_apple_seed',
        'gtceu:compressor/plant_ball_from_cactus', 'gtceu:compressor/plant_ball_from_carrot', 'gtceu:compressor/plant_ball_from_potato', 'gtceu:compressor/plant_ball_from_wheat',  
        'gtceu:compressor/plant_ball_from_beetroot', 'gtceu:compressor/plant_ball_from_brown_mushroom', 'gtceu:compressor/plant_ball_from_red_mushroom',
    ])
    //#endregion



    //#region remove type
    const toRemoveType = (['expatternprovider:cutter', 'ae2:inscriber', 'ae2:charger', 'create:crushing', 'ad_astra:alloying', 'createaddition:liquid_burning', 'create:pressing',
        'botania:orechid_ignem', 'botania:orechid', 'create:potion_mixing', 'ad_astra:compressing', 'ad_astra:cryo_freezing', 'ad_astra:nasa_workbench', 'create:deploying',
        'create:automatic_brewing', 'powah:heat_sources', 'functionalstorage:dissolution', 'create:mystery_conversion', 'botania:mana_infusion',
    ])
    //#endregion



    //#region remove whole mod
    const toRemoveMod = ([
        'createoreexcavation', 'scannable', 'powah', 'grapplemod', 'fluxnetworks', 'trashcans', 'toolbelt', 'constructionwand', 
        'ae2insertexportcard', 'orbital_railgun',
    ])
    //#endregion



    //#region helpers
    event.remove({ input: Array.from(toRemoveInput) })
    event.remove({ output: Array.from(toRemoveOutput) })
    toRemoveType.forEach(string => {event.remove({ type: string })})
    toRemoveId.forEach(string => {event.remove({ id: string })})
    toRemoveMod.forEach(string => {event.remove({ mod: string })})
    //#endregion



    //#region oddball
    event.remove({ input: 'botania:terra_sword' })
    event.remove({ type: 'gtceu:gas_collector' })
    event.remove({ output: 'farmersdelight:wheat_dough' })
    event.remove({ input: 'farmersdelight:wheat_dough' })
    event.remove({ input: 'minecraft:fire_charge' })
    event.remove({ input: 'minecraft:netherite_scrap' })
    event.remove({ output: 'minecraft:netherite_scrap' })
    event.remove({ input: 'minecraft:ancient_debris' })
    event.remove({ output: 'minecraft:netherite_ingot' })
    event.remove({ output: 'createaddition:iron_rod' })
    event.remove({ output: '#forge:wires' })
    event.remove({ input: '#forge:wires' })

    event.remove({ id: /.*expatternprovider.*cutter.*/ })
    event.remove({ input: /gtceu:.*_charger_4x/ })
    event.remove({ output: /gtceu:.*_charger_4x/ })
    event.remove({ input: /gtceu:.*_energy_converter/ })
    event.remove({ input: /gtmutils:.*_energy_converter/ })
    event.remove({ output: /gtceu:.*_energy_converter/ })
    event.remove({ output: /gtmutils:.*_energy_converter/ })
    event.remove({ input: /gtmutils:.*_auto_charger_4x/ })
    event.remove({ output: /gtmutils:.*_auto_charger_4x/ })
    event.remove({ output: /ad_astra:.*_sliding_door/ })
    event.remove({ output: /ad_extendra:.*_sliding_door/ })
    event.remove({ output: /create:.*_(sheet|ingot|plate|dust)/ })
    event.remove({ output: /farmersdelight:.*_knife/ })
    event.remove({ output: /^botania:.*(rod|pylon|cloak)/ })
    event.remove({ id: /botania:glimmering_.*/ })
    event.remove({ id: /botania:.*_ring(_greater)?/ })
    event.remove({ id: /botania:spark_upgrade_.*/ })
    event.remove({ output: /botania:rune_.*/ })
    event.remove({ output: /botania:quartz_.*/ })
    event.remove({ id: /gtceu:(cutter|shaped)\/.*_slab/ })
    event.remove({ id: /ae2:network\/cells\/.*_storage_cell_.*/ })
    event.remove({ id: /ad_astra:radium_.*/ })
    event.remove({ output: /ad_extendra:.*_tank/ })
    event.remove({ output: /gtceu:.*_air_scrubber/ })
    event.remove({ output: /minecraft:.*_armor_trim_smithing_template/ })
    event.remove({ id: /farmersdelight:.*_pie_from_slixes/ })
    event.remove({ id: /delightful:food\/.*_pie_from_slices/ })
    event.remove({ output: /gtceu:.*_drill_head/ })
    event.remove({ output: /gtceu:.*_electric_motor/ })
    event.remove({ output: /gtceu:.*_parallel_hatch/ })
    event.remove({ output: /gtceu:uev_.*/ })
    event.remove({ output: /gtceu:uiv_.*/ })
    event.remove({ output: /gtceu:uxv_.*/ })
    event.remove({ output: /gtceu:opv_.*/ })
    event.remove({ output: /gtceu:max_.*/ })
    event.remove({ output: /ad_extendra:electrolyte_.*/ })
    event.remove({ id: /botania:elven_trade\/.*/ })
    event.remove({ input: /gtceu:.*_dual_.*_hatch/ })
    event.remove({ output: /gtceu:.*_dual_.*_hatch/ })
    event.remove({ id: /botania:dye_.*/ })
    event.remove({ id: /minecraft:.*_dye_from_.*/ })
    event.remove({ output: /create:.*_toolbox/ })
    event.remove({ output: /gtbotania:.*_drill_head/ })
    //#endregion

})
