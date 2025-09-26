import { Injectable } from '@angular/core';

export interface BikeGeometry {
  name?: string;
  wheelBase?: number;
  bottomBracketDrop?: number;
  wheelRadius?: number;
  handlebarDiameter?: number;
  stemLength?: number;
  stemAngle?: number;
  stemStack?: number;
  headsetBottomStack?: number;
  headsetTopStack?: number;
  headsetSpacersStack?: number;
  saddleLength?: number;
  saddleStack?: number;
  saddleAngle?: number;
  seatpostSetback?: number;
  forkLength?: number;
  forkRake?: number;
  topTubeCenterToCenter?: number;
  seatTubeCenterToTop?: number;
  headTubeLength?: number;
  chainStayLength?: number;
  seatTubeTopToTopTubeCenter?: number;
  headTubeTopToTopTubeCenter?: number;
  seatTubeAngle?: number;
  headTubeAngle?: number;
  crankLength?: number;
  offsetX?: number;
  offsetY?: number;
  backHubX?: number;
  hubY?: number;
  bottomBracketY?: number;
  bottomBracketHeight?: number;
  bottomBracketX?: number;
  seatTubeTopCenterX?: number;
  seatTubeTopCenterY?: number;
  saddleFrontToCenter?: number;
  saddleBackX?: number;
  saddleTopY?: number;
  saddleTopToBottomBracket?: number;
  bottomBracketToFrontHub?: number;
  frontHubX?: number;
  headTubeTopCenterX?: number;
  headTubeTopCenterY?: number;
  headTubeBottomCenterX?: number;
  headTubeBottomCenterY?: number;
  stack?: number;
  reach?: number;
  topTubeHorizontal?: number;
  trail?: number;
  handlebarBackX?: number;
  handlebarTopY?: number;
  handlebarAndHoodsReach?: number;
  stemToHoodsAngle?: number;
  hoodsRestTopX?: number;
  hoodsRestTopY?: number;
}

export const EDITABLE_GEOMETRY_KEYS = [
  'wheelBase',
  'chainStayLength',
  'bottomBracketDrop',
  'wheelRadius',
  'seatTubeAngle',
  'seatTubeCenterToTop',
  'headTubeAngle',
  'headTubeLength',
  'forkLength',
  'forkRake',
  'topTubeCenterToCenter',
  'seatTubeTopToTopTubeCenter',
  'headTubeTopToTopTubeCenter',
  'saddleLength',
  'saddleStack',
  'saddleAngle',
  'saddleFrontToCenter',
  'seatpostSetback',
  'stemLength',
  'stemAngle',
  'stemStack',
  'headsetBottomStack',
  'headsetTopStack',
  'headsetSpacersStack',
  'handlebarDiameter',
  'handlebarAndHoodsReach',
  'stemToHoodsAngle'
] as const;

export type EditableGeometryKey = (typeof EDITABLE_GEOMETRY_KEYS)[number];

export type GeometryInputLimit = {
  min: number;
  max: number;
};

export const GEOMETRY_LIMITS: Record<EditableGeometryKey, GeometryInputLimit> = {
  wheelBase: { min: 850, max: 1300 },
  chainStayLength: { min: 380, max: 460 },
  bottomBracketDrop: { min: 40, max: 90 },
  wheelRadius: { min: 300, max: 380 },
  seatTubeAngle: { min: 70, max: 78 },
  seatTubeCenterToTop: { min: 450, max: 620 },
  headTubeAngle: { min: 70, max: 75 },
  headTubeLength: { min: 90, max: 200 },
  forkLength: { min: 330, max: 420 },
  forkRake: { min: 35, max: 55 },
  topTubeCenterToCenter: { min: 480, max: 660 },
  seatTubeTopToTopTubeCenter: { min: 30, max: 120 },
  headTubeTopToTopTubeCenter: { min: 20, max: 90 },
  saddleLength: { min: 240, max: 310 },
  saddleStack: { min: 30, max: 60 },
  saddleAngle: { min: -10, max: 10 },
  saddleFrontToCenter: { min: 120, max: 190 },
  seatpostSetback: { min: 0, max: 45 },
  stemLength: { min: 70, max: 140 },
  stemAngle: { min: -17, max: 17 },
  stemStack: { min: 30, max: 60 },
  headsetBottomStack: { min: 0, max: 30 },
  headsetTopStack: { min: 0, max: 30 },
  headsetSpacersStack: { min: 0, max: 60 },
  handlebarDiameter: { min: 25, max: 36 },
  handlebarAndHoodsReach: { min: 60, max: 160 },
  stemToHoodsAngle: { min: -15, max: 15 }
};

