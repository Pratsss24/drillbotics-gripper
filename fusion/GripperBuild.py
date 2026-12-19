# =====================================================================
#  Drillbotics gripper - GENERATED FILE, do not edit by hand.
#  Produced by cad/fusion.mjs from the model in cad/model.mjs.
#  Regenerate with:  node cad/fusion.mjs
#
#  Closed pose. Eight components, each with a real feature tree. Sketch
#  coordinates are resolved numbers: the parametric model lives in the Node
#  scripts, not here.
#
#  To run: Fusion -> Utilities -> Add-Ins -> Scripts, add this folder, Run.
# =====================================================================

import adsk.core, adsk.fusion, traceback, math

MM = 0.1          # Fusion works internally in centimetres
TOL = 1e-6

PARTS = {}

PARTS["body"] = [
  {"t":"ext","op":"add","frame":"XY","a":0,"b":8,"loop":[["L",-29,-35,29,-35],["A",29,-35,33.242641,-33.242641,35,-29],["L",35,-29,35,29],["A",35,29,33.242641,33.242641,29,35],["L",29,35,-29,35],["A",-29,35,-33.242641,33.242641,-35,29],["L",-35,29,-35,-29],["A",-35,-29,-33.242641,-33.242641,-29,-35]]},
  {"t":"ext","op":"add","frame":"XY","a":8,"b":48,"loop":[["L",-24,-28,24,-28],["A",24,-28,26.828427,-26.828427,28,-24],["L",28,-24,28,24],["A",28,24,26.828427,26.828427,24,28],["L",24,28,-24,28],["A",-24,28,-26.828427,26.828427,-28,24],["L",-28,24,-28,-24],["A",-28,-24,-26.828427,-26.828427,-24,-28]]},
  {"t":"ext","op":"sub","frame":"XY","a":8,"b":48,"loop":[["L",-23,-25,23,-25],["A",23,-25,24.414214,-24.414214,25,-23],["L",25,-23,25,23],["A",25,23,24.414214,24.414214,23,25],["L",23,25,-23,25],["A",-23,25,-24.414214,24.414214,-25,23],["L",-25,23,-25,-23],["A",-25,-23,-24.414214,-24.414214,-23,-25]]},
  {"t":"loft","op":"add","frame":"XY","a":8,"b":12,"lo":[["L",-24,-32,24,-32],["A",24,-32,29.656854,-29.656854,32,-24],["L",32,-24,32,24],["A",32,24,29.656854,29.656854,24,32],["L",24,32,-24,32],["A",-24,32,-29.656854,29.656854,-32,24],["L",-32,24,-32,-24],["A",-32,-24,-29.656854,-29.656854,-24,-32]],"hi":[["L",-24,-28,24,-28],["A",24,-28,26.828427,-26.828427,28,-24],["L",28,-24,28,24],["A",28,24,26.828427,26.828427,24,28],["L",24,28,-24,28],["A",-24,28,-26.828427,26.828427,-28,24],["L",-28,24,-28,-24],["A",-28,-24,-26.828427,-26.828427,-24,-28]]},
  {"t":"ext","op":"add","frame":"XZ","a":-28,"b":5,"loop":[["L",-16,48,16,48],["L",16,48,16,94],["L",16,94,-16,94],["L",-16,94,-16,48]]},
  {"t":"ext","op":"add","frame":"XZ","a":-28,"b":5,"loop":[["L",-28,48,-16,60],["L",-16,60,16,60],["L",16,60,28,48],["L",28,48,-28,48]]},
  {"t":"ext","op":"sub","frame":"XZ","a":-25,"b":6,"loop":[["L",-13,47,13,47],["L",13,47,13,95],["L",13,95,-13,95],["L",-13,95,-13,47]]},
  {"t":"ext","op":"sub","frame":"XZ","a":-25,"b":6,"loop":[["L",-25,47,-13,61],["L",-13,61,13,61],["L",13,61,25,47],["L",25,47,-25,47]]},
  {"t":"ext","op":"add","frame":"XZ","a":-28,"b":5,"loop":[["L",-8,94,8,94],["L",8,94,8,100],["L",8,100,-8,100],["L",-8,100,-8,94]]},
  {"t":"ext","op":"sub","frame":"XZ","a":-2,"b":6,"loop":[["A",-7,47.25,-5,49.25,-3,47.25],["A",-3,47.25,-5,45.25,-7,47.25]]},
  {"t":"ext","op":"sub","frame":"XZ","a":-2,"b":6,"loop":[["A",3,47.25,5,49.25,7,47.25],["A",7,47.25,5,45.25,3,47.25]]},
  {"t":"ext","op":"sub","frame":"XZ","a":-2,"b":6,"loop":[["A",-7,96.75,-5,98.75,-3,96.75],["A",-3,96.75,-5,94.75,-7,96.75]]},
  {"t":"ext","op":"sub","frame":"XZ","a":-2,"b":6,"loop":[["A",3,96.75,5,98.75,7,96.75],["A",7,96.75,5,94.75,3,96.75]]},
  {"t":"ext","op":"add","frame":"XZ","a":3,"b":5,"loop":[["L",-13,42.75,13,42.75],["L",13,42.75,13,51.75],["L",13,51.75,-13,51.75],["L",-13,51.75,-13,42.75]]},
  {"t":"ext","op":"add","frame":"XZ","a":5,"b":12,"loop":[["L",-16,88,-13,88],["L",-13,88,-13,94],["L",-13,94,-16,94],["L",-16,94,-16,88]]},
  {"t":"ext","op":"add","frame":"XZ","a":5,"b":12,"loop":[["L",13,88,16,88],["L",16,88,16,94],["L",16,94,13,94],["L",13,94,13,88]]},
  {"t":"ext","op":"sub","frame":"XY","a":-1,"b":13,"loop":[["A",-30.15,-28,-28,-25.85,-25.85,-28],["A",-25.85,-28,-28,-30.15,-30.15,-28]]},
  {"t":"ext","op":"sub","frame":"XY","a":-1,"b":3,"loop":[["A",-32,-28,-28,-24,-24,-28],["A",-24,-28,-28,-32,-32,-28]]},
  {"t":"ext","op":"sub","frame":"XY","a":-1,"b":13,"loop":[["A",-30.15,28,-28,30.15,-25.85,28],["A",-25.85,28,-28,25.85,-30.15,28]]},
  {"t":"ext","op":"sub","frame":"XY","a":-1,"b":3,"loop":[["A",-32,28,-28,32,-24,28],["A",-24,28,-28,24,-32,28]]},
  {"t":"ext","op":"sub","frame":"XY","a":-1,"b":13,"loop":[["A",25.85,-28,28,-25.85,30.15,-28],["A",30.15,-28,28,-30.15,25.85,-28]]},
  {"t":"ext","op":"sub","frame":"XY","a":-1,"b":3,"loop":[["A",24,-28,28,-24,32,-28],["A",32,-28,28,-32,24,-28]]},
  {"t":"ext","op":"sub","frame":"XY","a":-1,"b":13,"loop":[["A",25.85,28,28,30.15,30.15,28],["A",30.15,28,28,25.85,25.85,28]]},
  {"t":"ext","op":"sub","frame":"XY","a":-1,"b":3,"loop":[["A",24,28,28,32,32,28],["A",32,28,28,24,24,28]]},
  {"t":"ext","op":"sub","frame":"XY","a":-1,"b":9,"loop":[["A",-8,0,0,8,8,0],["A",8,0,0,-8,-8,0]]},
  {"t":"ext","op":"add","frame":"XY","a":10,"b":12,"loop":[["L",-23,-25,23,-25],["A",23,-25,24.414214,-24.414214,25,-23],["L",25,-23,25,23],["A",25,23,24.414214,24.414214,23,25],["L",23,25,-23,25],["A",-23,25,-24.414214,24.414214,-25,23],["L",-25,23,-25,-23],["A",-25,-23,-24.414214,-24.414214,-23,-25]]},
  {"t":"ext","op":"add","frame":"XY","a":12,"b":17,"loop":[["A",-20,-17,-17,-14,-14,-17],["A",-14,-17,-17,-20,-20,-17]]},
  {"t":"ext","op":"sub","frame":"XY","a":10,"b":18,"loop":[["A",-18.05,-17,-17,-15.95,-15.95,-17],["A",-15.95,-17,-17,-18.05,-18.05,-17]]},
  {"t":"ext","op":"add","frame":"XY","a":12,"b":17,"loop":[["A",-20,17,-17,20,-14,17],["A",-14,17,-17,14,-20,17]]},
  {"t":"ext","op":"sub","frame":"XY","a":10,"b":18,"loop":[["A",-18.05,17,-17,18.05,-15.95,17],["A",-15.95,17,-17,15.95,-18.05,17]]},
  {"t":"ext","op":"add","frame":"XY","a":12,"b":17,"loop":[["A",14,-17,17,-14,20,-17],["A",20,-17,17,-20,14,-17]]},
  {"t":"ext","op":"sub","frame":"XY","a":10,"b":18,"loop":[["A",15.95,-17,17,-15.95,18.05,-17],["A",18.05,-17,17,-18.05,15.95,-17]]},
  {"t":"ext","op":"add","frame":"XY","a":12,"b":17,"loop":[["A",14,17,17,20,20,17],["A",20,17,17,14,14,17]]},
  {"t":"ext","op":"sub","frame":"XY","a":10,"b":18,"loop":[["A",15.95,17,17,18.05,18.05,17],["A",18.05,17,17,15.95,15.95,17]]},
  {"t":"ext","op":"sub","frame":"XY","a":10,"b":13,"loop":[["L",-4,-25,4,-25],["L",4,-25,4,-19],["L",4,-19,-4,-19],["L",-4,-19,-4,-25]]},
  {"t":"ext","op":"sub","frame":"XZ","a":-2.5,"b":2.5,"loop":[["L",23.5,25,29.5,25],["L",29.5,25,29.5,35],["L",29.5,35,23.5,35],["L",23.5,35,23.5,25]]},
  {"t":"ext","op":"sub","frame":"XZ","a":-4,"b":4,"loop":[["L",26.5,23,28,23],["L",28,23,28,37],["L",28,37,26.5,37],["L",26.5,37,26.5,23]]},
  {"t":"ext","op":"sub","frame":"XZ","a":-4,"b":4,"loop":[["A",26.1,24,27,24.9,27.9,24],["A",27.9,24,27,23.1,26.1,24]]},
  {"t":"ext","op":"sub","frame":"XZ","a":-4,"b":4,"loop":[["A",26.1,36,27,36.9,27.9,36],["A",27.9,36,27,35.1,26.1,36]]},
  {"t":"ext","op":"add","frame":"XZ","a":19,"b":27,"loop":[["L",-27.5,48,-24.5,48],["L",-24.5,48,-24.5,100],["L",-24.5,100,-27.5,100],["L",-27.5,100,-27.5,48]]},
  {"t":"ext","op":"add","frame":"XZ","a":19,"b":27,"loop":[["L",-27.5,94,-15,94],["L",-15,94,-15,100],["L",-15,100,-27.5,100],["L",-27.5,100,-27.5,94]]},
  {"t":"ext","op":"add","frame":"XZ","a":19,"b":27,"loop":[["L",24.5,48,27.5,48],["L",27.5,48,27.5,100],["L",27.5,100,24.5,100],["L",24.5,100,24.5,48]]},
  {"t":"ext","op":"add","frame":"XZ","a":19,"b":27,"loop":[["L",15,94,27.5,94],["L",27.5,94,27.5,100],["L",27.5,100,15,100],["L",15,100,15,94]]},
  {"t":"ext","op":"add","frame":"XZ","a":-11,"b":-5,"loop":[["A",-23,98.708497,-24.483315,101.171573,-25,104],["A",-25,104,-17,112,-9,104],["A",-9,104,-9.516685,101.171573,-11,98.708497],["L",-11,98.708497,-11,94],["L",-11,94,-23,94],["L",-23,94,-23,98.708497]]},
  {"t":"ext","op":"add","frame":"XZ","a":6,"b":12,"loop":[["A",-23,98.708497,-24.483315,101.171573,-25,104],["A",-25,104,-17,112,-9,104],["A",-9,104,-9.516685,101.171573,-11,98.708497],["L",-11,98.708497,-11,94],["L",-11,94,-23,94],["L",-23,94,-23,98.708497]]},
  {"t":"ext","op":"sub","frame":"XZ","a":-12.5,"b":13.5,"loop":[["A",-19.7,104,-17,106.7,-14.3,104],["A",-14.3,104,-17,101.3,-19.7,104]]},
  {"t":"ext","op":"add","frame":"XZ","a":-11,"b":-5,"loop":[["A",11,98.708497,9.516685,101.171573,9,104],["A",9,104,17,112,25,104],["A",25,104,24.483315,101.171573,23,98.708497],["L",23,98.708497,23,94],["L",23,94,11,94],["L",11,94,11,98.708497]]},
  {"t":"ext","op":"add","frame":"XZ","a":6,"b":12,"loop":[["A",11,98.708497,9.516685,101.171573,9,104],["A",9,104,17,112,25,104],["A",25,104,24.483315,101.171573,23,98.708497],["L",23,98.708497,23,94],["L",23,94,11,94],["L",11,94,11,98.708497]]},
  {"t":"ext","op":"sub","frame":"XZ","a":-12.5,"b":13.5,"loop":[["A",14.3,104,17,106.7,19.7,104],["A",19.7,104,17,101.3,14.3,104]]},
]

