import GetGearDimensions from './GearPropeties/GetGearDimensions';

const pairs = GetGearDimensions.GetEpicyclicPinionNumbers().flatMap(pinion =>
    GetGearDimensions.GetEpicyclicGearRatios().map(ratio => [pinion, ratio]));

test('pinion and ratio combinations that need a fraction of a tooth are rejected', () => {
    const impossible = pairs.filter(([pinion, ratio]) => !Number.isInteger(pinion * ratio));
    expect(impossible).toHaveLength(12);
    impossible.forEach(([pinion, ratio]) =>
        expect(() => GetGearDimensions.GetEpicyclicWheelDimensions(pinion, ratio)).toThrow(RangeError));
});

test('all other combinations give a wheel', () => {
    const possible = pairs.filter(([pinion, ratio]) => Number.isInteger(pinion * ratio));
    possible.forEach(([pinion, ratio]) =>
        expect(GetGearDimensions.GetEpicyclicWheelDimensions(pinion, ratio)?.teethNumber).toBe(pinion * ratio));
});
