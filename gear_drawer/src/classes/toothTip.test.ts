import makerjs from 'makerjs';
import DrawGear from './GearDrawing/DrawGear';
import { GearDimensions } from './GearPropeties/GearDimensions';

// Largest distance between the end of a line or arc and the nearest end of another one
const largestGap = (dimensions: GearDimensions) => {
    const paths: makerjs.IPath[] = Object.values(DrawGear.drawGear(1, dimensions).paths);
    const ends = paths.map(path => makerjs.point.fromPathEnds(path));
    return Math.max(...ends.flatMap((pair, i) => pair.map(end =>
        Math.min(...ends.filter((_, j) => j !== i).flat().map(other => makerjs.measure.pointDistance(end, other))))));
};

// Round topped pinions, the arc centre is just past the tooth centreline
test.each([[10, 1.05, 0.525], [12, 1.25, 0.625], [14, 1.25, 0.625], [15, 1.25, 0.625], [16, 1.25, 0.625]])(
    '%d tooth pinion has no gaps in its outline', (teeth, thickness, addendum) => {
    expect(largestGap(new GearDimensions(teeth, 1.7, addendum, thickness, addendum))).toBeLessThan(0.00001);
});

// Pointed teeth, the arc centre is on the other side
test.each([[6, 1.05, 0.855, 1.05], [18, 1.57, 1.259, 1.855]])('%d tooth gear with pointed teeth has no gaps in its outline', (teeth, thickness, addendum, radius) => {
    expect(largestGap(new GearDimensions(teeth, 1.7, addendum, thickness, radius))).toBeLessThan(0.00001);
});