PARTS["slider"] = [
  {"t":"ext","op":"add","frame":"XZ","a":20,"b":26,"loop":[["L",-21,69,21,69],["A",21,69,23.12132,69.87868,24,72],["L",24,72,24,90],["A",24,90,23.12132,92.12132,21,93],["L",21,93,-21,93],["A",-21,93,-23.12132,92.12132,-24,90],["L",-24,90,-24,72],["A",-24,72,-23.12132,69.87868,-21,69]]},
  {"t":"ext","op":"sub","frame":"XZ","a":19,"b":27,"loop":[["L",-9.5,77.9,9.5,77.9],["A",9.5,77.9,11.267767,78.632233,12,80.4],["L",12,80.4,12,81.6],["A",12,81.6,11.267767,83.367767,9.5,84.1],["L",9.5,84.1,-9.5,84.1],["A",-9.5,84.1,-11.267767,83.367767,-12,81.6],["L",-12,81.6,-12,80.4],["A",-12,80.4,-11.267767,78.632233,-9.5,77.9]]},
  {"t":"ext","op":"add","frame":"XZ","a":11,"b":20.1,"loop":[["A",-13,81,-18,76,-23,81],["L",-23,81,-23,87],["L",-23,87,-13,87],["L",-13,87,-13,81]]},
  {"t":"loft","op":"add","frame":"XZ","a":19,"b":20,"lo":[["A",-13,81,-18,76,-23,81],["L",-23,81,-23,87],["L",-23,87,-13,87],["L",-13,87,-13,81]],"hi":[["A",-12,81,-18,75,-24,81],["L",-24,81,-24,87],["A",-24,87,-23.707107,87.707107,-23,88],["L",-23,88,-13,88],["A",-13,88,-12.292893,87.707107,-12,87],["L",-12,87,-12,81]]},
  {"t":"ext","op":"sub","frame":"XZ","a":10,"b":27,"loop":[["A",-20.7,81,-18,83.7,-15.3,81],["A",-15.3,81,-18,78.3,-20.7,81]]},
  {"t":"ext","op":"add","frame":"XZ","a":11,"b":20.1,"loop":[["A",23,81,18,76,13,81],["L",13,81,13,87],["L",13,87,23,87],["L",23,87,23,81]]},
  {"t":"loft","op":"add","frame":"XZ","a":19,"b":20,"lo":[["A",23,81,18,76,13,81],["L",13,81,13,87],["L",13,87,23,87],["L",23,87,23,81]],"hi":[["A",24,81,18,75,12,81],["L",12,81,12,87],["A",12,87,12.292893,87.707107,13,88],["L",13,88,23,88],["A",23,88,23.707107,87.707107,24,87],["L",24,87,24,81]]},
  {"t":"ext","op":"sub","frame":"XZ","a":10,"b":27,"loop":[["A",15.3,81,18,83.7,20.7,81],["A",20.7,81,18,78.3,15.3,81]]},
]