@Injectable({ providedIn: 'root' })
export class BikeGeometryService {
  private readonly defaultBike: BikeGeometry = {
    wheelBase: 991,
    bottomBracketDrop: 66,
    wheelRadius: 340,
    handlebarDiameter: 31.8,
    stemLength: 110,
    stemAngle: 6,
    stemStack: 40,
    headsetBottomStack: 10,
    headsetTopStack: 20,
    headsetSpacersStack: 10,
    saddleLength: 275,
    saddleStack: 40,
    saddleAngle: 2,
    seatpostSetback: 25,
    forkLength: 350,
    forkRake: 45,
    topTubeCenterToCenter: 545,
    seatTubeCenterToTop: 540,
    headTubeLength: 125,
    chainStayLength: 406,
    seatTubeTopToTopTubeCenter: 70,
    headTubeTopToTopTubeCenter: 30,
    seatTubeAngle: 74,
    headTubeAngle: 72,
    crankLength: 172.5,
    saddleFrontToCenter: 150,
    handlebarAndHoodsReach: 116,
    stemToHoodsAngle: -2,
    name: 'Unnamed'
  };

  constrainInputs(partial: Partial<BikeGeometry>): Record<EditableGeometryKey, number> {
    const constrained: Record<EditableGeometryKey, number> = {} as Record<EditableGeometryKey, number>;
    for (const key of EDITABLE_GEOMETRY_KEYS) {
      const fallback = (this.defaultBike[key] as number | undefined) ?? 0;
      const numericValue = this.toNumeric(partial[key], fallback);
      constrained[key] = this.clampInputValue(key, numericValue);
    }
    return constrained;
  }

  getDefaultInput(): BikeGeometry {
    return { ...this.defaultBike };
  }

  calculateGeometry(partial: Partial<BikeGeometry>): BikeGeometry {
    const constrainedInputs = this.constrainInputs(partial);
    const bike: BikeGeometry = { ...this.defaultBike, ...constrainedInputs };

    if (partial.name && typeof partial.name === 'string') {
      bike.name = partial.name;
    }

    this.deriveBikeGeometry(bike);
    return bike;
  }

  private deriveBikeGeometry(bike: BikeGeometry): void {
    this.ensureWheelAndBottomBracketGeometry(bike);
    this.ensureSeatTubeGeometry(bike);
    this.ensureSaddleGeometry(bike);
    this.ensureFrontTriangleGeometry(bike);
    this.ensureHeadTubeCoordinates(bike);
    this.finalizeHeadTubeGeometry(bike);
    this.ensureCockpitGeometry(bike);
    this.ensureBikeMetadata(bike);
  }

  private ensureBikeMetadata(bike: BikeGeometry): void {
    if (bike.crankLength === undefined) {
      bike.crankLength = 172.5;
    }
    if (!bike.name) {
      bike.name = 'Unnamed';
    }
  }

  private clampInputValue(key: EditableGeometryKey, value: number): number {
    const bounds = GEOMETRY_LIMITS[key];
    return this.clamp(value, bounds.min, bounds.max);
  }

  private toNumeric(value: unknown, fallback: number): number {
    if (typeof value === 'number' && Number.isFinite(value)) {
      return value;
    }
    if (typeof value === 'string' && value.trim() !== '') {
      const parsed = Number(value);
      if (Number.isFinite(parsed)) {
        return parsed;
      }
    }
    return fallback;
  }

  private clamp(value: number, min: number, max: number): number {
    if (!Number.isFinite(value)) {
      return min;
    }
    if (value < min) {
      return min;
    }
    if (value > max) {
      return max;
    }
    return value;
  }

  private safeSqrt(value: number): number {
    if (!Number.isFinite(value)) {
      return 0;
    }
    return Math.sqrt(Math.max(0, value));
  }

  private hypot(x: number, y: number): number {
    if (!Number.isFinite(x) || !Number.isFinite(y)) {
      return 0;
    }
    return Math.sqrt(x * x + y * y);
  }

