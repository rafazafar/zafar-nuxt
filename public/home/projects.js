// Every project on the city block, in street order. block.js builds each one from its key,
// scene.js takes its tag, camera stop and callouts from here, and index.html gives it a
// section with id="p-<key>" and data-cam="<key>". The order visitors meet them in is index.html's.
//   tag:   label, and where it floats over the building on the hero
//   shows: when the tag appears, as a fraction of the build (match the building's last stage)
//   cam:   camera position and the point it looks at, when its section is on screen
//   open:  how far the building turns to tracing paper at its stop, so its insides show
//   notes: callouts that appear once the camera has closed in
//   sheet: one view per part of its detail sheet, in reading order; the camera follows the reading
export const PROJECTS = [
  {
    key: 'nexco',
    tag: ['Highway AI', [12, 8, -11.5]],
    shows: .18,
    cam: [[32, 11, -3], [13, 5, -11.5]],
    notes: [['Forecast: slowing ahead', [9, 7.2, -11.5]], ['Roadside sensor feed', [15.5, 6.6, -9.4]]],
    sheet: [
      [[28, 9, -2], [13, 5, -11.5]],
      [[37, 14, -4], [13, 5, -11.5]],
      [[22, 8, -4], [10, 6, -11.5]],
      [[27, 13, -5.5], [10, 5, -11.5]],
      [[40, 20, -3], [14, 4, -11]]
    ]
  },
  {
    key: 'axa',
    tag: ['COBOL to serverless', [-13.9, 13.6, -2.1]],
    shows: .3,
    cam: [[6, 14, 22], [-11, 10, -5]],
    open: .42,
    notes: [['Jobs that run on demand', [-9.2, 12.6, -2.2]], ['Legacy core, retired floor by floor', [-12.6, 5.2, -2.2]]],
    sheet: [
      [[1, 6, 17], [-11, 4.5, -5]],
      [[10, 15, 24], [-10, 9.5, -5]],
      [[8, 9, 18], [-11, 9, -5]],
      [[-20, 12, 14], [-11, 10, -5]],
      [[1, 23, 14], [-11, 15, -5]],
      [[12, 20, 30], [-10, 9, -4]]
    ]
  },
  {
    key: 'site',
    tag: ['Drawing-check AI', [-1.5, 14.6, -5]],
    shows: .46,
    cam: [[13, 13, 14], [-.5, 8, -5]],
    notes: [['Flagged on the drawing', [-.3, 9.9, -2]], ['Correction issued', [1.9, 7.1, -3.4]]],
    sheet: [
      [[10, 5, 14], [-.5, 4, -5]],
      [[9, 12, 10], [-.3, 9, -4]],
      [[8, 8, 8], [1, 7, -4]],
      [[16, 19, 20], [-.5, 7, -5]]
    ]
  },
  {
    key: 'seekers',
    tag: ['AI recruitment', [10.1, 14.6, -2.4]],
    shows: .53,
    cam: [[27, 13, 15], [8.8, 7.5, -5]],
    open: .4,
    notes: [['Job ad, written by AI', [10.1, 13.6, -2.4]], ['Candidate matched', [7.2, 6.2, -2]]],
    sheet: [
      [[19, 4, 13], [8.8, 4, -5]],
      [[29, 15, 14], [8.8, 8, -5]],
      [[20, 10, 10], [8.8, 7, -4]],
      [[20, 19, 8], [9, 12, -4]],
      [[30, 19, 20], [8.8, 6, -5]]
    ]
  },
  {
    key: 'kokoromil',
    tag: ['Medical wearables', [-13, 5.4, 9]],
    shows: .6,
    cam: [[1, 9.5, 28], [-12, 2.6, 9.5]],
    notes: [['Local-first ECG, live', [-12.2, 5.9, 11.9]]],
    sheet: [
      [[-4, 4, 22], [-12, 2.4, 9.5]],
      [[1, 10, 25], [-12, 2.6, 9.5]],
      [[-7, 5, 19], [-12, 3, 10.5]],
      [[-2, 11, 18], [-12, 2.5, 9.5]],
      [[5, 15, 28], [-11, 2, 9]]
    ]
  },
  {
    key: 'cars',
    tag: ['Used-car market data', [3.5, 3.6, 11]],
    shows: .68,
    cam: [[16, 8, 25], [4, 1, 10]],
    notes: [['Price history per listing', [2.5, 4, 10]]],
    sheet: [
      [[12, 4, 21], [4, 1, 10]],
      [[9, 7, 18], [3, 1, 10]],
      [[13, 11, 17], [4, 1, 10]],
      [[19, 14, 26], [4, 1, 9]]
    ]
  }
]