PARTS["servo"] = [
  {"t":"ext","op":"add","frame":"XZ","a":-25,"b":15.5,"loop":[["L",-8,52,8,52],["A",8,52,9.414214,52.585786,10,54],["L",10,54,10,90],["A",10,90,9.414214,91.414214,8,92],["L",8,92,-8,92],["A",-8,92,-9.414214,91.414214,-10,90],["L",-10,90,-10,54],["A",-10,54,-9.414214,52.585786,-8,52]]},
  {"t":"ext","op":"add","frame":"XZ","a":5.2,"b":7.2,"loop":[["L",-10,44.75,10,44.75],["L",10,44.75,10,49.75],["L",10,49.75,-10,49.75],["L",-10,49.75,-10,44.75]]},
  {"t":"ext","op":"add","frame":"XZ","a":5.2,"b":7.2,"loop":[["L",-10,94.25,10,94.25],["L",10,94.25,10,99.25],["L",10,99.25,-10,99.25],["L",-10,99.25,-10,94.25]]},
  {"t":"ext","op":"add","frame":"XZ","a":15.5,"b":16.5,"loop":[["A",-6,72,0,78,6,72],["A",6,72,0,66,-6,72]]},
  {"t":"ext","op":"add","frame":"XZ","a":16.5,"b":20,"loop":[["A",-2.9,72,0,74.9,2.9,72],["A",2.9,72,0,69.1,-2.9,72]]},
]