  private ensureCockpitGeometry(bike: BikeGeometry): void {
    bike.handlebarDiameter = bike.handlebarDiameter ?? 31.8;
    bike.stemAngle = bike.stemAngle ?? 6;
    bike.stemStack = bike.stemStack ?? 40;
    bike.headsetSpacersStack = bike.headsetSpacersStack ?? 10;
    bike.headsetTopStack = bike.headsetTopStack ?? 10;

    const headTubeAngle = bike.headTubeAngle ?? 72;
    const headTubeTopCenterX = bike.headTubeTopCenterX ?? 0;
    const headTubeTopCenterY = bike.headTubeTopCenterY ?? 0;

    if (bike.handlebarBackX !== undefined && bike.handlebarTopY !== undefined) {
      const stemAngleComplement = 90 - headTubeAngle - bike.stemAngle;
      const handlebarCenterX = bike.handlebarBackX + 0.5 * bike.handlebarDiameter;
      const handlebarCenterY = bike.handlebarTopY - 0.5 * bike.handlebarDiameter;
      const stemAngleTan = this.tanDeg(stemAngleComplement);
      const headTubeTan = this.tanDeg(90 - headTubeAngle);
      const crownVerticalOffset = handlebarCenterY - headTubeTopCenterY;
      const crownHorizontalOffset = handlebarCenterX - headTubeTopCenterX;

      const denominator = stemAngleTan * headTubeTan + 1;
      const stemIntersectionY =
        (stemAngleTan * headTubeTan * crownVerticalOffset + stemAngleTan * crownHorizontalOffset) /
        denominator;
      const stemIntersectionX = headTubeTopCenterX - headTubeTan * stemIntersectionY;
      const correctedStemIntersectionY =
        headTubeTopCenterY + (crownVerticalOffset - stemAngleTan * crownHorizontalOffset) / denominator;

      const stemHorizontal = handlebarCenterX - stemIntersectionX;
      const stemVertical = handlebarCenterY - correctedStemIntersectionY;
      bike.stemLength = Math.sqrt(stemHorizontal * stemHorizontal + stemVertical * stemVertical);

      const steererDeltaX = headTubeTopCenterX - stemIntersectionX;
      const steererDeltaY = headTubeTopCenterY - correctedStemIntersectionY;
      const steererDistance = Math.sqrt(steererDeltaX * steererDeltaX + steererDeltaY * steererDeltaY);

      if (steererDistance >= (bike.stemStack ?? 0) / 2 + (bike.headsetTopStack ?? 0)) {
        bike.headsetSpacersStack = steererDistance - (bike.stemStack ?? 0) / 2 - (bike.headsetTopStack ?? 0);
      } else if (steererDistance >= (bike.stemStack ?? 0) / 2) {
        bike.headsetSpacersStack = 0;
        bike.headsetTopStack = steererDistance - (bike.stemStack ?? 0) / 2;
      } else {
        bike.headsetSpacersStack = 0;
        bike.headsetTopStack = 0;
        bike.stemStack = 2 * steererDistance;
      }

      if ((bike.stemStack ?? 0) <= 0) {
        bike.stemStack = 1;
      }
    }

    const steererStack = (bike.headsetTopStack ?? 0) + (bike.headsetSpacersStack ?? 0) + 0.5 * (bike.stemStack ?? 0);
    const steererOffsetX = steererStack * this.cosDeg(headTubeAngle);
    const steererOffsetY = steererStack * this.sinDeg(headTubeAngle);
    const stemBaseX = headTubeTopCenterX - steererOffsetX;
    const stemBaseY = headTubeTopCenterY + steererOffsetY;
    const stemDirection = 90 - headTubeAngle - (bike.stemAngle ?? 0);

    if (bike.handlebarBackX === undefined) {
      bike.stemLength = bike.stemLength ?? 110;
    } else {
      const handlebarReach = bike.handlebarBackX + 0.5 * (bike.handlebarDiameter ?? 0) - stemBaseX;
      bike.stemLength = handlebarReach / this.cosDeg(stemDirection);
    }

    const stemLengthX = (bike.stemLength ?? 0) * this.cosDeg(stemDirection);
    const stemLengthY = (bike.stemLength ?? 0) * this.sinDeg(stemDirection);
    bike.handlebarTopY = stemBaseY + stemLengthY + 0.5 * (bike.handlebarDiameter ?? 0);
    bike.handlebarBackX = stemBaseX + stemLengthX - 0.5 * (bike.handlebarDiameter ?? 0);

    if (bike.hoodsRestTopX === undefined || bike.hoodsRestTopY === undefined) {
      bike.handlebarAndHoodsReach = bike.handlebarAndHoodsReach ?? 116;
      bike.stemToHoodsAngle = bike.stemToHoodsAngle ?? -2;
      const hoodReach = (bike.handlebarAndHoodsReach ?? 0) * this.cosDeg(bike.stemToHoodsAngle ?? 0);
      const hoodRise = (bike.handlebarAndHoodsReach ?? 0) * this.sinDeg(bike.stemToHoodsAngle ?? 0);
      bike.hoodsRestTopX = (bike.handlebarBackX ?? 0) + 0.5 * (bike.handlebarDiameter ?? 0) + hoodReach;
      bike.hoodsRestTopY = (bike.handlebarTopY ?? 0) - hoodRise;
    } else {
      const hoodHorizontal = (bike.hoodsRestTopX ?? 0) - (bike.handlebarBackX ?? 0) - 0.5 * (bike.handlebarDiameter ?? 0);
      const hoodVertical = (bike.handlebarTopY ?? 0) - (bike.hoodsRestTopY ?? 0);
      bike.stemToHoodsAngle = this.atan2Deg(hoodVertical, hoodHorizontal);
      bike.handlebarAndHoodsReach = Math.sqrt(hoodHorizontal * hoodHorizontal + hoodVertical * hoodVertical);
    }
  }

