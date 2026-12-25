# Delivery Kalesh · Jaipur Edition

Serve this directory over HTTP with `python3 -m http.server 3000` and visit
`http://localhost:3000`. No build, API token, or runtime CDN required. Use a
current browser with WebGL and hardware acceleration. Click Start Shift to
enable audio. The first pickup is on Hawa Mahal Road. Keep heading north to
Subhash Chowk for the first payout.

| Action | Keyboard |
| --- | --- |
| Accelerate, brake or reverse, steer | WASD or arrows |
| Chai boost | Hold Shift while riding |
| Horn | Space or H |
| Throw a chappal, drop a bomb | E or click, Q or right click |
| Map, camera, pause | M, C, P or Escape |

Select **Keyboard**, **Buttons** or **Joystick** before starting, or use the
sliders icon during a race to pause and switch. The selection is saved locally.
On touch devices the default is Buttons. Slide between the arrows to steer or
between Gas, Brake and Boost to change speed without lifting. On Joystick, drag
up to drive, down to brake, and sideways to steer. Shorter movements give finer
control. Pedals override the vertical axis while held. Brake briefly stops the
bike before engaging reverse. Boost also accelerates. Keyboard input remains
available in every layout. The question mark opens the controls guide.

Gold is the pickup or a rival carrying the parcel. Mint is the
delivery. Earnings are simulated. The local high score is saved at game over.

## Geography

Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright).
The derived street and building database in `js/streets.js` and the map data in
`js/jaipurMap.js` are available under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/).
Keep attribution visible when redistributing.

The central extract spans 75.803–75.842 E and 26.913–26.934 N. The first
2,795 records are simplified, road-clipped polygons from mapped building ways.
2,476 more model street frontage where footprints are sparse. The 1,471 lane
polylines are scenery and possible shortcuts. GPS and traffic use a separate
simplified major-road graph. The map is an arcade interpretation, unsuitable
for navigation. Heights are estimated where levels are absent. Landmarks,
shop signs, courtyards and materials are stylized. Outer neighbourhoods use
procedural buildings. Monuments use simplified collisions and some street
furniture is decorative. Destinations use nearby road junctions for access.

To regenerate, obtain the [OSM XML extract](https://api.openstreetmap.org/api/0.6/map?bbox=75.803,26.913,75.842,26.934)
and run `python3 tools/city.py city.osm` from the project root with Shapely 2,
NumPy and Node installed. Current map edits can change counts. No raw OSM
user metadata is needed by the game. Run `node tools/check.cjs` for graph,
stop placement, building record and rider smoke tests.

## Runtime

Three.js is vendored in js/vendor. The renderer batches old-city walls, roofs,
side streets and the Hawa Mahal details, partitions instances spatially and
adjusts resolution for frame load. The controller uses small simulation steps,
smoothed steering and camera follow. The opening illustration and game audio
were generated for this edition. Commentary uses 16 original Hindi meme takes and 10 alternate lines, with
browser Hindi speech fallback. Event priority, a single pending reaction, and
street noise ducking keep deliveries and rival callouts audible. The ambience loops under procedural
vehicle and action sounds. Anton is bundled under the SIL Open Font License
in assets/OFL.txt.