PARTS["crank"] = [
  {"t":"ext","op":"add","frame":"XZ","a":16.5,"b":20,"loop":[["A",-6,72,-5.820855,73.455214,-5.294118,74.823529],["A",-5.294118,74.823529,-5.074644,75.393661,-5,76],["L",-5,76,-5,82],["A",-5,82,-3.828427,84.828427,-1,86],["L",-1,86,1,86],["A",1,86,3.828427,84.828427,5,82],["L",5,82,5,76],["A",5,76,5.074644,75.393661,5.294118,74.823529],["A",5.294118,74.823529,5.820855,73.455214,6,72],["A",6,72,0,66,-6,72]]},
  {"t":"ext","op":"add","frame":"XZ","a":16.5,"b":20,"loop":[["A",-5,81,0,86,5,81],["A",5,81,0,76,-5,81]]},
  {"t":"ext","op":"sub","frame":"XZ","a":15.5,"b":21,"loop":[["A",-3,72,0,75,3,72],["A",3,72,0,69,-3,72]]},
  {"t":"ext","op":"add","frame":"XZ","a":20,"b":26,"loop":[["A",-3,81,0,84,3,81],["A",3,81,0,78,-3,81]]},
]

PARTS["leverL"] = [
  {"t":"ext","op":"add","frame":"XZ","a":-4.5,"b":5.5,"loop":[["A",-7.062076,110.784467,-7.813352,109.408064,-9.326495,108.996601],["L",-9.326495,108.996601,-10.936963,109.219156],["A",-10.936963,109.219156,-9.499857,106.783497,-9,104],["A",-9,104,-11.639616,98.061458,-17.816571,96.041783],["A",-17.816571,96.041783,-19.122672,95.960614,-20.33268,95.462246],["L",-20.33268,95.462246,-32.799382,87.732563],["A",-32.799382,87.732563,-33.141878,87.563154,-33.51034,87.461972],["A",-33.51034,87.461972,-39.503492,86.272265,-42.897425,91.353061],["A",-42.897425,91.353061,-41.86471,94.561388,-39.154384,96.564883],["A",-39.154384,96.564883,-38.899923,96.84993,-38.595896,97.081382],["L",-38.595896,97.081382,-26.129193,104.811065],["A",-26.129193,104.811065,-25.144787,105.673291,-24.491344,106.807091],["A",-24.491344,106.807091,-23.260869,108.980112,-21.420341,110.667877],["L",-21.420341,110.667877,-23.030809,110.890431],["A",-23.030809,110.890431,-24.375651,111.696846,-24.725483,113.225413],["L",-24.725483,113.225413,-12.331968,182.177963],["A",-12.331968,182.177963,-11.53827,183.442777,-10.089729,183.805325],["L",-10.089729,183.805325,-2.00766,182.688446],["A",-2.00766,182.688446,-0.711733,181.946634,-0.290806,180.513968],["L",-0.290806,180.513968,-7.062076,110.784467]]},
  {"t":"ext","op":"sub","frame":"XZ","a":-5.5,"b":6.5,"loop":[["A",-19.7,104,-17,106.7,-14.3,104],["A",-14.3,104,-17,101.3,-19.7,104]]},
  {"t":"ext","op":"sub","frame":"XZ","a":-5.5,"b":6.5,"loop":[["A",-40.097425,91.353061,-37.397425,94.053061,-34.697425,91.353061],["A",-34.697425,91.353061,-37.397425,88.653061,-40.097425,91.353061]]},
  {"t":"ext","op":"sub","frame":"XZ","a":-4.5,"b":5.5,"loop":[["L",-12.85341,155.92115,-9.020453,183.65756],["L",-9.020453,183.65756,-12.982797,184.205125],["L",-12.982797,184.205125,-16.815754,156.468715],["L",-16.815754,156.468715,-12.85341,155.92115]]},
  {"t":"ext","op":"sub","frame":"XZ","a":-3,"b":4,"loop":[["L",-4.137587,168.849738,-9.570467,176.02496],["L",-9.570467,176.02496,-16.745689,170.59208],["L",-16.745689,170.59208,-11.312809,163.416858],["L",-11.312809,163.416858,-4.137587,168.849738]]},
]