  private finalizeHeadTubeGeometry(bike: BikeGeometry): void {
    if (bike.headTubeTopCenterX !== undefined && bike.headTubeTopCenterY !== undefined) {
      if (bike.headTubeBottomCenterX !== undefined && bike.headTubeBottomCenterY !== undefined) {
        const bottomDeltaX = bike.headTubeBottomCenterX - bike.headTubeTopCenterX;
        const bottomDeltaY = bike.headTubeTopCenterY - bike.headTubeBottomCenterY;
        bike.headTubeLength = Math.sqrt(bottomDeltaX * bottomDeltaX + bottomDeltaY * bottomDeltaY);
        bike.headTubeAngle = this.atan2Deg(bottomDeltaY, bottomDeltaX);
        bike.forkRake = undefined;
      } else {
        bike.headTubeBottomCenterX = undefined;
        bike.headTubeBottomCenterY = undefined;
      }

      const crownHorizontal = (bike.frontHubX ?? 0) - bike.headTubeTopCenterX;
      const crownVertical = bike.headTubeTopCenterY - (bike.hubY ?? 0);
      const steeringDistance = Math.sqrt(crownHorizontal * crownHorizontal + crownVertical * crownVertical);
      const steeringDirection = this.atan2Deg(crownHorizontal, crownVertical);

      if (bike.headTubeAngle === undefined) {
        bike.forkRake = bike.forkRake ?? 45;
        const rakeAngle = this.asinDeg((bike.forkRake ?? 0) / steeringDistance);
        bike.headTubeAngle = 90 - (steeringDirection - rakeAngle);
      }

      const steeringRotation = steeringDirection - (90 - (bike.headTubeAngle ?? 0));

      if (bike.forkRake === undefined) {
        const virtualHorizontal = crownVertical / this.tanDeg(bike.headTubeAngle ?? 0);
        bike.forkRake = ((crownHorizontal - virtualHorizontal) * this.cosDeg(90 - (bike.headTubeAngle ?? 0)));
        bike.forkRake = steeringDistance * this.sinDeg(steeringRotation);
      }

      const steererLength = steeringDistance * this.cosDeg(steeringRotation);
      this.normalizeSteererAssembly(bike, steererLength);
    }

    if (bike.headTubeBottomCenterX === undefined || bike.headTubeBottomCenterY === undefined) {
      const lowerOffsetX = (bike.headTubeLength ?? 0) * this.cosDeg(bike.headTubeAngle ?? 0);
      const lowerOffsetY = (bike.headTubeLength ?? 0) * this.sinDeg(bike.headTubeAngle ?? 0);
      bike.headTubeBottomCenterX = (bike.headTubeTopCenterX ?? 0) + lowerOffsetX;
      bike.headTubeBottomCenterY = (bike.headTubeTopCenterY ?? 0) - lowerOffsetY;
    }

    bike.stack = (bike.headTubeTopCenterY ?? 0) - (bike.bottomBracketY ?? 0);
    bike.reach = (bike.headTubeTopCenterX ?? 0) - (bike.bottomBracketX ?? 0);

    const seatTubeComplement = 90 - (bike.seatTubeAngle ?? 0);
    const topTubeRise = (bike.headTubeTopCenterY ?? 0) - (bike.seatTubeTopCenterY ?? 0);
    bike.topTubeHorizontal =
      (bike.headTubeTopCenterX ?? 0) - (bike.seatTubeTopCenterX ?? 0) + topTubeRise * this.tanDeg(seatTubeComplement);

    const seatCos = this.cosDeg(bike.seatTubeAngle ?? 0);
    const seatSin = this.sinDeg(bike.seatTubeAngle ?? 0);
    const headCos = this.cosDeg(bike.headTubeAngle ?? 0);
    const headSin = this.sinDeg(bike.headTubeAngle ?? 0);
    const seatOffsetX = (bike.seatTubeTopToTopTubeCenter ?? 0) * seatCos + (bike.seatTubeTopCenterX ?? 0);
    const headOffsetX = (bike.headTubeTopToTopTubeCenter ?? 0) * headCos + (bike.headTubeTopCenterX ?? 0);
    const seatOffsetY = (bike.seatTubeTopCenterY ?? 0) - (bike.seatTubeTopToTopTubeCenter ?? 0) * seatSin;
    const headOffsetY = (bike.headTubeTopCenterY ?? 0) - (bike.headTubeTopToTopTubeCenter ?? 0) * headSin;
    const topTubeDeltaX = headOffsetX - seatOffsetX;
    const topTubeDeltaY = headOffsetY - seatOffsetY;
    bike.topTubeCenterToCenter = Math.sqrt(topTubeDeltaX * topTubeDeltaX + topTubeDeltaY * topTubeDeltaY);

    const steeringIntersection = ((bike.headTubeTopCenterY ?? 0) - (bike.offsetY ?? 0)) / this.tanDeg(bike.headTubeAngle ?? 0);
    bike.trail = (bike.headTubeTopCenterX ?? 0) + steeringIntersection - (bike.frontHubX ?? 0);
  }

