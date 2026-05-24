ServerEvents.recipes(event => {

    const gt = event.recipes.gtceu

    //#region misc
    gt.assembler('monitor_casing_tin')
        .itemInputs('gtceu:mv_machine_hull', 'gtceu:computer_monitor_cover', 
            '4x gtceu:glass_plate', 'gtceu:fine_red_alloy_wire')
        .inputFluids('gtceu:tin 288')
        .itemOutputs('2x gtceu:monitor')
        .circuit(1)
        .duration(1000)
        .EUt(120)

    gt.assembler('monitor_casing_soldering_alloy')
        .itemInputs('gtceu:mv_machine_hull', 'gtceu:computer_monitor_cover', 
            '4x gtceu:glass_plate', 'gtceu:fine_red_alloy_wire')
        .inputFluids('gtceu:soldering_alloy 144')
        .itemOutputs('2x gtceu:monitor')
        .circuit(1)
        .duration(1000)
        .EUt(120)

    gt.centrifuge('centrifuge_soul_soil')
        .itemInputs('minecraft:soul_soil')
        .chancedOutput('minecraft:dirt', 9250, 0)
        .chancedOutput('minecraft:blaze_powder', 2250, 0)
        .chancedOutput('gtceu:coal_dust', 225, 0)
        .outputFluids('gtceu:oil 50')
        .duration(200)
        .EUt(80)

    gt.shaped('gtceu:cleanroom', [
        'AAA',
        'BCB',
        'DED'
    ], {
        A: 'gtceu:item_filter',
        B: 'gtceu:aluminium_rotor',
        C: 'gtceu:hv_machine_hull',
        D: 'gtceu:hv_electric_motor',
        E: '#gtceu:circuits/mv'
    })
    .addMaterialInfo()

    gt.arc_furnace('obsidian_glass')
        .itemInputs('minecraft:obsidian')
        .inputFluids('gtceu:oxygen 250')
        .itemOutputs('betternether:obsidian_glass')
        .duration(200)
        .EUt(60)

    gt.arc_furnace('blue_obsidian_glass')
        .itemInputs('betternether:blue_obsidian')
        .inputFluids('gtceu:oxygen 250')
        .itemOutputs('betternether:blue_obsidian_glass')
        .duration(200)
        .EUt(60)

    gt.cutter('obsidian_glass_pane')
        .itemInputs('3x betternether:obsidian_glass')
        .itemOutputs('8x betternether:obsidian_glass_pane')
        .duration(100)
        .EUt(15)

    gt.cutter('blue_obsidian_glass_pane')
        .itemInputs('3x betternether:blue_obsidian_glass')
        .itemOutputs('8x betternether:blue_obsidian_glass_pane')
        .duration(100)
        .EUt(15)
    //#endregion



    //#region data disk
    gt.circuit_assembler('assemble_data_disk_tin')
        .itemInputs('gtceu:plastic_printed_circuit_board', 'gtceu:cpu_chip', '2x gtceu:ram_chip',
            '2x gtceu:tin_bolt', '8x gtceu:fine_red_alloy_wire', '2x gtceu:polyethylene_plate')
        .inputFluids('gtceu:tin 144')
        .itemOutputs('astrogreg:data_disk')
        .cleanroom(CleanroomType.CLEANROOM)
        .duration(300)
        .EUt(90)

    gt.circuit_assembler('assemble_data_disk_soldering_alloy')
        .itemInputs('gtceu:plastic_printed_circuit_board', 'gtceu:cpu_chip', '2x gtceu:ram_chip',
            '2x gtceu:tin_bolt', '8x gtceu:fine_red_alloy_wire', '2x gtceu:polyethylene_plate')
        .inputFluids('gtceu:soldering_alloy 72')
        .itemOutputs('astrogreg:data_disk')
        .cleanroom(CleanroomType.CLEANROOM)
        .duration(300)
        .EUt(90)

    gt.assembler('basic_data_access_hatch')
        .itemInputs('gtceu:hv_input_bus', '4x astrogreg:data_disk', '4x #gtceu:circuits/mv')
        .inputFluids('gtceu:polyethylene 288')
        .itemOutputs('gtceu:basic_data_access_hatch')
        .cleanroom(CleanroomType.CLEANROOM)
        .duration(200)
        .EUt(120)
    //#endregion

    //#region alloys
    gt.mixer('niotic_calorite_mixing')
        .itemInputs('3x astrogreg:calorite_dust', '2x gtceu:ender_pearl_dust')
        .itemOutputs('5x astrogreg:niotic_calorite_dust')
        .duration(400)
        .EUt(120)
    //#endregion 
})