PARTS["leverR"] = [
  {"t":"ext","op":"add","frame":"XZ","a":-4.5,"b":5.5,"loop":[["A",24.725483,113.225413,24.375651,111.696846,23.030809,110.890431],["L",23.030809,110.890431,21.420341,110.667877],["A",21.420341,110.667877,23.260869,108.980112,24.491344,106.807091],["A",24.491344,106.807091,25.144787,105.673291,26.129193,104.811065],["L",26.129193,104.811065,38.595896,97.081382],["A",38.595896,97.081382,38.899923,96.84993,39.154384,96.564883],["A",39.154384,96.564883,41.86471,94.561388,42.897425,91.353061],["A",42.897425,91.353061,39.503492,86.272265,33.51034,87.461972],["A",33.51034,87.461972,33.141878,87.563154,32.799382,87.732563],["L",32.799382,87.732563,20.33268,95.462246],["A",20.33268,95.462246,19.122672,95.960614,17.816571,96.041783],["A",17.816571,96.041783,11.639616,98.061458,9,104],["A",9,104,9.499857,106.783497,10.936963,109.219156],["L",10.936963,109.219156,9.326495,108.996601],["A",9.326495,108.996601,7.813352,109.408064,7.062076,110.784467],["L",7.062076,110.784467,0.290806,180.513968],["A",0.290806,180.513968,0.711733,181.946634,2.00766,182.688446],["L",2.00766,182.688446,10.089729,183.805325],["A",10.089729,183.805325,11.53827,183.442777,12.331968,182.177963],["L",12.331968,182.177963,24.725483,113.225413]]},
  {"t":"ext","op":"sub","frame":"XZ","a":-5.5,"b":6.5,"loop":[["A",14.3,104,17,106.7,19.7,104],["A",19.7,104,17,101.3,14.3,104]]},
  {"t":"ext","op":"sub","frame":"XZ","a":-5.5,"b":6.5,"loop":[["A",34.697425,91.353061,37.397425,94.053061,40.097425,91.353061],["A",40.097425,91.353061,37.397425,88.653061,34.697425,91.353061]]},
  {"t":"ext","op":"sub","frame":"XZ","a":-4.5,"b":5.5,"loop":[["L",16.815754,156.468715,12.982797,184.205125],["L",12.982797,184.205125,9.020453,183.65756],["L",9.020453,183.65756,12.85341,155.92115],["L",12.85341,155.92115,16.815754,156.468715]]},
  {"t":"ext","op":"sub","frame":"XZ","a":-3,"b":4,"loop":[["L",16.745689,170.59208,9.570467,176.02496],["L",9.570467,176.02496,4.137587,168.849738],["L",4.137587,168.849738,11.312809,163.416858],["L",11.312809,163.416858,16.745689,170.59208]]},
]