  private ensureHeadTubeCoordinates(bike: BikeGeometry): void {
    if ((bike.headTubeTopCenterX === undefined || bike.headTubeTopCenterY === undefined) &&
      bike.reach !== undefined &&
      bike.stack !== undefined) {
      bike.headTubeTopCenterX = (bike.bottomBracketX ?? 0) + bike.reach;
      bike.headTubeTopCenterY = (bike.bottomBracketY ?? 0) + bike.stack;
    }

    if (bike.headTubeTopCenterX === undefined) {
      if (bike.topTubeHorizontal !== undefined) {
        bike.headTubeTopCenterX = (bike.seatTubeTopCenterX ?? 0) + bike.topTubeHorizontal;
      } else if (bike.topTubeCenterToCenter !== undefined) {
        bike.headTubeTopCenterX = (bike.seatTubeTopCenterX ?? 0) + bike.topTubeCenterToCenter;
      }

      if (bike.headTubeTopCenterX === undefined && bike.headTubeTopCenterY === undefined) {
        bike.headTubeLength = bike.headTubeLength ?? 140;
        bike.headTubeAngle = bike.headTubeAngle ?? 72;
        bike.forkLength = bike.forkLength ?? 370;
        bike.forkRake = bike.forkRake ?? 45;
        bike.headsetBottomStack = bike.headsetBottomStack ?? 2;

        const forkOffsetAngle = 90 - (bike.headTubeAngle ?? 0);
        const totalSteererLength = (bike.forkLength ?? 0) + (bike.headsetBottomStack ?? 0) + (bike.headTubeLength ?? 0);
        const rakeHorizontal = (bike.forkRake ?? 0) * this.cosDeg(forkOffsetAngle);
        const rakeVertical = (bike.forkRake ?? 0) * this.sinDeg(forkOffsetAngle);
        const forkCrownX = (bike.frontHubX ?? 0) - rakeHorizontal;
        const forkCrownY = (bike.hubY ?? 0) - rakeVertical;
        const headTubeOffsetX = totalSteererLength * this.cosDeg(bike.headTubeAngle ?? 0);
        const headTubeOffsetY = totalSteererLength * this.sinDeg(bike.headTubeAngle ?? 0);
        bike.headTubeTopCenterX = forkCrownX - headTubeOffsetX;
        bike.headTubeTopCenterY = forkCrownY + headTubeOffsetY;

        const lowerSteererLength = (bike.forkLength ?? 0) + (bike.headsetBottomStack ?? 0);
        const lowerOffsetX = lowerSteererLength * this.cosDeg(bike.headTubeAngle ?? 0);
        const lowerOffsetY = lowerSteererLength * this.sinDeg(bike.headTubeAngle ?? 0);
        bike.headTubeBottomCenterX = forkCrownX - lowerOffsetX;
        bike.headTubeBottomCenterY = forkCrownY + lowerOffsetY;
      } else if (bike.headTubeTopCenterY === undefined) {
        const horizontalFromHub = (bike.frontHubX ?? 0) - (bike.headTubeTopCenterX ?? 0);
        if (bike.headTubeAngle === undefined) {
          bike.headTubeLength = bike.headTubeLength ?? 125;
          bike.headsetBottomStack = bike.headsetBottomStack ?? 2;
          bike.forkLength = bike.forkLength ?? 370;
          const combinedSteerer = (bike.headTubeLength ?? 0) + (bike.headsetBottomStack ?? 0) + (bike.forkLength ?? 0);
          bike.forkRake = bike.forkRake ?? 45;
          const steeringHypotenuse = Math.sqrt(
            combinedSteerer * combinedSteerer + (bike.forkRake ?? 0) * (bike.forkRake ?? 0)
          );
          const headTubeVertical = Math.sqrt(
            steeringHypotenuse * steeringHypotenuse - horizontalFromHub * horizontalFromHub
          );
          const steeringAngle = this.atan2Deg(horizontalFromHub, headTubeVertical);
          const rakeAngle = this.asinDeg((bike.forkRake ?? 0) / steeringHypotenuse);
          bike.headTubeAngle = 90 - (steeringAngle - rakeAngle);
          bike.headTubeTopCenterY = headTubeVertical + (bike.hubY ?? 0);
        } else if (bike.forkRake === undefined) {
          bike.headTubeLength = bike.headTubeLength ?? 125;
          bike.headsetBottomStack = bike.headsetBottomStack ?? 2;
          bike.forkLength = bike.forkLength ?? 370;
          const fullSteerer = (bike.headTubeLength ?? 0) + (bike.headsetBottomStack ?? 0) + (bike.forkLength ?? 0);
          const headTubeCos = this.cosDeg(bike.headTubeAngle ?? 0);
          const headTubeSin = this.sinDeg(bike.headTubeAngle ?? 0);
          const cosSquared = headTubeCos * headTubeCos;
          const sinSquared = headTubeSin * headTubeSin;
          const rakeNumerator =
            Math.sqrt(
              (1 - cosSquared) * horizontalFromHub * horizontalFromHub +
              fullSteerer * fullSteerer * sinSquared +
              fullSteerer * fullSteerer * cosSquared -
              fullSteerer * fullSteerer
            ) - fullSteerer * headTubeCos * headTubeSin;
          bike.forkRake = -rakeNumerator / (cosSquared - 1);
          const topVertical = -(
            fullSteerer * headTubeSin - headTubeCos * Math.sqrt(
              -cosSquared * horizontalFromHub * horizontalFromHub +
              horizontalFromHub * horizontalFromHub +
              fullSteerer * fullSteerer * sinSquared +
              fullSteerer * fullSteerer * cosSquared -
              fullSteerer * fullSteerer
            )) / (cosSquared - 1);
          bike.headTubeTopCenterY = topVertical + (bike.hubY ?? 0);
        } else {
          const cosAngle = this.cosDeg(bike.headTubeAngle ?? 0);
          const sinAngle = this.sinDeg(bike.headTubeAngle ?? 0);
          const cosAngleSquared = cosAngle * cosAngle;
          const sinAngleSquared = sinAngle * sinAngle;
          const rake = bike.forkRake ?? 0;
          const steererLength = -(
            Math.sqrt(
              (1 - sinAngleSquared) * horizontalFromHub * horizontalFromHub +
              (sinAngleSquared + cosAngleSquared - 1) * rake * rake
            ) - cosAngle * sinAngle * rake
          ) / (sinAngleSquared - 1);
          const verticalToTop = (
            cosAngle * rake -
            sinAngle * Math.sqrt(
              -sinAngleSquared * horizontalFromHub * horizontalFromHub +
              horizontalFromHub * horizontalFromHub +
              sinAngleSquared * rake * rake +
              cosAngleSquared * rake * rake -
              rake * rake
            )
          ) / (sinAngleSquared - 1);
          bike.headTubeTopCenterY = verticalToTop + (bike.hubY ?? 0);
          this.normalizeSteererAssembly(bike, steererLength);
        }
      }
    }
  }

