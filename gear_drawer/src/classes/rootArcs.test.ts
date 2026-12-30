import makerjs from 'makerjs';
import DrawGear from './GearDrawing/DrawGear';
import GetGearDimensions from './GearPropeties/GetGearDimensions';

// With every root drawn once the outline is a single closed loop: 2 flanks, 2 tip arcs and 1 root per tooth
test.each([8, 9, 10, 15, 30, 60, 140])('gear with %d teeth is one closed outline', (teeth) => {
    const gear = DrawGear.drawGear(1, GetGearDimensions.GetCycloidalGearDimensions(teeth));
    const chains = makerjs.model.findChains(gear) as makerjs.IChain[];
    expect(chains).toHaveLength(1);
    expect(chains[0].endless).toBe(true);
    expect(chains[0].links).toHaveLength(teeth * 5);
});