PARTS["linkL"] = [
  {"t":"ext","op":"add","frame":"XZ","a":5.5,"b":10.5,"loop":[["L",-15.645684,85.411031,-35.043108,95.764092],["A",-35.043108,95.764092,-38.851742,96.136884,-41.808456,93.707377],["A",-41.808456,93.707377,-42.181248,89.898744,-39.751741,86.94203],["L",-39.751741,86.94203,-20.354316,76.588969],["A",-20.354316,76.588969,-16.545683,76.216177,-13.588969,78.645684],["A",-13.588969,78.645684,-13.216177,82.454317,-15.645684,85.411031]]},
  {"t":"ext","op":"sub","frame":"XZ","a":4.5,"b":11.5,"loop":[["A",-20.7,81,-18,83.7,-15.3,81],["A",-15.3,81,-18,78.3,-20.7,81]]},
  {"t":"ext","op":"sub","frame":"XZ","a":4.5,"b":11.5,"loop":[["A",-40.097425,91.353061,-37.397425,94.053061,-34.697425,91.353061],["A",-34.697425,91.353061,-37.397425,88.653061,-40.097425,91.353061]]},
]

PARTS["linkR"] = [
  {"t":"ext","op":"add","frame":"XZ","a":5.5,"b":10.5,"loop":[["L",20.354316,76.588969,39.751741,86.94203],["A",39.751741,86.94203,42.181248,89.898744,41.808456,93.707377],["A",41.808456,93.707377,38.851742,96.136884,35.043108,95.764092],["L",35.043108,95.764092,15.645684,85.411031],["A",15.645684,85.411031,13.216177,82.454317,13.588969,78.645684],["A",13.588969,78.645684,16.545683,76.216177,20.354316,76.588969]]},
  {"t":"ext","op":"sub","frame":"XZ","a":4.5,"b":11.5,"loop":[["A",15.3,81,18,83.7,20.7,81],["A",20.7,81,18,78.3,15.3,81]]},
  {"t":"ext","op":"sub","frame":"XZ","a":4.5,"b":11.5,"loop":[["A",34.697425,91.353061,37.397425,94.053061,40.097425,91.353061],["A",40.097425,91.353061,37.397425,88.653061,34.697425,91.353061]]},
]