  private ensureFrontTriangleGeometry(bike: BikeGeometry): void {
    if (bike.frontHubX === undefined) {
      if (bike.wheelBase === undefined) {
        if (bike.bottomBracketToFrontHub === undefined) {
          bike.wheelBase = 995;
        } else {
          const drop = bike.bottomBracketDrop ?? 0;
          const bbToFrontHub = bike.bottomBracketToFrontHub;
          const frontHorizontal = this.safeSqrt((bbToFrontHub ?? 0) * (bbToFrontHub ?? 0) - drop * drop);
          bike.wheelBase = (bike.bottomBracketX ?? 0) - (bike.backHubX ?? 0) + frontHorizontal;
        }
      }
      bike.frontHubX = (bike.backHubX ?? 0) + (bike.wheelBase ?? 0);
    }

    bike.wheelBase = (bike.frontHubX ?? 0) - (bike.backHubX ?? 0);

    if (bike.bottomBracketToFrontHub === undefined) {
      const dropToFrontHub = bike.bottomBracketDrop ?? 0;
      const horizontalToFrontHub = (bike.frontHubX ?? 0) - (bike.bottomBracketX ?? 0);
      bike.bottomBracketToFrontHub = Math.sqrt(
        horizontalToFrontHub * horizontalToFrontHub + dropToFrontHub * dropToFrontHub
      );
    }

    bike.seatTubeTopToTopTubeCenter = bike.seatTubeTopToTopTubeCenter ?? 30;
    bike.headTubeTopToTopTubeCenter = bike.headTubeTopToTopTubeCenter ?? 30;
  }

