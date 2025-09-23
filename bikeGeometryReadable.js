'use strict';

// Bike geometry calculator logic and UI event bindings rewritten for clarity.
if (typeof Object.assign !== 'function') {
  Object.defineProperty(
    Object,
    'assign',
    {
      value: function assign(target) {
        if (target == null) {
          throw new TypeError('Cannot convert undefined or null to object');
        }

        var mergedTarget = Object(target);
        for (var sourceIndex = 1; sourceIndex < arguments.length; sourceIndex++) {
          var source = arguments[sourceIndex];
          if (source != null) {
            for (var sourceKey in source) {
              if (Object.prototype.hasOwnProperty.call(source, sourceKey)) {
                mergedTarget[sourceKey] = source[sourceKey];
              }
            }
          }
        }

        return mergedTarget;
      },
      writable: true,
      configurable: true
    }
  );
}

(function () {
  const defaultSaddleProfilePath = 'c 0,0 24.392087,19.72517 36.180844,54.66167 0,0 48.236745,-30.38694 50.617265,-27.46066 13.22774,16.26033 -2.13336,46.45082 -1.94161,63.80264 0.14492,13.11371 2.54331,25.66832 12.12811,41.90993 2.16927,3.67587 6.06061,-1.1205 4.33431,-4.78877 -3.63415,-7.7223 -17.6519,-25.84293 -0.90925,-64.0124 6.02747,-13.74129 1.27891,-27.63638 1.03513,-39.83038 -0.25802,-12.90538 4.23583,-16.17481 4.0553,-27.93207 -0.17944,-11.686206 -4.60483,-28.102606 -7.97309,-30.333313 -3.07478,-2.036354 -9.1407,-2.063158 -12.07717,-0.758219 -7.23781,3.216404 -8.52361,17.896966 -16.42196,28.01355 -3.415642,4.374902 -10.491978,9.350212 -22.103999,8.780002 -13.58177,0.24058 -27.395276,-5.03101 -46.92388,-2.05198 z';
  const appState = {
    bike: {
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
      crankLength: 172.5
    },
    undoHistory: [],
    shadowUndoHistory: [],
    shadowBike: {
    },
    lastHashBike: undefined,
    suppressHashChange: 0
  };
  function normalizeSteererAssembly(bike, totalSteererLength) {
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
      bike.headTubeLength = totalSteererLength - bike.forkLength - bike.headsetBottomStack;
      headTubeDefined = true;
    }

    if (!forkDefined) {
      if (!bottomStackDefined) {
        bike.headsetBottomStack = 2;
        bottomStackDefined = true;
      }
      bike.forkLength = totalSteererLength - bike.headTubeLength - bike.headsetBottomStack;
      forkDefined = true;
    }

    if (!bottomStackDefined) {
      bike.headsetBottomStack = totalSteererLength - bike.forkLength - bike.headTubeLength;
      if (bike.headsetBottomStack < 0) {
        bike.headsetBottomStack = 0;
        bike.forkLength = totalSteererLength - bike.headTubeLength - bike.headsetBottomStack;
        if (bike.forkLength < 0) {
          bike.forkLength = 0.5 * totalSteererLength;
          bike.headTubeLength = 0.5 * totalSteererLength;
        }
      }
    }
  }

  function ensureWheelAndBottomBracketGeometry(bike) {
    if (bike.backHubX === undefined) {
      if (bike.offsetX === undefined) {
        bike.offsetX = 0;
      }
      if (bike.wheelRadius === undefined) {
        bike.wheelRadius = 340;
      }
      bike.backHubX = bike.offsetX + bike.wheelRadius;
    }

    if (bike.offsetX === undefined) {
      if (bike.wheelRadius === undefined) {
        bike.wheelRadius = bike.backHubX;
      }
      bike.offsetX = bike.backHubX - bike.wheelRadius;
    }

    bike.wheelRadius = bike.backHubX - bike.offsetX;

    if (bike.hubY === undefined) {
      if (bike.offsetY === undefined) {
        bike.offsetY = 4;
      }
      bike.hubY = bike.offsetX + bike.wheelRadius;
    }

    if (bike.offsetY === undefined) {
      bike.offsetY = bike.hubY - bike.wheelRadius;
    }

    if (bike.bottomBracketY === undefined) {
      if (bike.bottomBracketDrop === undefined) {
        if (bike.bottomBracketHeight === undefined) {
          bike.bottomBracketDrop = 70;
        } else {
          bike.bottomBracketDrop = bike.hubY - bike.bottomBracketHeight - bike.offsetY;
        }
      }
      bike.bottomBracketY = bike.hubY - bike.bottomBracketDrop;
    }

    bike.bottomBracketDrop = bike.hubY - bike.bottomBracketY;
    bike.bottomBracketHeight = bike.hubY - bike.bottomBracketDrop - bike.offsetY;

    if (bike.bottomBracketX === undefined) {
      if (bike.chainStayLength === undefined) {
        bike.chainStayLength = 410;
      }
      bike.bottomBracketX = bike.backHubX + Math.sqrt(
        bike.chainStayLength * bike.chainStayLength -
        bike.bottomBracketDrop * bike.bottomBracketDrop
      );
    }

    var horizontalDistance = bike.bottomBracketX - bike.backHubX;
    bike.chainStayLength = Math.sqrt(
      horizontalDistance * horizontalDistance +
      bike.bottomBracketDrop * bike.bottomBracketDrop
    );
  }

  function ensureSeatTubeGeometry(bike) {
    if (bike.seatTubeTopCenterX === undefined) {
      if (bike.seatTubeAngle === undefined) {
        bike.seatTubeAngle = 74;
      }
      if (bike.seatTubeCenterToTop === undefined) {
        bike.seatTubeCenterToTop = 520;
      }
      var seatTubeCos = Snap.cos(bike.seatTubeAngle);
      bike.seatTubeTopCenterX = bike.bottomBracketX - bike.seatTubeCenterToTop * seatTubeCos;
    }

    if (bike.seatTubeTopCenterY === undefined) {
      if (bike.seatTubeAngle !== undefined) {
        var seatTubeHorizontal = bike.bottomBracketX - bike.seatTubeTopCenterX;
        var seatTubeSlope = Snap.tan(bike.seatTubeAngle);
        var seatTubeRise = seatTubeSlope * seatTubeHorizontal;
        bike.seatTubeTopCenterY = seatTubeRise + bike.bottomBracketY;
      } else if (bike.seatTubeCenterToTop !== undefined) {
        var seatTubeHorizontalDistance = bike.bottomBracketX - bike.seatTubeTopCenterX;
        var seatTubeHypotenuse = bike.seatTubeCenterToTop;
        var seatTubeVertical = Math.sqrt(
          seatTubeHypotenuse * seatTubeHypotenuse -
          seatTubeHorizontalDistance * seatTubeHorizontalDistance
        );
        bike.seatTubeTopCenterY = seatTubeVertical + bike.bottomBracketY;
      }
    }

    var seatTubeRun = bike.bottomBracketX - bike.seatTubeTopCenterX;
    var seatTubeRiseFromBottomBracket = bike.seatTubeTopCenterY - bike.bottomBracketY;
    bike.seatTubeAngle = Snap.deg(Math.atan2(seatTubeRiseFromBottomBracket, seatTubeRun));

    if (bike.seatTubeCenterToTop === undefined) {
      bike.seatTubeCenterToTop = Math.sqrt(
        seatTubeRiseFromBottomBracket * seatTubeRiseFromBottomBracket +
        seatTubeRun * seatTubeRun
      );
    }
  }

  function ensureSaddleGeometry(bike) {
    if (bike.seatpostSetback === undefined) {
      bike.seatpostSetback = 25;
    }
    if (bike.saddleLength === undefined) {
      bike.saddleLength = 280;
    }
    if (bike.saddleStack === undefined) {
      bike.saddleStack = 40;
    }
    if (bike.saddleAngle === undefined) {
      bike.saddleAngle = 0;
    }
    if (bike.saddleFrontToCenter === undefined) {
      bike.saddleFrontToCenter = 10 * Math.round(0.55 * bike.saddleLength / 10);
    }

    var saddleRearLength = bike.saddleLength - bike.saddleFrontToCenter;
    var saddleAngleCos = Snap.cos(bike.saddleAngle);

    if (bike.saddleBackX === undefined) {
      if (bike.saddleTopY === undefined) {
        if (bike.saddleTopToBottomBracket === undefined) {
          bike.saddleTopToBottomBracket = bike.seatTubeCenterToTop + 210;
        }
        bike.saddleTopY = Snap.sin(bike.seatTubeAngle) * bike.saddleTopToBottomBracket + bike.bottomBracketY;
      }
      var saddleTopProjectionX = bike.bottomBracketX - Snap.cos(bike.seatTubeAngle) * bike.saddleTopToBottomBracket;
      bike.saddleBackX = saddleTopProjectionX - Snap.cos(bike.saddleAngle) * saddleRearLength;
    }

    var saddleFrontX = bike.saddleBackX + saddleAngleCos * saddleRearLength;

    if (bike.saddleTopY === undefined) {
      if (bike.saddleTopToBottomBracket === undefined) {
        var seatTubeSlope = Snap.tan(bike.seatTubeAngle);
        var lineIntersectionX = bike.bottomBracketX + bike.bottomBracketY / seatTubeSlope;
        bike.saddleTopY = seatTubeSlope * (lineIntersectionX - saddleFrontX);
      } else {
        var saddleHorizontalFromBottomBracket = bike.bottomBracketX - saddleFrontX;
        var saddleHypotenuse = bike.saddleTopToBottomBracket;
        bike.saddleTopY = bike.bottomBracketY + Math.sqrt(
          saddleHypotenuse * saddleHypotenuse -
          saddleHorizontalFromBottomBracket * saddleHorizontalFromBottomBracket
        );
      }
    }

    var saddleReach = bike.bottomBracketX - saddleFrontX;
    var saddleRise = bike.saddleTopY - bike.bottomBracketY;
    bike.saddleTopToBottomBracket = Math.sqrt(saddleReach * saddleReach + saddleRise * saddleRise);
  }

  function ensureFrontTriangleGeometry(bike) {
    if (bike.frontHubX === undefined) {
      if (bike.wheelBase === undefined) {
        if (bike.bottomBracketToFrontHub === undefined) {
          bike.wheelBase = 995;
        } else {
          var drop = bike.bottomBracketDrop;
          var bbToFrontHub = bike.bottomBracketToFrontHub;
          bike.wheelBase = bike.bottomBracketX - bike.backHubX + Math.sqrt(
            bbToFrontHub * bbToFrontHub - drop * drop
          );
        }
      }
      bike.frontHubX = bike.backHubX + bike.wheelBase;
    }

    bike.wheelBase = bike.frontHubX - bike.backHubX;

    if (bike.bottomBracketToFrontHub === undefined) {
      var dropToFrontHub = bike.bottomBracketDrop;
      var horizontalToFrontHub = bike.frontHubX - bike.bottomBracketX;
      bike.bottomBracketToFrontHub = Math.sqrt(
        horizontalToFrontHub * horizontalToFrontHub +
        dropToFrontHub * dropToFrontHub
      );
    }

    if (bike.seatTubeTopToTopTubeCenter == null) {
      bike.seatTubeTopToTopTubeCenter = 30;
    }
    if (bike.headTubeTopToTopTubeCenter == null) {
      bike.headTubeTopToTopTubeCenter = 30;
    }
  }

  function ensureHeadTubeCoordinates(bike) {
    if ((bike.headTubeTopCenterX === undefined || bike.headTubeTopCenterY === undefined) &&
      bike.reach !== undefined &&
      bike.stack !== undefined) {
      bike.headTubeTopCenterX = bike.bottomBracketX + bike.reach;
      bike.headTubeTopCenterY = bike.bottomBracketY + bike.stack;
    }

    if (bike.headTubeTopCenterX === undefined) {
      if (bike.topTubeHorizontal !== undefined) {
        bike.headTubeTopCenterX = bike.seatTubeTopCenterX + bike.topTubeHorizontal;
      } else if (bike.topTubeCenterToCenter !== undefined) {
        bike.headTubeTopCenterX = bike.seatTubeTopCenterX + bike.topTubeCenterToCenter;
      }

      if (bike.headTubeTopCenterX === undefined && bike.headTubeTopCenterY === undefined) {
        if (bike.headTubeLength === undefined) {
          bike.headTubeLength = 140;
        }
        if (bike.headTubeAngle === undefined) {
          bike.headTubeAngle = 72;
        }
        if (bike.forkLength === undefined) {
          bike.forkLength = 370;
        }
        if (bike.forkRake === undefined) {
          bike.forkRake = 45;
        }
        if (bike.headsetBottomStack === undefined) {
          bike.headsetBottomStack = 2;
        }

        var forkOffsetAngle = 90 - bike.headTubeAngle;
        var totalSteererLength = bike.forkLength + bike.headsetBottomStack + bike.headTubeLength;
        var rakeHorizontal = bike.forkRake * Snap.cos(forkOffsetAngle);
        var rakeVertical = bike.forkRake * Snap.sin(forkOffsetAngle);
        var forkCrownX = bike.frontHubX - rakeHorizontal;
        var forkCrownY = bike.hubY - rakeVertical;
        var headTubeOffsetX = totalSteererLength * Snap.cos(bike.headTubeAngle);
        var headTubeOffsetY = totalSteererLength * Snap.sin(bike.headTubeAngle);
        bike.headTubeTopCenterX = forkCrownX - headTubeOffsetX;
        bike.headTubeTopCenterY = forkCrownY + headTubeOffsetY;

        var lowerSteererLength = bike.forkLength + bike.headsetBottomStack;
        var lowerOffsetX = lowerSteererLength * Snap.cos(bike.headTubeAngle);
        var lowerOffsetY = lowerSteererLength * Snap.sin(bike.headTubeAngle);
        bike.headTubeBottomCenterX = forkCrownX - lowerOffsetX;
        bike.headTubeBottomCenterY = forkCrownY + lowerOffsetY;
      } else if (bike.headTubeTopCenterY === undefined) {
        var horizontalFromHub = bike.frontHubX - bike.headTubeTopCenterX;
        if (bike.headTubeAngle === undefined) {
          if (bike.headTubeLength === undefined) {
            bike.headTubeLength = 125;
          }
          if (bike.headsetBottomStack === undefined) {
            bike.headsetBottomStack = 2;
          }
          if (bike.forkLength === undefined) {
            bike.forkLength = 370;
          }
          var combinedSteerer = bike.headTubeLength + bike.headsetBottomStack + bike.forkLength;
          if (bike.forkRake === undefined) {
            bike.forkRake = 45;
          }
          var steeringHypotenuse = Math.sqrt(
            combinedSteerer * combinedSteerer + bike.forkRake * bike.forkRake
          );
          var headTubeVertical = Math.sqrt(
            steeringHypotenuse * steeringHypotenuse -
            horizontalFromHub * horizontalFromHub
          );
          var steeringAngle = Snap.deg(Math.atan2(horizontalFromHub, headTubeVertical));
          var rakeAngle = Snap.asin(bike.forkRake / steeringHypotenuse);
          bike.headTubeAngle = 90 - (steeringAngle - rakeAngle);
          bike.headTubeTopCenterY = headTubeVertical + bike.hubY;
        } else if (bike.forkRake === undefined) {
          if (bike.headTubeLength === undefined) {
            bike.headTubeLength = 125;
          }
          if (bike.headsetBottomStack === undefined) {
            bike.headsetBottomStack = 2;
          }
          if (bike.forkLength === undefined) {
            bike.forkLength = 370;
          }
          var fullSteerer = bike.headTubeLength + bike.headsetBottomStack + bike.forkLength;
          var headTubeCos = Snap.cos(bike.headTubeAngle);
          var headTubeSin = Snap.sin(bike.headTubeAngle);
          var cosSquared = headTubeCos * headTubeCos;
          var sinSquared = headTubeSin * headTubeSin;
          var rakeNumerator = Math.sqrt(
            (1 - cosSquared) * horizontalFromHub * horizontalFromHub +
            fullSteerer * fullSteerer * sinSquared +
            fullSteerer * fullSteerer * cosSquared -
            fullSteerer * fullSteerer
          ) - fullSteerer * headTubeCos * headTubeSin;
          bike.forkRake = - rakeNumerator / (cosSquared - 1);
          var topVertical = - (fullSteerer * headTubeSin - headTubeCos * Math.sqrt(
            - cosSquared * horizontalFromHub * horizontalFromHub +
            horizontalFromHub * horizontalFromHub +
            fullSteerer * fullSteerer * sinSquared +
            fullSteerer * fullSteerer * cosSquared -
            fullSteerer * fullSteerer
          )) / (cosSquared - 1);
          bike.headTubeTopCenterY = topVertical + bike.hubY;
        } else {
          var cosAngle = Snap.cos(bike.headTubeAngle);
          var sinAngle = Snap.sin(bike.headTubeAngle);
          var cosAngleSquared = cosAngle * cosAngle;
          var sinAngleSquared = sinAngle * sinAngle;
          var rake = bike.forkRake;
          var steererLength = - (Math.sqrt(
            (1 - sinAngleSquared) * horizontalFromHub * horizontalFromHub +
            (sinAngleSquared + cosAngleSquared - 1) * rake * rake
          ) - cosAngle * sinAngle * rake) / (sinAngleSquared - 1);
          var verticalToTop = (cosAngle * rake - sinAngle * Math.sqrt(
            - sinAngleSquared * horizontalFromHub * horizontalFromHub +
            horizontalFromHub * horizontalFromHub +
            sinAngleSquared * rake * rake +
            cosAngleSquared * rake * rake -
            rake * rake
          )) / (sinAngleSquared - 1);
          bike.headTubeTopCenterY = verticalToTop + bike.hubY;
          normalizeSteererAssembly(bike, steererLength);
        }
      }
    }
  }

  function finalizeHeadTubeGeometry(bike) {
    if (bike.headTubeTopCenterX !== undefined && bike.headTubeTopCenterY !== undefined) {
      if (bike.headTubeBottomCenterX !== undefined && bike.headTubeBottomCenterY !== undefined) {
        var bottomDeltaX = bike.headTubeBottomCenterX - bike.headTubeTopCenterX;
        var bottomDeltaY = bike.headTubeTopCenterY - bike.headTubeBottomCenterY;
        bike.headTubeLength = Math.sqrt(bottomDeltaX * bottomDeltaX + bottomDeltaY * bottomDeltaY);
        bike.headTubeAngle = Snap.deg(Math.atan2(bottomDeltaY, bottomDeltaX));
        bike.forkRake = undefined;
      } else {
        bike.headTubeBottomCenterX = undefined;
        bike.headTubeBottomCenterY = undefined;
      }

      var crownHorizontal = bike.frontHubX - bike.headTubeTopCenterX;
      var crownVertical = bike.headTubeTopCenterY - bike.hubY;
      var steeringDistance = Math.sqrt(crownHorizontal * crownHorizontal + crownVertical * crownVertical);
      var steeringDirection = Snap.deg(Math.atan2(crownHorizontal, crownVertical));

      if (bike.headTubeAngle === undefined) {
        if (bike.forkRake === undefined) {
          bike.forkRake = 45;
        }
        var rakeAngle = Snap.asin(bike.forkRake / steeringDistance);
        bike.headTubeAngle = 90 - (steeringDirection - rakeAngle);
      }

      var steeringRotation = steeringDirection - (90 - bike.headTubeAngle);

      if (bike.forkRake === undefined) {
        var virtualHorizontal = crownVertical / Snap.tan(bike.headTubeAngle);
        bike.forkRake = (crownHorizontal - virtualHorizontal) * Snap.cos(90 - bike.headTubeAngle);
        bike.forkRake = steeringDistance * Snap.sin(steeringRotation);
      }

      var steererLength = steeringDistance * Snap.cos(steeringRotation);
      normalizeSteererAssembly(bike, steererLength);
    }

    if (bike.headTubeBottomCenterX === undefined || bike.headTubeBottomCenterY === undefined) {
      var lowerOffsetX = bike.headTubeLength * Snap.cos(bike.headTubeAngle);
      var lowerOffsetY = bike.headTubeLength * Snap.sin(bike.headTubeAngle);
      bike.headTubeBottomCenterX = bike.headTubeTopCenterX + lowerOffsetX;
      bike.headTubeBottomCenterY = bike.headTubeTopCenterY - lowerOffsetY;
    }

    bike.stack = bike.headTubeTopCenterY - bike.bottomBracketY;
    bike.reach = bike.headTubeTopCenterX - bike.bottomBracketX;

    var seatTubeComplement = 90 - bike.seatTubeAngle;
    var topTubeRise = bike.headTubeTopCenterY - bike.seatTubeTopCenterY;
    bike.topTubeHorizontal = bike.headTubeTopCenterX - bike.seatTubeTopCenterX + topTubeRise * Snap.tan(seatTubeComplement);

    var seatCos = Snap.cos(bike.seatTubeAngle);
    var seatSin = Snap.sin(bike.seatTubeAngle);
    var headCos = Snap.cos(bike.headTubeAngle);
    var headSin = Snap.sin(bike.headTubeAngle);
    var seatOffsetX = bike.seatTubeTopToTopTubeCenter * seatCos + bike.seatTubeTopCenterX;
    var headOffsetX = bike.headTubeTopToTopTubeCenter * headCos + bike.headTubeTopCenterX;
    var seatOffsetY = bike.seatTubeTopCenterY - bike.seatTubeTopToTopTubeCenter * seatSin;
    var headOffsetY = bike.headTubeTopCenterY - bike.headTubeTopToTopTubeCenter * headSin;
    var topTubeDeltaX = headOffsetX - seatOffsetX;
    var topTubeDeltaY = headOffsetY - seatOffsetY;
    bike.topTubeCenterToCenter = Math.sqrt(topTubeDeltaX * topTubeDeltaX + topTubeDeltaY * topTubeDeltaY);

    var steeringIntersection = (bike.headTubeTopCenterY - bike.offsetY) / Snap.tan(bike.headTubeAngle);
    bike.trail = bike.headTubeTopCenterX + steeringIntersection - bike.frontHubX;
  }

  function ensureCockpitGeometry(bike) {
    if (bike.handlebarDiameter === undefined) {
      bike.handlebarDiameter = 31.8;
    }
    if (bike.stemAngle === undefined) {
      bike.stemAngle = 6;
    }
    if (bike.stemStack === undefined) {
      bike.stemStack = 40;
    }
    if (bike.headsetSpacersStack === undefined) {
      bike.headsetSpacersStack = 10;
    }
    if (bike.headsetTopStack === undefined) {
      bike.headsetTopStack = 10;
    }

    if (bike.handlebarBackX !== undefined && bike.handlebarTopY !== undefined) {
      if (bike.stemAngle === undefined) {
        bike.stemAngle = 6;
      }
      var stemAngleComplement = 90 - bike.headTubeAngle - bike.stemAngle;
      var handlebarCenterX = bike.handlebarBackX + 0.5 * bike.handlebarDiameter;
      var handlebarCenterY = bike.handlebarTopY - 0.5 * bike.handlebarDiameter;
      var stemAngleTan = Snap.tan(stemAngleComplement);
      var headTubeTan = Snap.tan(90 - bike.headTubeAngle);
      var crownVerticalOffset = handlebarCenterY - bike.headTubeTopCenterY;
      var crownHorizontalOffset = handlebarCenterX - bike.headTubeTopCenterX;
      var stemIntersectionY = (stemAngleTan * headTubeTan * crownVerticalOffset + stemAngleTan * crownHorizontalOffset) / (stemAngleTan * headTubeTan + 1);
      var stemIntersectionX = bike.headTubeTopCenterX - headTubeTan * stemIntersectionY;
      stemIntersectionY = bike.headTubeTopCenterY + (crownVerticalOffset - stemAngleTan * crownHorizontalOffset) / (stemAngleTan * headTubeTan + 1);
      var stemHorizontal = handlebarCenterX - stemIntersectionX;
      var stemVertical = handlebarCenterY - stemIntersectionY;
      bike.stemLength = Math.sqrt(stemHorizontal * stemHorizontal + stemVertical * stemVertical);
      var steererDeltaX = bike.headTubeTopCenterX - stemIntersectionX;
      var steererDeltaY = bike.headTubeTopCenterY - stemIntersectionY;
      var steererDistance = Math.sqrt(steererDeltaX * steererDeltaX + steererDeltaY * steererDeltaY);
      if (steererDistance >= bike.stemStack / 2 + bike.headsetTopStack) {
        bike.headsetSpacersStack = steererDistance - bike.stemStack / 2 - bike.headsetTopStack;
      } else if (steererDistance >= bike.stemStack / 2) {
        bike.headsetSpacersStack = 0;
        bike.headsetTopStack = steererDistance - bike.stemStack / 2;
      } else {
        bike.headsetSpacersStack = 0;
        bike.headsetTopStack = 0;
        bike.stemStack = 2 * steererDistance;
      }
      if (bike.stemStack <= 0) {
        bike.stemStack = 1;
      }
    }

    var steererStack = bike.headsetTopStack + bike.headsetSpacersStack + 0.5 * bike.stemStack;
    var steererOffsetX = steererStack * Snap.cos(bike.headTubeAngle);
    var steererOffsetY = steererStack * Snap.sin(bike.headTubeAngle);
    var stemBaseX = bike.headTubeTopCenterX - steererOffsetX;
    var stemBaseY = bike.headTubeTopCenterY + steererOffsetY;
    var stemDirection = 90 - bike.headTubeAngle - bike.stemAngle;

    if (bike.handlebarBackX === undefined) {
      if (bike.stemLength === undefined) {
        bike.stemLength = 110;
      }
    } else {
      var handlebarReach = bike.handlebarBackX + 0.5 * bike.handlebarDiameter - stemBaseX;
      bike.stemLength = handlebarReach / Snap.cos(stemDirection);
    }

    var stemLengthX = bike.stemLength * Snap.cos(stemDirection);
    var stemLengthY = bike.stemLength * Snap.sin(stemDirection);
    bike.handlebarTopY = stemBaseY + stemLengthY + 0.5 * bike.handlebarDiameter;
    bike.handlebarBackX = stemBaseX + stemLengthX - 0.5 * bike.handlebarDiameter;

    if (bike.hoodsRestTopX === undefined || bike.hoodsRestTopY === undefined) {
      if (bike.handlebarAndHoodsReach === undefined) {
        bike.handlebarAndHoodsReach = 116;
      }
      if (bike.stemToHoodsAngle === undefined) {
        bike.stemToHoodsAngle = -2;
      }
      var hoodReach = bike.handlebarAndHoodsReach * Snap.cos(bike.stemToHoodsAngle);
      var hoodRise = bike.handlebarAndHoodsReach * Snap.sin(bike.stemToHoodsAngle);
      bike.hoodsRestTopX = bike.handlebarBackX + 0.5 * bike.handlebarDiameter + hoodReach;
      bike.hoodsRestTopY = bike.handlebarTopY - hoodRise;
    } else {
      var hoodHorizontal = bike.hoodsRestTopX - bike.handlebarBackX - 0.5 * bike.handlebarDiameter;
      var hoodVertical = bike.handlebarTopY - bike.hoodsRestTopY;
      bike.stemToHoodsAngle = Snap.deg(Math.atan2(hoodVertical, hoodHorizontal));
      bike.handlebarAndHoodsReach = Math.sqrt(hoodHorizontal * hoodHorizontal + hoodVertical * hoodVertical);
    }
  }

  function ensureBikeMetadata(bike) {
    if (bike.crankLength === undefined) {
      bike.crankLength = 172.5;
    }
    if (bike.name === undefined) {
      bike.name = 'Unnamed';
    }
  }

  function deriveBikeGeometry(bike) {
    ensureWheelAndBottomBracketGeometry(bike);
    ensureSeatTubeGeometry(bike);
    ensureSaddleGeometry(bike);
    ensureFrontTriangleGeometry(bike);
    ensureHeadTubeCoordinates(bike);
    finalizeHeadTubeGeometry(bike);
    ensureCockpitGeometry(bike);
    ensureBikeMetadata(bike);
  }
  function formatMeasurementLabel(measurementKey) {
    for (var formattedLabel = '', index = 0, keyLength = measurementKey.length; index < keyLength; index++) {
      var character = measurementKey.charAt(index);
      if (character === character.toUpperCase()) {
        formattedLabel += ' ' + character.toLowerCase();
      } else {
        formattedLabel += character;
      }
    }
    return formattedLabel;
  }
  const measurementHelpTextLookup = {
    handlebarDiameter: 'at the stem',
    handlebarBackX: 'at the stem',
    handlebarTopY: 'at the stem',
    stemAngle: 'positive angle is down',
    saddleAngle: 'positive angle is lower nose',
    saddleBackX: 'closest point, not necessarily center depending on shape',
    saddleLength: 'full length as seen from side',
    saddleFrontToCenter: 'sit position',
    offsetX: 'to outer wheel diameter',
    offsetY: 'distance from floor to real ground level when bike is ridden',
    wheelRadius: 'outer, with inflated tire',
    topTubeHorizontal: 'from head tube top horizontally back to center of seattube/seatpost',
    topTubeEffective: 'from top tube front horizontally back to center of seattube/seatpost',
    bottomBracketHeight: 'includes height of inflated tires',
    hoodsRestTopX: 'where the purlicue rests',
    hoodsRestTopY: 'where the purlicue rests',
    handlebarAndHoodsReach: 'typical hoods only: 36mm',
    saddleFrontToHandlebarCenter: 'horizontal',
    steeringLength: 'along head tube angle',
    standoverHeight: 'to center of top tube, add radius for full height'
  };
  function getMeasurementHelpText(measurementKey) {
    var supplementalText = measurementHelpTextLookup[measurementKey];
    var formattedLabel = formatMeasurementLabel(measurementKey);
    if (supplementalText) {
      return formattedLabel + ' (' + supplementalText + ')';
    }
    return formattedLabel;
  }
  const numericEditRangeResolvers = {};
  function registerNumericRange(propertyNames, resolver) {
    propertyNames.forEach(function (propertyName) {
      numericEditRangeResolvers[propertyName] = resolver;
    });
  }
  registerNumericRange(['handlebarDiameter'], function () {
    return { step: 0.1, min: 10, max: 50 };
  });
  registerNumericRange(['crankLength'], function () {
    return { step: 0.1, min: 120, max: 200 };
  });
  registerNumericRange(['offsetX', 'offsetY'], function () {
    return { min: 0, max: 500 };
  });
  registerNumericRange(['backHubX'], function (bike) {
    return { min: bike.offsetX + 200, max: bike.offsetX + 500 };
  });
  registerNumericRange(['wheelRadius'], function () {
    return { min: 200, max: 500 };
  });
  registerNumericRange(['frontHubX', 'handlebarBackX', 'headTubeTopCenterX', 'headTubeBottomCenterX', 'hoodsRestTopX'], function (bike) {
    return { min: bike.bottomBracketX + 200, max: bike.bottomBracketX + 1000 };
  });
  registerNumericRange(['hubY'], function (bike) {
    return { min: bike.offsetY + 200, max: bike.offsetY + 500 };
  });
  registerNumericRange(['seatTubeTopCenterX'], function (bike) {
    return { min: bike.backHubX + 100, max: bike.bottomBracketX + 200 };
  });
  registerNumericRange(['saddleBackX'], function (bike) {
    return { min: bike.offsetX + 100, max: bike.bottomBracketX + 500 };
  });
  registerNumericRange(['saddleLength'], function () {
    return { min: 100, max: 400 };
  });
  registerNumericRange(['saddleFrontToCenter'], function () {
    return { min: 10, max: 390 };
  });
  registerNumericRange(['saddleStack', 'seatpostSetback'], function () {
    return { min: 0, max: 200 };
  });
  registerNumericRange(['saddleAngle'], function () {
    return { min: -30, max: 30 };
  });
  registerNumericRange(['bottomBracketX'], function (bike) {
    return { min: bike.offsetX + 100, max: 1500 };
  });
  registerNumericRange(['bottomBracketY'], function (bike) {
    return { min: bike.offsetY, max: bike.offsetY + 600 };
  });
  registerNumericRange(['saddleTopY', 'seatTubeTopCenterY'], function (bike) {
    return { min: bike.bottomBracketY + 200, max: 1800 };
  });
  registerNumericRange(['chainStayLength', 'chainStayLengthHorizontal'], function () {
    return { min: 200, max: 700 };
  });
  registerNumericRange(['bottomBracketToFrontHub', 'bottomBracketToFrontHubHorizontal'], function () {
    return { min: 200, max: 1200 };
  });
  registerNumericRange(['seatTubeCenterToTop'], function () {
    return { min: 100, max: 1500 };
  });
  registerNumericRange(['seatTubeTopToTopTubeCenter', 'headTubeTopToTopTubeCenter'], function () {
    return { min: 0, max: 1000 };
  });
  registerNumericRange(['wheelBase'], function () {
    return { min: 500, max: 2000 };
  });
  registerNumericRange(['seatTubeAngle'], function () {
    return { min: 50, max: 89 };
  });
  registerNumericRange(['headTubeAngle'], function () {
    return { min: 40, max: 100 };
  });
  registerNumericRange(['stack', 'reach', 'topTubeEffective', 'topTubeHorizontal', 'topTubeCenterToCenter'], function () {
    return { min: 200, max: 1200 };
  });
  registerNumericRange(['headTubeLength'], function () {
    return { min: 40, max: 400 };
  });
  registerNumericRange(['headsetBottomStack', 'headsetTopStack', 'headsetSpacersStack'], function () {
    return { min: 0, max: 300 };
  });
  registerNumericRange(['stemStack'], function () {
    return { min: 5, max: 100 };
  });
  registerNumericRange(['stemAngle'], function () {
    return { min: -260, max: 80 };
  });
  registerNumericRange(['stemToHoodsAngle'], function () {
    return { min: -80, max: 80 };
  });
  registerNumericRange(['stemLength', 'handlebarAndHoodsReach'], function () {
    return { min: 0, max: 300 };
  });
  registerNumericRange(['forkRake'], function () {
    return { min: 0, max: 200 };
  });
  registerNumericRange(['forkLength', 'forkLengthDiagonal'], function () {
    return { min: 200, max: 600 };
  });
  registerNumericRange(['saddleTopToBottomBracket'], function (bike) {
    var horizontalDistance = bike.bottomBracketX - bike.seatTubeTopCenterX;
    var verticalDistance = bike.bottomBracketY - bike.seatTubeTopCenterY;
    var minimum = Math.floor(
      Math.sqrt(horizontalDistance * horizontalDistance + verticalDistance * verticalDistance) +
      bike.saddleStack +
      1.5 * bike.seatpostSetback
    ) + 15;
    return { min: minimum, max: 1200 };
  });
  registerNumericRange(['seatpostExtension'], function (bike) {
    return { min: Math.floor(1.5 * bike.seatpostSetback) + 15, max: 1000 };
  });
  registerNumericRange(['saddleFrontToBottomBracket', 'saddleTopToHandlebarTop', 'saddleTopToHoodsRest'], function () {
    return { min: 0, max: 300 };
  });
  registerNumericRange(['saddleFrontToHandlebarCenter'], function (bike) {
    return { min: 200, max: bike.topTubeHorizontal + 500 };
  });
  registerNumericRange(['pedalAxleToGround'], function () {
    return { min: 20, max: 300 };
  });
  registerNumericRange(['pedalAxleToTire'], function () {
    return { min: 5, max: 500 };
  });
  registerNumericRange(['steererColumnLength'], function (bike) {
    return {
      min: bike.headTubeLength + bike.headsetTopStack + bike.headsetBottomStack + bike.stemStack,
      max: 500
    };
  });
  registerNumericRange(['steeringLength'], function (bike) {
    return {
      min: bike.headTubeLength + bike.headsetTopStack + bike.headsetBottomStack + bike.stemStack + bike.forkLength,
      max: 1200
    };
  });
  registerNumericRange(['standoverHeight'], function (bike) {
    return { min: bike.bottomBracketY + 100, max: 1200 };
  });
  registerNumericRange(['frontHubToHandlebarBottom'], function () {
    return { min: 100, max: 1000 };
  });

  function getNumericEditAttributes(propertyName) {
    var baseBike = appState.bike;
    var resolver = numericEditRangeResolvers[propertyName];
    var resolvedRange = resolver ? resolver(baseBike, propertyName) : {};
    var step = resolvedRange.step !== undefined ? resolvedRange.step : 1;
    var minimumValue = resolvedRange.min !== undefined ? resolvedRange.min : 0;
    var maximumValue = resolvedRange.max !== undefined ? resolvedRange.max : 2000;

    return {
      'edit-name': propertyName,
      step: step,
      min: Math.round(minimumValue),
      max: Math.round(maximumValue)
    };
  }
  function clampValueToEditableRange(propertyName, value) {
    var attributes = getNumericEditAttributes(propertyName);
    var minimum = parseFloat(attributes.min);
    if (value < minimum) {
      return minimum;
    }
    var maximum = parseFloat(attributes.max);
    if (maximum < value) {
      return maximum;
    }
    return value;
  }
  function positionNumericEditOverlay(measurementName) {
    var bikeElement = document.getElementById('bike');
    var measurementLabel = $('#' + measurementName + '-svg');
    var labelFontSize = parseInt(measurementLabel.css('font-size'), 10);
    var bikeBounds = bikeElement.getBoundingClientRect();
    var viewBox = Snap('#bike').attr('viewBox');
    var scale = bikeBounds.height / viewBox.height;
    var horizontalPadding = (bikeBounds.width - scale * viewBox.width) / 2;
    var scaledFontSize = scale * labelFontSize;
    $('#editNum').css({
      top: bikeBounds.top + scrollY + scale * (parseFloat(measurementLabel.attr('y')) - viewBox.y) - $('#editNumInputLayout').outerHeight() / 2,
      left: bikeBounds.left + scrollX + horizontalPadding + scale * (parseFloat(measurementLabel.attr('x')) - viewBox.x) - 2 * scaledFontSize
    });
  }
  // Computes how much spacer stack change is required to match a measurement-driven edit.
  function calculateStemStackDelta(bike, useStemLength, anchorX, anchorY, measurementValue) {
    var stemAngleRelative = 90 - bike.headTubeAngle - bike.stemAngle;
    var relativeAnchorX = bike.headTubeTopCenterX - anchorX;
    var relativeAnchorY = bike.headTubeTopCenterY - anchorY;
    var handlebarRadius = measurementValue + 0.5 * bike.handlebarDiameter;
    var rotationCosine;
    var rotationSine;
    var horizontalOrigin;
    var verticalOrigin;

    if (useStemLength) {
      rotationCosine = -Snap.cos(bike.headTubeAngle);
      rotationSine = Snap.sin(bike.headTubeAngle);
      horizontalOrigin = Snap.cos(stemAngleRelative) * bike.stemLength;
      verticalOrigin = Snap.sin(stemAngleRelative) * bike.stemLength;
    } else {
      var totalSpacerHeight = bike.headsetTopStack + bike.headsetSpacersStack + 0.5 * bike.stemStack;
      rotationCosine = Snap.cos(stemAngleRelative);
      rotationSine = Snap.sin(stemAngleRelative);
      horizontalOrigin = -Snap.cos(bike.headTubeAngle) * totalSpacerHeight;
      verticalOrigin = Snap.sin(bike.headTubeAngle) * totalSpacerHeight;
    }

    var discriminant = Math.sqrt(
      rotationCosine * rotationCosine * - (relativeAnchorY * relativeAnchorY + 2 * relativeAnchorY * verticalOrigin - handlebarRadius * handlebarRadius + verticalOrigin * verticalOrigin) +
      2 * rotationCosine * rotationSine * (relativeAnchorX + horizontalOrigin) * (relativeAnchorY + verticalOrigin) -
      rotationSine * rotationSine * (relativeAnchorX * relativeAnchorX + 2 * relativeAnchorX * horizontalOrigin - handlebarRadius * handlebarRadius + horizontalOrigin * horizontalOrigin)
    );

    var projection = rotationCosine * (relativeAnchorX + horizontalOrigin) + rotationSine * relativeAnchorY + rotationSine * verticalOrigin;
    var positiveSolution = discriminant - projection;
    var negativeSolution = -discriminant - projection;
    if (negativeSolution < positiveSolution && 0 < negativeSolution) {
      return negativeSolution;
    }
    return positiveSolution;
  }
  // Applies the numeric edit panel changes to the active bike and updates derived geometry.
  function applyNumericEdit() {
    var editInput = $('#editNumInput');
    var editedPropertyName = editInput.attr('edit-name');
    var enteredValue = parseFloat(editInput.val());
    var updatedBike;
    var originalValue;
    var anchorX;
    var anchorY;
    var horizontalDelta;
    var verticalDelta;
    var deltaX;
    var deltaAngle;
    var trigCosine;
    var cosineSquared;
    var horizontalAdjustment;
    var cosineHeadTube;
    var sineHeadTube;
    var cosineForkAngle;
    var sineForkAngle;
    var valueDelta;
    var computedAngle;
    var previousOffset;
    var saddleRearSection;
    var rotationAngle;

    function rotatePointAroundRearHub(targetBike, rotationDeltaDegrees, xPropertyName, yPropertyName) {
      var rotationAngleDegrees = Snap.deg(Math.atan2(targetBike[yPropertyName] - targetBike.hubY, targetBike[xPropertyName] - targetBike.backHubX)) + rotationDeltaDegrees;
      var radiusFromHub = Math.sqrt(
        (targetBike[yPropertyName] - targetBike.hubY) * (targetBike[yPropertyName] - targetBike.hubY) +
        (targetBike[xPropertyName] - targetBike.backHubX) * (targetBike[xPropertyName] - targetBike.backHubX)
      );
      targetBike[xPropertyName] = targetBike.backHubX + radiusFromHub * Snap.cos(rotationAngleDegrees);
      targetBike[yPropertyName] = targetBike.hubY + radiusFromHub * Snap.sin(rotationAngleDegrees);
    }

    if (isNaN(enteredValue)) {
      editInput.val(editInput.attr('old-value'));
      return;
    }

    var minimumValue = parseFloat(editInput.attr('min'));
    var maximumValue = parseFloat(editInput.attr('max'));
    if (enteredValue < minimumValue) {
      enteredValue = minimumValue;
    } else if (enteredValue > maximumValue) {
      enteredValue = maximumValue;
    }

    updatedBike = Object.assign({}, appState.bike);
    originalValue = updatedBike[editedPropertyName];
    if (originalValue !== undefined) {
      updatedBike[editedPropertyName] = enteredValue;
    } else {
      originalValue = parseFloat(editInput.attr('old-value'));
    }
    valueDelta = enteredValue - originalValue;

    if (editedPropertyName === 'offsetX') {
      updatedBike.wheelRadius -= valueDelta;
      if (updatedBike.wheelRadius < 50) {
        updatedBike.wheelRadius = 50;
        updatedBike.offsetX = undefined;
      }
    } else if (editedPropertyName === 'backHubX') {
      if (-valueDelta > updatedBike.offsetX) {
        updatedBike.wheelRadius += updatedBike.offsetX + valueDelta;
        updatedBike.offsetX = 0;
      } else {
        updatedBike.offsetX += valueDelta;
      }
      updatedBike.bottomBracketX += valueDelta;
      updatedBike.frontHubX += valueDelta;
      updatedBike.headTubeBottomCenterX += valueDelta;
      updatedBike.headTubeTopCenterX += valueDelta;
      updatedBike.seatTubeTopCenterX += valueDelta;
      updatedBike.handlebarBackX += valueDelta;
      updatedBike.hoodsRestTopX += valueDelta;
      updatedBike.saddleBackX += valueDelta;
    } else if (editedPropertyName === 'hubY') {
      updatedBike.bottomBracketY += valueDelta;
      updatedBike.headTubeBottomCenterY += valueDelta;
      updatedBike.headTubeTopCenterY += valueDelta;
      updatedBike.seatTubeTopCenterY += valueDelta;
      updatedBike.handlebarTopY += valueDelta;
      updatedBike.hoodsRestTopY += valueDelta;
      updatedBike.saddleTopY += valueDelta;
    } else if (editedPropertyName === 'saddleLength') {
      if (enteredValue < updatedBike.saddleFrontToCenter + 10) {
        updatedBike.saddleFrontToCenter = enteredValue - 10;
      }
    } else if (editedPropertyName === 'saddleFrontToCenter') {
      if (enteredValue > updatedBike.saddleLength - 10) {
        updatedBike.saddleLength = enteredValue + 10;
      }
    } else if (editedPropertyName === 'seatTubeTopCenterX') {
      updatedBike.saddleBackX += valueDelta;
    } else if (editedPropertyName === 'headTubeTopCenterX' ||
      editedPropertyName === 'headTubeTopCenterY' ||
      editedPropertyName === 'headTubeBottomCenterX' ||
      editedPropertyName === 'headTubeBottomCenterY') {
      horizontalDelta = updatedBike.headTubeBottomCenterX - updatedBike.headTubeTopCenterX;
      verticalDelta = updatedBike.headTubeTopCenterY - updatedBike.headTubeBottomCenterY;
      computedAngle = Snap.deg(Math.atan2(verticalDelta, horizontalDelta));
      updatedBike.frontHubX = updatedBike.headTubeBottomCenterX + horizontalDelta / verticalDelta * (updatedBike.headTubeBottomCenterY - updatedBike.hubY) + updatedBike.forkRake / Snap.cos(90 - computedAngle);
      updatedBike.stemToHoodsAngle += updatedBike.headTubeAngle - computedAngle;
      updatedBike.handlebarBackX = undefined;
      updatedBike.handlebarTopY = undefined;
      updatedBike.hoodsRestTopX = undefined;
      updatedBike.hoodsRestTopY = undefined;
    } else if (editedPropertyName === 'handlebarBackX') {
      updatedBike.hoodsRestTopX += valueDelta;
    } else if (editedPropertyName === 'wheelRadius') {
      updatedBike.backHubX = undefined;
      updatedBike.frontHubX = undefined;
      updatedBike.hubY = undefined;
      updatedBike.bottomBracketX = undefined;
      updatedBike.bottomBracketY = undefined;
      updatedBike.bottomBracketHeight = undefined;
      updatedBike.saddleBackX = undefined;
      updatedBike.saddleTopY = undefined;
      updatedBike.seatTubeTopCenterX = undefined;
      updatedBike.seatTubeTopCenterY = undefined;
      updatedBike.headTubeBottomCenterX = undefined;
      updatedBike.headTubeBottomCenterY = undefined;
      updatedBike.headTubeTopCenterX = undefined;
      updatedBike.headTubeTopCenterY = undefined;
      updatedBike.handlebarBackX = undefined;
      updatedBike.handlebarTopY = undefined;
      updatedBike.hoodsRestTopX = undefined;
      updatedBike.hoodsRestTopY = undefined;
    } else if (editedPropertyName === 'chainStayLength' ||
      editedPropertyName === 'chainStayLengthHorizontal') {
      if (editedPropertyName === 'chainStayLengthHorizontal') {
        horizontalDelta = valueDelta;
      } else {
        verticalDelta = updatedBike.bottomBracketDrop;
        horizontalDelta = Math.sqrt(enteredValue * enteredValue - verticalDelta * verticalDelta) - Math.sqrt(originalValue * originalValue - verticalDelta * verticalDelta);
      }
      updatedBike.bottomBracketX += horizontalDelta;
      updatedBike.saddleBackX += horizontalDelta;
      updatedBike.seatTubeTopCenterX += horizontalDelta;
      updatedBike.headTubeBottomCenterX += horizontalDelta;
      updatedBike.headTubeTopCenterX += horizontalDelta;
      updatedBike.handlebarBackX += horizontalDelta;
      updatedBike.hoodsRestTopX += horizontalDelta;
      updatedBike.frontHubX += horizontalDelta;
      updatedBike.wheelBase += horizontalDelta;
    } else if (editedPropertyName === 'bottomBracketToFrontHub' ||
      editedPropertyName === 'bottomBracketToFrontHubHorizontal') {
      if (editedPropertyName === 'bottomBracketToFrontHubHorizontal') {
        horizontalDelta = valueDelta;
      } else {
        verticalDelta = updatedBike.bottomBracketDrop;
        horizontalDelta = Math.sqrt(enteredValue * enteredValue - verticalDelta * verticalDelta) - Math.sqrt(originalValue * originalValue - verticalDelta * verticalDelta);
      }
      updatedBike.frontHubX += horizontalDelta;
      updatedBike.headTubeBottomCenterX += horizontalDelta;
      updatedBike.headTubeTopCenterX += horizontalDelta;
      updatedBike.handlebarBackX += horizontalDelta;
      updatedBike.hoodsRestTopX += horizontalDelta;
    } else if (editedPropertyName === 'bottomBracketDrop') {
      updatedBike.saddleBackX = undefined;
      updatedBike.saddleTopY = undefined;
      updatedBike.seatTubeTopCenterX = undefined;
      updatedBike.seatTubeTopCenterY = undefined;
      updatedBike.bottomBracketY = undefined;
      updatedBike.bottomBracketHeight = undefined;
    } else if (editedPropertyName === 'bottomBracketHeight') {
      updatedBike.saddleBackX = undefined;
      updatedBike.saddleTopY = undefined;
      updatedBike.seatTubeTopCenterX = undefined;
      updatedBike.seatTubeTopCenterY = undefined;
      updatedBike.bottomBracketY = undefined;
      updatedBike.bottomBracketDrop = undefined;
    } else if (editedPropertyName === 'pedalAxleToGround') {
      updatedBike.bottomBracketHeight += valueDelta;
      updatedBike.saddleBackX = undefined;
      updatedBike.saddleTopY = undefined;
      updatedBike.seatTubeTopCenterX = undefined;
      updatedBike.seatTubeTopCenterY = undefined;
      updatedBike.bottomBracketY = undefined;
      updatedBike.bottomBracketDrop = undefined;
    } else if (editedPropertyName === 'seatTubeCenterToTop') {
      updatedBike.seatTubeTopCenterX = undefined;
      updatedBike.seatTubeTopCenterY = undefined;
    } else if (editedPropertyName === 'seatTubeAngle') {
      updatedBike.saddleBackX = undefined;
      updatedBike.saddleTopY = undefined;
      updatedBike.seatTubeTopCenterX = undefined;
      updatedBike.seatTubeTopCenterY = undefined;
      updatedBike.topTubeHorizontal = undefined;
      updatedBike.topTubeCenterToCenter = undefined;
    } else if (editedPropertyName === 'headTubeAngle') {
      updatedBike.headTubeBottomCenterX = undefined;
      updatedBike.headTubeBottomCenterY = undefined;
      updatedBike.bottomBracketToFrontHub = undefined;
      updatedBike.topTubeCenterToCenter = undefined;
      updatedBike.wheelBase = undefined;
      updatedBike.handlebarBackX = undefined;
      updatedBike.handlebarTopY = undefined;
      updatedBike.hoodsRestTopX = undefined;
      updatedBike.hoodsRestTopY = undefined;
      updatedBike.headsetBottomStack = undefined;
      updatedBike.stemToHoodsAngle -= valueDelta;
      verticalDelta = updatedBike.headTubeTopCenterY - updatedBike.hubY;
      computedAngle = verticalDelta / Snap.tan(originalValue) + updatedBike.forkRake / Snap.cos(90 - originalValue);
      previousOffset = verticalDelta / Snap.tan(enteredValue) + updatedBike.forkRake / Snap.cos(90 - enteredValue);
      updatedBike.frontHubX += previousOffset - computedAngle;
    } else if (editedPropertyName === 'stack' || editedPropertyName === 'standoverHeight') {
      previousOffset = updatedBike.headTubeTopCenterY - updatedBike.hubY;
      updatedBike.headTubeTopCenterY += valueDelta;
      computedAngle = updatedBike.headTubeTopCenterY - updatedBike.hubY;
      updatedBike.seatTubeTopCenterY += valueDelta;
      updatedBike.seatTubeTopCenterX -= valueDelta / Snap.tan(updatedBike.seatTubeAngle);
      updatedBike.handlebarTopY += valueDelta;
      updatedBike.hoodsRestTopY += valueDelta;
      updatedBike.headTubeLength = undefined;
      verticalDelta = updatedBike.headTubeTopCenterY - updatedBike.headTubeBottomCenterY;
      updatedBike.headTubeBottomCenterX = updatedBike.headTubeTopCenterX + verticalDelta / Snap.tan(updatedBike.headTubeAngle);
      updatedBike.bottomBracketToFrontHub = undefined;
      updatedBike.wheelBase = undefined;
      updatedBike.frontHubX += (computedAngle - previousOffset) / Snap.tan(updatedBike.headTubeAngle);
    } else if (editedPropertyName === 'reach' ||
      editedPropertyName === 'topTubeEffective' ||
      editedPropertyName === 'topTubeHorizontal' ||
      editedPropertyName === 'wheelBase') {
      updatedBike.frontHubX += valueDelta;
      updatedBike.headTubeBottomCenterX += valueDelta;
      updatedBike.headTubeTopCenterX += valueDelta;
      updatedBike.handlebarBackX += valueDelta;
      updatedBike.hoodsRestTopX += valueDelta;
    } else if (editedPropertyName === 'topTubeCenterToCenter') {
      cosineHeadTube = Snap.cos(updatedBike.seatTubeAngle);
      sineHeadTube = Snap.sin(updatedBike.seatTubeAngle);
      cosineForkAngle = Snap.cos(updatedBike.headTubeAngle);
      sineForkAngle = Snap.sin(updatedBike.headTubeAngle);
      computedAngle = updatedBike.seatTubeTopToTopTubeCenter * cosineHeadTube + updatedBike.seatTubeTopCenterX;
      previousOffset = updatedBike.seatTubeTopCenterY - updatedBike.seatTubeTopToTopTubeCenter * sineHeadTube;
      horizontalDelta = updatedBike.headTubeTopToTopTubeCenter * cosineForkAngle + updatedBike.headTubeTopCenterX - computedAngle;
      verticalDelta = updatedBike.headTubeTopCenterY - updatedBike.headTubeTopToTopTubeCenter * sineForkAngle - previousOffset;
      deltaX = Snap.deg(Math.atan2(verticalDelta, horizontalDelta));
      horizontalDelta = computedAngle + enteredValue * Snap.cos(deltaX);
      verticalDelta = previousOffset + enteredValue * Snap.sin(deltaX);
      deltaX = horizontalDelta - updatedBike.headTubeTopToTopTubeCenter * cosineForkAngle - updatedBike.headTubeTopCenterX;
      horizontalAdjustment = verticalDelta + updatedBike.headTubeTopToTopTubeCenter * sineForkAngle - updatedBike.headTubeTopCenterY;
      updatedBike.headTubeTopCenterX += deltaX;
      updatedBike.headTubeTopCenterY += horizontalAdjustment;
      updatedBike.headTubeBottomCenterX = undefined;
      updatedBike.headTubeBottomCenterY = undefined;
      updatedBike.headTubeLength = undefined;
      updatedBike.handlebarBackX += deltaX;
      updatedBike.handlebarTopY += horizontalAdjustment;
      updatedBike.hoodsRestTopX += deltaX;
      updatedBike.hoodsRestTopY += horizontalAdjustment;
      updatedBike.frontHubX += deltaX;
    } else if (editedPropertyName === 'pedalAxleToTire') {
      rotationAngle = Snap.deg(
        Math.atan2(updatedBike.hubY - updatedBike.bottomBracketY, updatedBike.frontHubX - updatedBike.bottomBracketX)
      );
      deltaX = valueDelta / Snap.cos(rotationAngle);
      updatedBike.headTubeTopCenterX += deltaX;
      updatedBike.headTubeBottomCenterX += deltaX;
      updatedBike.handlebarBackX += deltaX;
      updatedBike.hoodsRestTopX += deltaX;
      updatedBike.frontHubX += deltaX;
    } else if (editedPropertyName === 'headTubeLength') {
      if ('fixedBottom' == $('#btnHeadTubeMode').attr('data-ddValue')) {
        deltaX = updatedBike.headTubeBottomCenterX - Snap.cos(updatedBike.headTubeAngle) * enteredValue - updatedBike.headTubeTopCenterX;
        horizontalAdjustment = updatedBike.headTubeBottomCenterY + Snap.sin(updatedBike.headTubeAngle) * enteredValue - updatedBike.headTubeTopCenterY;
        updatedBike.headTubeBottomCenterX -= deltaX;
        updatedBike.frontHubX -= deltaX;
        updatedBike.headTubeTopCenterY += horizontalAdjustment;
        updatedBike.handlebarTopY += horizontalAdjustment;
        updatedBike.hoodsRestTopY += horizontalAdjustment;
      } else {
        updatedBike.headTubeBottomCenterX = updatedBike.headTubeTopCenterX + Snap.cos(updatedBike.headTubeAngle) * enteredValue;
        updatedBike.headTubeBottomCenterY = updatedBike.headTubeTopCenterY - Snap.sin(updatedBike.headTubeAngle) * enteredValue;
        updatedBike.forkLength -= valueDelta;
      }
    } else if (editedPropertyName === 'frontHubX') {
      updatedBike.headTubeBottomCenterX = undefined;
      updatedBike.headTubeBottomCenterY = undefined;
      updatedBike.headTubeAngle = undefined;
      updatedBike.forkLength = undefined;
    } else if (editedPropertyName === 'headsetBottomStack' ||
      editedPropertyName === 'forkLength' ||
      editedPropertyName === 'forkRake' ||
      editedPropertyName === 'forkLengthDiagonal') {
      if (editedPropertyName === 'forkLengthDiagonal') {
        originalValue = updatedBike.forkLength;
        updatedBike.forkLength = Math.sqrt(enteredValue * enteredValue - updatedBike.forkRake * updatedBike.forkRake);
        valueDelta = updatedBike.forkLength - originalValue;
        enteredValue = updatedBike.forkLength;
      }
      if ('fixedAngle' == $('#btnForkMode').attr('data-ddValue')) {
        if (editedPropertyName === 'headsetBottomStack') {
          if (updatedBike.forkLength - valueDelta < 20) {
            updatedBike.headsetBottomStack = updatedBike.forkLength + originalValue - 20;
            updatedBike.forkLength = 20;
          } else {
            updatedBike.forkLength -= valueDelta;
          }
        } else if (editedPropertyName === 'forkLength' || editedPropertyName === 'forkLengthDiagonal') {
          updatedBike.headTubeBottomCenterX = undefined;
          updatedBike.headTubeBottomCenterY = undefined;
          if (updatedBike.headTubeLength - valueDelta < 20) {
            updatedBike.forkLength = updatedBike.headTubeLength + originalValue - 20;
            updatedBike.headTubeLength = 20;
          } else {
            updatedBike.headTubeLength -= valueDelta;
          }
        } else if (editedPropertyName === 'forkRake') {
          rotationAngle = 90 - updatedBike.headTubeAngle;
          updatedBike.frontHubX += valueDelta / Snap.cos(rotationAngle);
          updatedBike.forkLength = undefined;
        }
      } else {
        horizontalDelta = updatedBike.headTubeBottomCenterX - updatedBike.backHubX;
        verticalDelta = updatedBike.headTubeBottomCenterY - updatedBike.hubY;
        computedAngle = Math.sqrt(horizontalDelta * horizontalDelta + verticalDelta * verticalDelta);
        previousOffset = Snap.deg(Math.atan2(verticalDelta, horizontalDelta));
        sineForkAngle = updatedBike.headTubeAngle;
        deltaX = Math.sqrt(updatedBike.forkRake * updatedBike.forkRake + updatedBike.forkLength * updatedBike.forkLength);
        horizontalAdjustment = updatedBike.headTubeAngle - Snap.deg(Math.atan2(updatedBike.forkRake, updatedBike.forkLength));
        rotationAngle = updatedBike.headsetBottomStack;
        saddleRearSection = (cosineHeadTube = Snap.cos(previousOffset)) * cosineHeadTube;
        trigCosine = (deltaAngle = Snap.cos(sineForkAngle)) * deltaAngle;
        cosineSquared = (cosineForkAngle = Snap.cos(horizontalAdjustment)) * cosineForkAngle;
        previousOffset = Snap.sin(previousOffset);
        sineForkAngle = Snap.sin(sineForkAngle);
        horizontalAdjustment = Snap.sin(horizontalAdjustment);
        cosineHeadTube = Snap.acos(
          (computedAngle * cosineHeadTube + rotationAngle * deltaAngle + deltaX * cosineForkAngle) / Math.sqrt(
            -2 * computedAngle * rotationAngle * previousOffset * sineForkAngle + 2 * computedAngle * rotationAngle * cosineHeadTube * deltaAngle - 2 * computedAngle * deltaX * previousOffset * horizontalAdjustment + 2 * computedAngle * deltaX * cosineHeadTube * cosineForkAngle + computedAngle * computedAngle * (previousOffset * previousOffset) + computedAngle * computedAngle * saddleRearSection + 2 * deltaX * rotationAngle * sineForkAngle * horizontalAdjustment + 2 * deltaX * rotationAngle * deltaAngle * cosineForkAngle + rotationAngle * rotationAngle * (sineForkAngle * sineForkAngle) + rotationAngle * rotationAngle * trigCosine + deltaX * deltaX * (horizontalAdjustment * horizontalAdjustment) + deltaX * deltaX * cosineSquared
          )
        );
        if (enteredValue < originalValue) {
          cosineHeadTube = -cosineHeadTube;
        }
        previousOffset = cosineHeadTube;
        if (editedPropertyName === 'forkRake') {
          previousOffset = -previousOffset;
        }
        saddleRearSection = (computedAngle = updatedBike).saddleLength - computedAngle.saddleFrontToCenter;
        computedAngle.tempSaddleCX = computedAngle.saddleBackX + Snap.cos(computedAngle.saddleAngle) * saddleRearSection;
        computedAngle.tempHbBackY = computedAngle.handlebarTopY - computedAngle.handlebarDiameter / 2;
        computedAngle.tempHbTopX = computedAngle.handlebarBackX + computedAngle.handlebarDiameter / 2;
        rotatePointAroundRearHub(computedAngle, previousOffset, 'bottomBracketX', 'bottomBracketY');
        rotatePointAroundRearHub(computedAngle, previousOffset, 'seatTubeTopCenterX', 'seatTubeTopCenterY');
        rotatePointAroundRearHub(computedAngle, previousOffset, 'headTubeTopCenterX', 'headTubeTopCenterY');
        rotatePointAroundRearHub(computedAngle, previousOffset, 'headTubeBottomCenterX', 'headTubeBottomCenterY');
        rotatePointAroundRearHub(computedAngle, previousOffset, 'handlebarBackX', 'tempHbBackY');
        rotatePointAroundRearHub(computedAngle, previousOffset, 'tempHbTopX', 'handlebarTopY');
        rotatePointAroundRearHub(computedAngle, previousOffset, 'hoodsRestTopX', 'hoodsRestTopY');
        rotatePointAroundRearHub(computedAngle, previousOffset, 'tempSaddleCX', 'saddleTopY');
        computedAngle.saddleBackX = computedAngle.tempSaddleCX - Snap.cos(computedAngle.saddleAngle) * saddleRearSection;
        delete computedAngle.tempSaddleCX;
        delete computedAngle.tempHbBackY;
        delete computedAngle.tempHbTopX;
        horizontalDelta = updatedBike.headTubeBottomCenterX - updatedBike.headTubeTopCenterX;
        verticalDelta = updatedBike.headTubeTopCenterY - updatedBike.headTubeBottomCenterY;
        updatedBike.headTubeAngle -= cosineHeadTube;
        updatedBike.frontHubX = updatedBike.headTubeBottomCenterX + horizontalDelta / verticalDelta * (updatedBike.headTubeBottomCenterY - updatedBike.hubY) + updatedBike.forkRake / Snap.cos(90 - updatedBike.headTubeAngle);
      }
    } else if (editedPropertyName === 'headsetSpacersStack' ||
      editedPropertyName === 'headsetTopStack' ||
      editedPropertyName === 'steererColumnLength' ||
      editedPropertyName === 'steeringLength') {
      horizontalDelta = valueDelta * Snap.cos(updatedBike.headTubeAngle);
      verticalDelta = valueDelta * Snap.sin(updatedBike.headTubeAngle);
      updatedBike.handlebarBackX -= horizontalDelta;
      updatedBike.hoodsRestTopX -= horizontalDelta;
      updatedBike.handlebarTopY += verticalDelta;
      updatedBike.hoodsRestTopY += verticalDelta;
    } else if (editedPropertyName === 'stemStack') {
      horizontalDelta = 0.5 * valueDelta * Snap.cos(updatedBike.headTubeAngle);
      verticalDelta = 0.5 * valueDelta * Snap.sin(updatedBike.headTubeAngle);
      updatedBike.handlebarBackX -= horizontalDelta;
      updatedBike.hoodsRestTopX -= horizontalDelta;
      updatedBike.handlebarTopY += verticalDelta;
      updatedBike.hoodsRestTopY += verticalDelta;
    } else if (editedPropertyName === 'stemAngle' ||
      editedPropertyName === 'stemLength' ||
      editedPropertyName === 'handlebarDiameter') {
      updatedBike.handlebarBackX = undefined;
      updatedBike.handlebarTopY = undefined;
      updatedBike.hoodsRestTopX = undefined;
      updatedBike.hoodsRestTopY = undefined;
    } else if (editedPropertyName === 'stemToHoodsAngle' ||
      editedPropertyName === 'handlebarAndHoodsReach') {
      updatedBike.hoodsRestTopX = undefined;
      updatedBike.hoodsRestTopY = undefined;
    } else if (editedPropertyName === 'saddleTopToBottomBracket' ||
      editedPropertyName === 'seatpostExtension') {
      horizontalDelta = valueDelta * Snap.cos(updatedBike.seatTubeAngle);
      verticalDelta = valueDelta * Snap.sin(updatedBike.seatTubeAngle);
      updatedBike.saddleBackX -= horizontalDelta;
      updatedBike.saddleTopY += verticalDelta;
    } else if (editedPropertyName === 'saddleFrontToBottomBracket' ||
      editedPropertyName === 'saddleCenterToBottomBracket') {
      updatedBike.saddleBackX -= valueDelta;
    } else if (editedPropertyName === 'saddleTopToHandlebarTop' ||
      editedPropertyName === 'saddleTopToHoodsRest') {
      anchorY = valueDelta / Snap.sin(updatedBike.headTubeAngle);
      if (anchorY > updatedBike.headsetSpacersStack) {
        anchorY = updatedBike.headsetSpacersStack;
        valueDelta = anchorY * Snap.sin(updatedBike.headTubeAngle);
      }
      updatedBike.handlebarTopY -= valueDelta;
      updatedBike.handlebarBackX = undefined;
      updatedBike.hoodsRestTopY -= valueDelta;
      updatedBike.hoodsRestTopX = undefined;
      updatedBike.headsetSpacersStack -= anchorY;
    } else if (editedPropertyName === 'saddleFrontToHandlebarCenter') {
      deltaAngle = 90 - updatedBike.headTubeAngle - updatedBike.stemAngle;
      valueDelta /= Snap.cos(deltaAngle);
      updatedBike.stemLength = clampValueToEditableRange('stemLength', updatedBike.stemLength + valueDelta);
      updatedBike.handlebarBackX = undefined;
      updatedBike.handlebarTopY = undefined;
      updatedBike.hoodsRestTopX = undefined;
      updatedBike.hoodsRestTopY = undefined;
    } else if (editedPropertyName === 'trail') {
      updatedBike.frontHubX -= valueDelta;
      updatedBike.forkRake = undefined;
      updatedBike.forkLength = undefined;
    } else if (editedPropertyName === 'seatpostHeadCenterToSaddleFront') {
      updatedBike.saddleBackX += valueDelta * Snap.cos(updatedBike.saddleAngle);
      updatedBike.saddleTopY -= valueDelta * Snap.sin(updatedBike.saddleAngle);
    } else if (editedPropertyName === 'saddleFrontToHandlebarBack' ||
      editedPropertyName === 'saddleTopToStemFront' ||
      editedPropertyName === 'bottomBracketToHandlebarBack' ||
      editedPropertyName === 'frontHubToHandlebarBottom') {
      if (editedPropertyName === 'saddleTopToStemFront') {
        anchorX = updatedBike.saddleBackX + Snap.cos(updatedBike.saddleAngle) * (updatedBike.saddleLength - updatedBike.saddleFrontToCenter);
        cosineForkAngle = updatedBike.saddleTopY;
      } else if (editedPropertyName === 'saddleFrontToHandlebarBack') {
        anchorX = updatedBike.saddleBackX + Snap.cos(updatedBike.saddleAngle) * updatedBike.saddleLength;
        cosineForkAngle = updatedBike.saddleTopY - Snap.sin(updatedBike.saddleAngle) * updatedBike.saddleFrontToCenter;
      } else if (editedPropertyName === 'bottomBracketToHandlebarBack') {
        anchorX = updatedBike.bottomBracketX;
        cosineForkAngle = updatedBike.bottomBracketY;
      } else {
        anchorX = updatedBike.frontHubX;
        cosineForkAngle = updatedBike.hubY;
      }

      sineForkAngle = false;
      valueDelta = calculateStemStackDelta(updatedBike, true, anchorX, cosineForkAngle, enteredValue) - updatedBike.headsetTopStack - updatedBike.headsetSpacersStack - 0.5 * updatedBike.stemStack;

      if (isNaN(valueDelta) || -valueDelta > updatedBike.headsetSpacersStack) {
        valueDelta = -updatedBike.headsetSpacersStack;
        sineForkAngle = true;
      } else if (valueDelta > 50) {
        sineHeadTube = calculateStemStackDelta(updatedBike, false, anchorX, cosineForkAngle, enteredValue);
        anchorY = sineHeadTube - updatedBike.stemLength;
        if (anchorY < valueDelta && 0 <= sineHeadTube) {
          valueDelta = 0;
          sineForkAngle = true;
        }
      }

      updatedBike.headsetSpacersStack += valueDelta;
      horizontalDelta = valueDelta * Snap.cos(updatedBike.headTubeAngle);
      verticalDelta = valueDelta * Snap.sin(updatedBike.headTubeAngle);
      updatedBike.handlebarBackX -= horizontalDelta;
      updatedBike.hoodsRestTopX -= horizontalDelta;
      updatedBike.handlebarTopY += verticalDelta;
      updatedBike.hoodsRestTopY += verticalDelta;

      if (sineForkAngle) {
        deriveBikeGeometry(updatedBike);
        sineHeadTube = calculateStemStackDelta(updatedBike, false, anchorX, cosineForkAngle, enteredValue);
        if (sineHeadTube < 0 || isNaN(sineHeadTube)) {
          updatedBike.stemLength = 0;
        } else {
          updatedBike.stemLength = clampValueToEditableRange('stemLength', sineHeadTube);
        }
        updatedBike.handlebarBackX = undefined;
        updatedBike.handlebarTopY = undefined;
        updatedBike.hoodsRestTopX = undefined;
        updatedBike.hoodsRestTopY = undefined;
      }
    }

    deriveBikeGeometry(updatedBike);
    commitBikeState(updatedBike);
    renderBikeDrawing();

    rotationAngle = updatedBike[editedPropertyName];
    if (rotationAngle !== undefined) {
      rotationAngle = Math.round(1000 * rotationAngle) / 1000;
      editInput.val(rotationAngle);
    } else {
      editInput.val($('#' + editedPropertyName + '-svg').text());
    }

    editInput.attr({
      'old-value': editInput.val()
    });
    positionNumericEditOverlay(editedPropertyName);
  }
  function openNumericMeasurementEditor(event, paper, labelFontSize, measurementName, displayValue) {
    var editableDeltaMeasurements = {
      saddleTopDeltaX: 1,
      saddleTopDeltaY: 1,
      bottomBracketDeltaX: 1,
      bottomBracketDeltaY: 1,
      hoodsTopDeltaX: 1,
      hoodsTopDeltaY: 1,
      stemFrontDeltaX: 1,
      stemFrontDeltaY: 1
    };

    if (editableDeltaMeasurements[measurementName]) {
      var bikeBounds = document.getElementById('bike').getBoundingClientRect();
      var viewBox = paper.attr('viewBox');
      var scaledFontSize = bikeBounds.width / viewBox.width * labelFontSize;
      $('#editNumInput').val(displayValue);
      var editField = $('#editNumInput');
      var inputAttributes = getNumericEditAttributes(measurementName);
      inputAttributes['old-value'] = editField.val();
      editField.attr(inputAttributes);
      $('#editNumInputLayout').css({
        width: 4 * scaledFontSize,
        'font-size': scaledFontSize
      });
      $('#editNumInput').css({
        width: 4 * scaledFontSize,
        'font-size': scaledFontSize
      });
      positionNumericEditOverlay(measurementName);
      $('#editNum').show();
      $('#editNumInput').focus();
      event.stopPropagation();
    } else {
      $('#alertTitle').text('Measurement can\'t be edited');
      $('#alertText').text('There is no support for editing the "' + formatMeasurementLabel(measurementName) + '" measurement');
      $('#alertModal').modal('show');
    }
  }
  var measurementIndex,
  measurementGroups = [
    {
      name: 'XY',
      measurements: {
        saddleFrontToCenter: 1,
        saddleLength: 1,
        saddleAngle: 1,
        stemAngle: 1,
        stemLength: 1,
        handlebarDiameter: 1,
        crankLength: 1,
        offsetX: 1,
        offsetY: 1,
        bottomBracketX: 1,
        bottomBracketY: 1,
        backHubX: 1,
        frontHubX: 1,
        hubY: 1,
        seatTubeTopCenterX: 1,
        seatTubeTopCenterY: 1,
        headTubeTopCenterX: 1,
        headTubeTopCenterY: 1,
        headTubeBottomCenterX: 1,
        headTubeBottomCenterY: 1,
        handlebarBackX: 1,
        handlebarTopY: 1,
        saddleTopY: 1,
        saddleBackX: 1,
        hoodsRestTopX: 1,
        hoodsRestTopY: 1,
        headTubeLength: 1,
        headsetBottomStack: 1,
        forkRake: 1,
        headsetTopStack: 1,
        headsetSpacersStack: 1,
        stemStack: 1,
        seatTubeTopToTopTubeCenter: 1,
        headTubeTopToTopTubeCenter: 1,
        saddleStack: 1,
        seatpostSetback: 1
      }
    },
    {
      name: 'Fit',
      measurements: {
        saddleFrontToCenter: 1,
        saddleAngle: 1,
        stemAngle: 1,
        headsetSpacersStack: 1,
        stemLength: 1,
        crankLength: 1,
        handlebarAndHoodsReach: 1,
        stemToHoodsAngle: 1,
        stack: 1,
        reach: 1,
        topTubeHorizontal: 1,
        seatTubeAngle: 1,
        headTubeAngle: 1,
        saddleFrontToBottomBracket: 1,
        saddleFrontToHandlebarCenter: 1,
        saddleTopToHandlebarTop: 1,
        saddleTopToBottomBracket: 1,
        headsetTopStack: 1,
        stemStack: 2,
        topTubeEffective: 2,
        seatpostExtension: 2,
        saddleLength: 2,
        handlebarDiameter: 2,
        seatpostSetback: 2,
        saddleStack: 2,
        standoverHeight: 2,
        saddleTopToHoodsRest: 2,
        pedalAxleToTire: 2,
        saddleCenterToBottomBracket: 2,
        saddleTopToStemFront: 2,
        wheelRadius: 2
      }
    },
    {
      name: 'Quick',
      measurements: {
        saddleFrontToCenter: 1,
        crankLength: 1,
        handlebarAndHoodsReach: 1,
        stemToHoodsAngle: 1,
        saddleTopToBottomBracket: 1,
        saddleFrontToHandlebarBack: 1,
        bottomBracketToHandlebarBack: 1,
        frontHubToHandlebarBottom: 1,
        headsetSpacersStack: 2,
        stemLength: 2,
        handlebarDiameter: 2,
        bottomBracketDrop: 2
      }
    },
    {
      name: 'Comp',
      measurements: {
        saddleLength: 1,
        saddleAngle: 1,
        stemAngle: 1,
        headsetBottomStack: 1,
        forkRake: 1,
        forkLength: 1,
        headsetTopStack: 1,
        headsetSpacersStack: 1,
        stemStack: 1,
        stemLength: 1,
        handlebarDiameter: 1,
        saddleStack: 1,
        seatpostSetback: 1,
        crankLength: 1,
        handlebarAndHoodsReach: 1,
        stemToHoodsAngle: 1,
        wheelRadius: 1,
        steererColumnLength: 2,
        steeringLength: 2,
        saddleFrontToCenter: 2,
        forkLengthDiagonal: 2
      }
    },
    {
      name: 'Frame',
      measurements: {
        headsetBottomStack: 1,
        forkRake: 1,
        forkLength: 1,
        stack: 1,
        reach: 1,
        topTubeHorizontal: 1,
        seatTubeAngle: 1,
        headTubeAngle: 1,
        bottomBracketDrop: 1,
        wheelBase: 1,
        chainStayLength: 1,
        bottomBracketToFrontHub: 1,
        seatTubeCenterToTop: 1,
        topTubeCenterToCenter: 1,
        headTubeLength: 1,
        trail: 1,
        forkLengthDiagonal: 2,
        bottomBracketHeight: 2,
        topTubeEffective: 2,
        seatTubeTopToTopTubeCenter: 2,
        headTubeTopToTopTubeCenter: 2,
        chainStayLengthHorizontal: 2,
        bottomBracketToFrontHubHorizontal: 2,
        pedalAxleToTire: 2,
        pedalAxleToGround: 2,
        standoverHeight: 2,
        wheelRadius: 2
      }
    },
    {
      name: 'Delta',
      measurements: {
        saddleTopDeltaX: 1,
        saddleTopDeltaY: 1,
        bottomBracketDeltaX: 1,
        bottomBracketDeltaY: 1,
        hoodsTopDeltaX: 1,
        hoodsTopDeltaY: 1,
        stemFrontDeltaX: 1,
        stemFrontDeltaY: 1
      }
    },
    {
      name: 'Extra',
      measurements: {
        seatpostHeadCenterToSaddleFront: 1
      }
    }
  ];
  function isMeasurementEnabled(measurementKey) {
    for (var groupIndex = 0; groupIndex < measurementGroups.length; groupIndex++) if ($('#btnMeas' + measurementGroups[groupIndex].name).hasClass('btn-success')) {
      var measurementType = measurementGroups[groupIndex].measurements[measurementKey];
      if (
        1 == measurementType ||
        2 == measurementType &&
        $('#btnExtraMeasurements').hasClass('btn-success')
      ) return 1;
    }
  }

  var MEASUREMENT_ARROW_LENGTH = 20;
  var MEASUREMENT_ARROW_HALF_WIDTH = 5;

  function toPointPair(value) {
    if (typeof value === 'number') {
      return [
        value,
        value
      ];
    }
    return value;
  }

  function translatePoint(point, angleDegrees, distance) {
    return {
      x: point.x + distance * Snap.cos(angleDegrees),
      y: point.y + distance * Snap.sin(angleDegrees)
    };
  }

  function distanceBetweenPoints(pointA, pointB) {
    var deltaX = pointA.x - pointB.x;
    var deltaY = pointA.y - pointB.y;
    return Math.sqrt(deltaX * deltaX + deltaY * deltaY);
  }

  function createArrowPath(paper, startPoint, endPoint, measurementAngle, arrowHypotenuse, arrowHalfAngle) {
    var startOuter = translatePoint(startPoint, measurementAngle + arrowHalfAngle, arrowHypotenuse);
    var startInner = translatePoint(startPoint, measurementAngle - arrowHalfAngle, arrowHypotenuse);
    var endOuter = translatePoint(endPoint, measurementAngle + 180 + arrowHalfAngle, arrowHypotenuse);
    var endInner = translatePoint(endPoint, measurementAngle + 180 - arrowHalfAngle, arrowHypotenuse);
    return paper.path([
      'M', startPoint.x, startPoint.y,
      'L', startOuter.x, startOuter.y,
      'L', startInner.x, startInner.y,
      'L', startPoint.x, startPoint.y,
      'L', endPoint.x, endPoint.y,
      'L', endOuter.x, endOuter.y,
      'L', endInner.x, endInner.y,
      'L', endPoint.x, endPoint.y
    ].join(' ')).attr({
      fill: '#888',
      stroke: '#888',
      'stroke-width': 1
    });
  }

  function drawLinearMeasurement(name, paper, startX, startY, endX, endY, offsetAwayFromGeometry, offsetDistance, displayDecimal, labelPositionRatio) {
    if (!isMeasurementEnabled(name)) {
      return;
    }

    if (offsetAwayFromGeometry === undefined) {
      offsetAwayFromGeometry = true;
    }
    if (offsetDistance === undefined) {
      offsetDistance = 100;
    }
    if (displayDecimal === undefined) {
      displayDecimal = false;
    }
    if (labelPositionRatio === undefined) {
      labelPositionRatio = 0.5;
    }

    var startXPair = toPointPair(startX);
    var startYPair = toPointPair(startY);
    var startBasePoint = {
      x: startXPair[0],
      y: startYPair[0]
    };
    var startAnchorPoint = {
      x: startXPair[1],
      y: startYPair[1]
    };
    var endPoint = {
      x: endX,
      y: endY
    };

    var deltaX = endPoint.x - startBasePoint.x;
    var deltaY = endPoint.y - startBasePoint.y;
    var measurementLength = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    var measurementAngle = Snap.deg(Math.atan2(deltaY, deltaX));
    var offsetAngle = measurementAngle;
    if (offsetAwayFromGeometry) {
      offsetAngle += 90;
    } else {
      offsetAngle -= 90;
    }

    var arrowLength = MEASUREMENT_ARROW_LENGTH;
    if (measurementLength < 2.3 * arrowLength) {
      arrowLength = measurementLength / 2.3;
    }
    var arrowHypotenuse = Math.sqrt(arrowLength * arrowLength + MEASUREMENT_ARROW_HALF_WIDTH * MEASUREMENT_ARROW_HALF_WIDTH);
    var arrowHalfAngle = Snap.deg(Math.atan2(MEASUREMENT_ARROW_HALF_WIDTH, arrowLength));

    var offsetStartPoint = translatePoint(startBasePoint, offsetAngle, offsetDistance);
    var offsetEndPoint = translatePoint(endPoint, offsetAngle, offsetDistance);

    var elements = [];
    elements.push(createArrowPath(paper, offsetStartPoint, offsetEndPoint, measurementAngle, arrowHypotenuse, arrowHalfAngle));

    var labelValue;
    if (displayDecimal) {
      labelValue = Math.round(10 * measurementLength) / 10;
    } else {
      labelValue = Math.round(measurementLength);
    }
    var labelText = labelValue.toString();
    var labelX;
    var labelY;

    if (measurementLength < 70) {
      labelX = offsetStartPoint.x - 30 * Snap.cos(measurementAngle);
      labelY = offsetStartPoint.y - 30 * Snap.sin(measurementAngle);
      elements.push(paper.line(offsetStartPoint.x, offsetStartPoint.y, labelX, labelY).attr({
        stroke: '#888',
        'stroke-width': 1
      }));
    } else {
      labelX = offsetStartPoint.x + measurementLength * labelPositionRatio * Snap.cos(measurementAngle);
      labelY = offsetStartPoint.y + measurementLength * labelPositionRatio * Snap.sin(measurementAngle);
    }

    var label = paper.text(labelX, labelY, labelText).attr({
      'font-size': 30,
      fill: '#888',
      'text-anchor': 'middle',
      'dominant-baseline': 'middle',
      id: name + '-svg'
    }).click(function (event) {
      openNumericMeasurementEditor(event, paper, 30, name, labelText);
    });
    elements.push(label);

    if (0 < offsetDistance) {
      var extendedStartOuter = translatePoint(startBasePoint, offsetAngle, offsetDistance + 10);
      var extendedStartInner = translatePoint(startBasePoint, offsetAngle, offsetDistance - 10);
      var distanceToOuter = distanceBetweenPoints(startAnchorPoint, extendedStartOuter);
      var distanceToInner = distanceBetweenPoints(startAnchorPoint, extendedStartInner);
      var startExtensionTarget;
      if (distanceToInner < distanceToOuter) {
        startExtensionTarget = extendedStartOuter;
      } else {
        startExtensionTarget = extendedStartInner;
      }
      elements.push(paper.line(startAnchorPoint.x, startAnchorPoint.y, startExtensionTarget.x, startExtensionTarget.y).attr({
        stroke: '#888',
        'stroke-width': 1
      }));

      var extendedEndPoint = translatePoint(endPoint, offsetAngle, offsetDistance + 10);
      elements.push(paper.line(extendedEndPoint.x, extendedEndPoint.y, endPoint.x, endPoint.y).attr({
        stroke: '#888',
        'stroke-width': 1
      }));
    }

    paper.g.apply(paper, elements).attr({
      class: 'measline'
    }).mouseover(function () {
      $('#measInfo').text(getMeasurementHelpText(name));
      $('#measInfo').show();
    }).mouseout(function () {
      $('#measInfo').hide();
    });
  }

  function drawAngularMeasurement(name, paper, vertexX, vertexY, spokeX, spokeY, referenceX, referenceY) {
    if (!isMeasurementEnabled(name)) {
      return;
    }

    if (referenceX === undefined) {
      referenceX = vertexX - 100;
      referenceY = vertexY;
    }

    var elements = [];
    elements.push(paper.line(vertexX, vertexY, spokeX, spokeY).attr({
      stroke: '#888',
      'stroke-width': 1
    }));
    elements.push(paper.line(vertexX, vertexY, referenceX, referenceY).attr({
      stroke: '#888',
      'stroke-width': 1
    }));

    var measurementAngle = Snap.deg(Math.atan2(vertexY - spokeY, vertexX - spokeX));
    var referenceAngle = Snap.deg(Math.atan2(vertexY - referenceY, vertexX - referenceX));
    var deltaAngle = measurementAngle - referenceAngle;
    if (Math.abs(deltaAngle + 360) < Math.abs(deltaAngle)) {
      deltaAngle += 360;
    }

    var referenceRadius = Math.sqrt(
      (referenceX - vertexX) * (referenceX - vertexX) +
      (referenceY - vertexY) * (referenceY - vertexY)
    ) - 40;
    var arcStart = {
      x: vertexX - referenceRadius * Snap.cos(referenceAngle),
      y: vertexY - referenceRadius * Snap.sin(referenceAngle)
    };
    var arcEnd = {
      x: vertexX - referenceRadius * Snap.cos(measurementAngle),
      y: vertexY - referenceRadius * Snap.sin(measurementAngle)
    };

    var arcSweepFlag = '1';
    if (deltaAngle < 0) {
      arcSweepFlag = '0';
    }

    elements.push(paper.path(
      'M' + arcStart.x + ' ' + arcStart.y +
      'A' + referenceRadius + ' ' + referenceRadius +
      ' 0 0 ' + arcSweepFlag + ' ' + arcEnd.x + ' ' + arcEnd.y
    ).attr({
      fill: 'none',
      stroke: '#888',
      'stroke-width': 1
    }));

    var labelAngle = referenceAngle + deltaAngle / 2;
    var labelX = vertexX - Snap.cos(labelAngle) * referenceRadius;
    var labelY = vertexY - Snap.sin(labelAngle) * referenceRadius;
    var angleLabel = (Math.round(100 * deltaAngle) / 100).toString() + '°';
    elements.push(paper.text(labelX, labelY, angleLabel).attr({
      'font-size': 30,
      fill: '#888',
      'text-anchor': 'middle',
      'dominant-baseline': 'middle',
      id: name + '-svg'
    }).click(function (event) {
      openNumericMeasurementEditor(event, paper, 30, name, angleLabel.substring(0, angleLabel.length - 1));
    }));

    paper.g.apply(paper, elements).attr({
      class: 'measangle'
    }).mouseover(function () {
      $('#measInfo').text(getMeasurementHelpText(name));
      $('#measInfo').show();
    }).mouseout(function () {
      $('#measInfo').hide();
    });
  }

  function syncHashToState() {
    var encodedBike = encodeBikeHash(appState.bike);
    if (!$.isEmptyObject(appState.shadowBike)) {
      encodedBike += encodeBikeHash(appState.shadowBike);
    }
    if (window.location.hash !== encodedBike) {
      appState.suppressHashChange++;
      window.location.hash = encodedBike;
      appState.lastHashBike = encodedBike;
    }
  }
  function refreshBikeNameDisplay() {
    var currentName = appState.bike.name;
    if (currentName === undefined || currentName === '') {
      currentName = 'Unnamed';
      appState.bike.name = currentName;
    }
    $('#bikeName').text(currentName);
    $('#bikeName').show();
    $('#editBikeNameInput').hide();
  }
  function commitBikeState(newBikeState) {
    if (appState.undoHistory.length > 500) {
      appState.undoHistory.pop();
    }
    appState.undoHistory.push(Object.assign({}, appState.bike));
    appState.bike = newBikeState;
    $('#btnUndo').prop('disabled', false);
    refreshBikeNameDisplay();
    syncHashToState();
    renderBikeDrawing();
  }
  /**
   * Compute all geometry coordinates used when drawing the bike on the Snap canvas.
   *
   * @param {Object} bike The fully-derived bike geometry values.
   * @param {number} baselineY The drawing baseline that represents the ground plane.
   * @returns {Object} Coordinate helpers for drawing and measurement routines.
   */
  function buildBikeDrawingData(bike, baselineY) {
    const headTubeCosine = Snap.cos(bike.headTubeAngle);
    const headTubeSine = Snap.sin(bike.headTubeAngle);
    const seatTubeCosine = Snap.cos(bike.seatTubeAngle);
    const seatTubeSine = Snap.sin(bike.seatTubeAngle);
    const seatTubeTangent = Snap.tan(bike.seatTubeAngle);
    const saddleCosine = Snap.cos(bike.saddleAngle);
    const saddleSine = Snap.sin(bike.saddleAngle);
    const saddleTangent = Snap.tan(bike.saddleAngle);
    const saddleCenterToBack = bike.saddleLength - bike.saddleFrontToCenter;
    const steererTopLength = bike.headsetTopStack + bike.headsetSpacersStack + bike.stemStack;
    const stemAbsoluteAngle = 90 - bike.headTubeAngle - bike.stemAngle;

    const bottomBracketX = bike.bottomBracketX;
    const bottomBracketY = baselineY - bike.bottomBracketY;
    const rearWheelX = bike.backHubX;
    const frontWheelX = bike.frontHubX;
    const wheelCenterY = baselineY - bike.hubY;
    const seatTubeTopX = bike.seatTubeTopCenterX;
    const seatTubeTopY = baselineY - bike.seatTubeTopCenterY;
    const headTubeTopX = bike.headTubeTopCenterX;
    const headTubeTopY = baselineY - bike.headTubeTopCenterY;
    const headTubeBottomX = bike.headTubeBottomCenterX;
    const headTubeBottomY = baselineY - bike.headTubeBottomCenterY;

    const headsetTopX = headTubeTopX - bike.headsetTopStack * headTubeCosine;
    const headsetTopY = headTubeTopY - bike.headsetTopStack * headTubeSine;
    const spacerTopX = headsetTopX - bike.headsetSpacersStack * headTubeCosine;
    const spacerTopY = headsetTopY - bike.headsetSpacersStack * headTubeSine;
    const headsetBottomX = headTubeBottomX + bike.headsetBottomStack * headTubeCosine;
    const headsetBottomY = headTubeBottomY + bike.headsetBottomStack * headTubeSine;

    const topTubeBackX = seatTubeTopX + bike.seatTubeTopToTopTubeCenter * seatTubeCosine;
    const topTubeBackY = seatTubeTopY + bike.seatTubeTopToTopTubeCenter * seatTubeSine;
    const topTubeFrontX = headTubeTopX + bike.headTubeTopToTopTubeCenter * headTubeCosine;
    const topTubeFrontY = headTubeTopY + bike.headTubeTopToTopTubeCenter * headTubeSine;

    const stemBackX = headTubeTopX - headTubeCosine * (steererTopLength - 0.5 * bike.stemStack);
    const stemBackY = headTubeTopY - headTubeSine * (steererTopLength - 0.5 * bike.stemStack);
    const stemFrontX = stemBackX + Snap.cos(stemAbsoluteAngle) * bike.stemLength;
    const stemFrontY = stemBackY - Snap.sin(stemAbsoluteAngle) * bike.stemLength;
    const steererTopX = headTubeTopX - headTubeCosine * steererTopLength;
    const steererTopY = headTubeTopY - headTubeSine * steererTopLength;

    const saddleCenterY = baselineY - bike.saddleTopY;
    const saddleCenterX = bike.saddleBackX + saddleCosine * saddleCenterToBack;
    const saddleBackX = bike.saddleBackX;
    const saddleBackY = saddleCenterY - saddleSine * saddleCenterToBack;
    const saddleFrontX = saddleBackX + saddleCosine * bike.saddleLength;
    const saddleFrontY = saddleBackY + saddleSine * bike.saddleLength;

    return {
      bottomBracketX,
      bottomBracketY,
      rearWheelX,
      frontWheelX,
      wheelCenterY,
      seatTubeTopX,
      seatTubeTopY,
      headTubeTopX,
      headTubeTopY,
      headTubeBottomX,
      headTubeBottomY,
      headsetTopX,
      headsetTopY,
      spacerTopX,
      spacerTopY,
      headsetBottomX,
      headsetBottomY,
      seatTubeTangent,
      topTubeBackX,
      topTubeBackY,
      topTubeFrontX,
      topTubeFrontY,
      stemBackX,
      stemBackY,
      stemFrontX,
      stemFrontY,
      steererTopX,
      steererTopY,
      hoodsTopX: bike.hoodsRestTopX,
      hoodsTopY: baselineY - bike.hoodsRestTopY,
      saddleCosine,
      saddleSine,
      saddleTangent,
      saddleCenterX,
      saddleCenterY,
      saddleBackX,
      saddleBackY,
      saddleFrontX,
      saddleFrontY
    };
  }

  /**
   * Draw the bike, measurement overlays, and optional comparison bike in the SVG.
   */
  function renderBikeDrawing() {
    const bike = appState.bike;
    const svgPaper = Snap('#bike');
    const baselineY = bike.saddleTopY + 180;
    const measurementBaselineY = baselineY;

    svgPaper.clear();

    const drawing = buildBikeDrawingData(bike, baselineY);
    const handlebarRadius = bike.handlebarDiameter / 2;
    const handlebarTopY = drawing.stemFrontY - handlebarRadius;
    let measurementGuideColor = 'transparent';
    if ($('#btnMeasXY').hasClass('btn-success')) {
      measurementGuideColor = '#000';
    }
    const measurementNudge = 0.01;

    const {
      bottomBracketX,
      bottomBracketY,
      rearWheelX,
      frontWheelX,
      wheelCenterY,
      seatTubeTopX,
      seatTubeTopY,
      headTubeTopX,
      headTubeTopY,
      headTubeBottomX,
      headTubeBottomY,
      headsetTopX,
      headsetTopY,
      spacerTopX,
      spacerTopY,
      headsetBottomX,
      headsetBottomY,
      seatTubeTangent,
      topTubeBackX,
      topTubeBackY,
      topTubeFrontX,
      topTubeFrontY,
      stemBackX,
      stemBackY,
      stemFrontX,
      stemFrontY,
      steererTopX,
      steererTopY,
      hoodsTopX,
      hoodsTopY,
      saddleCosine,
      saddleSine,
      saddleTangent,
      saddleCenterX,
      saddleCenterY,
      saddleBackX,
      saddleBackY,
      saddleFrontX,
      saddleFrontY
    } = drawing;

    svgPaper.ellipse(rearWheelX, wheelCenterY, bike.wheelRadius - 13, bike.wheelRadius - 13).attr({
      stroke: '#cec',
      'stroke-width': 26,
      fill: 'none'
    });
    svgPaper.ellipse(rearWheelX, wheelCenterY, bike.wheelRadius, bike.wheelRadius).attr({
      stroke: '#0a0',
      'stroke-width': 2,
      fill: 'none'
    });
    svgPaper.ellipse(frontWheelX, wheelCenterY, bike.wheelRadius - 13, bike.wheelRadius - 13).attr({
      stroke: '#cec',
      'stroke-width': 26,
      fill: 'none'
    });
    svgPaper.ellipse(frontWheelX, wheelCenterY, bike.wheelRadius, bike.wheelRadius).attr({
      stroke: '#0a0',
      'stroke-width': 2,
      fill: 'none'
    });

    if (bike.offsetY > 0) {
      svgPaper.line(bike.backHubX - 150, baselineY - bike.offsetY, bike.frontHubX + 150, baselineY - bike.offsetY).attr({
        stroke: measurementGuideColor,
        'stroke-width': 1,
        'stroke-dasharray': '10, 10'
      });
    }

    if (bike.offsetX > 0) {
      svgPaper.line(bike.offsetX, baselineY - bike.hubY - 300, bike.offsetX, baselineY - bike.hubY + 300).attr({
        stroke: measurementGuideColor,
        'stroke-width': 1,
        'stroke-dasharray': '10, 10'
      });
    }

    svgPaper.line(topTubeBackX, topTubeBackY, topTubeFrontX, topTubeFrontY).attr({
      stroke: '#fbb',
      'stroke-width': 30
    });
    svgPaper.polygon(
      rearWheelX,
      wheelCenterY - 8,
      rearWheelX,
      wheelCenterY + 8,
      bottomBracketX,
      bottomBracketY + 15,
      bottomBracketX,
      bottomBracketY - 15
    ).attr({
      stroke: 'none',
      fill: '#fbb'
    });
    svgPaper.line(headTubeTopX, headTubeTopY, headTubeBottomX, headTubeBottomY).attr({
      stroke: '#fbb',
      'stroke-width': 30
    });
    svgPaper.line(headTubeBottomX, headTubeBottomY, headsetBottomX, headsetBottomY).attr({
      stroke: '#9f9',
      'stroke-width': 30
    });
    svgPaper.line(headTubeTopX, headTubeTopY, headsetTopX, headsetTopY).attr({
      stroke: '#9f9',
      'stroke-width': 30
    });
    svgPaper.line(headsetTopX, headsetTopY, spacerTopX, spacerTopY).attr({
      stroke: '#bbb',
      'stroke-width': 30
    });
    svgPaper.line(bottomBracketX, bottomBracketY, seatTubeTopX, seatTubeTopY).attr({
      stroke: '#fbb',
      'stroke-width': 30
    });

    svgPaper.line(topTubeBackX, topTubeBackY, topTubeFrontX, topTubeFrontY).attr({
      stroke: '#a00',
      'stroke-width': 2
    });
    svgPaper.line(rearWheelX, wheelCenterY, bottomBracketX, bottomBracketY).attr({
      stroke: '#a00',
      'stroke-width': 2
    });
    svgPaper.line(bottomBracketX, bottomBracketY, seatTubeTopX, seatTubeTopY).attr({
      stroke: '#a00',
      'stroke-width': 2
    });
    svgPaper.line(headTubeTopX, headTubeTopY, headTubeBottomX, headTubeBottomY).attr({
      stroke: '#a00',
      'stroke-width': 2
    });
    svgPaper.line(headTubeTopX, headTubeTopY, headsetTopX, headsetTopY).attr({
      stroke: '#888',
      'stroke-width': 2
    });
    svgPaper.line(headTubeBottomX, headTubeBottomY, headsetBottomX, headsetBottomY).attr({
      stroke: '#aaa',
      'stroke-width': 2
    });
    svgPaper.line(topTubeBackX, topTubeBackY, rearWheelX, wheelCenterY).attr({
      stroke: '#e66',
      'stroke-dasharray': '10, 10',
      'stroke-width': 2
    });

    const headTubeOffsetX = 30 * Snap.cos(bike.headTubeAngle);
    const headTubeOffsetY = 30 * Snap.sin(bike.headTubeAngle);
    svgPaper.line(headTubeBottomX - headTubeOffsetX, headTubeBottomY - headTubeOffsetY, bottomBracketX, bottomBracketY).attr({
      stroke: '#e66',
      'stroke-dasharray': '10, 10',
      'stroke-width': 2
    });

    const crankOffsetX = Snap.cos(60) * bike.crankLength;
    const crankOffsetY = Snap.sin(60) * bike.crankLength;
    svgPaper.path(
      'M' + (bottomBracketX - crankOffsetX) + ' ' + (bottomBracketY + crankOffsetY) +
      'A' + bike.crankLength + ' ' + bike.crankLength + ' 0 0 0 ' +
      (bottomBracketX + Snap.cos(30) * bike.crankLength) + ' ' + (bottomBracketY - Snap.sin(30) * bike.crankLength)
    ).attr({
      fill: 'none',
      'stroke-dasharray': '5, 5',
      stroke: '#00a',
      'stroke-width': 1
    });
    svgPaper.ellipse(bottomBracketX, bottomBracketY + bike.crankLength, 5, 5).attr({
      stroke: '#00a',
      'stroke-width': 2,
      fill: 'none'
    });

    const forkDirectionCosine = Snap.cos(90 - bike.headTubeAngle);
    const forkDirectionSine = Snap.sin(90 - bike.headTubeAngle);
    svgPaper.polygon(
      headsetBottomX - 15 * forkDirectionCosine,
      headsetBottomY + 15 * forkDirectionSine,
      headsetBottomX + 15 * forkDirectionCosine,
      headsetBottomY - 15 * forkDirectionSine,
      frontWheelX + 8 * forkDirectionCosine,
      wheelCenterY - 8 * forkDirectionSine,
      frontWheelX - 8 * forkDirectionCosine,
      wheelCenterY + 8 * forkDirectionSine
    ).attr({
      stroke: 'none',
      fill: '#bbf'
    });
    svgPaper.line(headsetBottomX, headsetBottomY, frontWheelX, wheelCenterY).attr({
      stroke: '#00a',
      'stroke-width': 2
    });

    svgPaper.ellipse(bottomBracketX, bottomBracketY, 20, 20).attr({
      stroke: '#a00',
      'stroke-width': 2,
      fill: '#fff',
      'fill-opacity': 1
    });
    svgPaper.ellipse(bottomBracketX, bottomBracketY, 2, 2).attr({
      stroke: '#a00',
      'stroke-width': 2,
      fill: 'none'
    });
    svgPaper.ellipse(rearWheelX, wheelCenterY, 10, 10).attr({
      stroke: '#a00',
      'stroke-width': 2,
      fill: '#fff',
      'fill-opacity': 1
    });
    svgPaper.ellipse(rearWheelX, wheelCenterY, 2, 2).attr({
      stroke: '#a00',
      'stroke-width': 2,
      fill: 'none'
    });
    svgPaper.ellipse(frontWheelX, wheelCenterY, 10, 10).attr({
      stroke: '#a00',
      'stroke-width': 2,
      fill: '#fff',
      'fill-opacity': 1
    });
    svgPaper.ellipse(frontWheelX, wheelCenterY, 2, 2).attr({
      stroke: '#a00',
      'stroke-width': 2,
      fill: 'none'
    });

    svgPaper.line(spacerTopX, spacerTopY, steererTopX, steererTopY).attr({
      stroke: '#bbf',
      'stroke-width': 30
    });

    let barClampWidth = 30;
    barClampWidth = Math.min(barClampWidth, bike.stemStack - 4);
    barClampWidth = Math.min(barClampWidth, bike.handlebarDiameter - 2);
    if (barClampWidth < 0) {
      barClampWidth = 1;
    }

    svgPaper.line(stemBackX, stemBackY, stemFrontX, stemFrontY).attr({
      stroke: '#bbf',
      'stroke-width': barClampWidth
    });
    svgPaper.line(headsetTopX, headsetTopY, steererTopX, steererTopY).attr({
      stroke: '#00a',
      'stroke-width': 2
    });
    svgPaper.ellipse(stemFrontX, stemFrontY, handlebarRadius, handlebarRadius).attr({
      stroke: '#00a',
      'stroke-width': 2,
      fill: '#fff',
      'fill-opacity': 1
    });
    svgPaper.line(stemBackX, stemBackY, stemFrontX, stemFrontY).attr({
      stroke: '#00a',
      'stroke-width': 2
    });

    const saddleProfileX = hoodsTopX - 65.3;
    const saddleProfileY = hoodsTopY + 3.1;
    svgPaper.path('m ' + saddleProfileX + ',' + saddleProfileY + defaultSaddleProfilePath).attr({
      stroke: 'none',
      fill: '#ddd'
    });
    svgPaper.line(stemFrontX, stemFrontY - handlebarRadius, hoodsTopX, hoodsTopY).attr({
      stroke: '#66e',
      'stroke-width': 2,
      'stroke-dasharray': '7, 7'
    });
    svgPaper.ellipse(hoodsTopX, hoodsTopY, 5, 5).attr({
      stroke: '#00a',
      'stroke-width': 2,
      fill: 'none'
    });

    svgPaper.polygon(
      saddleBackX,
      saddleBackY,
      saddleBackX - 20 * saddleSine,
      saddleBackY + 20 * saddleCosine,
      saddleFrontX - 5 * saddleSine,
      saddleFrontY + 5 * saddleCosine,
      saddleFrontX,
      saddleFrontY
    ).attr({
      stroke: 'none',
      fill: '#bbf'
    });
    svgPaper.line(saddleBackX, saddleBackY, saddleFrontX, saddleFrontY).attr({
      stroke: '#00a',
      'stroke-width': 2
    });
    svgPaper.ellipse(saddleCenterX, saddleCenterY, 5, 5).attr({
      stroke: '#00a',
      'stroke-width': 2,
      'fill-opacity': 0
    });

    const seatTubeSaddleIntersectionX = (bottomBracketX * seatTubeTangent - saddleBackX * saddleTangent - bottomBracketY + saddleBackY) /
      (seatTubeTangent - saddleTangent);
    const seatpostHeadY = bottomBracketY - (bottomBracketX - seatTubeSaddleIntersectionX) * seatTubeTangent +
      bike.saddleStack / Snap.sin(bike.seatTubeAngle - bike.saddleAngle);
    let seatpostHeadX = seatTubeTopX - (seatTubeTopY - seatpostHeadY) / seatTubeTangent;
    const saddleClampAngle = 90 - bike.seatTubeAngle + bike.saddleAngle;
    const saddleClampOffset = bike.seatpostSetback / Snap.cos(saddleClampAngle);
    seatpostHeadX -= saddleClampOffset * saddleCosine;
    let adjustedSeatpostHeadY = seatpostHeadY - saddleClampOffset * saddleSine;
    const seatpostExtensionAngle = 60 - (90 - bike.seatTubeAngle);
    const seatpostExtensionLength = bike.seatpostSetback / Snap.cos(60);
    const seatpostTopX = seatpostHeadX + seatpostExtensionLength * Snap.cos(seatpostExtensionAngle);
    const seatpostTopY = adjustedSeatpostHeadY + seatpostExtensionLength * Snap.sin(seatpostExtensionAngle);
    const saddleRearClampX = seatpostHeadX - 20 * saddleCosine;
    const saddleRearClampY = adjustedSeatpostHeadY - 20 * saddleSine;
    const saddleFrontClampX = seatpostHeadX + 20 * saddleCosine;
    const saddleFrontClampY = adjustedSeatpostHeadY + 20 * saddleSine;

    svgPaper.polygon(
      saddleRearClampX,
      saddleRearClampY,
      saddleFrontClampX,
      saddleFrontClampY,
      seatpostTopX + 13.6 * Snap.cos(90 - bike.seatTubeAngle),
      seatpostTopY - 13.6 * Snap.sin(90 - bike.seatTubeAngle),
      seatTubeTopX + 13.6 * Snap.cos(90 - bike.seatTubeAngle),
      seatTubeTopY - 13.6 * Snap.sin(90 - bike.seatTubeAngle),
      seatTubeTopX - 13.6 * Snap.cos(90 - bike.seatTubeAngle),
      seatTubeTopY + 13.6 * Snap.sin(90 - bike.seatTubeAngle),
      seatpostTopX - 13.6 * Snap.cos(90 - bike.seatTubeAngle),
      seatpostTopY + 13.6 * Snap.sin(90 - bike.seatTubeAngle)
    ).attr({
      stroke: 'none',
      fill: '#bbf'
    });
    svgPaper.line(saddleRearClampX, saddleRearClampY, saddleFrontClampX, saddleFrontClampY).attr({
      stroke: '#00a',
      'stroke-width': 2
    });
    svgPaper.line(
      saddleRearClampX,
      saddleRearClampY,
      saddleBackX + 30 * saddleCosine,
      saddleBackY + 30 * saddleSine
    ).attr({
      stroke: '#66e',
      'stroke-width': 2,
      'stroke-dasharray': '7, 7'
    });
    svgPaper.line(
      saddleFrontClampX,
      saddleFrontClampY,
      saddleFrontX - 30 * saddleCosine,
      saddleFrontY - 30 * saddleSine
    ).attr({
      stroke: '#66e',
      'stroke-width': 2,
      'stroke-dasharray': '7, 7'
    });
    svgPaper.line(seatTubeTopX, seatTubeTopY, seatpostTopX, seatpostTopY).attr({
      stroke: '#00a',
      'stroke-width': 2
    });
    svgPaper.line(seatpostTopX, seatpostTopY, seatpostHeadX, adjustedSeatpostHeadY).attr({
      stroke: '#00a',
      'stroke-width': 2
    });

    const measurementAnchorY = adjustedSeatpostHeadY;

    drawLinearMeasurement('saddleFrontToCenter', svgPaper, saddleCenterX, saddleCenterY, saddleFrontX, saddleFrontY, false, 60);
    drawLinearMeasurement('saddleLength', svgPaper, saddleBackX, saddleBackY, saddleFrontX, saddleFrontY, false, 90);
    drawAngularMeasurement(
      'saddleAngle',
      svgPaper,
      saddleBackX,
      saddleBackY,
      saddleBackX - 100 * Snap.cos(bike.saddleAngle),
      saddleBackY - 100 * Snap.sin(bike.saddleAngle)
    );

    const stemAbsoluteAngleDegrees = bike.headTubeAngle + bike.stemAngle;
    drawAngularMeasurement(
      'stemAngle',
      svgPaper,
      stemBackX,
      stemBackY,
      stemBackX - 180 * Snap.cos(stemAbsoluteAngleDegrees),
      stemBackY - 180 * Snap.sin(stemAbsoluteAngleDegrees),
      stemBackX - 180 * Snap.cos(bike.headTubeAngle),
      stemBackY - 180 * Snap.sin(bike.headTubeAngle)
    );

    drawLinearMeasurement('offsetX', svgPaper, bike.offsetX + measurementNudge, wheelCenterY - 250, 0, wheelCenterY - 250, false, 0);

    const offsetMeasurementX = rearWheelX + bike.wheelBase / 2 + 100;
    drawLinearMeasurement(
      'offsetY',
      svgPaper,
      offsetMeasurementX,
      measurementBaselineY - bike.offsetY,
      offsetMeasurementX,
      measurementBaselineY + measurementNudge,
      false,
      0
    );

    drawLinearMeasurement('bottomBracketX', svgPaper, bottomBracketX, bottomBracketY, 0, bottomBracketY, false, 0);
    drawLinearMeasurement('bottomBracketY', svgPaper, bottomBracketX, bottomBracketY, bottomBracketX, measurementBaselineY, false, 50);
    drawLinearMeasurement('backHubX', svgPaper, rearWheelX, wheelCenterY, 0, wheelCenterY, false, 0);
    drawLinearMeasurement('frontHubX', svgPaper, frontWheelX, wheelCenterY, 0, wheelCenterY, true, 30, false, 0.3);
    drawLinearMeasurement('hubY', svgPaper, rearWheelX, wheelCenterY, rearWheelX, measurementBaselineY, false, 0);

    drawLinearMeasurement('seatTubeTopCenterX', svgPaper, seatTubeTopX, seatTubeTopY, 0, seatTubeTopY, false, 0);
    drawLinearMeasurement('seatTubeTopCenterY', svgPaper, seatTubeTopX, seatTubeTopY, seatTubeTopX, measurementBaselineY, false, 0);
    drawLinearMeasurement('headTubeTopCenterX', svgPaper, headTubeTopX, headTubeTopY, 0, headTubeTopY, true, 30, false, 0.3);
    drawLinearMeasurement('headTubeTopCenterY', svgPaper, headTubeTopX, headTubeTopY, headTubeTopX, measurementBaselineY, false, 0);
    drawLinearMeasurement('headTubeBottomCenterX', svgPaper, headTubeBottomX, headTubeBottomY, 0, headTubeBottomY, false, 0, false, 0.3);
    drawLinearMeasurement('headTubeBottomCenterY', svgPaper, headTubeBottomX, headTubeBottomY, headTubeBottomX, measurementBaselineY, false, 0);

    drawLinearMeasurement('handlebarBackX', svgPaper, stemFrontX - handlebarRadius, stemFrontY, 0, stemFrontY, true, handlebarRadius + 15, false, 0.3);
    drawLinearMeasurement('handlebarTopY', svgPaper, stemFrontX, handlebarTopY, stemFrontX, measurementBaselineY, false, handlebarRadius + 15);
    drawLinearMeasurement('saddleTopY', svgPaper, saddleCenterX, saddleCenterY, saddleCenterX, measurementBaselineY, true, 0);
    drawLinearMeasurement('saddleBackX', svgPaper, saddleBackX, saddleBackY, 0, saddleBackY, true, 50);
    drawLinearMeasurement('hoodsRestTopX', svgPaper, hoodsTopX, hoodsTopY, 0, hoodsTopY, true, 50, false, 0.3);
    drawLinearMeasurement('hoodsRestTopY', svgPaper, hoodsTopX, hoodsTopY, hoodsTopX, measurementBaselineY, false, 50);

    drawLinearMeasurement(
      'headsetBottomStack',
      svgPaper,
      headTubeBottomX - measurementNudge * Snap.cos(bike.headTubeAngle),
      headTubeBottomY - measurementNudge * Snap.sin(bike.headTubeAngle),
      headsetBottomX,
      headsetBottomY,
      false,
      50
    );

    const forkRakeCosine = (bike.forkRake + measurementNudge) * Snap.cos(90 - bike.headTubeAngle);
    const forkRakeSine = (bike.forkRake + measurementNudge) * Snap.sin(90 - bike.headTubeAngle);
    drawLinearMeasurement(
      'forkRake',
      svgPaper,
      [frontWheelX - forkRakeCosine, headsetBottomX],
      [wheelCenterY + forkRakeSine, headsetBottomY],
      frontWheelX,
      wheelCenterY,
      true,
      50
    );
    drawLinearMeasurement(
      'forkLength',
      svgPaper,
      [headsetBottomX + forkRakeCosine, headsetBottomX],
      [headsetBottomY - forkRakeSine, headsetBottomY],
      frontWheelX,
      wheelCenterY,
      false,
      50
    );

    drawLinearMeasurement(
      'headsetTopStack',
      svgPaper,
      headTubeTopX,
      headTubeTopY,
      headsetTopX - measurementNudge * Snap.cos(bike.headTubeAngle),
      headsetTopY - measurementNudge * Snap.sin(bike.headTubeAngle),
      true,
      50
    );
    drawLinearMeasurement(
      'headsetSpacersStack',
      svgPaper,
      spacerTopX - measurementNudge * Snap.cos(bike.headTubeAngle),
      spacerTopY - measurementNudge * Snap.sin(bike.headTubeAngle),
      headsetTopX,
      headsetTopY,
      true,
      100
    );
    drawLinearMeasurement('stemStack', svgPaper, steererTopX, steererTopY, spacerTopX, spacerTopY, true, 50);
    drawLinearMeasurement('stemLength', svgPaper, stemBackX, stemBackY, stemFrontX, stemFrontY, false, 100);
    drawLinearMeasurement(
      'handlebarDiameter',
      svgPaper,
      stemFrontX + handlebarRadius,
      stemFrontY,
      stemFrontX - handlebarRadius,
      stemFrontY,
      true,
      50,
      true
    );

    drawLinearMeasurement('saddleStack', svgPaper, saddleRearClampX, saddleRearClampY, saddleRearClampX + Snap.sin(bike.saddleAngle) * (bike.saddleStack + measurementNudge), saddleRearClampY - Snap.cos(bike.saddleAngle) * (bike.saddleStack + measurementNudge), false, 80);
    drawLinearMeasurement(
      'seatpostSetback',
      svgPaper,
      [seatpostTopX - Snap.cos(90 - bike.seatTubeAngle) * (bike.seatpostSetback + measurementNudge), seatpostHeadX],
      [seatpostTopY + Snap.sin(90 - bike.seatTubeAngle) * (bike.seatpostSetback + measurementNudge), measurementAnchorY],
      seatpostTopX,
      seatpostTopY,
      true,
      25
    );
    drawLinearMeasurement('crankLength', svgPaper, bottomBracketX, bottomBracketY, bottomBracketX, bottomBracketY + bike.crankLength, true, 0, true);
    drawLinearMeasurement('handlebarAndHoodsReach', svgPaper, stemFrontX, stemFrontY - handlebarRadius, hoodsTopX, hoodsTopY, false, 100 - handlebarRadius);

    const stemToHoodsAngle = Snap.deg(Math.atan2(hoodsTopY - (stemFrontY - handlebarRadius), hoodsTopX - stemFrontX));
    drawAngularMeasurement(
      'stemToHoodsAngle',
      svgPaper,
      stemFrontX,
      stemFrontY - handlebarRadius,
      stemFrontX + 280 * Snap.cos(stemToHoodsAngle),
      stemFrontY - handlebarRadius + 280 * Snap.sin(stemToHoodsAngle),
      stemFrontX + 280,
      stemFrontY - handlebarRadius
    );

    drawLinearMeasurement('forkLengthDiagonal', svgPaper, headsetBottomX, headsetBottomY, frontWheelX, wheelCenterY, true, 80);
    drawLinearMeasurement('stack', svgPaper, [headTubeTopX, bottomBracketX], bottomBracketY, headTubeTopX, headTubeTopY, false, bike.reach - 100);
    drawLinearMeasurement('reach', svgPaper, headTubeTopX, [bottomBracketY, headTubeTopY], bottomBracketX, bottomBracketY, true, bike.bottomBracketDrop + 100);

    const topTubeDrop = bike.headTubeTopCenterY - bike.seatTubeTopCenterY;
    drawLinearMeasurement('topTubeHorizontal', svgPaper, seatTubeTopX - topTubeDrop / Snap.tan(bike.seatTubeAngle), headTubeTopY, headTubeTopX, headTubeTopY, false, 50);
    const topTubeVerticalDelta = seatTubeTopY - topTubeFrontY;
    drawLinearMeasurement('topTubeEffective', svgPaper, seatTubeTopX - topTubeVerticalDelta / Snap.tan(bike.seatTubeAngle), topTubeFrontY, topTubeFrontX, topTubeFrontY, true, 70);

    const seatTubeAngleOffset = (bike.bottomBracketY - bike.offsetY) / Snap.tan(bike.seatTubeAngle);
    drawAngularMeasurement('seatTubeAngle', svgPaper, bottomBracketX + seatTubeAngleOffset, measurementBaselineY - bike.offsetY, bottomBracketX, bottomBracketY);
    const headTubeAngleOffset = (bike.headTubeBottomCenterY - bike.offsetY) / Snap.tan(bike.headTubeAngle);
    drawAngularMeasurement('headTubeAngle', svgPaper, headTubeBottomX + headTubeAngleOffset, measurementBaselineY - bike.offsetY, headTubeBottomX, headTubeBottomY);

    drawLinearMeasurement('bottomBracketDrop', svgPaper, [bottomBracketX, rearWheelX], wheelCenterY, bottomBracketX, bottomBracketY + measurementNudge, false, 60);
    drawLinearMeasurement('bottomBracketHeight', svgPaper, bottomBracketX, bottomBracketY, bottomBracketX, measurementBaselineY - bike.offsetY, true, 60);
    drawLinearMeasurement('wheelBase', svgPaper, rearWheelX, wheelCenterY, frontWheelX, wheelCenterY, true, 100);
    drawLinearMeasurement('wheelRadius', svgPaper, rearWheelX, wheelCenterY, rearWheelX, wheelCenterY - bike.wheelRadius, true, 0);
    drawLinearMeasurement('chainStayLength', svgPaper, rearWheelX, wheelCenterY, bottomBracketX, bottomBracketY, true, 120);
    drawLinearMeasurement('chainStayLengthHorizontal', svgPaper, bottomBracketX, [wheelCenterY, bottomBracketY], rearWheelX, wheelCenterY, true, 50);
    drawLinearMeasurement('bottomBracketToFrontHub', svgPaper, bottomBracketX, bottomBracketY, frontWheelX, wheelCenterY, true, 120);
    drawLinearMeasurement('bottomBracketToFrontHubHorizontal', svgPaper, bottomBracketX, [wheelCenterY, bottomBracketY], frontWheelX, wheelCenterY, false, 50);
    drawLinearMeasurement('seatTubeCenterToTop', svgPaper, bottomBracketX, bottomBracketY, seatTubeTopX, seatTubeTopY, false, 100);
    drawLinearMeasurement('topTubeCenterToCenter', svgPaper, topTubeBackX, topTubeBackY, topTubeFrontX, topTubeFrontY, true, 100);
    drawLinearMeasurement(
      'seatTubeTopToTopTubeCenter',
      svgPaper,
      topTubeBackX,
      topTubeBackY,
      seatTubeTopX - measurementNudge * Snap.cos(bike.seatTubeAngle),
      seatTubeTopY - measurementNudge * Snap.sin(bike.seatTubeAngle),
      false,
      50
    );
    drawLinearMeasurement(
      'headTubeTopToTopTubeCenter',
      svgPaper,
      topTubeFrontX,
      topTubeFrontY,
      headTubeTopX - measurementNudge * Snap.cos(bike.headTubeAngle),
      headTubeTopY - measurementNudge * Snap.sin(bike.headTubeAngle),
      false,
      100
    );
    drawLinearMeasurement('headTubeLength', svgPaper, headTubeBottomX, headTubeBottomY, headTubeTopX, headTubeTopY, true, 100);
    drawLinearMeasurement('saddleTopToBottomBracket', svgPaper, bottomBracketX, bottomBracketY, saddleCenterX, saddleCenterY, false, 150);
    drawLinearMeasurement(
      'seatpostExtension',
      svgPaper,
      [seatpostHeadX + bike.seatpostSetback * Snap.cos(90 - bike.seatTubeAngle), seatpostHeadX],
      [measurementAnchorY - bike.seatpostSetback * Snap.sin(90 - bike.seatTubeAngle), measurementAnchorY],
      seatTubeTopX,
      seatTubeTopY,
      true,
      100
    );
    drawLinearMeasurement('saddleFrontToBottomBracket', svgPaper, bottomBracketX, [saddleFrontY, bottomBracketY], saddleFrontX, saddleFrontY, false, bottomBracketY - saddleFrontY - 290);
    drawLinearMeasurement('saddleFrontToHandlebarCenter', svgPaper, stemFrontX, [saddleFrontY, stemFrontY + handlebarRadius], saddleFrontX, saddleFrontY, true, 50);
    drawLinearMeasurement('saddleTopToHandlebarTop', svgPaper, [stemFrontX, saddleCenterX], saddleCenterY, stemFrontX, stemFrontY - handlebarRadius, true, stemFrontX - saddleFrontX - 30);
    drawLinearMeasurement('saddleTopToStemFront', svgPaper, saddleCenterX, saddleCenterY, stemFrontX, stemFrontY, false, 165);

    const standoverVerticalOffset = (saddleFrontX + 100 - topTubeFrontX) / (topTubeFrontX - topTubeBackX) * (topTubeBackY - topTubeFrontY);
    drawLinearMeasurement('standoverHeight', svgPaper, saddleFrontX + 100, topTubeFrontY - standoverVerticalOffset, saddleFrontX + 100, measurementBaselineY, false, 0);

    const frontHubToBarAngle = Snap.deg(Math.atan2(wheelCenterY - stemFrontY, frontWheelX - stemFrontX));
    const frontHubHandlebarCosine = handlebarRadius * Snap.cos(frontHubToBarAngle);
    const frontHubHandlebarSine = handlebarRadius * Snap.sin(frontHubToBarAngle);
    drawLinearMeasurement('frontHubToHandlebarBottom', svgPaper, stemFrontX + frontHubHandlebarCosine, stemFrontY + frontHubHandlebarSine, frontWheelX, wheelCenterY, false, 0);

    const saddleToBarAngle = Snap.deg(Math.atan2(stemFrontY - saddleFrontY, stemFrontX - saddleFrontX));
    const saddleToBarCosine = handlebarRadius * Snap.cos(saddleToBarAngle);
    const saddleToBarSine = handlebarRadius * Snap.sin(saddleToBarAngle);
    drawLinearMeasurement('saddleFrontToHandlebarBack', svgPaper, saddleFrontX, saddleFrontY, stemFrontX - saddleToBarCosine, stemFrontY - saddleToBarSine, false, 0);

    const bottomBracketToBarAngle = Snap.deg(Math.atan2(bottomBracketY - stemFrontY, bottomBracketX - stemFrontX));
    const bottomBracketToBarCosine = handlebarRadius * Snap.cos(bottomBracketToBarAngle);
    const bottomBracketToBarSine = handlebarRadius * Snap.sin(bottomBracketToBarAngle);
    drawLinearMeasurement('bottomBracketToHandlebarBack', svgPaper, bottomBracketX, bottomBracketY, stemFrontX + bottomBracketToBarCosine, stemFrontY + bottomBracketToBarSine, false, 0);

    const trailHorizontalOffset = (bike.headTubeBottomCenterY - bike.offsetY) / Snap.tan(bike.headTubeAngle);
    drawLinearMeasurement('trail', svgPaper, headTubeBottomX + trailHorizontalOffset, [wheelCenterY, measurementBaselineY - bike.offsetY], frontWheelX, wheelCenterY, false, bike.hubY - bike.offsetY - 100);

    drawLinearMeasurement('steererColumnLength', svgPaper, headsetBottomX, headsetBottomY, steererTopX, steererTopY, false, 150);

    const steeringLengthCosine = bike.forkRake * Snap.cos(90 - bike.headTubeAngle);
    const steeringLengthSine = bike.forkRake * Snap.sin(90 - bike.headTubeAngle);
    drawLinearMeasurement('steeringLength', svgPaper, [frontWheelX - steeringLengthCosine, frontWheelX], [wheelCenterY + steeringLengthSine, wheelCenterY], steererTopX, steererTopY, false, 200);

    drawLinearMeasurement('pedalAxleToGround', svgPaper, bottomBracketX, bottomBracketY + bike.crankLength, bottomBracketX, measurementBaselineY - bike.offsetY, true, 30);

    const pedalToTireAngle = Snap.deg(Math.atan2(bottomBracketY - wheelCenterY, frontWheelX - bottomBracketX));
    drawLinearMeasurement('pedalAxleToTire', svgPaper, bottomBracketX + bike.crankLength * Snap.cos(pedalToTireAngle), bottomBracketY - bike.crankLength * Snap.sin(pedalToTireAngle), frontWheelX - bike.wheelRadius * Snap.cos(pedalToTireAngle), wheelCenterY + bike.wheelRadius * Snap.sin(pedalToTireAngle), false, 0);

    drawLinearMeasurement(
      'seatpostHeadCenterToSaddleFront',
      svgPaper,
      [saddleFrontX - Snap.sin(bike.saddleAngle) * bike.saddleStack, saddleFrontX],
      [saddleFrontY + Snap.cos(bike.saddleAngle) * bike.saddleStack, saddleFrontY],
      seatpostHeadX,
      measurementAnchorY,
      true,
      bike.saddleStack + 30
    );

    drawLinearMeasurement('saddleCenterToBottomBracket', svgPaper, saddleCenterX, [bottomBracketY, saddleCenterY], bottomBracketX, bottomBracketY, false, bike.bottomBracketDrop + 100);
    drawLinearMeasurement('saddleTopToHoodsRest', svgPaper, [hoodsTopX, saddleCenterX], saddleCenterY, hoodsTopX, hoodsTopY, true, hoodsTopX - saddleFrontX - 90);

    if ($('#btnShadowBike').hasClass('btn-success')) {
      const shadowBike = appState.shadowBike;
      const shadowDrawing = buildBikeDrawingData(shadowBike, baselineY);
      const anchorChoice = $('#btnShadowAnchor').attr('data-ddValue');
      let shadowOffset = { x: 0, y: 0 };

      switch (anchorChoice) {
        case 'bottomBracket':
          shadowOffset = {
            x: bottomBracketX - shadowDrawing.bottomBracketX,
            y: bottomBracketY - shadowDrawing.bottomBracketY
          };
          break;
        case 'saddleTop':
          shadowOffset = {
            x: saddleCenterX - shadowDrawing.saddleCenterX,
            y: saddleCenterY - shadowDrawing.saddleCenterY
          };
          break;
        case 'hoodsTop':
          shadowOffset = {
            x: hoodsTopX - shadowDrawing.hoodsTopX,
            y: hoodsTopY - shadowDrawing.hoodsTopY
          };
          break;
        case 'stemFront':
          shadowOffset = {
            x: stemFrontX - shadowDrawing.stemFrontX,
            y: stemFrontY - shadowDrawing.stemFrontY
          };
          break;
        case 'ground':
          shadowOffset = {
            x: bottomBracketX - shadowDrawing.bottomBracketX,
            y: bike.hubY + bike.offsetY - shadowBike.hubY - shadowBike.offsetY
          };
          break;
        case 'frontHub':
          shadowOffset = {
            x: bike.frontHubX - shadowBike.frontHubX,
            y: wheelCenterY - shadowDrawing.wheelCenterY
          };
          break;
        case 'backHub':
          shadowOffset = {
            x: bike.backHubX - shadowBike.backHubX,
            y: wheelCenterY - shadowDrawing.wheelCenterY
          };
          break;
      }

      const comparisonStroke = 'rgba(0,0,0,0.5)';
      const comparisonPrimaryAttributes = {
        stroke: comparisonStroke,
        'stroke-width': 4,
        'stroke-dasharray': '4 4'
      };
      const comparisonLineAttributes = {
        stroke: comparisonStroke,
        'stroke-width': 2,
        'stroke-dasharray': '3 3'
      };
      const comparisonOutlineAttributes = {
        stroke: comparisonStroke,
        'stroke-width': 2,
        fill: 'none'
      };

      const offsetX = shadowOffset.x;
      const offsetY = shadowOffset.y;

      svgPaper.line(
        shadowDrawing.topTubeBackX + offsetX,
        shadowDrawing.topTubeBackY + offsetY,
        shadowDrawing.topTubeFrontX + offsetX,
        shadowDrawing.topTubeFrontY + offsetY
      ).attr(comparisonPrimaryAttributes);
      svgPaper.line(
        shadowDrawing.rearWheelX + offsetX,
        shadowDrawing.wheelCenterY + offsetY,
        shadowDrawing.bottomBracketX + offsetX,
        shadowDrawing.bottomBracketY + offsetY
      ).attr(comparisonPrimaryAttributes);
      svgPaper.line(
        shadowDrawing.headTubeTopX + offsetX,
        shadowDrawing.headTubeTopY + offsetY,
        shadowDrawing.headTubeBottomX + offsetX,
        shadowDrawing.headTubeBottomY + offsetY
      ).attr(comparisonPrimaryAttributes);
      svgPaper.line(
        shadowDrawing.bottomBracketX + offsetX,
        shadowDrawing.bottomBracketY + offsetY,
        shadowDrawing.seatTubeTopX + offsetX,
        shadowDrawing.seatTubeTopY + offsetY
      ).attr(comparisonPrimaryAttributes);
      svgPaper.line(
        shadowDrawing.headsetBottomX + offsetX,
        shadowDrawing.headsetBottomY + offsetY,
        shadowDrawing.frontWheelX + offsetX,
        shadowDrawing.wheelCenterY + offsetY
      ).attr(comparisonPrimaryAttributes);

      svgPaper.ellipse(shadowDrawing.bottomBracketX + offsetX, shadowDrawing.bottomBracketY + offsetY, 20, 20).attr(comparisonPrimaryAttributes).attr('fill', 'none');
      svgPaper.ellipse(shadowDrawing.bottomBracketX + offsetX, shadowDrawing.bottomBracketY + offsetY, 2, 2).attr(comparisonOutlineAttributes);
      svgPaper.ellipse(shadowDrawing.rearWheelX + offsetX, shadowDrawing.wheelCenterY + offsetY, 2, 2).attr(comparisonOutlineAttributes);
      svgPaper.ellipse(shadowDrawing.frontWheelX + offsetX, shadowDrawing.wheelCenterY + offsetY, 2, 2).attr(comparisonOutlineAttributes);
      svgPaper.ellipse(shadowDrawing.rearWheelX + offsetX, shadowDrawing.wheelCenterY + offsetY, shadowBike.wheelRadius, shadowBike.wheelRadius).attr(comparisonPrimaryAttributes).attr('fill', 'none');
      svgPaper.ellipse(shadowDrawing.frontWheelX + offsetX, shadowDrawing.wheelCenterY + offsetY, shadowBike.wheelRadius, shadowBike.wheelRadius).attr(comparisonPrimaryAttributes).attr('fill', 'none');

      const shadowCrankCosine = Snap.cos(60) * shadowBike.crankLength;
      const shadowCrankSine = Snap.sin(60) * shadowBike.crankLength;
      svgPaper.path(
        'M' + (shadowDrawing.bottomBracketX + offsetX - shadowCrankCosine) + ' ' + (shadowDrawing.bottomBracketY + offsetY + shadowCrankSine) +
        'A' + shadowBike.crankLength + ' ' + shadowBike.crankLength + ' 0 0 0 ' +
        (shadowDrawing.bottomBracketX + offsetX + Snap.cos(30) * shadowBike.crankLength) + ' ' + (shadowDrawing.bottomBracketY + offsetY - Snap.sin(30) * shadowBike.crankLength)
      ).attr(comparisonLineAttributes).attr('fill', 'none');

      svgPaper.line(
        shadowDrawing.stemBackX + offsetX,
        shadowDrawing.stemBackY + offsetY,
        shadowDrawing.stemFrontX + offsetX,
        shadowDrawing.stemFrontY + offsetY
      ).attr(comparisonPrimaryAttributes);
      svgPaper.ellipse(
        shadowDrawing.stemFrontX + offsetX,
        shadowDrawing.stemFrontY + offsetY,
        shadowBike.handlebarDiameter / 2,
        shadowBike.handlebarDiameter / 2
      ).attr(comparisonPrimaryAttributes).attr({ fill: 'none' });

      const shadowSaddleProfileX = shadowDrawing.hoodsTopX + offsetX - 65.3;
      const shadowSaddleProfileY = shadowDrawing.hoodsTopY + offsetY + 3.1;
      svgPaper.path('m ' + shadowSaddleProfileX + ',' + shadowSaddleProfileY + defaultSaddleProfilePath).attr(comparisonLineAttributes).attr({ fill: 'none' });

      svgPaper.line(
        shadowDrawing.stemFrontX + offsetX,
        shadowDrawing.stemFrontY + offsetY - shadowBike.handlebarDiameter / 2,
        shadowDrawing.hoodsTopX + offsetX,
        shadowDrawing.hoodsTopY + offsetY
      ).attr(comparisonLineAttributes);
      svgPaper.ellipse(shadowDrawing.hoodsTopX + offsetX, shadowDrawing.hoodsTopY + offsetY, 5, 5).attr(comparisonOutlineAttributes);
      svgPaper.line(
        shadowDrawing.saddleBackX + offsetX,
        shadowDrawing.saddleBackY + offsetY,
        shadowDrawing.saddleFrontX + offsetX,
        shadowDrawing.saddleFrontY + offsetY
      ).attr(comparisonPrimaryAttributes);
      svgPaper.ellipse(shadowDrawing.saddleCenterX + offsetX, shadowDrawing.saddleCenterY + offsetY, 5, 5).attr(comparisonOutlineAttributes);

      const deltaX = shadowOffset.x;
      const deltaY = shadowOffset.y;

      drawLinearMeasurement('bottomBracketDeltaX', svgPaper, bottomBracketX, [shadowDrawing.bottomBracketY + deltaY, bottomBracketY], shadowDrawing.bottomBracketX + deltaX + measurementNudge, shadowDrawing.bottomBracketY + deltaY, bottomBracketX < shadowDrawing.bottomBracketX + deltaX + measurementNudge, 100);
      drawLinearMeasurement('bottomBracketDeltaY', svgPaper, [shadowDrawing.bottomBracketX + deltaX, bottomBracketX], bottomBracketY, shadowDrawing.bottomBracketX + deltaX, shadowDrawing.bottomBracketY + deltaY + measurementNudge, bottomBracketY > shadowDrawing.bottomBracketY + deltaY + measurementNudge, 100);
      drawLinearMeasurement('saddleTopDeltaX', svgPaper, saddleCenterX, [shadowDrawing.saddleCenterY + deltaY, saddleCenterY], shadowDrawing.saddleCenterX + deltaX + measurementNudge, shadowDrawing.saddleCenterY + deltaY, saddleCenterX > shadowDrawing.saddleCenterX + deltaX + measurementNudge, 50);
      drawLinearMeasurement('saddleTopDeltaY', svgPaper, [shadowDrawing.saddleCenterX + deltaX, saddleCenterX], saddleCenterY, shadowDrawing.saddleCenterX + deltaX, shadowDrawing.saddleCenterY + deltaY + measurementNudge, saddleCenterY < shadowDrawing.saddleCenterY + deltaY + measurementNudge, 250);
      drawLinearMeasurement('stemFrontDeltaX', svgPaper, stemFrontX, [shadowDrawing.stemFrontY + deltaY, stemFrontY], shadowDrawing.stemFrontX + deltaX + measurementNudge, shadowDrawing.stemFrontY + deltaY, stemFrontX > shadowDrawing.stemFrontX + deltaX + measurementNudge, 100);
      drawLinearMeasurement('stemFrontDeltaY', svgPaper, [shadowDrawing.stemFrontX + deltaX, stemFrontX], stemFrontY, shadowDrawing.stemFrontX + deltaX, shadowDrawing.stemFrontY + deltaY + measurementNudge, stemFrontY < shadowDrawing.stemFrontY + deltaY + measurementNudge, 200);
      drawLinearMeasurement('hoodsTopDeltaX', svgPaper, hoodsTopX, [shadowDrawing.hoodsTopY + deltaY, hoodsTopY], shadowDrawing.hoodsTopX + deltaX + measurementNudge, shadowDrawing.hoodsTopY + deltaY, hoodsTopX > shadowDrawing.hoodsTopX + deltaX + measurementNudge, 100);
      drawLinearMeasurement('hoodsTopDeltaY', svgPaper, [shadowDrawing.hoodsTopX + deltaX, hoodsTopX], hoodsTopY, shadowDrawing.hoodsTopX + deltaX, shadowDrawing.hoodsTopY + deltaY + measurementNudge, hoodsTopY > shadowDrawing.hoodsTopY + deltaY + measurementNudge, 100);
    }

    svgPaper.line(0, 0, 0, baselineY).attr({
      stroke: measurementGuideColor,
      'stroke-width': 1
    });
    const drawingBox = svgPaper.getBBox();
    svgPaper.line(0, baselineY, drawingBox.w, baselineY).attr({
      stroke: measurementGuideColor,
      'stroke-width': 1
    });
    svgPaper.attr({
      viewBox: drawingBox.x - 10 + ' ' + (drawingBox.y - 10) + ' ' + (drawingBox.w + 20) + ' ' + (drawingBox.h + 20)
    });
  }
  function updateMeasurementButtonStates(button) {
    if (button) {
      if (button.hasClass('btn-danger')) {
        button.removeClass('btn-danger');
        button.addClass('btn-success');
      } else {
        button.removeClass('btn-success');
        button.addClass('btn-danger');
      }
    }
    var anyPrimaryGroupActive = $('#btnMeasFrame').hasClass('btn-success') ||
    $('#btnMeasComp').hasClass('btn-success') ||
    $('#btnMeasFit').hasClass('btn-success') ||
    $('#btnMeasQuick').hasClass('btn-success');
    $('#btnExtraMeasurements').prop('disabled', !anyPrimaryGroupActive);
    var hasShadowBike = $('#btnShadowBike').hasClass('btn-success');
    $('#btnMeasDelta').prop('disabled', !hasShadowBike);
    $('#btnShadowAnchor').prop('disabled', !hasShadowBike);
    renderBikeDrawing();
  }
  function stringifySortedObject(object) {
    object = function (source) {
      var propertyName,
      propertyNames = [];
      for (propertyName in source) Object.prototype.hasOwnProperty.call(source, propertyName) &&
      propertyNames.push(propertyName);
      propertyNames.sort();
      for (var sorted = {}, index = 0; index < propertyNames.length; index++) sorted[propertyNames[index]] = source[propertyNames[index]];
      return sorted;
    }(object);
    return JSON.stringify(object, null, '   ');
  }
  function encodeBikeHash(bike) {
    var propertyKey,
    encodedValues = {},
    hash = (
      encodedValues.a = bike.offsetX,
      encodedValues.b = bike.offsetY,
      encodedValues.c = bike.bottomBracketX,
      encodedValues.d = bike.bottomBracketY,
      encodedValues.e = bike.seatTubeTopCenterX,
      encodedValues.f = bike.seatTubeTopCenterY,
      encodedValues.g = bike.saddleTopY,
      encodedValues.h = bike.saddleBackX,
      encodedValues.i = bike.hubY,
      encodedValues.j = bike.backHubX,
      encodedValues.k = bike.frontHubX,
      encodedValues.l = bike.headTubeTopCenterY,
      encodedValues.m = bike.headTubeTopCenterX,
      encodedValues.n = bike.headTubeBottomCenterY,
      encodedValues.o = bike.headTubeBottomCenterX,
      encodedValues.p = bike.handlebarTopY,
      encodedValues.q = bike.handlebarBackX,
      encodedValues.r = bike.hoodsRestTopX,
      encodedValues.s = bike.hoodsRestTopY,
      encodedValues.t = bike.handlebarDiameter,
      encodedValues.u = bike.stemStack,
      encodedValues.v = bike.stemAngle,
      encodedValues.w = bike.headsetBottomStack,
      encodedValues.x = bike.headsetTopStack,
      encodedValues.y = bike.saddleLength,
      encodedValues.z = bike.saddleStack,
      encodedValues.A = bike.saddleAngle,
      encodedValues.B = bike.saddleFrontToCenter,
      encodedValues.C = bike.seatpostSetback,
      encodedValues.D = bike.forkLength,
      encodedValues.E = bike.forkRake,
      encodedValues.F = bike.crankLength,
      encodedValues.G = bike.seatTubeTopToTopTubeCenter,
      encodedValues.H = bike.headTubeTopToTopTubeCenter,
      ''
    ),
    encodedName = encodeURIComponent(bike.name).replace(/%20/g, '+');
    for (propertyKey in hash += encodedName.length.toString() + encodedName, encodedValues) {
      var propertyValue = encodedValues[propertyKey];
      hash += propertyKey + (propertyValue = Math.round(100000 * propertyValue) / 100000).toString();
    }
    return hash + 'Z';
  }
  function decodeBikeHash(hashString) {
    var bikeValues = {};
    var index = 0;
    if ('#' === hashString.charAt(0)) {
      index = 1;
    }
    var nameLength = parseInt(hashString.substring(index));
    var bikeName = (
      index += nameLength.toString().length,
      decodeURIComponent(hashString.substring(index, index + nameLength).replace(/\+/g, '%20'))
    );
    for (index += nameLength; index < hashString.length; ) {
      var propertyKey = hashString.charAt(index);
      if ('Z' == propertyKey) {
        index++;
        break;
      }
      index++;
      var nextKeyMatch = hashString.substring(index).match('[a-z,A-Z]');
      var valueLength;
      if (nextKeyMatch === null) {
        valueLength = hashString.length - index;
      } else {
        valueLength = nextKeyMatch.index;
      }
      var parsedValue = parseFloat(hashString.substring(index, index + valueLength));
      if (isNaN(parsedValue)) break;
      index += valueLength,
      bikeValues[propertyKey] = parsedValue;
    }
    if ($.isEmptyObject(bikeValues)) {
      return {
        bike: {},
        i: hashString.length
      };
    }

    var parsedBike = {};
    parsedBike.name = bikeName;
    parsedBike.offsetX = bikeValues.a;
    parsedBike.offsetY = bikeValues.b;
    parsedBike.bottomBracketX = bikeValues.c;
    parsedBike.bottomBracketY = bikeValues.d;
    parsedBike.seatTubeTopCenterX = bikeValues.e;
    parsedBike.seatTubeTopCenterY = bikeValues.f;
    parsedBike.saddleTopY = bikeValues.g;
    parsedBike.saddleBackX = bikeValues.h;
    parsedBike.hubY = bikeValues.i;
    parsedBike.backHubX = bikeValues.j;
    parsedBike.frontHubX = bikeValues.k;
    parsedBike.headTubeTopCenterY = bikeValues.l;
    parsedBike.headTubeTopCenterX = bikeValues.m;
    parsedBike.headTubeBottomCenterY = bikeValues.n;
    parsedBike.headTubeBottomCenterX = bikeValues.o;
    parsedBike.handlebarTopY = bikeValues.p;
    parsedBike.handlebarBackX = bikeValues.q;
    parsedBike.hoodsRestTopX = bikeValues.r;
    parsedBike.hoodsRestTopY = bikeValues.s;
    parsedBike.handlebarDiameter = bikeValues.t;
    parsedBike.stemStack = bikeValues.u;
    parsedBike.stemAngle = bikeValues.v;
    parsedBike.headsetBottomStack = bikeValues.w;
    parsedBike.headsetTopStack = bikeValues.x;
    parsedBike.saddleLength = bikeValues.y;
    parsedBike.saddleStack = bikeValues.z;
    parsedBike.saddleAngle = bikeValues.A;
    parsedBike.saddleFrontToCenter = bikeValues.B;
    parsedBike.seatpostSetback = bikeValues.C;
    parsedBike.forkLength = bikeValues.D;
    parsedBike.forkRake = bikeValues.E;
    parsedBike.crankLength = bikeValues.F;
    parsedBike.seatTubeTopToTopTubeCenter = bikeValues.G;
    parsedBike.headTubeTopToTopTubeCenter = bikeValues.H;

    return {
      bike: parsedBike,
      i: index
    };
  }
  function parseHashToBikePair(hashString) {
    var primaryBike = decodeBikeHash(hashString);
    var secondaryBike = {};
    if (primaryBike.i < hashString.length) {
      secondaryBike = decodeBikeHash(hashString.substring(primaryBike.i)).bike;
    }
    return [primaryBike.bike, secondaryBike];
  }
  function scrollMenuToElement(elementId) {
    var menuHeight = $('#right-column-menu').outerHeight(),
    targetOffset = $('#' + elementId).offset().top,
    currentScroll = $('#right-column-content').scrollTop();
    $('#right-column-content').animate({
      scrollTop: currentScroll + targetOffset - menuHeight
    });
  }

  function updateSvgDimensions() {
    var availableHeight = window.innerHeight - $('#buttonContainer').outerHeight() - $('#drawingHeader').outerHeight() - $('#drawingFooter').outerHeight();
    if (availableHeight < window.innerHeight / 2) {
      availableHeight = window.innerHeight / 2;
    }
    $('#svgContainer').css('max-height', availableHeight);
    $('#bike').css('max-height', availableHeight - 2);
  }

  function importBikeFromTextArea(index) {
    var importText = $('#importUrlTextArea').val();
    var parsedImport = parseHashToBikePair(importText = importText.substring(importText.indexOf('#')));
    if (parsedImport[index].name !== undefined) {
      $('#importUrlModal').modal('hide');
      setTimeout(function () {
        deriveBikeGeometry(parsedImport[index]);
        commitBikeState(parsedImport[index]);
      }, 0);
    }
  }

  function initializeWindowHandlers() {
    $(window).on('hashchange', function () {
      var parsedHash;
      if (0 < appState.suppressHashChange) {
        appState.suppressHashChange--;
      } else if (appState.lastHashBike != window.location.hash) {
        parsedHash = parseHashToBikePair(window.location.hash);
        deriveBikeGeometry(parsedHash[0]);
        commitBikeState(parsedHash[0]);
      }
    });
    $(window).resize(updateSvgDimensions);
    updateSvgDimensions();
  }

  function initializeBikeNameEditor() {
    $('#bikeName').on('click', function () {
      $('#bikeName').hide();
      $('#editBikeNameInput').val($('#bikeName').text());
      $('#editBikeNameInput').show();
      $('#editBikeNameInput').focus();
    });
    $('#editBikeNameInput').on('focusout', function () {
      var name = $('#editBikeNameInput').val();
      if (name === '') {
        name = 'Unnamed';
      }
      $('#bikeName').text(name);
      appState.bike.name = name;
      $('#bikeName').show();
      $('#editBikeNameInput').hide();
      syncHashToState();
    });
  }

  function initializeNumericFieldEditor() {
    $('#editNumInput').on('change', applyNumericEdit);
    $('#editNumInput').on('focusout', function () {
      $('#editNum').hide();
    });
  }

  function initializeMeasurementButtons() {
    $('#btnMeasXY').on('click', function () {
      updateMeasurementButtonStates($('#btnMeasXY'));
    });
    $('#btnMeasComp').on('click', function () {
      updateMeasurementButtonStates($('#btnMeasComp'));
    });
    $('#btnMeasFrame').on('click', function () {
      updateMeasurementButtonStates($('#btnMeasFrame'));
    });
    $('#btnMeasFit').on('click', function () {
      updateMeasurementButtonStates($('#btnMeasFit'));
    });
    $('#btnMeasQuick').on('click', function () {
      updateMeasurementButtonStates($('#btnMeasQuick'));
    });
    $('#btnMeasDelta').on('click', function () {
      updateMeasurementButtonStates($('#btnMeasDelta'));
    });
    $('#btnExtraMeasurements').on('click', function () {
      var button = $('#btnExtraMeasurements');
      if (button.hasClass('btn-danger')) {
        button.removeClass('btn-danger');
        button.addClass('btn-success');
      } else {
        button.removeClass('btn-success');
        button.addClass('btn-danger');
      }
      renderBikeDrawing();
    });
  }

  function initializeShadowBikeControls() {
    $('#btnShadowBike').on('click', function () {
      var button = $(this);
      if (button.hasClass('btn-danger')) {
        button.removeClass('btn-danger');
        button.addClass('btn-success');
        if ($.isEmptyObject(appState.shadowBike)) {
          appState.shadowBike = Object.assign({}, appState.bike);
          appState.shadowBike.name += ' #2';
          syncHashToState();
        }
      } else {
        button.removeClass('btn-success');
        button.addClass('btn-danger');
      }
      updateMeasurementButtonStates();
      renderBikeDrawing();
    });
    $('#btnSwapBikes').on('click', function () {
      if ($.isEmptyObject(appState.shadowBike)) {
        appState.shadowBike = Object.assign({}, appState.bike);
        appState.shadowBike.name += ' #2';
      }
      var tempBike = appState.shadowBike;
      appState.shadowBike = appState.bike;
      appState.bike = tempBike;
      var tempUndo = appState.shadowUndoHistory;
      appState.shadowUndoHistory = appState.undoHistory;
      appState.undoHistory = tempUndo;
      $('#btnUndo').prop('disabled', appState.undoHistory.length === 0);
      refreshBikeNameDisplay();
      syncHashToState();
      renderBikeDrawing();
    });
    $('#btnRemoveShadow').on('click', function () {
      appState.shadowUndoHistory = [];
      appState.shadowBike = {};
      $('#btnShadowBike').removeClass('btn-success');
      $('#btnShadowBike').addClass('btn-danger');
      syncHashToState();
      renderBikeDrawing();
    });
  }

  function initializeFullscreenControls() {
    if (screenfull.enabled) {
      screenfull.on('change', function () {
        var button = $('#btnFullscreen');
        if (screenfull.isFullscreen) {
          button.removeClass('btn-danger');
          button.addClass('btn-success');
        } else {
          button.removeClass('btn-success');
          button.addClass('btn-danger');
        }
      });
    } else {
      $('#btnFullscreen').prop('disabled', true);
    }
    $('#btnFullscreen').on('click', function () {
      if (screenfull.isFullscreen) {
        screenfull.exit();
      } else {
        screenfull.request();
      }
    });
  }

  function initializeUndoAndResetButtons() {
    $('#btnUndo').on('click', function () {
      appState.bike = appState.undoHistory.pop();
      syncHashToState();
      refreshBikeNameDisplay();
      renderBikeDrawing();
      if (appState.undoHistory.length === 0) {
        $('#btnUndo').prop('disabled', true);
      }
    });
    $('#btnReset').on('click', function () {
      if (appState.undoHistory.length > 0) {
        appState.undoHistory = [appState.undoHistory[appState.undoHistory.length - 1]];
      }
      var resetBike = {};
      deriveBikeGeometry(resetBike);
      commitBikeState(resetBike);
    });
  }

  function initializeHelpButtons() {
    $('#btnHelp').on('click', function () {
      var button = $(this);
      var panels = [
        $('#right-column'),
        $('#right-column-content'),
        $('#right-column-menu')
      ];
      if (button.hasClass('btn-danger')) {
        button.removeClass('btn-danger');
        button.addClass('btn-success');
        panels.forEach(function (panel) {
          panel.removeClass('slide-out');
          panel.addClass('slide-in');
        });
      } else {
        button.removeClass('btn-success');
        button.addClass('btn-danger');
        panels.forEach(function (panel) {
          panel.removeClass('slide-in');
          panel.addClass('slide-out');
        });
      }
    });
    $('#btnCloseHelp').on('click', function () {
      $('#btnHelp').click();
    });
  }

  function initializeDropdownMenus() {
    $('.dropdown-item').on('click', function (event) {
      var dropdownToggle = event.target.parentElement.parentElement.firstElementChild;
      if (null != dropdownToggle.getAttribute('data-ddValue')) {
        dropdownToggle.textContent = event.target.getAttribute('data-textValue');
        dropdownToggle.setAttribute('data-ddValue', event.target.getAttribute('data-ddValue'));
        renderBikeDrawing();
      }
    });
  }

  function initializeExportHandlers() {
    $('#btnSave').on('click', function () {
      var filename = 'bikecalc.txt';
      var fileContents = stringifySortedObject(appState.bike);
      var blob = new Blob([fileContents], {
        type: 'text/plain'
      });
      var objectUrl = window.URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.download = filename;
      link.innerHTML = 'Download File';
      link.href = objectUrl;
      link.onclick = function (event) {
        document.body.removeChild(event.target);
      };
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      $('#exportModal').modal('hide');
    });
    $(document).on('change', ':file', function () {
      var input = $(this);
      var numFiles = 1;
      if (input.get(0).files) {
        numFiles = input.get(0).files.length;
      }
      var label = input.val().replace(/\\/g, '/').replace(/.*\//, '');
      input.trigger('fileselect', [numFiles, label]);
    });
    $(':file').on('fileselect', function (event, numFiles, label) {
      var textInput = $(this).parents('.input-group').find(':text');
      var log;
      if (numFiles > 1) {
        log = numFiles + ' files selected';
      } else {
        log = label;
      }
      if (textInput.length) {
        textInput.val(log);
      } else if (log) {
        var file = event.target.files[0];
        var reader = new FileReader;
        reader.onload = function (loadEvent) {
          var fileText = loadEvent.target.result;
          try {
            JSON.parse(fileText);
            $('#exportTextArea').val(fileText);
            $('#exportModal').modal('hide');
          } catch (error) {
            alert(error);
          }
        };
        reader.readAsText(file, 'UTF-8');
      }
    });
    $('#btnClear').on('click', function () {
      $('#exportTextArea').val('');
    });
    $('#btnCopy').on('click', function () {
      document.getElementById('exportTextArea').select();
      document.execCommand('Copy');
      alert('Copied to the clipboard');
      $('#exportModal').modal('hide');
    });
    $('#exportModal').on('show.bs.modal', function () {
      $('#exportTextArea').val(stringifySortedObject(appState.bike));
    });
    $('#exportModal').on('hide.bs.modal', function () {
      var exportText = $('#exportTextArea').val();
      if ('' != exportText && exportText != stringifySortedObject(appState.bike)) try {
        var parsedBike = JSON.parse(exportText);
        deriveBikeGeometry(parsedBike);
        commitBikeState(parsedBike);
      } catch (error) {
        alert(error);
        return false;
      }
    });
  }

  function initializeImportHandlers() {
    $('#importUrlModal').on('show.bs.modal', function () {
      $('#importUrlTextArea').val('');
      $('#btnImportMain').text('Import Main Bike');
      $('#btnImportMain').prop('disabled', true);
      $('#btnImportShadow').text('Import Shadow Bike');
      $('#btnImportShadow').prop('disabled', true);
    });
    $('#importUrlTextArea').on('input', function () {
      var importText = $('#importUrlTextArea').val();
      var hashIndex = importText.indexOf('#');
      if (hashIndex !== -1) {
        importText = importText.substring(hashIndex);
      }
      var parsed = parseHashToBikePair(importText);
      if (parsed[0].name !== undefined) {
        $('#btnImportMain').prop('disabled', false);
        $('#btnImportMain').text('Import ' + parsed[0].name);
      } else {
        $('#btnImportMain').prop('disabled', true);
        $('#btnImportMain').text('Import Main Bike');
      }
      if (parsed[1].name !== undefined) {
        $('#btnImportShadow').prop('disabled', false);
        $('#btnImportShadow').text('Import ' + parsed[1].name);
      } else {
        $('#btnImportShadow').prop('disabled', true);
        $('#btnImportShadow').text('Import Shadow Bike');
      }
    });
    $('#btnImportMain').on('click', function () {
      importBikeFromTextArea(0);
    });
    $('#btnImportShadow').on('click', function () {
      importBikeFromTextArea(1);
    });
  }

  function initializeEventHandlers() {
    initializeWindowHandlers();
    initializeBikeNameEditor();
    initializeNumericFieldEditor();
    initializeMeasurementButtons();
    initializeShadowBikeControls();
    initializeFullscreenControls();
    initializeUndoAndResetButtons();
    initializeHelpButtons();
    initializeDropdownMenus();
    initializeExportHandlers();
    initializeImportHandlers();
  }

  $(document).ready(function () {
    var parsedHash = parseHashToBikePair(window.location.hash);

    appState.bike = parsedHash[0];
    appState.shadowBike = parsedHash[1];
    deriveBikeGeometry(appState.bike);
    if (!$.isEmptyObject(appState.shadowBike)) {
      deriveBikeGeometry(appState.shadowBike);
    }

    $('#bikeName').text(appState.bike.name);
    syncHashToState();
    $('#btnUndo').prop('disabled', true);
    initializeEventHandlers();
    $('#drawingContainer').show();
    $('#buttonContainer').show();
    updateMeasurementButtonStates();
    renderBikeDrawing();

    window.app = {};
    window.app.scrollHelp = scrollMenuToElement;
  });
})();