JOINTS = [['leverL','revolute',[-17,0,104],'jaw pivot, left'],['leverR','revolute',[17,0,104],'jaw pivot, right'],['slider','slider',[0,0,81],'scotch-yoke slider'],['crank','revolute',[0,0,72],'servo crank']]

EXPECTED_CM3 = {"body":98.370882,"slider":7.14452,"servo":32.866508,"crank":0.750588,"leverL":13.471349,"leverR":13.471349,"linkL":1.263047,"linkR":1.263047}


def add_loop(sk, loop):
    """Draw one closed loop. Shared endpoints are identical numbers, so Fusion
    merges the sketch points and a single profile forms."""
    P = adsk.core.Point3D.create
    lines = sk.sketchCurves.sketchLines
    arcs = sk.sketchCurves.sketchArcs
    for c in loop:
        if c[0] == 'L':
            lines.addByTwoPoints(P(c[1] * MM, c[2] * MM, 0), P(c[3] * MM, c[4] * MM, 0))
        else:
            arcs.addByThreePoints(P(c[1] * MM, c[2] * MM, 0),
                                  P(c[3] * MM, c[4] * MM, 0),
                                  P(c[5] * MM, c[6] * MM, 0))


def place(comp, body, frame, a, b):
    """Move a body built on the XY plane into its place in the model.

    Every sketch is made on the XY plane and extruded along +Z, then moved, so
    that nothing depends on how Fusion happens to orient its own XZ plane -
    an assumption that mirrors a model while still looking plausible. For an
    XZ-frame feature the profile axes are (X, Z) and the extrusion runs along
    +Y, which is a +90 deg turn about X followed by a shift to y = b.
    Rotation and translation are applied as two separate moves so the order is
    not left to matrix-multiplication conventions."""
    def move(matrix):
        bodies = adsk.core.ObjectCollection.create()
        bodies.add(body)
        moves = comp.features.moveFeatures
        try:
            mi = moves.createInput2(bodies)
            mi.defineAsFreeMove(matrix)
        except (AttributeError, RuntimeError):
            mi = moves.createInput(bodies, matrix)   # older API
        moves.add(mi)

    if frame == 'XY':
        m = adsk.core.Matrix3D.create()
        m.translation = adsk.core.Vector3D.create(0, 0, a * MM)
        move(m)
    else:
        r = adsk.core.Matrix3D.create()
        r.setToRotation(math.pi / 2,
                        adsk.core.Vector3D.create(1, 0, 0),
                        adsk.core.Point3D.create(0, 0, 0))
        move(r)
        t = adsk.core.Matrix3D.create()
        t.translation = adsk.core.Vector3D.create(0, b * MM, 0)
        move(t)