  private ensureSaddleGeometry(bike: BikeGeometry): void {
    bike.seatpostSetback = bike.seatpostSetback ?? 25;
    bike.saddleLength = bike.saddleLength ?? 280;
    bike.saddleStack = bike.saddleStack ?? 40;
    bike.saddleAngle = bike.saddleAngle ?? 0;

    if (bike.saddleFrontToCenter === undefined) {
      bike.saddleFrontToCenter = 10 * Math.round(0.55 * (bike.saddleLength ?? 0) / 10);
    }

    const saddleRearLength = (bike.saddleLength ?? 0) - (bike.saddleFrontToCenter ?? 0);
    const saddleAngleCos = this.cosDeg(bike.saddleAngle ?? 0);

    if (bike.saddleBackX === undefined) {
      if (bike.saddleTopY === undefined) {
        if (bike.saddleTopToBottomBracket === undefined) {
          bike.saddleTopToBottomBracket = (bike.seatTubeCenterToTop ?? 0) + 210;
        }
        bike.saddleTopY = this.sinDeg(bike.seatTubeAngle ?? 0) * (bike.saddleTopToBottomBracket ?? 0) + (bike.bottomBracketY ?? 0);
      }
      const saddleTopProjectionX = (bike.bottomBracketX ?? 0) - this.cosDeg(bike.seatTubeAngle ?? 0) * (bike.saddleTopToBottomBracket ?? 0);
      bike.saddleBackX = saddleTopProjectionX - this.cosDeg(bike.saddleAngle ?? 0) * saddleRearLength;
    }

    const saddleFrontX = (bike.saddleBackX ?? 0) + saddleAngleCos * saddleRearLength;

    if (bike.saddleTopY === undefined) {
      if (bike.saddleTopToBottomBracket === undefined) {
        const seatTubeSlope = this.tanDeg(bike.seatTubeAngle ?? 0);
        const lineIntersectionX = (bike.bottomBracketX ?? 0) + (bike.bottomBracketY ?? 0) / seatTubeSlope;
        bike.saddleTopY = seatTubeSlope * (lineIntersectionX - saddleFrontX);
      } else {
        const saddleHorizontalFromBottomBracket = (bike.bottomBracketX ?? 0) - saddleFrontX;
        const saddleHypotenuse = bike.saddleTopToBottomBracket ?? 0;
        const verticalComponent = this.safeSqrt(
          saddleHypotenuse * saddleHypotenuse -
          saddleHorizontalFromBottomBracket * saddleHorizontalFromBottomBracket
        );
        bike.saddleTopY = (bike.bottomBracketY ?? 0) + verticalComponent;
      }
    }

    const saddleReach = (bike.bottomBracketX ?? 0) - saddleFrontX;
    const saddleRise = (bike.saddleTopY ?? 0) - (bike.bottomBracketY ?? 0);
    bike.saddleTopToBottomBracket = this.hypot(saddleReach, saddleRise);
  }

  private ensureSeatTubeGeometry(bike: BikeGeometry): void {
    const seatTubeAngle = bike.seatTubeAngle ?? (this.defaultBike.seatTubeAngle ?? 74);
    const seatTubeLength = bike.seatTubeCenterToTop ?? (this.defaultBike.seatTubeCenterToTop ?? 520);
    const seatTubeCos = this.cosDeg(seatTubeAngle);
    const seatTubeSin = this.sinDeg(seatTubeAngle);
    const bottomBracketX = bike.bottomBracketX ?? 0;
    const bottomBracketY = bike.bottomBracketY ?? 0;

    bike.seatTubeAngle = seatTubeAngle;
    bike.seatTubeCenterToTop = seatTubeLength;
    bike.seatTubeTopCenterX = bottomBracketX - seatTubeLength * seatTubeCos;
    bike.seatTubeTopCenterY = bottomBracketY + seatTubeLength * seatTubeSin;
  }

