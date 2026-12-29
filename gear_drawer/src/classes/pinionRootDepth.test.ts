import GetGearDimensions from './GearPropeties/GetGearDimensions';

// Whole number of wheel teeth for every pinion
const ratios = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

test.each(GetGearDimensions.GetEpicyclicPinionNumbers())('%d tooth pinion and its wheel clear each other', (teeth) => {
    ratios.forEach(ratio => {
        const pinion = GetGearDimensions.GetEpicyclicPinionDimensions(teeth, ratio)!;
        const wheel = GetGearDimensions.GetEpicyclicWheelDimensions(teeth, ratio)!;
        expect(pinion.dedendumDepth - wheel.addendumHeight).toBeCloseTo(0.4);
        expect(wheel.dedendumDepth).toBeGreaterThan(pinion.addendumHeight);
    });
});