def build_part(comp, name, ops, log):
    main = None
    for i, o in enumerate(ops):
        depth = (o['b'] - o['a']) * MM
        if o['t'] == 'loft':
            sk0 = comp.sketches.add(comp.xYConstructionPlane)
            add_loop(sk0, o['lo'])
            planes = comp.constructionPlanes
            pi = planes.createInput()
            pi.setByOffset(comp.xYConstructionPlane,
                           adsk.core.ValueInput.createByReal(depth))
            pl = planes.add(pi)
            sk1 = comp.sketches.add(pl)
            add_loop(sk1, o['hi'])
            if sk0.profiles.count != 1 or sk1.profiles.count != 1:
                raise RuntimeError('%s op %d: loft sections did not form single '
                                   'profiles (%d / %d)'
                                   % (name, i, sk0.profiles.count, sk1.profiles.count))
            li = comp.features.loftFeatures.createInput(
                adsk.fusion.FeatureOperations.NewBodyFeatureOperation)
            li.loftSections.add(sk0.profiles.item(0))
            li.loftSections.add(sk1.profiles.item(0))
            li.isSolid = True
            feat = comp.features.loftFeatures.add(li)
        else:
            sk = comp.sketches.add(comp.xYConstructionPlane)
            add_loop(sk, o['loop'])
            if sk.profiles.count != 1:
                raise RuntimeError('%s op %d: expected one profile, got %d - the '
                                   'loop did not close' % (name, i, sk.profiles.count))
            ei = comp.features.extrudeFeatures.createInput(
                sk.profiles.item(0),
                adsk.fusion.FeatureOperations.NewBodyFeatureOperation)
            ei.setDistanceExtent(False, adsk.core.ValueInput.createByReal(depth))
            feat = comp.features.extrudeFeatures.add(ei)

        body = feat.bodies.item(0)
        place(comp, body, o['frame'], o['a'], o['b'])

        if main is None:
            main = body
            main.name = name
            continue

        tools = adsk.core.ObjectCollection.create()
        tools.add(body)
        ci = comp.features.combineFeatures.createInput(main, tools)
        ci.operation = (adsk.fusion.FeatureOperations.CutFeatureOperation
                        if o['op'] == 'sub'
                        else adsk.fusion.FeatureOperations.JoinFeatureOperation)
        ci.isKeepToolBodies = False
        comp.features.combineFeatures.add(ci)

    return main


def add_joints(root, comps, log):
    """Revolute and slider joints, so the linkage can be dragged in Fusion.
    Each one is attempted on its own: a joint that will not take is reported
    and skipped rather than losing the geometry that already built."""
    body_comp = comps.get('body')
    if body_comp is None:
        log.append('joints skipped: no body component')
        return
    for name, kind, pt, label in JOINTS:
        comp = comps.get(name)
        if comp is None:
            continue
        try:
            p = adsk.core.Point3D.create(pt[0] * MM, pt[1] * MM, pt[2] * MM)
            # One construction point inside each component. Both components sit
            # at the identity transform, so the two points coincide in space and
            # the joint closes on itself without having to be dragged together.
            g1 = adsk.fusion.JointGeometry.createByPoint(
                comp.constructionPoints.add(_point_input(comp, p)))
            g2 = adsk.fusion.JointGeometry.createByPoint(
                body_comp.constructionPoints.add(_point_input(body_comp, p)))
            ji = root.joints.createInput(g1, g2)
            if kind == 'revolute':
                ji.setAsRevoluteJointMotion(
                    adsk.fusion.JointDirections.YAxisJointDirection)
            else:
                ji.setAsSliderJointMotion(
                    adsk.fusion.JointDirections.ZAxisJointDirection)
            j = root.joints.add(ji)
            j.name = label
            log.append('joint ok: %s' % label)
        except Exception as e:
            log.append('joint skipped (%s): %s' % (label, e))


def _point_input(comp, p):
    ci = comp.constructionPoints.createInput()
    ci.setByPoint(p)
    return ci


def run(context):
    app = adsk.core.Application.get()
    ui = app.userInterface
    try:
        app.documents.add(adsk.core.DocumentTypes.FusionDesignDocumentType)
        design = adsk.fusion.Design.cast(app.activeProduct)
        design.designType = adsk.fusion.DesignTypes.ParametricDesignType
        root = design.rootComponent
        root.name = 'Drillbotics gripper'

        log = []
        comps = {}
        for name, ops in PARTS.items():
            occ = root.occurrences.addNewComponent(adsk.core.Matrix3D.create())
            comp = occ.component
            comp.name = name
            body = build_part(comp, name, ops, log)
            comps[name] = comp

            want = EXPECTED_CM3[name]
            got = body.volume if body else 0.0   # Fusion reports volume in cm3
            err = abs(got - want) / want if want else 0.0
            log.append('%-8s %6.1f cm3 built, %6.1f expected  %s'
                       % (name, got, want,
                          'match' if err < 2e-3 else 'MISMATCH %.2f%%' % (err * 100)))

        add_joints(root, comps, log)

        bad = [l for l in log if 'MISMATCH' in l]
        head = ('Gripper built: %d components.\n\n' % len(comps)) + \
               ('ALL VOLUMES MATCH THE VERIFIED MODEL.\n\n' if not bad
                else '%d COMPONENT(S) DO NOT MATCH - do not trust this build.\n\n' % len(bad))
        ui.messageBox(head + '\n'.join(log), 'Drillbotics gripper')

    except:
        if ui:
            ui.messageBox('Build failed:\n%s' % traceback.format_exc(),
                          'Drillbotics gripper')