  private ensureWheelAndBottomBracketGeometry(bike: BikeGeometry): void {
    const wheelRadius = bike.wheelRadius ?? (this.defaultBike.wheelRadius ?? 0);
    const offsetX = bike.offsetX ?? 0;
    const offsetY = bike.offsetY ?? 4;

    bike.offsetX = offsetX;
    bike.offsetY = offsetY;
    bike.wheelRadius = wheelRadius;
    bike.backHubX = offsetX + wheelRadius;
    bike.hubY = offsetY + wheelRadius;

    const bottomBracketDrop = bike.bottomBracketDrop ?? (this.defaultBike.bottomBracketDrop ?? 0);
    bike.bottomBracketDrop = bottomBracketDrop;
    bike.bottomBracketY = (bike.hubY ?? 0) - bottomBracketDrop;
    bike.bottomBracketHeight = (bike.hubY ?? 0) - bottomBracketDrop - offsetY;

    const chainStayLength = bike.chainStayLength ?? (this.defaultBike.chainStayLength ?? 0);
    const horizontalDistance = this.safeSqrt(
      chainStayLength * chainStayLength - bottomBracketDrop * bottomBracketDrop
    );
    bike.bottomBracketX = (bike.backHubX ?? 0) + horizontalDistance;
    bike.chainStayLength = this.hypot(horizontalDistance, bottomBracketDrop);
  }

  private normalizeSteererAssembly(bike: BikeGeometry, totalSteererLength: number): void {
    let headTubeDefined = bike.headTubeLength !== undefined;
    let forkDefined = bike.forkLength !== undefined;
    let bottomStackDefined = bike.headsetBottomStack !== undefined;

    if (headTubeDefined && forkDefined && bottomStackDefined) {
      bike.headsetBottomStack = undefined;
      bottomStackDefined = false;
    }

    if (!headTubeDefined && forkDefined) {
      if (!bottomStackDefined) {
        bike.headsetBottomStack = 2;
        bottomStackDefined = true;
      }
      bike.headTubeLength = totalSteererLength - (bike.forkLength ?? 0) - (bike.headsetBottomStack ?? 0);
      headTubeDefined = true;
    }

    if (!forkDefined) {
      if (!bottomStackDefined) {
        bike.headsetBottomStack = 2;
        bottomStackDefined = true;
      }
      bike.forkLength = totalSteererLength - (bike.headTubeLength ?? 0) - (bike.headsetBottomStack ?? 0);
      forkDefined = true;
    }

    if (!bottomStackDefined) {
      bike.headsetBottomStack = totalSteererLength - (bike.forkLength ?? 0) - (bike.headTubeLength ?? 0);
      if ((bike.headsetBottomStack ?? 0) < 0) {
        bike.headsetBottomStack = 0;
        bike.forkLength = totalSteererLength - (bike.headTubeLength ?? 0) - (bike.headsetBottomStack ?? 0);
        if ((bike.forkLength ?? 0) < 0) {
          bike.forkLength = 0.5 * totalSteererLength;
          bike.headTubeLength = 0.5 * totalSteererLength;
        }
      }
    }
  }

  private toRadians(angle: number): number {
    return (angle * Math.PI) / 180;
  }

  private toDegrees(radians: number): number {
    return (radians * 180) / Math.PI;
  }

  private cosDeg(angle: number): number {
    return Math.cos(this.toRadians(angle));
  }

  private sinDeg(angle: number): number {
    return Math.sin(this.toRadians(angle));
  }

  private tanDeg(angle: number): number {
    const radians = this.toRadians(angle);
    const tangent = Math.tan(radians);
    if (!Number.isFinite(tangent)) {
      return Math.sign(Math.sin(radians)) * 1_000_000;
    }
    return this.clamp(tangent, -1_000_000, 1_000_000);
  }

  private asinDeg(value: number): number {
    const clamped = this.clamp(value, -1, 1);
    return this.toDegrees(Math.asin(clamped));
  }

  private atan2Deg(y: number, x: number): number {
    return this.toDegrees(Math.atan2(y, x));
  }
}

