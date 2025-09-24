import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { BikeGeometry, BikeGeometryService } from './services/bike-geometry.service';
import { Circle, Line, Svg, SVG } from '@svgdotjs/svg.js';

type NumericGeometryKey = Exclude<keyof BikeGeometry, 'name'>;

type InputControl = {
  key: NumericGeometryKey;
  label: string;
  unit?: string;
  step?: number;
  min?: number;
  max?: number;
};

type InputGroup = {
  label: string;
  controls: InputControl[];
};

type Measurement = {
  key: NumericGeometryKey;
  label: string;
  unit?: string;
  fractionDigits?: number;
};

type MeasurementGroup = {
  label: string;
  metrics: Measurement[];
};

type FrameDiagramElements = {
  rearWheel: Circle;
  frontWheel: Circle;
  ground: Line;
  seatTube: Line;
  topTube: Line;
  headTube: Line;
  downTube: Line;
  chainStay: Line;
  seatStay: Line;
  fork: Line;
  saddle: Line;
  stem: Line;
  handlebar: Line;
  hoods: Circle;
};

type Point = { x: number; y: number };

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('diagramContainer', { static: true })
  private readonly diagramContainer?: ElementRef<HTMLDivElement>;
  readonly inputGroups: InputGroup[] = [
    {
      label: 'Frame geometry',
      controls: [
        { key: 'wheelBase', label: 'Wheelbase', unit: 'mm', step: 1 },
        { key: 'chainStayLength', label: 'Chainstay length', unit: 'mm', step: 1 },
        { key: 'bottomBracketDrop', label: 'Bottom bracket drop', unit: 'mm', step: 1 },
        { key: 'wheelRadius', label: 'Wheel radius', unit: 'mm', step: 1 },
        { key: 'seatTubeAngle', label: 'Seat tube angle', unit: '°', step: 0.5 },
        { key: 'seatTubeCenterToTop', label: 'Seat tube length (c-t)', unit: 'mm', step: 1 },
        { key: 'headTubeAngle', label: 'Head tube angle', unit: '°', step: 0.5 },
        { key: 'headTubeLength', label: 'Head tube length', unit: 'mm', step: 1 },
        { key: 'forkLength', label: 'Fork length', unit: 'mm', step: 1 },
        { key: 'forkRake', label: 'Fork rake', unit: 'mm', step: 1 },
        { key: 'topTubeCenterToCenter', label: 'Top tube (c-c)', unit: 'mm', step: 1 },
        { key: 'seatTubeTopToTopTubeCenter', label: 'Seat tube to top tube center', unit: 'mm', step: 1 },
        { key: 'headTubeTopToTopTubeCenter', label: 'Head tube to top tube center', unit: 'mm', step: 1 }
      ]
    },
    {
      label: 'Saddle setup',
      controls: [
        { key: 'saddleLength', label: 'Saddle length', unit: 'mm', step: 1 },
        { key: 'saddleStack', label: 'Saddle stack', unit: 'mm', step: 1 },
        { key: 'saddleAngle', label: 'Saddle angle', unit: '°', step: 0.5 },
        { key: 'saddleFrontToCenter', label: 'Saddle nose to sit bones', unit: 'mm', step: 1 },
        { key: 'seatpostSetback', label: 'Seatpost setback', unit: 'mm', step: 1 }
      ]
    },
    {
      label: 'Cockpit',
      controls: [
        { key: 'stemLength', label: 'Stem length', unit: 'mm', step: 1 },
        { key: 'stemAngle', label: 'Stem angle', unit: '°', step: 0.5 },
        { key: 'stemStack', label: 'Stem stack', unit: 'mm', step: 1 },
        { key: 'headsetBottomStack', label: 'Headset bottom stack', unit: 'mm', step: 1 },
        { key: 'headsetTopStack', label: 'Headset top stack', unit: 'mm', step: 1 },
        { key: 'headsetSpacersStack', label: 'Spacer stack', unit: 'mm', step: 1 },
        { key: 'handlebarDiameter', label: 'Handlebar diameter', unit: 'mm', step: 0.1 },
        { key: 'handlebarAndHoodsReach', label: 'Hoods reach', unit: 'mm', step: 1 },
        { key: 'stemToHoodsAngle', label: 'Hoods angle', unit: '°', step: 0.5 }
      ]
    }
  ];

  readonly measurementGroups: MeasurementGroup[] = [
    {
      label: 'Key results',
      metrics: [
        { key: 'stack', label: 'Stack', unit: 'mm' },
        { key: 'reach', label: 'Reach', unit: 'mm' },
        { key: 'trail', label: 'Trail', unit: 'mm', fractionDigits: 1 },
        { key: 'topTubeHorizontal', label: 'Top tube horizontal', unit: 'mm' },
        { key: 'topTubeCenterToCenter', label: 'Top tube (c-c)', unit: 'mm' }
      ]
    },
    {
      label: 'Contact points',
      metrics: [
        { key: 'saddleTopToBottomBracket', label: 'Saddle height', unit: 'mm' },
        { key: 'saddleBackX', label: 'Saddle back X', unit: 'mm' },
        { key: 'handlebarBackX', label: 'Handlebar back X', unit: 'mm' },
        { key: 'handlebarTopY', label: 'Handlebar top Y', unit: 'mm' },
        { key: 'handlebarAndHoodsReach', label: 'Hoods reach', unit: 'mm' },
        { key: 'stemToHoodsAngle', label: 'Hoods angle', unit: '°', fractionDigits: 1 }
      ]
    },
    {
      label: 'Frame coordinates',
      metrics: [
        { key: 'bottomBracketX', label: 'Bottom bracket X', unit: 'mm' },
        { key: 'bottomBracketY', label: 'Bottom bracket Y', unit: 'mm' },
        { key: 'seatTubeTopCenterX', label: 'Seat tube top X', unit: 'mm' },
        { key: 'seatTubeTopCenterY', label: 'Seat tube top Y', unit: 'mm' },
        { key: 'headTubeTopCenterX', label: 'Head tube top X', unit: 'mm' },
        { key: 'headTubeTopCenterY', label: 'Head tube top Y', unit: 'mm' },
        { key: 'frontHubX', label: 'Front hub X', unit: 'mm' },
        { key: 'backHubX', label: 'Rear hub X', unit: 'mm' },
        { key: 'wheelBase', label: 'Wheelbase', unit: 'mm' }
      ]
    }
  ];

  form: FormGroup;
  geometry: BikeGeometry;

  private readonly subscription = new Subscription();
  private draw?: Svg;
  private diagramElements?: FrameDiagramElements;

  constructor(
    private readonly fb: FormBuilder,
    private readonly geometryService: BikeGeometryService
  ) {
    const defaults = this.geometryService.getDefaultInput();
    this.form = this.fb.group({});
    for (const group of this.inputGroups) {
      for (const control of group.controls) {
        const defaultValue = defaults[control.key] ?? 0;
        this.form.addControl(control.key, this.fb.control(defaultValue));
      }
    }

    this.geometry = this.geometryService.calculateGeometry(this.getFormValues());
    this.updateDrawing();
  }

  ngOnInit(): void {
    this.subscription.add(
      this.form.valueChanges.subscribe(() => {
        this.geometry = this.geometryService.calculateGeometry(this.getFormValues());
        this.updateDrawing();
      })
    );
  }

  ngAfterViewInit(): void {
    this.initializeDiagram();
    this.updateDrawing();
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  formatMeasurement(value: number | undefined, fractionDigits = 0): string {
    if (value === undefined || Number.isNaN(value)) {
      return '—';
    }
    const digits = Math.max(0, fractionDigits);
    return value.toFixed(digits);
  }

  private initializeDiagram(): void {
    if (this.draw || !this.diagramContainer) {
      return;
    }

    this.draw = SVG()
      .addTo(this.diagramContainer.nativeElement)
      .size('100%', '100%');

    const createFrameLine = (color: string, width = 4): Line =>
      this.draw!
        .line(0, 0, 0, 0)
        .stroke({ color, width, linecap: 'round' });

    this.diagramElements = {
      rearWheel: this.draw.circle(1).fill('none').stroke({ color: '#0f172a', width: 4 }),
      frontWheel: this.draw.circle(1).fill('none').stroke({ color: '#0f172a', width: 4 }),
      ground: this.draw.line(0, 0, 0, 0).stroke({ color: '#94a3b8', width: 2, dasharray: '12 10' }),
      seatTube: createFrameLine('#1d4ed8'),
      topTube: createFrameLine('#1d4ed8'),
      headTube: createFrameLine('#1d4ed8'),
      downTube: createFrameLine('#1d4ed8'),
      chainStay: createFrameLine('#1d4ed8'),
      seatStay: createFrameLine('#1d4ed8'),
      fork: createFrameLine('#1d4ed8'),
      saddle: this.draw.line(0, 0, 0, 0).stroke({ color: '#db2777', width: 4, linecap: 'round' }),
      stem: this.draw.line(0, 0, 0, 0).stroke({ color: '#111827', width: 3, linecap: 'round' }),
      handlebar: this.draw.line(0, 0, 0, 0).stroke({ color: '#111827', width: 3, linecap: 'round' }),
      hoods: this.draw.circle(1).fill('#111827')
    };
  }

  private updateDrawing(): void {
    if (!this.draw || !this.diagramElements) {
      return;
    }

    const bike = this.geometry;
    if (!bike) {
      return;
    }

    const cosDeg = (angle: number): number => Math.cos((angle * Math.PI) / 180);
    const sinDeg = (angle: number): number => Math.sin((angle * Math.PI) / 180);

    const wheelRadius = bike.wheelRadius ?? 0;
    const hubY = bike.hubY ?? ((bike.offsetY ?? 0) + wheelRadius);
    const groundY = bike.offsetY ?? hubY - wheelRadius;
    const backHub: Point = {
      x: bike.backHubX ?? 0,
      y: hubY
    };
    const frontHub: Point = {
      x: bike.frontHubX ?? (bike.backHubX ?? 0) + (bike.wheelBase ?? 0),
      y: hubY
    };
    const bottomBracket: Point = {
      x: bike.bottomBracketX ?? backHub.x,
      y: bike.bottomBracketY ?? hubY - (bike.bottomBracketDrop ?? 0)
    };
    const seatTubeTop: Point = {
      x: bike.seatTubeTopCenterX ?? bottomBracket.x,
      y: bike.seatTubeTopCenterY ?? bottomBracket.y + (bike.seatTubeCenterToTop ?? 0)
    };

    const headTubeAngle = bike.headTubeAngle ?? 72;
    const headTubeLength = bike.headTubeLength ?? 120;
    const headTubeTop: Point = {
      x: bike.headTubeTopCenterX ?? frontHub.x - 120,
      y: bike.headTubeTopCenterY ?? bottomBracket.y + 400
    };
    const headTubeBottom: Point = {
      x:
        bike.headTubeBottomCenterX ??
        headTubeTop.x + headTubeLength * cosDeg(headTubeAngle),
      y:
        bike.headTubeBottomCenterY ??
        headTubeTop.y - headTubeLength * sinDeg(headTubeAngle)
    };

    const saddleTopY = bike.saddleTopY ?? seatTubeTop.y;
    const saddleBack: Point = {
      x: bike.saddleBackX ?? seatTubeTop.x,
      y: saddleTopY
    };
    const saddleAngle = bike.saddleAngle ?? 0;
    const saddleLength = bike.saddleLength ?? 250;
    const saddleFront: Point = {
      x: saddleBack.x + saddleLength * cosDeg(saddleAngle),
      y: saddleBack.y + saddleLength * sinDeg(saddleAngle)
    };

    const steererStack =
      (bike.headsetTopStack ?? 0) +
      (bike.headsetSpacersStack ?? 0) +
      0.5 * (bike.stemStack ?? 0);
    const stemBase: Point = {
      x: headTubeTop.x - steererStack * cosDeg(headTubeAngle),
      y: headTubeTop.y + steererStack * sinDeg(headTubeAngle)
    };
    const stemDirection = 90 - headTubeAngle - (bike.stemAngle ?? 0);
    const stemLength = bike.stemLength ?? 110;
    const stemEnd: Point = {
      x: stemBase.x + stemLength * cosDeg(stemDirection),
      y: stemBase.y + stemLength * sinDeg(stemDirection)
    };

    const hoods: Point = {
      x: bike.hoodsRestTopX ?? stemEnd.x,
      y: bike.hoodsRestTopY ?? stemEnd.y
    };

    const wheelTopBack: Point = { x: backHub.x, y: hubY + wheelRadius };
    const wheelTopFront: Point = { x: frontHub.x, y: hubY + wheelRadius };
    const wheelBottomBack: Point = { x: backHub.x, y: hubY - wheelRadius };
    const wheelBottomFront: Point = { x: frontHub.x, y: hubY - wheelRadius };
    const groundStart: Point = {
      x: backHub.x - wheelRadius - 150,
      y: groundY
    };
    const groundEnd: Point = {
      x: frontHub.x + wheelRadius + 150,
      y: groundY
    };

    const points: Point[] = [];
    const addPoint = (point: Point | undefined): void => {
      if (!point) {
        return;
      }
      if (Number.isFinite(point.x) && Number.isFinite(point.y)) {
        points.push(point);
      }
    };

    [
      backHub,
      frontHub,
      bottomBracket,
      seatTubeTop,
      headTubeTop,
      headTubeBottom,
      saddleBack,
      saddleFront,
      stemBase,
      stemEnd,
      hoods,
      wheelTopBack,
      wheelTopFront,
      wheelBottomBack,
      wheelBottomFront,
      groundStart,
      groundEnd
    ].forEach(addPoint);

    if (points.length === 0) {
      return;
    }

    const minX = Math.min(...points.map((p) => p.x));
    const maxX = Math.max(...points.map((p) => p.x));
    const minY = Math.min(...points.map((p) => p.y));
    const maxY = Math.max(...points.map((p) => p.y));

    const padding = 80;
    const width = Math.max(1, maxX - minX) + padding * 2;
    const height = Math.max(1, maxY - minY) + padding * 2;

    const projectX = (x: number): number => x - minX + padding;
    const projectY = (y: number): number => maxY - y + padding;

    this.draw.viewbox(0, 0, width, height);

    this.diagramElements.rearWheel
      .radius(Math.max(10, wheelRadius))
      .center(projectX(backHub.x), projectY(backHub.y));
    this.diagramElements.frontWheel
      .radius(Math.max(10, wheelRadius))
      .center(projectX(frontHub.x), projectY(frontHub.y));

    this.diagramElements.ground.plot([
      [projectX(groundStart.x), projectY(groundStart.y)],
      [projectX(groundEnd.x), projectY(groundEnd.y)]
    ]);

    this.diagramElements.seatTube.plot([
      [projectX(seatTubeTop.x), projectY(seatTubeTop.y)],
      [projectX(bottomBracket.x), projectY(bottomBracket.y)]
    ]);
    this.diagramElements.topTube.plot([
      [projectX(seatTubeTop.x), projectY(seatTubeTop.y)],
      [projectX(headTubeTop.x), projectY(headTubeTop.y)]
    ]);
    this.diagramElements.headTube.plot([
      [projectX(headTubeTop.x), projectY(headTubeTop.y)],
      [projectX(headTubeBottom.x), projectY(headTubeBottom.y)]
    ]);
    this.diagramElements.downTube.plot([
      [projectX(bottomBracket.x), projectY(bottomBracket.y)],
      [projectX(headTubeBottom.x), projectY(headTubeBottom.y)]
    ]);
    this.diagramElements.chainStay.plot([
      [projectX(bottomBracket.x), projectY(bottomBracket.y)],
      [projectX(backHub.x), projectY(backHub.y)]
    ]);
    this.diagramElements.seatStay.plot([
      [projectX(seatTubeTop.x), projectY(seatTubeTop.y)],
      [projectX(backHub.x), projectY(backHub.y)]
    ]);
    this.diagramElements.fork.plot([
      [projectX(headTubeBottom.x), projectY(headTubeBottom.y)],
      [projectX(frontHub.x), projectY(frontHub.y)]
    ]);

    this.diagramElements.saddle.plot([
      [projectX(saddleBack.x), projectY(saddleBack.y)],
      [projectX(saddleFront.x), projectY(saddleFront.y)]
    ]);
    this.diagramElements.stem.plot([
      [projectX(stemBase.x), projectY(stemBase.y)],
      [projectX(stemEnd.x), projectY(stemEnd.y)]
    ]);
    this.diagramElements.handlebar.plot([
      [projectX(stemEnd.x), projectY(stemEnd.y)],
      [projectX(hoods.x), projectY(hoods.y)]
    ]);
    this.diagramElements.hoods
      .radius(8)
      .center(projectX(hoods.x), projectY(hoods.y));
  }

  private getFormValues(): Partial<BikeGeometry> {
    const numericValues: Partial<BikeGeometry> = {};
    for (const group of this.inputGroups) {
      for (const control of group.controls) {
        const controlInstance = this.form.get(control.key);
        const value = controlInstance?.value;
        if (typeof value === 'number') {
          numericValues[control.key] = value;
        } else if (value !== null && value !== undefined) {
          const numeric = Number(value);
          if (!Number.isNaN(numeric)) {
            numericValues[control.key] = numeric;
          }
        }
      }
    }
    return numericValues;
  }
}

