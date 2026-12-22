// Every project on the city block, in street order. block.js builds each one from its key,
// scene.js takes its tag, camera stop and callouts from here, and index.html gives it a
// section with id="p-<key>" and data-cam="<key>". The order visitors meet them in is index.html's.
//   tag:   label, and where it floats over the building on the hero
//   shows: when the tag appears, as a fraction of the build (match the building's last stage)
//   cam:   camera position and the point it looks at, when its section is on screen
//   open:  how far the building turns to tracing paper at its stop, so its insides show
//   notes: callouts that appear once the camera has closed in
export const PROJECTS = [
  {
    key: 'nexco',
    tag: ['Highway AI', [12, 8, -11.5]],
    shows: .18,
    cam: [[32, 11, -3], [13, 5, -11.5]],
    notes: [['Forecast: slowing ahead', [9, 7.2, -11.5]], ['Roadside sensor feed', [15.5, 6.6, -9.4]]]
  },
  {
    key: 'axa',
    tag: ['COBOL to serverless', [-13.9, 13.6, -2.1]],
    shows: .3,
    cam: [[6, 14, 22], [-11, 10, -5]],
    open: .42,
    notes: [['Jobs that run on demand', [-9.2, 12.6, -2.2]], ['Legacy core, retired floor by floor', [-12.6, 5.2, -2.2]]]
  },
  {
    key: 'site',
    tag: ['Drawing-check AI', [-1.5, 14.6, -5]],
    shows: .46,
    cam: [[13, 13, 14], [-.5, 8, -5]],
    notes: [['Flagged on the drawing', [-.3, 9.9, -2]], ['Correction issued', [1.9, 7.1, -3.4]]]
  },
  {
    key: 'seekers',
    tag: ['AI recruitment', [10.1, 14.6, -2.4]],
    shows: .53,
    cam: [[27, 13, 15], [8.8, 7.5, -5]],
    open: .4,
    notes: [['Job ad, written by AI', [10.1, 13.6, -2.4]], ['Candidate matched', [7.2, 6.2, -2]]]
  },
  {
    key: 'kokoromil',
    tag: ['Medical wearables', [-13, 5.4, 9]],
    shows: .6,
    cam: [[1, 9.5, 28], [-12, 2.6, 9.5]],
    notes: [['Local-first ECG, live', [-12.2, 5.9, 11.9]]]
  },
  {
    key: 'cars',
    tag: ['Used-car market data', [3.5, 3.6, 11]],
    shows: .68,
    cam: [[16, 8, 25], [4, 1, 10]],
    notes: [['Price history per listing', [2.5, 4, 10]]]
  }
]
