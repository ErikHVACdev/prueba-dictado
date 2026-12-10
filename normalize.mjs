// src/visit/fast.ts
var cache = /* @__PURE__ */ new Map();
Number.prototype.toLocaleString = function(l, o) {
  const k = String(l) + JSON.stringify(o ?? {});
  let f = cache.get(k);
  if (!f) {
    f = new Intl.NumberFormat(l, o);
    cache.set(k, f);
  }
  return f.format(this);
};

// src/data/carrier-tables.json
var carrier_tables_default = {
  _source: "Datos del motor de TermikAI: cada bloque cita su fuente en su propio _source (normativa del BOE, NOAA, PVGIS, EnergyPlus y c\xE1lculo propio). Generado por tools/build_data.py; no editar a mano.",
  climateSource: "Calculado con tools/noaa_climate.py a partir de NOAA NCEI ISD-Lite (dominio p\xFAblico), a\xF1os 2015-2024. M\xE9todo en la cabecera del script.",
  climate: [
    {
      city: "Albacete",
      station: "Albacete (Los Llanos)",
      lon: -1.864,
      lat: 38.949,
      alt: 702,
      province: "Albacete",
      cteZone: "D3",
      winter: {
        ts99: -5,
        ts975: -3.5,
        degreeDays: 1216,
        windDir: "W",
        windSpeed: 3.7
      },
      summer: {
        ts1: 37.7,
        thc1: 18.5,
        ts25: 36.3,
        thc25: 18.3,
        ts5: 35,
        thc5: 18.2,
        th1: 21,
        th25: 20.4,
        th5: 19.9,
        omd: 17.9
      },
      clearSky: {
        jun: 0.8054,
        jul: 0.7548,
        ago: 0.6777,
        sep: 0.4819
      },
      dailyProfile: [
        0.7827,
        0.8469,
        0.8927,
        0.9307,
        0.9858,
        1,
        0.9141,
        0.7332,
        0.553,
        0.4033,
        0.2713,
        0.1699,
        0.0918,
        0.0365,
        36e-4,
        0,
        0.013,
        0.0668,
        0.1718,
        0.3242,
        0.4698,
        0.5653,
        0.6534,
        0.718
      ],
      monthly: [
        {
          tmean: 5.191,
          gd15: 305.494,
          gd20c: 459.094,
          gd20r: 0.03
        },
        {
          tmean: 7.392,
          gd15: 219.119,
          gd20c: 356.514,
          gd20r: 0.091
        },
        {
          tmean: 9.796,
          gd15: 180.22,
          gd20c: 319.945,
          gd20r: 3.633
        },
        {
          tmean: 12.682,
          gd15: 109.452,
          gd20c: 229.007,
          gd20r: 9.47
        },
        {
          tmean: 17.418,
          gd15: 41.185,
          gd20c: 124.509,
          gd20r: 44.473
        },
        {
          tmean: 22.38,
          gd15: 6.293,
          gd20c: 44.681,
          gd20r: 116.083
        },
        {
          tmean: 26.75,
          gd15: 0.382,
          gd20c: 9.464,
          gd20r: 218.722
        },
        {
          tmean: 25.816,
          gd15: 0.685,
          gd20c: 11.709,
          gd20r: 192.02
        },
        {
          tmean: 20.558,
          gd15: 9.589,
          gd20c: 56.743,
          gd20r: 73.469
        },
        {
          tmean: 15.845,
          gd15: 54.449,
          gd20c: 152.878,
          gd20r: 24.077
        },
        {
          tmean: 9.765,
          gd15: 167.753,
          gd20c: 307.801,
          gd20r: 0.739
        },
        {
          tmean: 6.671,
          gd15: 259.582,
          gd20c: 413.215,
          gd20r: 0.01
        }
      ],
      design: {
        ts1: 36,
        thc1: 18.2,
        omd: 18.1,
        ts99: -2.8,
        years: "2015-2024",
        nYears: 10
      }
    },
    {
      city: "Alicante",
      station: "Alicante (El Altet)",
      lon: -0.558,
      lat: 38.282,
      alt: 43,
      province: "Alicante/Alacant",
      cteZone: "B4",
      winter: {
        ts99: 3.9,
        ts975: 5.1,
        degreeDays: 312,
        windDir: "W",
        windSpeed: 3.7
      },
      summer: {
        ts1: 34,
        thc1: 22,
        ts25: 32.7,
        thc25: 22.4,
        ts5: 31.7,
        thc5: 22.6,
        th1: 25.8,
        th25: 25.2,
        th5: 24.7,
        omd: 10.7
      },
      clearSky: {
        jun: 0.6671,
        jul: 0.6692,
        ago: 0.6088,
        sep: 0.4695
      },
      dailyProfile: [
        0.8625,
        0.9115,
        0.936,
        0.9649,
        0.9966,
        1,
        0.846,
        0.5511,
        0.3401,
        0.1825,
        0.0756,
        0.0154,
        0,
        19e-4,
        0.0414,
        0.109,
        0.1857,
        0.2781,
        0.4039,
        0.5337,
        0.6288,
        0.6735,
        0.7303,
        0.7965
      ],
      monthly: [
        {
          tmean: 11.808,
          gd15: 117.771,
          gd20c: 255.551,
          gd20r: 1.591
        },
        {
          tmean: 12.806,
          gd15: 83.614,
          gd20c: 205.48,
          gd20r: 2.247
        },
        {
          tmean: 14.488,
          gd15: 61.127,
          gd20c: 179.229,
          gd20r: 8.367
        },
        {
          tmean: 16.39,
          gd15: 26.701,
          gd20c: 120.092,
          gd20r: 11.803
        },
        {
          tmean: 19.986,
          gd15: 4.066,
          gd20c: 48.98,
          gd20r: 48.559
        },
        {
          tmean: 23.935,
          gd15: 0.031,
          gd20c: 7.34,
          gd20r: 125.396
        },
        {
          tmean: 27.034,
          gd15: 0,
          gd20c: 0.191,
          gd20r: 218.231
        },
        {
          tmean: 27.111,
          gd15: 0,
          gd20c: 0.126,
          gd20r: 220.564
        },
        {
          tmean: 24.191,
          gd15: 2e-3,
          gd20c: 4.535,
          gd20r: 130.261
        },
        {
          tmean: 20.31,
          gd15: 4.188,
          gd20c: 42.301,
          gd20r: 51.9
        },
        {
          tmean: 15.833,
          gd15: 37.067,
          gd20c: 134.366,
          gd20r: 9.362
        },
        {
          tmean: 13.18,
          gd15: 81.232,
          gd20c: 212.973,
          gd20r: 1.56
        }
      ],
      design: {
        ts1: 32.5,
        thc1: 22.4,
        omd: 11.4,
        ts99: 5.6,
        years: "2015-2024",
        nYears: 10
      }
    },
    {
      city: "Barcelona",
      station: "Barcelona (El Prat)",
      lon: 2.078,
      lat: 41.297,
      alt: 4,
      province: "Barcelona",
      cteZone: "C2",
      winter: {
        ts99: 2.6,
        ts975: 3.6,
        degreeDays: 535,
        windDir: "N",
        windSpeed: 4.3
      },
      summer: {
        ts1: 31.3,
        thc1: 23.7,
        ts25: 30.4,
        thc25: 23.5,
        ts5: 29.7,
        thc5: 23.6,
        th1: 25.6,
        th25: 25.1,
        th5: 24.6,
        omd: 7.2
      },
      clearSky: {
        jun: 0.6786,
        jul: 0.658,
        ago: 0.542,
        sep: 0.4298
      },
      dailyProfile: [
        0.777,
        0.8381,
        0.8964,
        0.9375,
        0.9809,
        1,
        0.8867,
        0.6002,
        0.2654,
        0.1072,
        0.0628,
        0.0347,
        55e-4,
        6e-4,
        0,
        0.0438,
        0.0832,
        0.1671,
        0.2909,
        0.4374,
        0.521,
        0.5717,
        0.6299,
        0.6875
      ],
      monthly: [
        {
          tmean: 9.754,
          gd15: 166.938,
          gd20c: 317.794,
          gd20r: 0.172
        },
        {
          tmean: 11.128,
          gd15: 114.051,
          gd20c: 250.772,
          gd20r: 0.066
        },
        {
          tmean: 12.91,
          gd15: 78.126,
          gd20c: 220.577,
          gd20r: 0.79
        },
        {
          tmean: 15.054,
          gd15: 35.817,
          gd20c: 150.204,
          gd20r: 1.832
        },
        {
          tmean: 18.588,
          gd15: 5.633,
          gd20c: 63.638,
          gd20r: 19.858
        },
        {
          tmean: 23.157,
          gd15: 0.208,
          gd20c: 7.911,
          gd20r: 102.628
        },
        {
          tmean: 26.153,
          gd15: 0,
          gd20c: 0.176,
          gd20r: 190.917
        },
        {
          tmean: 26.304,
          gd15: 0,
          gd20c: 0.759,
          gd20r: 196.168
        },
        {
          tmean: 22.925,
          gd15: 0.263,
          gd20c: 10.91,
          gd20r: 98.662
        },
        {
          tmean: 19.178,
          gd15: 7.053,
          gd20c: 56.287,
          gd20r: 30.791
        },
        {
          tmean: 14.113,
          gd15: 61.107,
          gd20c: 178.204,
          gd20r: 1.602
        },
        {
          tmean: 11.137,
          gd15: 126.673,
          gd20c: 274.851,
          gd20r: 0.094
        }
      ],
      design: {
        ts1: 30.2,
        thc1: 23.5,
        omd: 7.5,
        ts99: 4.1,
        years: "2015-2024",
        nYears: 10
      }
    },
    {
      city: "Bilbao",
      station: "Bilbao (aeropuerto)",
      lon: -2.911,
      lat: 43.301,
      alt: 42,
      province: "Bizkaia",
      cteZone: "C1",
      winter: {
        ts99: 0,
        ts975: 1.4,
        degreeDays: 741,
        windDir: "E",
        windSpeed: 2.9
      },
      summer: {
        ts1: 33.5,
        thc1: 21.8,
        ts25: 30,
        thc25: 21.4,
        ts5: 27.8,
        thc5: 20.8,
        th1: 23.3,
        th25: 22.2,
        th5: 21.5,
        omd: 14.6
      },
      clearSky: {
        jun: 0.7509,
        jul: 0.6473,
        ago: 0.5978,
        sep: 0.4818
      },
      dailyProfile: [
        0.9218,
        0.9459,
        0.9664,
        0.9796,
        1,
        0.9856,
        0.9119,
        0.7569,
        0.5493,
        0.3468,
        0.1767,
        0.0545,
        0,
        11e-4,
        0.0441,
        0.1098,
        0.1941,
        0.2895,
        0.414,
        0.5496,
        0.6544,
        0.7178,
        0.7779,
        0.8146
      ],
      monthly: [
        {
          tmean: 9.077,
          gd15: 191.553,
          gd20c: 338.982,
          gd20r: 0.372
        },
        {
          tmean: 10.256,
          gd15: 146.356,
          gd20c: 276.44,
          gd20r: 1.038
        },
        {
          tmean: 11.862,
          gd15: 120.877,
          gd20c: 256.572,
          gd20r: 4.307
        },
        {
          tmean: 13.628,
          gd15: 80.126,
          gd20c: 199.289,
          gd20r: 8.124
        },
        {
          tmean: 16.013,
          gd15: 37.61,
          gd20c: 141.579,
          gd20r: 17.973
        },
        {
          tmean: 18.925,
          gd15: 7.09,
          gd20c: 66.746,
          gd20r: 34.51
        },
        {
          tmean: 20.986,
          gd15: 1.349,
          gd20c: 31.676,
          gd20r: 62.252
        },
        {
          tmean: 21.25,
          gd15: 1.732,
          gd20c: 32.581,
          gd20r: 71.331
        },
        {
          tmean: 19.257,
          gd15: 9.956,
          gd20c: 67.263,
          gd20r: 44.962
        },
        {
          tmean: 16.855,
          gd15: 34.95,
          gd20c: 122.371,
          gd20r: 24.885
        },
        {
          tmean: 12.853,
          gd15: 93.783,
          gd20c: 218.374,
          gd20r: 3.97
        },
        {
          tmean: 11.245,
          gd15: 131.72,
          gd20c: 272.085,
          gd20r: 0.685
        }
      ],
      design: {
        ts1: 29.8,
        thc1: 20.8,
        omd: 16.3,
        ts99: 2.1,
        years: "2015-2024",
        nYears: 10
      }
    },
    {
      city: "Burgos",
      station: "Burgos (Villafr\xEDa)",
      lon: -3.621,
      lat: 42.358,
      alt: 898,
      province: "Burgos",
      cteZone: "E1",
      winter: {
        ts99: -5.6,
        ts975: -4.2,
        degreeDays: 1817,
        windDir: "SSW",
        windSpeed: 4.2
      },
      summer: {
        ts1: 34.6,
        thc1: 17.8,
        ts25: 32.7,
        thc25: 17.2,
        ts5: 30.8,
        thc5: 17,
        th1: 19.4,
        th25: 18.7,
        th5: 18.1,
        omd: 20.1
      },
      clearSky: {
        jun: 0.8069,
        jul: 0.7204,
        ago: 0.6658,
        sep: 0.5144
      },
      dailyProfile: [
        0.8619,
        0.9,
        0.9309,
        0.9672,
        1,
        0.9981,
        0.8981,
        0.7179,
        0.5301,
        0.3616,
        0.2271,
        0.1311,
        0.0662,
        0.0224,
        0,
        49e-4,
        0.0258,
        0.0878,
        0.206,
        0.3715,
        0.5321,
        0.6353,
        0.7096,
        0.7634
      ],
      monthly: [
        {
          tmean: 3.047,
          gd15: 370.717,
          gd20c: 525.547,
          gd20r: 0
        },
        {
          tmean: 5.05,
          gd15: 282.037,
          gd20c: 421.904,
          gd20r: 0.014
        },
        {
          tmean: 7.031,
          gd15: 253.541,
          gd20c: 402.605,
          gd20r: 0.572
        },
        {
          tmean: 9.286,
          gd15: 188.504,
          gd20c: 324.41,
          gd20r: 2.979
        },
        {
          tmean: 12.906,
          gd15: 114.075,
          gd20c: 234.037,
          gd20r: 14.127
        },
        {
          tmean: 17.151,
          gd15: 44.809,
          gd20c: 131.534,
          gd20r: 46.056
        },
        {
          tmean: 20.139,
          gd15: 19.267,
          gd20c: 84.587,
          gd20r: 88.897
        },
        {
          tmean: 20.168,
          gd15: 20.235,
          gd20c: 85.065,
          gd20r: 90.278
        },
        {
          tmean: 16.058,
          gd15: 53.822,
          gd20c: 147.995,
          gd20r: 29.722
        },
        {
          tmean: 12.431,
          gd15: 118.769,
          gd20c: 245.887,
          gd20r: 11.253
        },
        {
          tmean: 7.254,
          gd15: 233.856,
          gd20c: 382.38,
          gd20r: 0
        },
        {
          tmean: 4.905,
          gd15: 312.999,
          gd20c: 467.941,
          gd20r: 0
        }
      ],
      design: {
        ts1: 32.3,
        thc1: 17.1,
        omd: 20.8,
        ts99: -3.5,
        years: "2017-2024",
        nYears: 8
      }
    },
    {
      city: "C\xE1ceres",
      station: "C\xE1ceres",
      lon: -6.333,
      lat: 39.467,
      alt: 405,
      province: "C\xE1ceres",
      cteZone: "C4",
      winter: {
        ts99: -0.7,
        ts975: 0.5,
        degreeDays: 804,
        windDir: "W",
        windSpeed: 2.7
      },
      summer: {
        ts1: 39.1,
        thc1: 19.3,
        ts25: 37.7,
        thc25: 19.1,
        ts5: 36.2,
        thc5: 18.9,
        th1: 20.8,
        th25: 20.2,
        th5: 19.7,
        omd: 16.2
      },
      clearSky: {
        jun: 0.6466,
        jul: 0.5852,
        ago: 0.502,
        sep: 0.3963
      },
      dailyProfile: [
        0.7385,
        0.7961,
        0.8577,
        0.9211,
        0.9779,
        1,
        0.9116,
        0.7534,
        0.5994,
        0.4408,
        0.3011,
        0.1941,
        0.1127,
        0.0542,
        0.0171,
        0,
        65e-4,
        0.0373,
        0.1165,
        0.2864,
        0.4449,
        0.535,
        0.6026,
        0.6631
      ],
      monthly: [
        {
          tmean: 7.669,
          gd15: 228.174,
          gd20c: 382.263,
          gd20r: 0
        },
        {
          tmean: 9.688,
          gd15: 155.073,
          gd20c: 291.283,
          gd20r: 0.103
        },
        {
          tmean: 11.646,
          gd15: 124.352,
          gd20c: 261.76,
          gd20r: 2.786
        },
        {
          tmean: 14.591,
          gd15: 68.551,
          gd20c: 177.866,
          gd20r: 15.586
        },
        {
          tmean: 18.982,
          gd15: 22.393,
          gd20c: 92.015,
          gd20r: 60.463
        },
        {
          tmean: 23.458,
          gd15: 4.962,
          gd20c: 35.77,
          gd20r: 139.51
        },
        {
          tmean: 27.509,
          gd15: 0.066,
          gd20c: 7.561,
          gd20r: 240.353
        },
        {
          tmean: 27.513,
          gd15: 0.112,
          gd20c: 6.437,
          gd20r: 239.324
        },
        {
          tmean: 22.89,
          gd15: 2.076,
          gd20c: 28.878,
          gd20r: 115.587
        },
        {
          tmean: 18.324,
          gd15: 22.898,
          gd20c: 97.837,
          gd20r: 45.875
        },
        {
          tmean: 11.762,
          gd15: 109.907,
          gd20c: 247.692,
          gd20r: 0.539
        },
        {
          tmean: 9.271,
          gd15: 179.249,
          gd20c: 332.592,
          gd20r: 0
        }
      ],
      design: {
        ts1: 37.4,
        thc1: 19,
        omd: 16.6,
        ts99: 1.2,
        years: "2016-2023",
        nYears: 8
      }
    },
    {
      city: "Ciudad Real",
      station: "Ciudad Real",
      lon: -3.917,
      lat: 38.983,
      alt: 629,
      province: "Ciudad Real",
      cteZone: "D3",
      winter: {
        ts99: -2.9,
        ts975: -1.7,
        degreeDays: 982,
        windDir: "WSW",
        windSpeed: 1.9
      },
      summer: {
        ts1: 39,
        thc1: 18.8,
        ts25: 37.7,
        thc25: 18.5,
        ts5: 36.5,
        thc5: 18.4,
        th1: 20.5,
        th25: 19.9,
        th5: 19.4,
        omd: 16.8
      },
      clearSky: {
        jun: 0.7595,
        jul: 0.7083,
        ago: 0.659,
        sep: 0.4926
      },
      dailyProfile: [
        0.7018,
        0.771,
        0.8352,
        0.8962,
        0.9538,
        1,
        0.9764,
        0.835,
        0.6395,
        0.4528,
        0.3001,
        0.1838,
        0.0964,
        0.0339,
        17e-4,
        0,
        0.0227,
        0.0686,
        0.1497,
        0.2605,
        0.3727,
        0.4666,
        0.5471,
        0.6175
      ],
      monthly: [
        {
          tmean: 6.067,
          gd15: 277.638,
          gd20c: 431.911,
          gd20r: 2e-3
        },
        {
          tmean: 8.787,
          gd15: 181.173,
          gd20c: 317.218,
          gd20r: 0.162
        },
        {
          tmean: 10.792,
          gd15: 150.443,
          gd20c: 288.971,
          gd20r: 3.517
        },
        {
          tmean: 13.7,
          gd15: 85.283,
          gd20c: 199.985,
          gd20r: 10.992
        },
        {
          tmean: 19.448,
          gd15: 23.585,
          gd20c: 88.861,
          gd20r: 71.739
        },
        {
          tmean: 24.557,
          gd15: 2.702,
          gd20c: 25.753,
          gd20r: 162.455
        },
        {
          tmean: 28.699,
          gd15: 0.018,
          gd20c: 2.593,
          gd20r: 272.253
        },
        {
          tmean: 27.64,
          gd15: 0.187,
          gd20c: 5.541,
          gd20r: 242.396
        },
        {
          tmean: 22.248,
          gd15: 4.524,
          gd20c: 37.891,
          gd20r: 105.339
        },
        {
          tmean: 16.938,
          gd15: 42.701,
          gd20c: 130.836,
          gd20r: 35.911
        },
        {
          tmean: 10.217,
          gd15: 153.287,
          gd20c: 294.2,
          gd20r: 0.714
        },
        {
          tmean: 7.407,
          gd15: 236.216,
          gd20c: 390.39,
          gd20r: 0
        }
      ],
      design: {
        ts1: 37.5,
        thc1: 18.6,
        omd: 17,
        ts99: -0.9,
        years: "2016-2022",
        nYears: 7
      }
    },
    {
      city: "C\xF3rdoba",
      station: "C\xF3rdoba (aeropuerto)",
      lon: -4.849,
      lat: 37.842,
      alt: 91,
      province: "C\xF3rdoba",
      cteZone: "B4",
      winter: {
        ts99: -1,
        ts975: 0,
        degreeDays: 610,
        windDir: "E",
        windSpeed: 2
      },
      summer: {
        ts1: 41.7,
        thc1: 20.4,
        ts25: 40.1,
        thc25: 20.4,
        ts5: 38.7,
        thc5: 20.1,
        th1: 22.4,
        th25: 21.8,
        th5: 21.3,
        omd: 19.6
      },
      clearSky: {
        jun: 0.5759,
        jul: 0.5559,
        ago: 0.4941,
        sep: 0.3938
      },
      dailyProfile: [
        0.7675,
        0.8299,
        0.8869,
        0.94,
        0.986,
        1,
        0.914,
        0.7459,
        0.599,
        0.4656,
        0.3397,
        0.2304,
        0.1373,
        0.0648,
        0.0189,
        0,
        71e-4,
        0.0486,
        0.1429,
        0.2956,
        0.4368,
        0.5208,
        0.5967,
        0.6748
      ],
      monthly: [
        {
          tmean: 8.656,
          gd15: 203.272,
          gd20c: 351.886,
          gd20r: 0.231
        },
        {
          tmean: 11.003,
          gd15: 132.952,
          gd20c: 256.27,
          gd20r: 1.958
        },
        {
          tmean: 13.385,
          gd15: 100.271,
          gd20c: 218.441,
          gd20r: 13.383
        },
        {
          tmean: 16.628,
          gd15: 46.245,
          gd20c: 136.01,
          gd20r: 34.842
        },
        {
          tmean: 21.384,
          gd15: 13.104,
          gd20c: 65.114,
          gd20r: 108.014
        },
        {
          tmean: 25.708,
          gd15: 0.776,
          gd20c: 17.536,
          gd20r: 188.78
        },
        {
          tmean: 29.524,
          gd15: 4e-3,
          gd20c: 2.798,
          gd20r: 298.03
        },
        {
          tmean: 29.234,
          gd15: 0.01,
          gd20c: 2.685,
          gd20r: 288.936
        },
        {
          tmean: 24.493,
          gd15: 1.592,
          gd20c: 19.244,
          gd20r: 154.046
        },
        {
          tmean: 19.674,
          gd15: 16.569,
          gd20c: 77.669,
          gd20r: 67.556
        },
        {
          tmean: 13.21,
          gd15: 91.616,
          gd20c: 210.241,
          gd20r: 6.526
        },
        {
          tmean: 10.077,
          gd15: 163.902,
          gd20c: 307.938,
          gd20r: 0.313
        }
      ],
      design: {
        ts1: 39.8,
        thc1: 20.3,
        omd: 20.1,
        ts99: 0.6,
        years: "2015-2024",
        nYears: 10
      }
    },
    {
      city: "Ibiza",
      station: "Ibiza (aeropuerto)",
      lon: 1.373,
      lat: 38.873,
      alt: 6,
      province: "Balears, Illes",
      cteZone: "B3",
      winter: {
        ts99: 3.4,
        ts975: 4.6,
        degreeDays: 324,
        windDir: "SW",
        windSpeed: 3.9
      },
      summer: {
        ts1: 31.9,
        thc1: 24,
        ts25: 30.9,
        thc25: 24.3,
        ts5: 30.2,
        thc5: 24,
        th1: 26.1,
        th25: 25.6,
        th5: 25,
        omd: 8.1
      },
      clearSky: {
        jun: 0.7656,
        jul: 0.684,
        ago: 0.6252,
        sep: 0.4699
      },
      dailyProfile: [
        0.8196,
        0.8692,
        0.9047,
        0.9415,
        0.9927,
        1,
        0.8009,
        0.4604,
        0.2782,
        0.17,
        0.0913,
        0.0332,
        69e-4,
        0,
        86e-4,
        0.055,
        0.1209,
        0.2183,
        0.3503,
        0.5025,
        0.5961,
        0.649,
        0.7014,
        0.7523
      ],
      monthly: [
        {
          tmean: 11.703,
          gd15: 111.842,
          gd20c: 257.349,
          gd20r: 0.135
        },
        {
          tmean: 12.23,
          gd15: 87.133,
          gd20c: 219.651,
          gd20r: 0.076
        },
        {
          tmean: 13.723,
          gd15: 59.52,
          gd20c: 195.305,
          gd20r: 0.733
        },
        {
          tmean: 15.637,
          gd15: 26.713,
          gd20c: 132.78,
          gd20r: 1.89
        },
        {
          tmean: 18.985,
          gd15: 5.731,
          gd20c: 56.813,
          gd20r: 25.352
        },
        {
          tmean: 23.233,
          gd15: 0.104,
          gd20c: 8.205,
          gd20r: 105.184
        },
        {
          tmean: 26.382,
          gd15: 0,
          gd20c: 0.474,
          gd20r: 198.329
        },
        {
          tmean: 26.725,
          gd15: 0,
          gd20c: 0.281,
          gd20r: 208.744
        },
        {
          tmean: 23.878,
          gd15: 0.046,
          gd20c: 6.581,
          gd20r: 122.918
        },
        {
          tmean: 20.337,
          gd15: 3.56,
          gd20c: 37.675,
          gd20r: 48.112
        },
        {
          tmean: 16.042,
          gd15: 30.74,
          gd20c: 124.553,
          gd20r: 5.808
        },
        {
          tmean: 13.27,
          gd15: 72.056,
          gd20c: 208.715,
          gd20r: 0.09
        }
      ],
      design: {
        ts1: 30.7,
        thc1: 24.2,
        omd: 8.5,
        ts99: 5.3,
        years: "2015-2024",
        nYears: 10
      }
    },
    {
      city: "Jerez",
      station: "Jerez (aeropuerto)",
      lon: -6.06,
      lat: 36.745,
      alt: 28,
      province: "C\xE1diz",
      cteZone: "A3",
      winter: {
        ts99: 0.2,
        ts975: 1.6,
        degreeDays: 438,
        windDir: "N",
        windSpeed: 2.6
      },
      summer: {
        ts1: 39.1,
        thc1: 22.7,
        ts25: 37.5,
        thc25: 22.6,
        ts5: 36,
        thc5: 22.5,
        th1: 24.9,
        th25: 24.2,
        th5: 23.6,
        omd: 19.3
      },
      clearSky: {
        jun: 0.4713,
        jul: 0.4259,
        ago: 0.3436,
        sep: 0.3001
      },
      dailyProfile: [
        0.8906,
        0.9193,
        0.9484,
        0.9752,
        0.998,
        1,
        0.9031,
        0.7055,
        0.5141,
        0.3652,
        0.2411,
        0.1404,
        0.0666,
        0.0188,
        0,
        0.015,
        0.0664,
        0.1547,
        0.2873,
        0.4482,
        0.5838,
        0.6826,
        0.7619,
        0.8229
      ],
      monthly: [
        {
          tmean: 10.187,
          gd15: 162.31,
          gd20c: 304.701,
          gd20r: 0.505
        },
        {
          tmean: 12.062,
          gd15: 108.665,
          gd20c: 226.644,
          gd20r: 2.29
        },
        {
          tmean: 13.919,
          gd15: 82.646,
          gd20c: 199.183,
          gd20r: 10.676
        },
        {
          tmean: 16.632,
          gd15: 39.564,
          gd20c: 128.249,
          gd20r: 27.212
        },
        {
          tmean: 20.395,
          gd15: 14.659,
          gd20c: 72.219,
          gd20r: 84.45
        },
        {
          tmean: 23.249,
          gd15: 3.451,
          gd20c: 33.523,
          gd20r: 130.988
        },
        {
          tmean: 26.249,
          gd15: 0.296,
          gd20c: 12.843,
          gd20r: 206.57
        },
        {
          tmean: 26.538,
          gd15: 0.246,
          gd20c: 10.253,
          gd20r: 212.928
        },
        {
          tmean: 23.296,
          gd15: 2.524,
          gd20c: 29.272,
          gd20r: 128.144
        },
        {
          tmean: 19.934,
          gd15: 15.297,
          gd20c: 70.472,
          gd20r: 68.415
        },
        {
          tmean: 14.652,
          gd15: 67.753,
          gd20c: 171.099,
          gd20r: 10.663
        },
        {
          tmean: 11.871,
          gd15: 120.828,
          gd20c: 253.081,
          gd20r: 1.075
        }
      ],
      design: {
        ts1: 37.1,
        thc1: 22.5,
        omd: 19.9,
        ts99: 2.2,
        years: "2015-2024",
        nYears: 10
      }
    },
    {
      city: "La Coru\xF1a",
      station: "A Coru\xF1a (observatorio)",
      lon: -8.417,
      lat: 43.367,
      alt: 67,
      province: "Coru\xF1a, A",
      cteZone: "C1",
      winter: {
        ts99: 4.5,
        ts975: 5.5,
        degreeDays: 527,
        windDir: "S",
        windSpeed: 3.7
      },
      summer: {
        ts1: 26.8,
        thc1: 20.2,
        ts25: 24.9,
        thc25: 19.5,
        ts5: 23.6,
        thc5: 19,
        th1: 20.9,
        th25: 20.1,
        th5: 19.6,
        omd: 8.1
      },
      clearSky: {
        jun: 0.8845,
        jul: 0.76,
        ago: 0.6832,
        sep: 0.5948
      },
      dailyProfile: [
        0.9071,
        0.9368,
        0.9621,
        0.9843,
        1,
        0.9921,
        0.9126,
        0.7027,
        0.4425,
        0.2421,
        0.0976,
        76e-4,
        0,
        0.0334,
        0.0842,
        0.1515,
        0.2356,
        0.3301,
        0.4266,
        0.531,
        0.6226,
        0.6929,
        0.7586,
        0.8108
      ],
      monthly: [
        {
          tmean: 11.027,
          gd15: 126.821,
          gd20c: 278.205,
          gd20r: 0.053
        },
        {
          tmean: 11.632,
          gd15: 101.797,
          gd20c: 237.198,
          gd20r: 0.349
        },
        {
          tmean: 12.082,
          gd15: 99.259,
          gd20c: 246.021,
          gd20r: 0.564
        },
        {
          tmean: 13.421,
          gd15: 64.535,
          gd20c: 198.489,
          gd20r: 1.129
        },
        {
          tmean: 15.75,
          gd15: 23.704,
          gd20c: 137.871,
          gd20r: 6.112
        },
        {
          tmean: 17.444,
          gd15: 5.043,
          gd20c: 85.22,
          gd20r: 8.533
        },
        {
          tmean: 19.296,
          gd15: 0.151,
          gd20c: 43.164,
          gd20r: 21.337
        },
        {
          tmean: 19.85,
          gd15: 0.114,
          gd20c: 33.172,
          gd20r: 28.52
        },
        {
          tmean: 18.725,
          gd15: 1.666,
          gd20c: 56.2,
          gd20r: 17.95
        },
        {
          tmean: 16.806,
          gd15: 13.847,
          gd20c: 106.892,
          gd20r: 7.871
        },
        {
          tmean: 13.742,
          gd15: 57.94,
          gd20c: 188.78,
          gd20r: 1.042
        },
        {
          tmean: 12.307,
          gd15: 91.57,
          gd20c: 238.522,
          gd20r: 0.03
        }
      ],
      design: {
        ts1: 24.9,
        thc1: 19.1,
        omd: 9.6,
        ts99: 6,
        years: "2016-2024",
        nYears: 9
      }
    },
    {
      city: "Las Palmas",
      station: "Gran Canaria (Gando)",
      lon: -15.387,
      lat: 27.932,
      alt: 24,
      province: "Palmas, Las",
      cteZone: "\u03B13",
      winter: {
        ts99: 13.8,
        ts975: 14.5,
        degreeDays: 1,
        windDir: "N",
        windSpeed: 5.3
      },
      summer: {
        ts1: 31.1,
        thc1: 20.6,
        ts25: 29.5,
        thc25: 20.6,
        ts5: 28.2,
        thc5: 21.1,
        th1: 23.2,
        th25: 22.6,
        th5: 22.1,
        omd: 7.1
      },
      clearSky: {
        jun: 0.58,
        jul: 0.5678,
        ago: 0.5569,
        sep: 0.4951
      },
      dailyProfile: [
        0.9219,
        0.9447,
        0.9301,
        0.9387,
        0.9748,
        1,
        0.9697,
        0.7919,
        0.5807,
        0.3943,
        0.2445,
        0.1134,
        0.0195,
        0,
        0.0542,
        0.1171,
        0.2235,
        0.4015,
        0.6244,
        0.7871,
        0.833,
        0.8463,
        0.8939,
        0.9191
      ],
      monthly: [
        {
          tmean: 18.33,
          gd15: 1.152,
          gd20c: 61.923,
          gd20r: 10.144
        },
        {
          tmean: 18.293,
          gd15: 1.967,
          gd20c: 59.311,
          gd20r: 11.372
        },
        {
          tmean: 18.68,
          gd15: 0.694,
          gd20c: 55.985,
          gd20r: 15.064
        },
        {
          tmean: 19.76,
          gd15: 0.085,
          gd20c: 33.62,
          gd20r: 26.433
        },
        {
          tmean: 21.011,
          gd15: 0,
          gd20c: 14.364,
          gd20r: 45.694
        },
        {
          tmean: 22.453,
          gd15: 0,
          gd20c: 3.028,
          gd20r: 76.613
        },
        {
          tmean: 24.015,
          gd15: 0,
          gd20c: 0.118,
          gd20r: 124.583
        },
        {
          tmean: 24.937,
          gd15: 0,
          gd20c: 0,
          gd20r: 153.054
        },
        {
          tmean: 24.105,
          gd15: 0,
          gd20c: 4e-3,
          gd20r: 123.149
        },
        {
          tmean: 23.383,
          gd15: 0,
          gd20c: 1.37,
          gd20r: 106.254
        },
        {
          tmean: 21.406,
          gd15: 0.017,
          gd20c: 11.896,
          gd20r: 54.077
        },
        {
          tmean: 19.52,
          gd15: 0.11,
          gd20c: 35.914,
          gd20r: 21.036
        }
      ],
      design: {
        ts1: 29.7,
        thc1: 19.9,
        omd: 8.3,
        ts99: 14.7,
        years: "2015-2024",
        nYears: 10
      }
    },
    {
      city: "Logro\xF1o",
      station: "Logro\xF1o (Agoncillo)",
      lon: -2.333,
      lat: 42.45,
      alt: 363,
      province: "Rioja, La",
      cteZone: "D2",
      winter: {
        ts99: -2.4,
        ts975: -0.9,
        degreeDays: 1180,
        windDir: "W",
        windSpeed: 2.6
      },
      summer: {
        ts1: 36.5,
        thc1: 20,
        ts25: 34.6,
        thc25: 19.8,
        ts5: 32.9,
        thc5: 19.4,
        th1: 21.6,
        th25: 21,
        th5: 20.4,
        omd: 18.1
      },
      clearSky: {
        jun: 0.7456,
        jul: 0.6669,
        ago: 0.5929,
        sep: 0.4779
      },
      dailyProfile: [
        0.847,
        0.8897,
        0.9299,
        0.9649,
        0.9942,
        1,
        0.9238,
        0.7955,
        0.6623,
        0.5297,
        0.4075,
        0.2932,
        0.1902,
        0.0979,
        0.0305,
        0,
        0.0138,
        0.0714,
        0.1854,
        0.365,
        0.5295,
        0.625,
        0.6996,
        0.7577
      ],
      monthly: [
        {
          tmean: 5.953,
          gd15: 281.462,
          gd20c: 435.478,
          gd20r: 0.017
        },
        {
          tmean: 7.542,
          gd15: 214.256,
          gd20c: 352.305,
          gd20r: 0.119
        },
        {
          tmean: 10.043,
          gd15: 169.123,
          gd20c: 310.749,
          gd20r: 2.093
        },
        {
          tmean: 12.674,
          gd15: 104.424,
          gd20c: 226.563,
          gd20r: 6.791
        },
        {
          tmean: 16.611,
          gd15: 44.212,
          gd20c: 138.718,
          gd20r: 33.666
        },
        {
          tmean: 20.714,
          gd15: 9.403,
          gd20c: 60.991,
          gd20r: 82.422
        },
        {
          tmean: 23.222,
          gd15: 1.767,
          gd20c: 28.32,
          gd20r: 128.201
        },
        {
          tmean: 23.17,
          gd15: 2.119,
          gd20c: 29.13,
          gd20r: 127.396
        },
        {
          tmean: 19.06,
          gd15: 15.841,
          gd20c: 79.128,
          gd20r: 50.933
        },
        {
          tmean: 14.858,
          gd15: 65.001,
          gd20c: 174.415,
          gd20r: 15.024
        },
        {
          tmean: 9.756,
          gd15: 163.291,
          gd20c: 307.57,
          gd20r: 0.257
        },
        {
          tmean: 6.89,
          gd15: 251.99,
          gd20c: 406.411,
          gd20r: 0
        }
      ],
      design: {
        ts1: 34.2,
        thc1: 19.7,
        omd: 18.5,
        ts99: -0.2,
        years: "2015-2024",
        nYears: 10
      }
    },
    {
      city: "Madrid",
      station: "Madrid (Barajas)",
      lon: -3.556,
      lat: 40.467,
      alt: 610,
      province: "Madrid",
      cteZone: "D3",
      winter: {
        ts99: -4.2,
        ts975: -2.8,
        degreeDays: 1150,
        windDir: "N",
        windSpeed: 2.7
      },
      summer: {
        ts1: 38.6,
        thc1: 18.8,
        ts25: 37.3,
        thc25: 18.6,
        ts5: 35.9,
        thc5: 18.4,
        th1: 20.3,
        th25: 19.8,
        th5: 19.2,
        omd: 17.4
      },
      clearSky: {
        jun: 0.7485,
        jul: 0.6726,
        ago: 0.6734,
        sep: 0.5043
      },
      dailyProfile: [
        0.7172,
        0.7875,
        0.8554,
        0.9187,
        0.9716,
        1,
        0.9362,
        0.7666,
        0.6035,
        0.4607,
        0.3367,
        0.2287,
        0.1371,
        0.0697,
        0.0245,
        0,
        47e-4,
        0.0374,
        0.0968,
        0.2014,
        0.3253,
        0.4289,
        0.5288,
        0.6168
      ],
      monthly: [
        {
          tmean: 5.319,
          gd15: 300.843,
          gd20c: 455.096,
          gd20r: 0
        },
        {
          tmean: 7.615,
          gd15: 212.64,
          gd20c: 350.271,
          gd20r: 0.099
        },
        {
          tmean: 10.359,
          gd15: 163.987,
          gd20c: 302.072,
          gd20r: 3.197
        },
        {
          tmean: 13.498,
          gd15: 92.657,
          gd20c: 207.4,
          gd20r: 12.344
        },
        {
          tmean: 18.346,
          gd15: 33.031,
          gd20c: 107.707,
          gd20r: 56.428
        },
        {
          tmean: 23.515,
          gd15: 4.73,
          gd20c: 34.896,
          gd20r: 140.342
        },
        {
          tmean: 27.755,
          gd15: 0.265,
          gd20c: 8.041,
          gd20r: 248.45
        },
        {
          tmean: 26.793,
          gd15: 0.475,
          gd20c: 10.27,
          gd20r: 220.868
        },
        {
          tmean: 20.93,
          gd15: 9.986,
          gd20c: 55.281,
          gd20r: 83.185
        },
        {
          tmean: 15.806,
          gd15: 53.047,
          gd20c: 153.945,
          gd20r: 23.936
        },
        {
          tmean: 9.93,
          gd15: 160.383,
          gd20c: 302.442,
          gd20r: 0.339
        },
        {
          tmean: 6.834,
          gd15: 253.764,
          gd20c: 408.143,
          gd20r: 0
        }
      ],
      design: {
        ts1: 37,
        thc1: 18.6,
        omd: 17.8,
        ts99: -2.1,
        years: "2015-2024",
        nYears: 10
      }
    },
    {
      city: "Mah\xF3n",
      station: "Menorca (aeropuerto)",
      lon: 4.219,
      lat: 39.863,
      alt: 91,
      province: "Balears, Illes",
      cteZone: "B3",
      winter: {
        ts99: 3.6,
        ts975: 4.8,
        degreeDays: 445,
        windDir: "N",
        windSpeed: 4.5
      },
      summer: {
        ts1: 32.9,
        thc1: 22.6,
        ts25: 31.8,
        thc25: 22.6,
        ts5: 30.8,
        thc5: 22.3,
        th1: 25.7,
        th25: 24.9,
        th5: 24.3,
        omd: 10.1
      },
      clearSky: {
        jun: 0.8166,
        jul: 0.7868,
        ago: 0.6943,
        sep: 0.4905
      },
      dailyProfile: [
        0.9082,
        0.9367,
        0.9591,
        0.9829,
        1,
        0.9809,
        0.7825,
        0.5319,
        0.331,
        0.1917,
        0.0991,
        0.0346,
        8e-3,
        0,
        33e-4,
        0.0402,
        0.1132,
        0.2175,
        0.364,
        0.5527,
        0.6818,
        0.7482,
        0.7973,
        0.8339
      ],
      monthly: [
        {
          tmean: 10.942,
          gd15: 130.258,
          gd20c: 280.826,
          gd20r: 0.024
        },
        {
          tmean: 11.099,
          gd15: 114.638,
          gd20c: 251.591,
          gd20r: 8e-3
        },
        {
          tmean: 12.621,
          gd15: 85.761,
          gd20c: 229.023,
          gd20r: 0.282
        },
        {
          tmean: 14.706,
          gd15: 45.982,
          gd20c: 161.553,
          gd20r: 2.745
        },
        {
          tmean: 18.282,
          gd15: 9.151,
          gd20c: 77.267,
          gd20r: 23.997
        },
        {
          tmean: 22.845,
          gd15: 0.303,
          gd20c: 13.794,
          gd20r: 99.138
        },
        {
          tmean: 25.88,
          gd15: 0,
          gd20c: 1.144,
          gd20r: 183.423
        },
        {
          tmean: 25.842,
          gd15: 0,
          gd20c: 1.169,
          gd20r: 182.268
        },
        {
          tmean: 23.051,
          gd15: 0.194,
          gd20c: 12.228,
          gd20r: 103.755
        },
        {
          tmean: 19.551,
          gd15: 4.371,
          gd20c: 47.419,
          gd20r: 33.493
        },
        {
          tmean: 15.191,
          gd15: 39.137,
          gd20c: 147.076,
          gd20r: 2.793
        },
        {
          tmean: 12.587,
          gd15: 85.933,
          gd20c: 229.806,
          gd20r: 0.014
        }
      ],
      design: {
        ts1: 31.6,
        thc1: 22.5,
        omd: 10.3,
        ts99: 5.3,
        years: "2015-2024",
        nYears: 10
      }
    },
    {
      city: "M\xE1laga",
      station: "M\xE1laga (aeropuerto)",
      lon: -4.499,
      lat: 36.675,
      alt: 16,
      province: "M\xE1laga",
      cteZone: "A3",
      winter: {
        ts99: 4.6,
        ts975: 5.8,
        degreeDays: 213,
        windDir: "WNW",
        windSpeed: 4.2
      },
      summer: {
        ts1: 37.3,
        thc1: 20.9,
        ts25: 34.6,
        thc25: 20.2,
        ts5: 32.5,
        thc5: 21.1,
        th1: 25.4,
        th25: 24.8,
        th5: 24.3,
        omd: 12.1
      },
      clearSky: {
        jun: 0.5318,
        jul: 0.5159,
        ago: 0.4696,
        sep: 0.3839
      },
      dailyProfile: [
        0.9292,
        0.9552,
        0.9742,
        0.9916,
        1,
        0.989,
        0.9369,
        0.7902,
        0.5985,
        0.4182,
        0.27,
        0.1639,
        0.0906,
        0.0328,
        34e-4,
        0,
        0.0374,
        0.1443,
        0.2931,
        0.4695,
        0.5964,
        0.6501,
        0.7102,
        0.7836
      ],
      monthly: [
        {
          tmean: 12.672,
          gd15: 92.641,
          gd20c: 228.38,
          gd20r: 1.217
        },
        {
          tmean: 13.801,
          gd15: 60.827,
          gd20c: 177.224,
          gd20r: 2.087
        },
        {
          tmean: 15.399,
          gd15: 43.167,
          gd20c: 152.32,
          gd20r: 9.686
        },
        {
          tmean: 17.408,
          gd15: 15.925,
          gd20c: 95.638,
          gd20r: 17.869
        },
        {
          tmean: 20.61,
          gd15: 2.598,
          gd20c: 39.374,
          gd20r: 58.274
        },
        {
          tmean: 24.294,
          gd15: 0.031,
          gd20c: 5.393,
          gd20r: 134.208
        },
        {
          tmean: 27.042,
          gd15: 0,
          gd20c: 0.133,
          gd20r: 218.438
        },
        {
          tmean: 27.461,
          gd15: 0,
          gd20c: 0.044,
          gd20r: 231.331
        },
        {
          tmean: 24.543,
          gd15: 1e-3,
          gd20c: 3.453,
          gd20r: 139.739
        },
        {
          tmean: 20.49,
          gd15: 3.82,
          gd20c: 38.816,
          gd20r: 54.008
        },
        {
          tmean: 16.314,
          gd15: 28.947,
          gd20c: 120.194,
          gd20r: 9.618
        },
        {
          tmean: 13.775,
          gd15: 66.916,
          gd20c: 194.477,
          gd20r: 1.507
        }
      ],
      design: {
        ts1: 34.1,
        thc1: 20.3,
        omd: 13.3,
        ts99: 6.4,
        years: "2015-2024",
        nYears: 10
      }
    },
    {
      city: "Oviedo",
      station: "Oviedo",
      lon: -5.867,
      lat: 43.35,
      alt: 339,
      province: "Asturias",
      cteZone: "D1",
      winter: {
        ts99: 0.2,
        ts975: 1.5,
        degreeDays: 1038,
        windDir: "S",
        windSpeed: 2.3
      },
      summer: {
        ts1: 29,
        thc1: 21.5,
        ts25: 26.6,
        thc25: 20.4,
        ts5: 25,
        thc5: 19.7,
        th1: 22.1,
        th25: 20.9,
        th5: 20.1,
        omd: 11
      },
      clearSky: {
        jun: 0.9054,
        jul: 0.788,
        ago: 0.7099,
        sep: 0.607
      },
      dailyProfile: [
        0.8909,
        0.9253,
        0.9517,
        0.9761,
        0.9962,
        1,
        0.9547,
        0.8431,
        0.6793,
        0.485,
        0.2908,
        0.1315,
        0.0334,
        0,
        0.0165,
        0.0772,
        0.1613,
        0.2658,
        0.3902,
        0.5118,
        0.6155,
        0.6929,
        0.7547,
        0.801
      ],
      monthly: [
        {
          tmean: 7.893,
          gd15: 224.459,
          gd20c: 375.447,
          gd20r: 0.143
        },
        {
          tmean: 9.367,
          gd15: 166.499,
          gd20c: 300.838,
          gd20r: 0.288
        },
        {
          tmean: 9.889,
          gd15: 168.585,
          gd20c: 314.564,
          gd20r: 1.135
        },
        {
          tmean: 11.505,
          gd15: 120.705,
          gd20c: 256.24,
          gd20r: 1.396
        },
        {
          tmean: 14.469,
          gd15: 60.149,
          gd20c: 180.022,
          gd20r: 8.556
        },
        {
          tmean: 16.528,
          gd15: 21.758,
          gd20c: 119.308,
          gd20r: 15.156
        },
        {
          tmean: 18.925,
          gd15: 3.049,
          gd20c: 64.292,
          gd20r: 30.961
        },
        {
          tmean: 19.179,
          gd15: 3.528,
          gd20c: 58.349,
          gd20r: 32.892
        },
        {
          tmean: 17.377,
          gd15: 14.601,
          gd20c: 97.035,
          gd20r: 18.345
        },
        {
          tmean: 14.747,
          gd15: 52.375,
          gd20c: 169.525,
          gd20r: 6.671
        },
        {
          tmean: 10.503,
          gd15: 142.642,
          gd20c: 285.193,
          gd20r: 0.28
        },
        {
          tmean: 9.566,
          gd15: 173.334,
          gd20c: 323.545,
          gd20r: 0.102
        }
      ],
      design: {
        ts1: 26.5,
        thc1: 20.1,
        omd: 12.3,
        ts99: 2,
        years: "2016-2022",
        nYears: 7
      }
    },
    {
      city: "Palma de Mallorca",
      station: "Palma (Son Sant Joan)",
      lon: 2.733,
      lat: 39.55,
      alt: 8,
      province: "Balears, Illes",
      cteZone: "B3",
      winter: {
        ts99: 0.2,
        ts975: 1.6,
        degreeDays: 503,
        windDir: "ENE",
        windSpeed: 2.9
      },
      summer: {
        ts1: 34.9,
        thc1: 22.1,
        ts25: 33.2,
        thc25: 22.6,
        ts5: 32.1,
        thc5: 22.6,
        th1: 25.8,
        th25: 25.1,
        th5: 24.5,
        omd: 12.9
      },
      clearSky: {
        jun: 0.8732,
        jul: 0.8415,
        ago: 0.7159,
        sep: 0.5103
      },
      dailyProfile: [
        0.8453,
        0.8961,
        0.9424,
        0.9718,
        0.9978,
        1,
        0.8331,
        0.5655,
        0.3314,
        0.1583,
        0.0632,
        0.0333,
        0.0111,
        0,
        81e-4,
        0.0429,
        0.0865,
        0.1624,
        0.2661,
        0.3929,
        0.5106,
        0.6001,
        0.6839,
        0.7532
      ],
      monthly: [
        {
          tmean: 10.258,
          gd15: 156.108,
          gd20c: 302.065,
          gd20r: 0.051
        },
        {
          tmean: 10.845,
          gd15: 128.023,
          gd20c: 258.92,
          gd20r: 0.226
        },
        {
          tmean: 12.813,
          gd15: 92.609,
          gd20c: 224.415,
          gd20r: 1.616
        },
        {
          tmean: 15.176,
          gd15: 51.586,
          gd20c: 152.031,
          gd20r: 7.326
        },
        {
          tmean: 18.861,
          gd15: 15.98,
          gd20c: 75.212,
          gd20r: 39.901
        },
        {
          tmean: 23.443,
          gd15: 1.067,
          gd20c: 17.67,
          gd20r: 120.972
        },
        {
          tmean: 26.68,
          gd15: 0,
          gd20c: 2.322,
          gd20r: 209.416
        },
        {
          tmean: 26.488,
          gd15: 0,
          gd20c: 2.332,
          gd20r: 203.451
        },
        {
          tmean: 23.204,
          gd15: 0.948,
          gd20c: 18.497,
          gd20r: 114.627
        },
        {
          tmean: 19.365,
          gd15: 13.198,
          gd20c: 66.847,
          gd20r: 47.172
        },
        {
          tmean: 14.691,
          gd15: 59.835,
          gd20c: 165.438,
          gd20r: 6.169
        },
        {
          tmean: 11.83,
          gd15: 115.558,
          gd20c: 253.428,
          gd20r: 0.156
        }
      ],
      design: {
        ts1: 33,
        thc1: 22.5,
        omd: 13.4,
        ts99: 2.2,
        years: "2015-2024",
        nYears: 10
      }
    },
    {
      city: "Salamanca",
      station: "Salamanca (Matac\xE1n)",
      lon: -5.502,
      lat: 40.952,
      alt: 791,
      province: "Salamanca",
      cteZone: "D2",
      winter: {
        ts99: -6.4,
        ts975: -5.1,
        degreeDays: 1595,
        windDir: "W",
        windSpeed: 3.3
      },
      summer: {
        ts1: 35.9,
        thc1: 19.3,
        ts25: 34.4,
        thc25: 18.9,
        ts5: 32.8,
        thc5: 18.5,
        th1: 20.7,
        th25: 19.9,
        th5: 19.2,
        omd: 21.5
      },
      clearSky: {
        jun: 0.7902,
        jul: 0.7537,
        ago: 0.6922,
        sep: 0.54
      },
      dailyProfile: [
        0.8477,
        0.8954,
        0.9347,
        0.9691,
        0.9995,
        1,
        0.8978,
        0.7226,
        0.5548,
        0.398,
        0.2612,
        0.1546,
        0.0818,
        0.0308,
        17e-4,
        0,
        0.02,
        0.0672,
        0.1729,
        0.3542,
        0.5264,
        0.6335,
        0.7092,
        0.7727
      ],
      monthly: [
        {
          tmean: 3.51,
          gd15: 356.585,
          gd20c: 511.183,
          gd20r: 7e-3
        },
        {
          tmean: 5.551,
          gd15: 269.213,
          gd20c: 408.635,
          gd20r: 0.03
        },
        {
          tmean: 7.94,
          gd15: 230.687,
          gd20c: 375.431,
          gd20r: 1.575
        },
        {
          tmean: 11.048,
          gd15: 147.087,
          gd20c: 274.754,
          gd20r: 6.198
        },
        {
          tmean: 15.279,
          gd15: 74.666,
          gd20c: 176.132,
          gd20r: 29.771
        },
        {
          tmean: 19.396,
          gd15: 27.52,
          gd20c: 94.002,
          gd20r: 75.896
        },
        {
          tmean: 22.295,
          gd15: 12.354,
          gd20c: 62.004,
          gd20r: 133.15
        },
        {
          tmean: 21.619,
          gd15: 16.381,
          gd20c: 70.793,
          gd20r: 120.992
        },
        {
          tmean: 17.18,
          gd15: 49.842,
          gd20c: 133.755,
          gd20r: 49.159
        },
        {
          tmean: 13.235,
          gd15: 108.788,
          gd20c: 226.936,
          gd20r: 17.233
        },
        {
          tmean: 7.833,
          gd15: 220.951,
          gd20c: 365.402,
          gd20r: 0.404
        },
        {
          tmean: 5.064,
          gd15: 308.627,
          gd20c: 463.026,
          gd20r: 0
        }
      ],
      design: {
        ts1: 34,
        thc1: 18.8,
        omd: 21.9,
        ts99: -4.5,
        years: "2015-2024",
        nYears: 10
      }
    },
    {
      city: "Santander",
      station: "Santander (ciudad)",
      lon: -3.8,
      lat: 43.483,
      alt: 59,
      province: "Cantabria",
      cteZone: "C1",
      winter: {
        ts99: 4.2,
        ts975: 5.2,
        degreeDays: 591,
        windDir: "SSW",
        windSpeed: 5.2
      },
      summer: {
        ts1: 25.7,
        thc1: 21.2,
        ts25: 24.2,
        thc25: 20.9,
        ts5: 23.3,
        thc5: 20.4,
        th1: 22.1,
        th25: 21.5,
        th5: 20.9,
        omd: 6.2
      },
      clearSky: {
        jun: 0.8172,
        jul: 0.6868,
        ago: 0.6399,
        sep: 0.551
      },
      dailyProfile: [
        0.8764,
        0.8914,
        0.9268,
        0.9599,
        1,
        0.9979,
        0.8631,
        0.6061,
        0.3446,
        0.1668,
        0.0922,
        0.0487,
        0.0103,
        0,
        0.0265,
        0.0626,
        0.1402,
        0.2552,
        0.4253,
        0.58,
        0.6752,
        0.7295,
        0.7748,
        0.8228
      ],
      monthly: [
        {
          tmean: 10.462,
          gd15: 146.004,
          gd20c: 295.961,
          gd20r: 0.293
        },
        {
          tmean: 11.238,
          gd15: 113.746,
          gd20c: 248.541,
          gd20r: 0.505
        },
        {
          tmean: 11.905,
          gd15: 105.987,
          gd20c: 252.198,
          gd20r: 1.262
        },
        {
          tmean: 13.035,
          gd15: 72.617,
          gd20c: 210.937,
          gd20r: 1.972
        },
        {
          tmean: 15.126,
          gd15: 27.351,
          gd20c: 153.079,
          gd20r: 1.98
        },
        {
          tmean: 17.756,
          gd15: 3.371,
          gd20c: 73.078,
          gd20r: 5.765
        },
        {
          tmean: 19.981,
          gd15: 0.094,
          gd20c: 26.033,
          gd20r: 25.448
        },
        {
          tmean: 20.476,
          gd15: 0.067,
          gd20c: 19.709,
          gd20r: 34.462
        },
        {
          tmean: 19.062,
          gd15: 1.907,
          gd20c: 48.037,
          gd20r: 19.901
        },
        {
          tmean: 17.027,
          gd15: 15.146,
          gd20c: 104.864,
          gd20r: 12.693
        },
        {
          tmean: 13.81,
          gd15: 57.999,
          gd20c: 187.247,
          gd20r: 1.544
        },
        {
          tmean: 12.014,
          gd15: 101.393,
          gd20c: 247.64,
          gd20r: 0.068
        }
      ],
      design: {
        ts1: 24.6,
        thc1: 19.8,
        omd: 8.4,
        ts99: 5.7,
        years: "2016-2024",
        nYears: 9
      }
    },
    {
      city: "Santiago",
      station: "Santiago (aeropuerto)",
      lon: -8.415,
      lat: 42.896,
      alt: 370,
      province: "Coru\xF1a, A",
      cteZone: "D1",
      winter: {
        ts99: 0,
        ts975: 1.2,
        degreeDays: 1098,
        windDir: "S",
        windSpeed: 2.9
      },
      summer: {
        ts1: 31.2,
        thc1: 21.1,
        ts25: 29,
        thc25: 20.4,
        ts5: 26.8,
        thc5: 19.8,
        th1: 22.1,
        th25: 21,
        th5: 20.1,
        omd: 15
      },
      clearSky: {
        jun: 0.7889,
        jul: 0.7162,
        ago: 0.6094,
        sep: 0.5175
      },
      dailyProfile: [
        0.9123,
        0.9405,
        0.965,
        0.9843,
        1,
        0.9911,
        0.9306,
        0.7997,
        0.6288,
        0.4606,
        0.3091,
        0.1707,
        0.0816,
        0.0305,
        0,
        0.0156,
        0.0801,
        0.1709,
        0.311,
        0.4767,
        0.6085,
        0.6961,
        0.7596,
        0.8087
      ],
      monthly: [
        {
          tmean: 7.761,
          gd15: 225.053,
          gd20c: 379.411,
          gd20r: 0
        },
        {
          tmean: 8.588,
          gd15: 184.575,
          gd20c: 322.813,
          gd20r: 0.094
        },
        {
          tmean: 9.483,
          gd15: 179.198,
          gd20c: 326.875,
          gd20r: 0.85
        },
        {
          tmean: 11.61,
          gd15: 124.708,
          gd20c: 256.988,
          gd20r: 5.292
        },
        {
          tmean: 14.337,
          gd15: 70.43,
          gd20c: 189.85,
          gd20r: 14.289
        },
        {
          tmean: 16.453,
          gd15: 32.012,
          gd20c: 130.146,
          gd20r: 23.749
        },
        {
          tmean: 18.782,
          gd15: 9.088,
          gd20c: 81.007,
          gd20r: 43.236
        },
        {
          tmean: 18.916,
          gd15: 9.279,
          gd20c: 76.872,
          gd20r: 43.279
        },
        {
          tmean: 16.882,
          gd15: 23.514,
          gd20c: 115.887,
          gd20r: 22.333
        },
        {
          tmean: 14.473,
          gd15: 56.018,
          gd20c: 179.076,
          gd20r: 7.724
        },
        {
          tmean: 10.84,
          gd15: 131.406,
          gd20c: 274.961,
          gd20r: 0.167
        },
        {
          tmean: 9.303,
          gd15: 177.384,
          gd20c: 331.602,
          gd20r: 0
        }
      ],
      design: {
        ts1: 28.7,
        thc1: 20,
        omd: 16.2,
        ts99: 1.7,
        years: "2015-2024",
        nYears: 10
      }
    },
    {
      city: "Sevilla",
      station: "Sevilla (aeropuerto)",
      lon: -5.893,
      lat: 37.418,
      alt: 34,
      province: "Sevilla",
      cteZone: "B4",
      winter: {
        ts99: 1.9,
        ts975: 3,
        degreeDays: 390,
        windDir: "NE",
        windSpeed: 2.8
      },
      summer: {
        ts1: 40.6,
        thc1: 20.6,
        ts25: 39,
        thc25: 20.7,
        ts5: 37.5,
        thc5: 20.4,
        th1: 23.2,
        th25: 22.5,
        th5: 22,
        omd: 17.6
      },
      clearSky: {
        jun: 0.5073,
        jul: 0.4806,
        ago: 0.3843,
        sep: 0.318
      },
      dailyProfile: [
        0.806,
        0.8602,
        0.9101,
        0.9548,
        0.9892,
        1,
        0.9279,
        0.7756,
        0.6127,
        0.4638,
        0.3369,
        0.2261,
        0.133,
        0.0648,
        0.0199,
        0,
        0.0126,
        0.0619,
        0.1636,
        0.3064,
        0.439,
        0.5472,
        0.6423,
        0.7196
      ],
      monthly: [
        {
          tmean: 10.474,
          gd15: 150.422,
          gd20c: 295.5,
          gd20r: 0.199
        },
        {
          tmean: 12.367,
          gd15: 96.004,
          gd20c: 216.866,
          gd20r: 1.584
        },
        {
          tmean: 14.601,
          gd15: 66.545,
          gd20c: 180.475,
          gd20r: 13.12
        },
        {
          tmean: 17.544,
          gd15: 28.019,
          gd20c: 109.312,
          gd20r: 35.619
        },
        {
          tmean: 21.587,
          gd15: 6.487,
          gd20c: 50.335,
          gd20r: 99.543
        },
        {
          tmean: 25.33,
          gd15: 0.22,
          gd20c: 13.305,
          gd20r: 173.21
        },
        {
          tmean: 28.309,
          gd15: 1e-3,
          gd20c: 2.659,
          gd20r: 260.241
        },
        {
          tmean: 28.656,
          gd15: 0,
          gd20c: 1.109,
          gd20r: 269.434
        },
        {
          tmean: 24.651,
          gd15: 0.233,
          gd20c: 11.624,
          gd20r: 151.141
        },
        {
          tmean: 20.938,
          gd15: 6.158,
          gd20c: 48.274,
          gd20r: 77.345
        },
        {
          tmean: 14.845,
          gd15: 55.634,
          gd20c: 162.488,
          gd20r: 7.84
        },
        {
          tmean: 12.167,
          gd15: 106.367,
          gd20c: 243.432,
          gd20r: 0.624
        }
      ],
      design: {
        ts1: 38.6,
        thc1: 20.6,
        omd: 18,
        ts99: 3.7,
        years: "2015-2024",
        nYears: 9
      }
    },
    {
      city: "Teruel",
      station: "Teruel",
      lon: -1.117,
      lat: 40.35,
      alt: 902,
      province: "Teruel",
      cteZone: "D2",
      winter: {
        ts99: -7.5,
        ts975: -5.6,
        degreeDays: 1563,
        windDir: "N",
        windSpeed: 1.7
      },
      summer: {
        ts1: 36.5,
        thc1: 18.2,
        ts25: 35.1,
        thc25: 18.2,
        ts5: 33.5,
        thc5: 18.1,
        th1: 20.8,
        th25: 20.1,
        th5: 19.4,
        omd: 20.4
      },
      clearSky: {
        jun: 0.8128,
        jul: 0.7634,
        ago: 0.7127,
        sep: 0.527
      },
      dailyProfile: [
        0.7764,
        0.8327,
        0.8855,
        0.9338,
        0.9728,
        1,
        0.9551,
        0.7794,
        0.5911,
        0.4164,
        0.2574,
        0.1374,
        0.0635,
        0.0197,
        0,
        59e-4,
        0.0449,
        0.1213,
        0.2248,
        0.3707,
        0.478,
        0.5582,
        0.6278,
        0.6955
      ],
      monthly: [
        {
          tmean: 2.931,
          gd15: 374.882,
          gd20c: 529.163,
          gd20r: 0.023
        },
        {
          tmean: 6.148,
          gd15: 256.203,
          gd20c: 390.691,
          gd20r: 0.409
        },
        {
          tmean: 8.365,
          gd15: 221.415,
          gd20c: 363.337,
          gd20r: 2.657
        },
        {
          tmean: 10.869,
          gd15: 150.259,
          gd20c: 279.456,
          gd20r: 5.52
        },
        {
          tmean: 15.461,
          gd15: 72.244,
          gd20c: 171.896,
          gd20r: 31.172
        },
        {
          tmean: 20.127,
          gd15: 21.548,
          gd20c: 81.084,
          gd20r: 84.907
        },
        {
          tmean: 23.711,
          gd15: 4.881,
          gd20c: 39.908,
          gd20r: 154.948
        },
        {
          tmean: 22.799,
          gd15: 5.602,
          gd20c: 44.28,
          gd20r: 131.048
        },
        {
          tmean: 18.206,
          gd15: 30.774,
          gd20c: 103.426,
          gd20r: 49.601
        },
        {
          tmean: 13.05,
          gd15: 114.254,
          gd20c: 230.92,
          gd20r: 15.457
        },
        {
          tmean: 7.381,
          gd15: 233.672,
          gd20c: 379.009,
          gd20r: 0.427
        },
        {
          tmean: 4.854,
          gd15: 315.622,
          gd20c: 469.537,
          gd20r: 0.014
        }
      ],
      design: {
        ts1: 34.7,
        thc1: 18.2,
        omd: 21,
        ts99: -4.7,
        years: "2017-2021",
        nYears: 5
      }
    },
    {
      city: "Valencia",
      station: "Valencia (Manises)",
      lon: -0.482,
      lat: 39.489,
      alt: 69,
      province: "Valencia/Val\xE8ncia",
      cteZone: "B3",
      winter: {
        ts99: 0.6,
        ts975: 1.8,
        degreeDays: 485,
        windDir: "W",
        windSpeed: 3.6
      },
      summer: {
        ts1: 34.7,
        thc1: 21.2,
        ts25: 33.1,
        thc25: 22.1,
        ts5: 32,
        thc5: 22.4,
        th1: 25.3,
        th25: 24.7,
        th5: 24.2,
        omd: 11.8
      },
      clearSky: {
        jun: 0.9326,
        jul: 0.8841,
        ago: 0.7966,
        sep: 0.5882
      },
      dailyProfile: [
        0.7906,
        0.8493,
        0.9015,
        0.9488,
        0.9851,
        1,
        0.9057,
        0.6862,
        0.4516,
        0.2454,
        0.1046,
        0.032,
        95e-4,
        0,
        0.018,
        0.0588,
        0.1205,
        0.2097,
        0.317,
        0.4401,
        0.5292,
        0.5853,
        0.6426,
        0.7018
      ],
      monthly: [
        {
          tmean: 10.281,
          gd15: 162.804,
          gd20c: 302.711,
          gd20r: 1.418
        },
        {
          tmean: 11.586,
          gd15: 116.758,
          gd20c: 240.336,
          gd20r: 2.675
        },
        {
          tmean: 13.587,
          gd15: 84.577,
          gd20c: 208.026,
          gd20r: 9.223
        },
        {
          tmean: 15.67,
          gd15: 42.042,
          gd20c: 142.692,
          gd20r: 12.783
        },
        {
          tmean: 19.755,
          gd15: 7.668,
          gd20c: 59.351,
          gd20r: 51.757
        },
        {
          tmean: 23.881,
          gd15: 0.223,
          gd20c: 11.064,
          gd20r: 127.493
        },
        {
          tmean: 26.926,
          gd15: 0,
          gd20c: 0.444,
          gd20r: 215.156
        },
        {
          tmean: 26.896,
          gd15: 0,
          gd20c: 0.834,
          gd20r: 214.602
        },
        {
          tmean: 23.401,
          gd15: 0.326,
          gd20c: 12.642,
          gd20r: 114.681
        },
        {
          tmean: 19.499,
          gd15: 9.366,
          gd20c: 61.47,
          gd20r: 45.937
        },
        {
          tmean: 14.598,
          gd15: 62.67,
          gd20c: 169.955,
          gd20r: 7.888
        },
        {
          tmean: 11.674,
          gd15: 124.053,
          gd20c: 259.847,
          gd20r: 1.751
        }
      ],
      design: {
        ts1: 32.9,
        thc1: 22.2,
        omd: 12.8,
        ts99: 2.5,
        years: "2015-2024",
        nYears: 10
      }
    },
    {
      city: "Valladolid",
      station: "Valladolid (ciudad)",
      lon: -4.75,
      lat: 41.633,
      alt: 735,
      province: "Valladolid",
      cteZone: "D2",
      winter: {
        ts99: -3.7,
        ts975: -2.7,
        degreeDays: 1438,
        windDir: "S",
        windSpeed: 1.7
      },
      summer: {
        ts1: 36.6,
        thc1: 18.4,
        ts25: 35.1,
        thc25: 17.8,
        ts5: 33.4,
        thc5: 17.5,
        th1: 19.6,
        th25: 19,
        th5: 18.4,
        omd: 18.2
      },
      clearSky: {
        jun: 0.806,
        jul: 0.7342,
        ago: 0.705,
        sep: 0.5457
      },
      dailyProfile: [
        0.7796,
        0.8401,
        0.8899,
        0.9357,
        0.9764,
        1,
        0.9608,
        0.8455,
        0.6943,
        0.5259,
        0.3619,
        0.2256,
        0.1257,
        0.0535,
        0.0108,
        0,
        0.0136,
        0.0622,
        0.1519,
        0.2671,
        0.3905,
        0.498,
        0.5875,
        0.6706
      ],
      monthly: [
        {
          tmean: 4.197,
          gd15: 334.998,
          gd20c: 489.891,
          gd20r: 0
        },
        {
          tmean: 6.648,
          gd15: 238.268,
          gd20c: 378.101,
          gd20r: 0.031
        },
        {
          tmean: 8.831,
          gd15: 202.562,
          gd20c: 347.662,
          gd20r: 1.432
        },
        {
          tmean: 11.61,
          gd15: 132.134,
          gd20c: 258.522,
          gd20r: 6.811
        },
        {
          tmean: 15.687,
          gd15: 64.14,
          gd20c: 163.186,
          gd20r: 29.495
        },
        {
          tmean: 20.219,
          gd15: 19.103,
          gd20c: 76.952,
          gd20r: 83.521
        },
        {
          tmean: 23.731,
          gd15: 3.66,
          gd20c: 35.286,
          gd20r: 150.934
        },
        {
          tmean: 23.506,
          gd15: 4.692,
          gd20c: 36.904,
          gd20r: 145.598
        },
        {
          tmean: 18.814,
          gd15: 20.79,
          gd20c: 88.637,
          gd20r: 53.068
        },
        {
          tmean: 14.33,
          gd15: 76.495,
          gd20c: 191.327,
          gd20r: 15.568
        },
        {
          tmean: 8.386,
          gd15: 201.9,
          gd20c: 348.437,
          gd20r: 0.018
        },
        {
          tmean: 5.461,
          gd15: 295.739,
          gd20c: 450.715,
          gd20r: 0
        }
      ],
      design: {
        ts1: 34.7,
        thc1: 17.9,
        omd: 18.4,
        ts99: -2.2,
        years: "2016-2024",
        nYears: 9
      }
    },
    {
      city: "Vigo",
      station: "Vigo (Peinador)",
      lon: -8.627,
      lat: 42.232,
      alt: 261,
      province: "Pontevedra",
      cteZone: "C1",
      winter: {
        ts99: 1.3,
        ts975: 2.2,
        degreeDays: 854,
        windDir: "S",
        windSpeed: 3.2
      },
      summer: {
        ts1: 32.4,
        thc1: 21.3,
        ts25: 30.2,
        thc25: 20.7,
        ts5: 28.2,
        thc5: 20.1,
        th1: 22.6,
        th25: 21.6,
        th5: 20.7,
        omd: 14.4
      },
      clearSky: {
        jun: 0.4779,
        jul: 0.5265,
        ago: 0.3504,
        sep: 0.287
      },
      dailyProfile: [
        0.8706,
        0.9003,
        0.9333,
        0.9649,
        0.994,
        1,
        0.9311,
        0.8028,
        0.6387,
        0.4469,
        0.2621,
        0.1203,
        0.0323,
        0,
        0.0126,
        0.056,
        0.1183,
        0.2097,
        0.3313,
        0.4791,
        0.5981,
        0.6732,
        0.7335,
        0.7816
      ],
      monthly: [
        {
          tmean: 8.511,
          gd15: 202.086,
          gd20c: 356.158,
          gd20r: 9e-3
        },
        {
          tmean: 9.815,
          gd15: 151.325,
          gd20c: 288.085,
          gd20r: 0.141
        },
        {
          tmean: 10.878,
          gd15: 139.704,
          gd20c: 284.63,
          gd20r: 1.854
        },
        {
          tmean: 13.085,
          gd15: 87.344,
          gd20c: 213.109,
          gd20r: 5.649
        },
        {
          tmean: 15.749,
          gd15: 42.567,
          gd20c: 149.635,
          gd20r: 17.856
        },
        {
          tmean: 17.891,
          gd15: 15.956,
          gd20c: 95.023,
          gd20r: 31.756
        },
        {
          tmean: 20.465,
          gd15: 2.853,
          gd20c: 50.657,
          gd20r: 65.072
        },
        {
          tmean: 20.346,
          gd15: 3.016,
          gd20c: 50.367,
          gd20r: 61.089
        },
        {
          tmean: 18.361,
          gd15: 10.882,
          gd20c: 81.34,
          gd20r: 32.17
        },
        {
          tmean: 15.688,
          gd15: 35.374,
          gd20c: 144.606,
          gd20r: 10.931
        },
        {
          tmean: 11.861,
          gd15: 105.143,
          gd20c: 244.579,
          gd20r: 0.405
        },
        {
          tmean: 9.953,
          gd15: 158.307,
          gd20c: 311.461,
          gd20r: 0.012
        }
      ],
      design: {
        ts1: 29.9,
        thc1: 20.4,
        omd: 14.9,
        ts99: 2.7,
        years: "2015-2024",
        nYears: 10
      }
    },
    {
      city: "Zaragoza",
      station: "Zaragoza (aeropuerto)",
      lon: -1.042,
      lat: 41.666,
      alt: 263,
      province: "Zaragoza",
      cteZone: "C3",
      winter: {
        ts99: -1.5,
        ts975: -0.2,
        degreeDays: 933,
        windDir: "WNW",
        windSpeed: 4.4
      },
      summer: {
        ts1: 38.3,
        thc1: 21,
        ts25: 36.5,
        thc25: 20.6,
        ts5: 35,
        thc5: 20.5,
        th1: 22.6,
        th25: 22,
        th5: 21.4,
        omd: 15.8
      },
      clearSky: {
        jun: 0.7138,
        jul: 0.6915,
        ago: 0.6404,
        sep: 0.4614
      },
      dailyProfile: [
        0.7796,
        0.8437,
        0.8934,
        0.9339,
        0.9764,
        1,
        0.9506,
        0.8595,
        0.7507,
        0.6267,
        0.4982,
        0.3658,
        0.2362,
        0.1316,
        0.0519,
        42e-4,
        0,
        0.0318,
        0.1062,
        0.2465,
        0.3934,
        0.5189,
        0.6336,
        0.7184
      ],
      monthly: [
        {
          tmean: 6.783,
          gd15: 256.408,
          gd20c: 409.718,
          gd20r: 0
        },
        {
          tmean: 8.949,
          gd15: 176.173,
          gd20c: 312.555,
          gd20r: 0.154
        },
        {
          tmean: 11.714,
          gd15: 126.481,
          gd20c: 261.115,
          gd20r: 4.251
        },
        {
          tmean: 14.518,
          gd15: 66.483,
          gd20c: 176.068,
          gd20r: 11.596
        },
        {
          tmean: 18.935,
          gd15: 18.764,
          gd20c: 87.033,
          gd20r: 54.016
        },
        {
          tmean: 23.492,
          gd15: 1.551,
          gd20c: 25.168,
          gd20r: 129.929
        },
        {
          tmean: 26.284,
          gd15: 0.04,
          gd20c: 6.226,
          gd20r: 201.02
        },
        {
          tmean: 25.841,
          gd15: 0.069,
          gd20c: 7.563,
          gd20r: 188.641
        },
        {
          tmean: 21.443,
          gd15: 3.221,
          gd20c: 37.245,
          gd20r: 80.531
        },
        {
          tmean: 17.053,
          gd15: 28.465,
          gd20c: 114.805,
          gd20r: 23.444
        },
        {
          tmean: 11.258,
          gd15: 125.1,
          gd20c: 263.183,
          gd20r: 0.912
        },
        {
          tmean: 7.668,
          gd15: 228.845,
          gd20c: 382.299,
          gd20r: 0
        }
      ],
      design: {
        ts1: 36.1,
        thc1: 20.6,
        omd: 16.2,
        ts99: 0.5,
        years: "2015-2024",
        nYears: 10
      }
    }
  ],
  solar: {
    hours: [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12,
      13,
      14,
      15,
      16,
      17,
      18,
      19,
      20,
      21,
      22,
      23
    ]
  },
  solarModel: {
    _source: "C\xE1lculo propio (tools/solar_model.py, src/core/solar.ts): sol de Cooper, cielo despejado de Hottel con la claridad de cada ciudad ajustada a PVGIS (Claridad c del d\xEDa despejado (tools/solar_model.py) ajustada a la radiaci\xF3n horizontal de cielo despejado de PVGIS 5.3 (\xA9 Uni\xF3n Europea, CC BY 4.0; API DRcalc, sin horizonte). Calculado con tools/pvgis_clearsky.py.), difuso de Liu y Jordan.",
    dayOfYear: {
      jun: 172,
      jul: 202,
      ago: 233,
      sep: 264
    },
    azimuth: {
      S: 0,
      SO: 45,
      O: 90,
      NO: 135,
      N: 180,
      NE: -135,
      E: -90,
      SE: -45
    },
    hottelSummer: [
      0.97,
      0.99,
      1.02
    ],
    solarConstant: 1367,
    groundReflectance: 0.2,
    glassIndex: 1.526,
    klPane: 0.064
  },
  solarGlass: {
    _source: "DA DB-HE/1, tabla 11 (g\u22A5 y ggl;wi) y tabla 12 (ggl;sh;wi con protecci\xF3n m\xF3vil). Protecciones del modo r\xE1pido en color pastel (HIP\xD3TESIS).",
    glass: {
      sencillo: {
        label: "Sencillo",
        gNormal: 0.85,
        gWindow: 0.77,
        panes: 1
      },
      doble: {
        label: "Doble",
        gNormal: 0.75,
        gWindow: 0.68,
        panes: 2
      },
      doble_bajo_emisivo: {
        label: "Doble bajo emisivo",
        gNormal: 0.67,
        gWindow: 0.6,
        panes: 2
      },
      triple_bajo_emisivo: {
        label: "Triple bajo emisivo",
        gNormal: 0.5,
        gWindow: 0.45,
        panes: 3
      },
      doble_ventana: {
        label: "Doble ventana",
        gNormal: 0.75,
        gWindow: 0.68,
        panes: 2
      }
    },
    shadedG: {
      "0": {
        sencillo: [
          [
            0.06,
            0.11,
            0.15,
            0.19
          ],
          [
            0.34,
            0.43,
            0.54,
            0.66
          ]
        ],
        doble: [
          [
            0.05,
            0.08,
            0.11,
            0.14
          ],
          [
            0.34,
            0.43,
            0.53,
            0.63
          ]
        ],
        doble_bajo_emisivo: [
          [
            0.03,
            0.05,
            0.08,
            0.1
          ],
          [
            0.34,
            0.42,
            0.51,
            0.59
          ]
        ],
        triple_bajo_emisivo: [
          [
            0.03,
            0.05,
            0.06,
            0.08
          ],
          [
            0.3,
            0.34,
            0.38,
            0.41
          ]
        ]
      },
      "0.2": {
        sencillo: [
          [
            0.22,
            0.27,
            0.31,
            0.33
          ],
          [
            0.39,
            0.51,
            0.62,
            0.68
          ]
        ],
        doble: [
          [
            0.2,
            0.23,
            0.26,
            0.28
          ],
          [
            0.39,
            0.5,
            0.6,
            0.65
          ]
        ],
        doble_bajo_emisivo: [
          [
            0.17,
            0.2,
            0.22,
            0.23
          ],
          [
            0.39,
            0.48,
            0.56,
            0.61
          ]
        ],
        triple_bajo_emisivo: [
          [
            0.13,
            0.15,
            0.16,
            0.17
          ],
          [
            0.32,
            0.36,
            0.4,
            0.42
          ]
        ]
      },
      "0.4": {
        sencillo: [
          [
            0.41,
            0.43,
            0.45,
            0.47
          ],
          [
            0.53,
            0.59,
            0.65,
            0.71
          ]
        ],
        doble: [
          [
            0.36,
            0.38,
            0.39,
            0.41
          ],
          [
            0.51,
            0.56,
            0.61,
            0.66
          ]
        ],
        doble_bajo_emisivo: [
          [
            0.33,
            0.34,
            0.35,
            0.36
          ],
          [
            0.49,
            0.53,
            0.58,
            0.62
          ]
        ],
        triple_bajo_emisivo: [
          [
            0.24,
            0.25,
            0.26,
            0.27
          ],
          [
            0.37,
            0.38,
            0.4,
            0.42
          ]
        ]
      }
    },
    shadeColors: [
      "blanco",
      "pastel",
      "oscuro",
      "negro"
    ],
    shadingModes: {
      ninguna: null,
      interior: {
        tau: "0.2",
        side: "interior",
        color: "pastel",
        label: "Estor o veneciana interior"
      },
      exterior: {
        tau: "0",
        side: "exterior",
        color: "pastel",
        label: "Persiana exterior bajada"
      },
      toldo: {
        tau: "0.2",
        side: "exterior",
        color: "pastel",
        label: "Toldo"
      }
    }
  },
  dailyProfileSource: "Fracci\xF3n f(h) de la oscilaci\xF3n diaria por debajo de la m\xE1xima, hora solar 0-23, en los d\xEDas de junio a septiembre que llegan a la seca de proyecto (TS 1 % anual, RITE IT 1.2.4.1.1), con los a\xF1os aceptados, reescalada a 0-1. Calculado con tools/daily_profile.py a partir de NOAA ISD-Lite 2015-2024 (dominio p\xFAblico).",
  wallModel: {
    _source: "C\xE1lculo propio (tools/wall_model.py, src/core/wall.ts): sol-aire y conducci\xF3n peri\xF3dica por capas. Materiales: CAT-EC v05.0, 3.17.1 y 3.18.1. Rse y Rsi: DA DB-HE/1, tabla 1. Colores y viento: HIP\xD3TESIS.",
    he: 17.078611046110552,
    emissivity: 0.9,
    heavy: {
      wall: {
        rho: 1140,
        lambda: 0.638888888888889,
        c: 1e3
      },
      roof: {
        rho: 1110,
        lambda: 0.9375,
        c: 1e3
      }
    },
    rs: {
      wall: {
        rse: 0.04,
        rsi: 0.13,
        rsiSummer: 0.13
      },
      roof: {
        rse: 0.04,
        rsi: 0.1,
        rsiSummer: 0.17
      }
    },
    absorptance: {
      claro: 0.3,
      medio: 0.6,
      oscuro: 0.9
    },
    defaultColor: {
      wall: "oscuro",
      roof: "oscuro"
    }
  },
  openings: {
    _source: "Vidrios: c\xE1lculo propio con el m\xE9todo de la UNE-EN 673 (src/core/glazing.ts). Marcos: CAT-EC 3.16. \u03C8 y g: DA DB-HE/1, tablas 10 y 11. Fracci\xF3n de marco por defecto: NBE-CT-79, 2.8.3. Puertas: NBE-CT-79, tabla 2.13.",
    physics: {
      sigma: 5670374419e-17,
      tm: 283,
      dt: 15,
      emissivityUncoated: 0.837,
      glassLambda: 1,
      pvbLambda: 0.2,
      gases: {
        air: {
          rho: 1.232,
          mu: 1761e-8,
          lambda: 0.02496,
          c: 1008
        },
        argon: {
          rho: 1.699,
          mu: 2164e-8,
          lambda: 0.01684,
          c: 519
        },
        krypton: {
          rho: 3.56,
          mu: 24e-6,
          lambda: 9e-3,
          c: 245
        }
      }
    },
    lowE: {
      normal: 0.837,
      lowE_01_02: 0.2,
      lowE_003_01: 0.1,
      lowE_lt_003: 0.03
    },
    frames: {
      metal_sin_rpt: {
        label: "Met\xE1lico sin rotura de puente t\xE9rmico",
        uV: 5.7,
        uH: 7.2
      },
      metal_rpt_4_12mm: {
        label: "Met\xE1lico con rotura de puente t\xE9rmico de 4 a 12 mm",
        uV: 4,
        uH: 4.5
      },
      metal_rpt_mas_12mm: {
        label: "Met\xE1lico con rotura de puente t\xE9rmico de m\xE1s de 12 mm",
        uV: 3.2,
        uH: 3.5
      },
      madera_densidad_media_alta: {
        label: "Madera de densidad media alta",
        uV: 2.2,
        uH: 2.4
      },
      madera_densidad_media_baja: {
        label: "Madera de densidad media baja",
        uV: 2,
        uH: 2.1
      },
      pvc_2_camaras: {
        label: "PVC de dos c\xE1maras",
        uV: 2.2,
        uH: 2.4
      },
      pvc_3_camaras: {
        label: "PVC de tres c\xE1maras",
        uV: 1.8,
        uH: 1.9
      }
    },
    psi: {
      madera_plastico: {
        single: 0,
        double: 0.06,
        lowE: 0.08
      },
      metal_rpt: {
        single: 0,
        double: 0.08,
        lowE: 0.11
      },
      metal_sin_rpt: {
        single: 0,
        double: 0.02,
        lowE: 0.05
      }
    },
    gNormal: {
      sencillo: 0.85,
      doble: 0.75,
      doble_bajo_emisivo: 0.67,
      triple_bajo_emisivo: 0.5,
      doble_ventana: 0.75
    },
    frameFractionDefault: {
      madera: 0.3,
      metalica: 0.2
    },
    doors: {
      madera_opaca: {
        label: "Madera, opaca",
        uExterior: 3.5,
        uUnheated: 2
      },
      madera_simple_lt30: {
        label: "Madera, vidrio sencillo en menos del 30 %",
        uExterior: 4,
        uUnheated: null
      },
      madera_simple_30_60: {
        label: "Madera, vidrio sencillo del 30 al 60 %",
        uExterior: 4.5,
        uUnheated: null
      },
      madera_doble: {
        label: "Madera, vidrio doble",
        uExterior: 3.3,
        uUnheated: null
      },
      metal_opaca: {
        label: "Met\xE1lica, opaca",
        uExterior: 5.8,
        uUnheated: 4.5
      },
      metal_simple: {
        label: "Met\xE1lica, vidrio sencillo",
        uExterior: 5.8,
        uUnheated: null
      },
      metal_doble6_lt30: {
        label: "Met\xE1lica, vidrio doble con c\xE1mara de 6 mm en menos del 30 %",
        uExterior: 5.5,
        uUnheated: null
      },
      metal_doble6_30_70: {
        label: "Met\xE1lica, vidrio doble con c\xE1mara de 6 mm del 30 al 70 %",
        uExterior: 4.8,
        uUnheated: null
      },
      vidrio_sin_carpinteria: {
        label: "Vidrio sin carpinter\xEDa",
        uExterior: 5.8,
        uUnheated: 4.5
      }
    }
  },
  doorInfiltration: {
    _source: "C\xE1lculo propio: intercambio por temperatura en una puerta abierta (Brown y Solvason, 1962) \xD7 pasos por persona (2 por estancia). Puerta, tiempo abierta, Cd y estancias: HIP\xD3TESIS (tools/door_tables.py).",
    width: 0.9,
    height: 2.1,
    openSeconds: 5,
    cd: 0.6,
    gravity: 9.81,
    uses: {
      oficina: {
        label: "Oficina",
        stayMinutes: 120,
        reason: "empleados que entran y salen unas cinco veces en la jornada, y alguna visita"
      },
      comercio: {
        label: "Peque\xF1o comercio",
        stayMinutes: 10,
        reason: "compra r\xE1pida"
      },
      farmacia: {
        label: "Farmacia",
        stayMinutes: 8,
        reason: "cola corta y compra"
      },
      peluqueria: {
        label: "Peluquer\xEDa",
        stayMinutes: 40,
        reason: "un corte o un peinado"
      },
      banco: {
        label: "Banco",
        stayMinutes: 10,
        reason: "gesti\xF3n en ventanilla o cajero"
      },
      bar: {
        label: "Bar o cafeter\xEDa",
        stayMinutes: 20,
        reason: "un caf\xE9 o una consumici\xF3n"
      },
      restaurante: {
        label: "Restaurante",
        stayMinutes: 75,
        reason: "una comida"
      }
    }
  },
  idaSource: "RITE (RD 1027/2007, consolidado BOE 02/08/2022), IT 1.1.4.2.3, tabla 1.4.2.1 (dm\xB3/s por persona); categor\xEDas por uso: IT 1.1.4.2.2.",
  idaDm3sPerPerson: {
    IDA1: 20,
    IDA2: 12.5,
    IDA3: 8,
    IDA4: 5
  },
  envelopeLeakage: {
    _source: "CTE DB HE 2019, Anejo H (Co, tabla a; suma Co\xB7Ao + Ch\xB7Ah; exponente 0,67 adoptado, compatible con su 0,629) y tabla 3.1.3.a-HE1 (Ch); Ch antes del CTE 2019, Co por \xE9poca y \u0394P: HIP\xD3TESIS (tools/leakage_tables.py).",
    co: {
      nuevo: 16,
      existente: 29
    },
    chLim2019: {
      \u03B1: 27,
      A: 27,
      B: 27,
      C: 9,
      D: 9,
      E: 9
    },
    chOld: 27,
    exponent: 0.67,
    refPa: 100,
    designPa: 4,
    sensitivityPa: [
      2,
      10
    ]
  },
  occupants: {
    _source: "EnergyPlus v24.2.0, InternalHeatGains.cc (BSD-3): ajuste a la tabla 48 del Carrier Handbook (1965). Metabolismos: los del mismo c\xF3digo (Btu/h \xD7 0,29307107); restaurante con 50 Btu/h de comida (HIP\xD3TESIS).",
    sensibleCoefficients: [
      6.4611027,
      0.946892,
      255737e-10,
      7.139322,
      -0.0627909,
      589271e-10,
      -0.19855,
      940018e-9,
      -149532e-11
    ],
    fitRange: [
      21,
      28
    ],
    activities: [
      {
        key: "reposo",
        activity: "Sentados, en reposo",
        application: "Teatro, escuela primaria",
        totalW: 102.575
      },
      {
        key: "muy_ligero",
        activity: "Sentados, trabajo muy ligero",
        application: "Escuela secundaria",
        totalW: 117.228
      },
      {
        key: "oficina",
        activity: "Empleado de oficina",
        application: "Oficina, hotel, apartamento, escuela superior",
        totalW: 131.882
      },
      {
        key: "tienda",
        activity: "De pie, marcha lenta",
        application: "Almacenes, tienda",
        totalW: 131.882
      },
      {
        key: "farmacia",
        activity: "Sentado, de pie",
        application: "Farmacia",
        totalW: 146.536
      },
      {
        key: "banco",
        activity: "De pie, marcha lenta",
        application: "Banco",
        totalW: 146.536
      },
      {
        key: "restaurante",
        activity: "Sentado, comiendo",
        application: "Restaurante",
        totalW: 161.189
      },
      {
        key: "taller",
        activity: "Trabajo ligero en banco de taller",
        application: "F\xE1brica, trabajo ligero",
        totalW: 219.803
      },
      {
        key: "baile",
        activity: "Baile o danza",
        application: "Sala de baile",
        totalW: 249.11
      },
      {
        key: "marcha",
        activity: "Marcha, 5 km/h",
        application: "F\xE1brica, trabajo bastante penoso",
        totalW: 293.071
      },
      {
        key: "penoso",
        activity: "Trabajo penoso",
        application: "Pista de bolos, f\xE1brica",
        totalW: 424.953
      }
    ]
  },
  heating: {
    _source: "f1: suplemento por orientaci\xF3n sacado de la NTE-ICR/1975, tabla 1 (BOE 31/05/1975), ver tools/nte_icr_tables.py. f2: suplemento por r\xE9gimen de la misma tabla 1 (A, B, C, \xABCoeficientes ai\xBB, p\xE1g. 11518), cociente frente al r\xE9gimen A; la NTE es de calefacci\xF3n por radiadores y se aplica a todos los sistemas (HIP\xD3TESIS). f3: se calcula (superficies fr\xEDas, src/core/carrier.ts), ya no es tabla.",
    f1: {
      S: 1,
      SE: 1,
      SO: 1,
      E: 1.057,
      O: 1.057,
      N: 1.115,
      NE: 1.115,
      NO: 1.115
    },
    f2: {
      A: 1,
      B: 1.073,
      C: 1.176
    },
    f2Regimes: {
      A: "Sin interrupci\xF3n o con marcha reducida de 9 a 11 horas al d\xEDa, como en hospitales y hoteles de lujo",
      B: "Con interrupci\xF3n no superior a 11 horas al d\xEDa, como en viviendas",
      C: "Con interrupci\xF3n superior a 11 horas, como en oficinas, comercios y centros docentes"
    }
  },
  cte: {
    _source: "CTE DB HE (14/06/2022), Anejo B, tabla a-Anejo B. Generado por tools/extract_cte_zones.py. Ulim: DB HE 1, tabla 3.1.1.a-HE1.",
    altitudeBins: [
      {
        min: null,
        max: 50
      },
      {
        min: 51,
        max: 100
      },
      {
        min: 101,
        max: 150
      },
      {
        min: 151,
        max: 200
      },
      {
        min: 201,
        max: 250
      },
      {
        min: 251,
        max: 300
      },
      {
        min: 301,
        max: 350
      },
      {
        min: 351,
        max: 400
      },
      {
        min: 401,
        max: 450
      },
      {
        min: 451,
        max: 500
      },
      {
        min: 501,
        max: 550
      },
      {
        min: 551,
        max: 600
      },
      {
        min: 601,
        max: 650
      },
      {
        min: 651,
        max: 700
      },
      {
        min: 701,
        max: 750
      },
      {
        min: 751,
        max: 800
      },
      {
        min: 801,
        max: 850
      },
      {
        min: 851,
        max: 900
      },
      {
        min: 901,
        max: 950
      },
      {
        min: 951,
        max: 1e3
      },
      {
        min: 1001,
        max: 1050
      },
      {
        min: 1051,
        max: 1250
      },
      {
        min: 1251,
        max: 1300
      },
      {
        min: 1301,
        max: null
      }
    ],
    zones: {
      Albacete: [
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1"
      ],
      "Alicante/Alacant": [
        "B4",
        "B4",
        "B4",
        "B4",
        "B4",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3"
      ],
      Almer\u00EDa: [
        "A4",
        "A4",
        "B4",
        "B4",
        "B4",
        "B3",
        "B3",
        "B3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3"
      ],
      "Araba/\xC1lava": [
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1"
      ],
      Asturias: [
        "C1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1"
      ],
      \u00C1vila: [
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1"
      ],
      Badajoz: [
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3"
      ],
      "Balears, Illes": [
        "B3",
        "B3",
        "B3",
        "B3",
        "B3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3"
      ],
      Barcelona: [
        "C2",
        "C2",
        "C2",
        "C2",
        "C2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1"
      ],
      Bizkaia: [
        "C1",
        "C1",
        "C1",
        "C1",
        "C1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1"
      ],
      Burgos: [
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1"
      ],
      C\u00E1ceres: [
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "E1",
        "E1",
        "E1"
      ],
      C\u00E1diz: [
        "A3",
        "A3",
        "A3",
        "B3",
        "B3",
        "B3",
        "B3",
        "B3",
        "B3",
        "C3",
        "C3",
        "C3",
        "C2",
        "C2",
        "C2",
        "C2",
        "C2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2"
      ],
      Cantabria: [
        "C1",
        "C1",
        "C1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1"
      ],
      "Castell\xF3n/Castell\xF3": [
        "B3",
        "B3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "D3",
        "D3",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "E1",
        "E1",
        "E1",
        "E1"
      ],
      Ceuta: [
        "B3",
        "B3",
        "B3",
        "B3",
        "B3",
        "B3",
        "B3",
        "B3",
        "B3",
        "B3",
        "B3",
        "B3",
        "B3",
        "B3",
        "B3",
        "B3",
        "B3",
        "B3",
        "B3",
        "B3",
        "B3",
        "B3",
        "B3",
        "B3"
      ],
      "Ciudad Real": [
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3"
      ],
      C\u00F3rdoba: [
        "B4",
        "B4",
        "B4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3"
      ],
      "Coru\xF1a, A": [
        "C1",
        "C1",
        "C1",
        "C1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1"
      ],
      Cuenca: [
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "E1",
        "E1",
        "E1"
      ],
      Gipuzkoa: [
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1"
      ],
      Girona: [
        "C2",
        "C2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1"
      ],
      Granada: [
        "A4",
        "B4",
        "B4",
        "B4",
        "B4",
        "B4",
        "B4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C3",
        "C3",
        "C3",
        "C3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "E1"
      ],
      Guadalajara: [
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D2",
        "E1",
        "E1",
        "E1",
        "E1"
      ],
      Huelva: [
        "A4",
        "B4",
        "B4",
        "B3",
        "B3",
        "B3",
        "B3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3"
      ],
      Huesca: [
        "C3",
        "C3",
        "C3",
        "C3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1"
      ],
      Ja\u00E9n: [
        "B4",
        "B4",
        "B4",
        "B4",
        "B4",
        "B4",
        "B4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "E1",
        "E1"
      ],
      Le\u00F3n: [
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1"
      ],
      Lleida: [
        "C3",
        "C3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1"
      ],
      Lugo: [
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1"
      ],
      Madrid: [
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D2",
        "E1",
        "E1",
        "E1",
        "E1"
      ],
      M\u00E1laga: [
        "A3",
        "A3",
        "B3",
        "B3",
        "B3",
        "B3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3"
      ],
      Melilla: [
        "A3",
        "A3",
        "A3",
        "A3",
        "A3",
        "A3",
        "A3",
        "A3",
        "A3",
        "A3",
        "A3",
        "A3",
        "A3",
        "A3",
        "A3",
        "A3",
        "A3",
        "A3",
        "A3",
        "A3",
        "A3",
        "A3",
        "A3",
        "A3"
      ],
      Murcia: [
        "B3",
        "B3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3"
      ],
      Navarra: [
        "C2",
        "C2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1"
      ],
      Ourense: [
        "C3",
        "C3",
        "C3",
        "C2",
        "C2",
        "C2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1"
      ],
      Palencia: [
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1"
      ],
      "Palmas, Las": [
        "\u03B13",
        "\u03B13",
        "\u03B13",
        "\u03B13",
        "\u03B13",
        "\u03B13",
        "\u03B13",
        "A2",
        "A2",
        "A2",
        "A2",
        "A2",
        "A2",
        "A2",
        "A2",
        "B2",
        "B2",
        "B2",
        "B2",
        "B2",
        "C2",
        "C2",
        "C2",
        "C2"
      ],
      Pontevedra: [
        "C1",
        "C1",
        "C1",
        "C1",
        "C1",
        "C1",
        "C1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1",
        "D1"
      ],
      "Rioja, La": [
        "C2",
        "C2",
        "C2",
        "C2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1"
      ],
      Salamanca: [
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1"
      ],
      "Santa Cruz de Tenerife": [
        "\u03B13",
        "\u03B13",
        "\u03B13",
        "\u03B13",
        "\u03B13",
        "\u03B13",
        "\u03B13",
        "A2",
        "A2",
        "A2",
        "A2",
        "A2",
        "A2",
        "A2",
        "A2",
        "B2",
        "B2",
        "B2",
        "B2",
        "B2",
        "C2",
        "C2",
        "C2",
        "C2"
      ],
      Segovia: [
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "E1",
        "E1",
        "E1"
      ],
      Sevilla: [
        "B4",
        "B4",
        "B4",
        "B4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4"
      ],
      Soria: [
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1"
      ],
      Tarragona: [
        "B3",
        "B3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3"
      ],
      Teruel: [
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "E1",
        "E1",
        "E1",
        "E1"
      ],
      Toledo: [
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "C4",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3"
      ],
      "Valencia/Val\xE8ncia": [
        "B3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "C3",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1"
      ],
      Valladolid: [
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1"
      ],
      Zamora: [
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "D2",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1"
      ],
      Zaragoza: [
        "C3",
        "C3",
        "C3",
        "C3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "D3",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1",
        "E1"
      ]
    },
    winterZones: [
      "\u03B1",
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    ulim2019: {
      muro_suelo_exterior: [
        0.8,
        0.7,
        0.56,
        0.49,
        0.41,
        0.37
      ],
      cubierta_exterior: [
        0.55,
        0.5,
        0.44,
        0.4,
        0.35,
        0.33
      ],
      contacto_no_habitable_terreno: [
        0.9,
        0.8,
        0.75,
        0.7,
        0.65,
        0.59
      ],
      hueco: [
        3.2,
        2.7,
        2.3,
        2.1,
        1.8,
        1.8
      ]
    },
    ulim2019Door: 5.7,
    ulim2019Partitions: {
      mismo_uso_horizontal: [
        1.9,
        1.8,
        1.55,
        1.35,
        1.2,
        1
      ],
      mismo_uso_vertical: [
        1.4,
        1.4,
        1.2,
        1.2,
        1.2,
        1
      ],
      distinto_uso_o_zonas_comunes: [
        1.35,
        1.25,
        1.1,
        0.95,
        0.85,
        0.7
      ]
    },
    uAnejoE: {
      muro_suelo_exterior: [
        0.56,
        0.5,
        0.38,
        0.29,
        0.27,
        0.23
      ],
      cubierta_exterior: [
        0.5,
        0.44,
        0.33,
        0.23,
        0.22,
        0.19
      ],
      contacto_no_habitable_terreno: [
        0.8,
        0.8,
        0.69,
        0.48,
        0.48,
        0.48
      ],
      hueco: [
        2.7,
        2.7,
        2,
        2,
        1.6,
        1.5
      ]
    },
    surfaceResistance: {
      exterior: {
        vertical: {
          rse: 0.04,
          rsi: 0.13
        },
        techo: {
          rse: 0.04,
          rsi: 0.1
        },
        suelo: {
          rse: 0.04,
          rsi: 0.17
        }
      },
      interior: {
        vertical: {
          rse: 0.13,
          rsi: 0.13
        },
        techo: {
          rse: 0.1,
          rsi: 0.1
        },
        suelo: {
          rse: 0.17,
          rsi: 0.17
        }
      }
    },
    airGapUnventilated: {
      "1": {
        horizontal: 0.15,
        vertical: 0.15
      },
      "2": {
        horizontal: 0.16,
        vertical: 0.17
      },
      "5": {
        horizontal: 0.16,
        vertical: 0.18
      }
    },
    groundSlabUsRa0: [
      [
        1,
        2.35
      ],
      [
        2,
        1.56
      ],
      [
        3,
        1.2
      ],
      [
        4,
        0.99
      ],
      [
        5,
        0.85
      ],
      [
        6,
        0.74
      ],
      [
        7,
        0.66
      ],
      [
        8,
        0.6
      ],
      [
        9,
        0.55
      ],
      [
        10,
        0.51
      ],
      [
        12,
        0.44
      ],
      [
        14,
        0.39
      ],
      [
        16,
        0.35
      ],
      [
        18,
        0.32
      ],
      [
        20,
        0.3
      ]
    ]
  },
  nbe: {
    _source: "NBE-CT-79 (RD 2429/1979): Tabla 2, art. 13-14, listado de municipios y Anexo 2 (tablas 2.8 a 2.12). Valores en S.I.",
    zonesMap2: [
      "VW",
      "X",
      "Y",
      "Z"
    ],
    kMax: {
      cubierta: [
        1.4,
        1.2,
        0.9,
        0.7
      ],
      fachada_ligera: [
        1.2,
        1.2,
        1.2,
        1.2
      ],
      fachada_pesada: [
        1.8,
        1.6,
        1.4,
        1.4
      ],
      forjado_espacio_abierto: [
        1,
        0.9,
        0.8,
        0.7
      ],
      pared_local_no_calefactado: [
        2,
        1.8,
        1.6,
        1.6
      ],
      suelo_techo_local_no_calefactado: [
        null,
        1.4,
        1.2,
        1.2
      ]
    },
    map2Temp: {
      V: 10,
      W: 5,
      X: 3,
      Y: 0,
      Z: -2
    },
    groundTemp: {
      V: 12,
      W: 8,
      X: 7,
      Y: 6,
      Z: 5
    },
    cityZones: {
      Albacete: {
        map1: "D",
        map2: "Z"
      },
      Alicante: {
        map1: "A",
        map2: "W"
      },
      Barcelona: {
        map1: "B",
        map2: "W"
      },
      Bilbao: {
        map1: "C",
        map2: "W"
      },
      Burgos: {
        map1: "E",
        map2: "Z"
      },
      C\u00E1ceres: {
        map1: "C",
        map2: "X"
      },
      "Ciudad Real": {
        map1: "D",
        map2: "Y"
      },
      C\u00F3rdoba: {
        map1: "B",
        map2: "X"
      },
      Ibiza: {
        map1: "B",
        map2: "W"
      },
      Jerez: {
        map1: "A",
        map2: "W"
      },
      "La Coru\xF1a": {
        map1: "C",
        map2: "W"
      },
      "Las Palmas": {
        map1: "A",
        map2: "V"
      },
      Logro\u00F1o: {
        map1: "D",
        map2: "X"
      },
      Madrid: {
        map1: "D",
        map2: "Y"
      },
      Mah\u00F3n: {
        map1: "B",
        map2: "W"
      },
      M\u00E1laga: {
        map1: "A",
        map2: "W"
      },
      Oviedo: {
        map1: "C",
        map2: "X"
      },
      "Palma de Mallorca": {
        map1: "B",
        map2: "W"
      },
      Salamanca: {
        map1: "D",
        map2: "Z"
      },
      Santander: {
        map1: "B",
        map2: "W"
      },
      Santiago: {
        map1: "C",
        map2: "W"
      },
      Sevilla: {
        map1: "B",
        map2: "W"
      },
      Teruel: {
        map1: "E",
        map2: "Z"
      },
      Valencia: {
        map1: "B",
        map2: "W"
      },
      Valladolid: {
        map1: "D",
        map2: "Y"
      },
      Vigo: {
        map1: "C",
        map2: "W"
      },
      Zaragoza: {
        map1: "C",
        map2: "X"
      }
    },
    materials: [
      {
        key: "roca_compacta",
        name: "Rocas compactas (2500-3000)",
        density: 2750,
        lambda: 3.5,
        cp: 1e3
      },
      {
        key: "roca_porosa",
        name: "Rocas porosas (1700-2500)",
        density: 2100,
        lambda: 2.33,
        cp: 1e3
      },
      {
        key: "arena_humeda",
        name: "Arena con humedad natural",
        density: 1700,
        lambda: 1.4,
        cp: 1e3
      },
      {
        key: "suelo_coherente",
        name: "Suelo coherente con humedad natural",
        density: 1800,
        lambda: 2.1,
        cp: 1e3
      },
      {
        key: "arcilla",
        name: "Arcilla",
        density: 2100,
        lambda: 0.93,
        cp: 1e3
      },
      {
        key: "relleno_arena",
        name: "Relleno de arena desecada",
        density: 1500,
        lambda: 0.58,
        cp: 1e3
      },
      {
        key: "relleno_grava",
        name: "Grava rodada o de machaqueo",
        density: 1700,
        lambda: 0.81,
        cp: 1e3
      },
      {
        key: "relleno_escoria",
        name: "Escoria de carb\xF3n",
        density: 1200,
        lambda: 0.19,
        cp: 1e3
      },
      {
        key: "relleno_cascote",
        name: "Cascote de ladrillo",
        density: 1300,
        lambda: 0.41,
        cp: 1e3
      },
      {
        key: "mortero_cal",
        name: "Mortero de cal y bastardo",
        density: 1600,
        lambda: 0.87,
        cp: 1e3
      },
      {
        key: "mortero_cemento",
        name: "Mortero de cemento",
        density: 2e3,
        lambda: 1.4,
        cp: 1e3
      },
      {
        key: "enlucido_yeso",
        name: "Enlucido de yeso",
        density: 800,
        lambda: 0.3,
        cp: 1e3
      },
      {
        key: "enlucido_yeso_perlita",
        name: "Enlucido de yeso con perlita",
        density: 570,
        lambda: 0.18,
        cp: 1e3
      },
      {
        key: "hormigon_armado",
        name: "Hormig\xF3n armado (normal)",
        density: 2400,
        lambda: 1.63,
        cp: 1e3
      },
      {
        key: "hormigon_ligero_600",
        name: "Hormig\xF3n con \xE1ridos ligeros",
        density: 600,
        lambda: 0.17,
        cp: 1e3
      },
      {
        key: "hormigon_ligero_1000",
        name: "Hormig\xF3n con \xE1ridos ligeros",
        density: 1e3,
        lambda: 0.33,
        cp: 1e3
      },
      {
        key: "hormigon_ligero_1400",
        name: "Hormig\xF3n con \xE1ridos ligeros",
        density: 1400,
        lambda: 0.55,
        cp: 1e3
      },
      {
        key: "hormigon_celular_silice_600",
        name: "Hormig\xF3n celular con \xE1ridos sil\xEDceos",
        density: 600,
        lambda: 0.34,
        cp: 1e3
      },
      {
        key: "hormigon_celular_silice_1000",
        name: "Hormig\xF3n celular con \xE1ridos sil\xEDceos",
        density: 1e3,
        lambda: 0.67,
        cp: 1e3
      },
      {
        key: "hormigon_celular_silice_1400",
        name: "Hormig\xF3n celular con \xE1ridos sil\xEDceos",
        density: 1400,
        lambda: 1.09,
        cp: 1e3
      },
      {
        key: "hormigon_celular_sin_aridos",
        name: "Hormig\xF3n celular sin \xE1ridos",
        density: 305,
        lambda: 0.09,
        cp: 1e3
      },
      {
        key: "hormigon_masa_aridos_ligeros",
        name: "Hormig\xF3n en masa, \xE1ridos ligeros",
        density: 1600,
        lambda: 0.73,
        cp: 1e3
      },
      {
        key: "hormigon_masa_sin_vibrar",
        name: "Hormig\xF3n en masa, \xE1ridos ordinarios, sin vibrar",
        density: 2e3,
        lambda: 1.16,
        cp: 1e3
      },
      {
        key: "hormigon_masa_vibrado",
        name: "Hormig\xF3n en masa, \xE1ridos ordinarios, vibrado",
        density: 2400,
        lambda: 1.63,
        cp: 1e3
      },
      {
        key: "hormigon_arcilla_exp_500",
        name: "Hormig\xF3n en masa con arcilla expandida",
        density: 500,
        lambda: 0.12,
        cp: 1e3
      },
      {
        key: "hormigon_arcilla_exp_1500",
        name: "Hormig\xF3n en masa con arcilla expandida",
        density: 1500,
        lambda: 0.55,
        cp: 1e3
      },
      {
        key: "silicocalcareo_macizo",
        name: "Ladrillo silicocalc\xE1reo macizo",
        density: 1600,
        lambda: 0.79,
        cp: 1e3
      },
      {
        key: "silicocalcareo_perforado",
        name: "Ladrillo silicocalc\xE1reo perforado",
        density: 2500,
        lambda: 0.56,
        cp: 1e3
      },
      {
        key: "bloque_hormigon_1000",
        name: "Bloque hueco de hormig\xF3n",
        density: 1e3,
        lambda: 0.44,
        cp: 1e3
      },
      {
        key: "bloque_hormigon_1200",
        name: "Bloque hueco de hormig\xF3n",
        density: 1200,
        lambda: 0.49,
        cp: 1e3
      },
      {
        key: "bloque_hormigon_1400",
        name: "Bloque hueco de hormig\xF3n",
        density: 1400,
        lambda: 0.56,
        cp: 1e3
      },
      {
        key: "bloque_celular_vapor_600",
        name: "Bloque de hormig\xF3n celular curado al vapor",
        density: 600,
        lambda: 0.35,
        cp: 1e3
      },
      {
        key: "bloque_celular_vapor_800",
        name: "Bloque de hormig\xF3n celular curado al vapor",
        density: 800,
        lambda: 0.41,
        cp: 1e3
      },
      {
        key: "bloque_celular_vapor_1000",
        name: "Bloque de hormig\xF3n celular curado al vapor",
        density: 1e3,
        lambda: 0.47,
        cp: 1e3
      },
      {
        key: "bloque_celular_aire_800",
        name: "Bloque de hormig\xF3n celular curado al aire",
        density: 800,
        lambda: 0.44,
        cp: 1e3
      },
      {
        key: "bloque_celular_aire_1000",
        name: "Bloque de hormig\xF3n celular curado al aire",
        density: 1e3,
        lambda: 0.56,
        cp: 1e3
      },
      {
        key: "bloque_celular_aire_1200",
        name: "Bloque de hormig\xF3n celular curado al aire",
        density: 1200,
        lambda: 0.7,
        cp: 1e3
      },
      {
        key: "carton_yeso",
        name: "Cart\xF3n-yeso",
        density: 900,
        lambda: 0.18,
        cp: 1e3
      },
      {
        key: "hormigon_fibra_madera",
        name: "Hormig\xF3n con fibra de madera",
        density: 450,
        lambda: 0.08,
        cp: 1500
      },
      {
        key: "placa_escayola",
        name: "Placas de escayola",
        density: 800,
        lambda: 0.3,
        cp: 1e3
      },
      {
        key: "ladrillo_macizo",
        name: "F\xE1brica de ladrillo macizo",
        density: 1800,
        lambda: 0.87,
        cp: 1e3
      },
      {
        key: "ladrillo_perforado",
        name: "F\xE1brica de ladrillo perforado",
        density: 1600,
        lambda: 0.76,
        cp: 1e3
      },
      {
        key: "ladrillo_hueco",
        name: "F\xE1brica de ladrillo hueco",
        density: 1200,
        lambda: 0.49,
        cp: 1e3
      },
      {
        key: "plaquetas",
        name: "Plaquetas",
        density: 2e3,
        lambda: 1.05,
        cp: 1e3
      },
      {
        key: "vidrio_plano",
        name: "Vidrio plano para acristalar",
        density: 2500,
        lambda: 0.95,
        cp: 750
      },
      {
        key: "acero",
        name: "Fundici\xF3n y acero",
        density: 7850,
        lambda: 58,
        cp: 450
      },
      {
        key: "cobre",
        name: "Cobre",
        density: 8900,
        lambda: 384,
        cp: 380
      },
      {
        key: "bronce",
        name: "Bronce",
        density: 8500,
        lambda: 64,
        cp: 380
      },
      {
        key: "aluminio",
        name: "Aluminio",
        density: 2700,
        lambda: 204,
        cp: 880
      },
      {
        key: "madera_frondosa",
        name: "Maderas frondosas",
        density: 800,
        lambda: 0.21,
        cp: 1600
      },
      {
        key: "madera_conifera",
        name: "Maderas de con\xEDferas",
        density: 600,
        lambda: 0.14,
        cp: 1600
      },
      {
        key: "contrachapado",
        name: "Contrachapado",
        density: 600,
        lambda: 0.14,
        cp: 1600
      },
      {
        key: "aglomerado_particulas",
        name: "Tablero aglomerado de part\xEDculas",
        density: 650,
        lambda: 0.08,
        cp: 1700
      },
      {
        key: "linoleo",
        name: "Lin\xF3leo",
        density: 1200,
        lambda: 0.19,
        cp: 1400
      },
      {
        key: "moqueta",
        name: "Moquetas, alfombras",
        density: 1e3,
        lambda: 0.05,
        cp: 1300
      },
      {
        key: "asfalto",
        name: "Asfalto",
        density: 2100,
        lambda: 0.7,
        cp: 1e3
      },
      {
        key: "betun",
        name: "Bet\xFAn",
        density: 1050,
        lambda: 0.17,
        cp: 1e3
      },
      {
        key: "lamina_bituminosa",
        name: "L\xE1minas bituminosas",
        density: 1100,
        lambda: 0.19,
        cp: 1e3
      },
      {
        key: "arcilla_expandida_300",
        name: "Arcilla expandida",
        density: 300,
        lambda: 0.085,
        cp: 1e3
      },
      {
        key: "arcilla_expandida_450",
        name: "Arcilla expandida",
        density: 450,
        lambda: 0.114,
        cp: 1e3
      },
      {
        key: "corcho_aglomerado",
        name: "Aglomerado de corcho UNE 5.690",
        density: 110,
        lambda: 0.039,
        cp: 1560
      },
      {
        key: "espuma_elastomerica",
        name: "Espuma elastom\xE9rica",
        density: 60,
        lambda: 0.034,
        cp: 1450
      },
      {
        key: "fibra_vidrio_I",
        name: "Fibra de vidrio tipo I (10-18)",
        density: 14,
        lambda: 0.044,
        cp: 1e3
      },
      {
        key: "fibra_vidrio_II",
        name: "Fibra de vidrio tipo II (19-30)",
        density: 25,
        lambda: 0.037,
        cp: 1e3
      },
      {
        key: "fibra_vidrio_III",
        name: "Fibra de vidrio tipo III (31-45)",
        density: 38,
        lambda: 0.034,
        cp: 1e3
      },
      {
        key: "fibra_vidrio_IV",
        name: "Fibra de vidrio tipo IV (46-65)",
        density: 55,
        lambda: 0.033,
        cp: 1e3
      },
      {
        key: "fibra_vidrio_V",
        name: "Fibra de vidrio tipo V (66-90)",
        density: 78,
        lambda: 0.033,
        cp: 1e3
      },
      {
        key: "fibra_vidrio_VI",
        name: "Fibra de vidrio tipo VI (91)",
        density: 91,
        lambda: 0.036,
        cp: 1e3
      },
      {
        key: "lana_mineral_I",
        name: "Lana mineral tipo I (30-50)",
        density: 40,
        lambda: 0.042,
        cp: 1e3
      },
      {
        key: "lana_mineral_II",
        name: "Lana mineral tipo II (51-70)",
        density: 60,
        lambda: 0.04,
        cp: 1e3
      },
      {
        key: "lana_mineral_III",
        name: "Lana mineral tipo III (71-90)",
        density: 80,
        lambda: 0.038,
        cp: 1e3
      },
      {
        key: "lana_mineral_IV",
        name: "Lana mineral tipo IV (91-120)",
        density: 105,
        lambda: 0.038,
        cp: 1e3
      },
      {
        key: "lana_mineral_V",
        name: "Lana mineral tipo V (121-150)",
        density: 135,
        lambda: 0.038,
        cp: 1e3
      },
      {
        key: "perlita_expandida",
        name: "Perlita expandida",
        density: 130,
        lambda: 0.047,
        cp: 1e3
      },
      {
        key: "eps_I",
        name: "Poliestireno expandido tipo I",
        density: 10,
        lambda: 0.057,
        cp: 1450
      },
      {
        key: "eps_II",
        name: "Poliestireno expandido tipo II",
        density: 12,
        lambda: 0.044,
        cp: 1450
      },
      {
        key: "eps_III",
        name: "Poliestireno expandido tipo III",
        density: 15,
        lambda: 0.037,
        cp: 1450
      },
      {
        key: "eps_IV",
        name: "Poliestireno expandido tipo IV",
        density: 20,
        lambda: 0.034,
        cp: 1450
      },
      {
        key: "eps_V",
        name: "Poliestireno expandido tipo V",
        density: 25,
        lambda: 0.033,
        cp: 1450
      },
      {
        key: "xps",
        name: "Poliestireno extrusionado",
        density: 33,
        lambda: 0.033,
        cp: 1450
      },
      {
        key: "polietileno_reticulado",
        name: "Polietileno reticulado",
        density: 30,
        lambda: 0.038,
        cp: 1450
      },
      {
        key: "pir",
        name: "Espuma de polisocianurato",
        density: 35,
        lambda: 0.026,
        cp: 1450
      },
      {
        key: "pur_conformado_I",
        name: "Espuma de poliuretano conformado tipo I",
        density: 32,
        lambda: 0.023,
        cp: 1450
      },
      {
        key: "pur_conformado_II",
        name: "Espuma de poliuretano conformado tipo II",
        density: 35,
        lambda: 0.023,
        cp: 1450
      },
      {
        key: "pur_conformado_III",
        name: "Espuma de poliuretano conformado tipo III",
        density: 40,
        lambda: 0.023,
        cp: 1450
      },
      {
        key: "pur_conformado_IV",
        name: "Espuma de poliuretano conformado tipo IV",
        density: 80,
        lambda: 0.04,
        cp: 1450
      },
      {
        key: "pur_in_situ_I",
        name: "Espuma de poliuretano aplicado in situ tipo I",
        density: 35,
        lambda: 0.023,
        cp: 1450
      },
      {
        key: "pur_in_situ_II",
        name: "Espuma de poliuretano aplicado in situ tipo II",
        density: 40,
        lambda: 0.023,
        cp: 1450
      },
      {
        key: "urea_formol_10_12",
        name: "Espuma de urea formol (10-12)",
        density: 11,
        lambda: 0.034,
        cp: 1450
      },
      {
        key: "urea_formol_12_14",
        name: "Espuma de urea formol (12-14)",
        density: 13,
        lambda: 0.035,
        cp: 1450
      },
      {
        key: "vermiculita",
        name: "Vermiculita expandida",
        density: 120,
        lambda: 0.035,
        cp: 1e3
      },
      {
        key: "vidrio_celular",
        name: "Vidrio celular",
        density: 160,
        lambda: 0.044,
        cp: 1e3
      }
    ],
    materialsCpSource: "Calor espec\xEDfico cp [J/kg\xB7K] de los materiales de la NBE-CT-79 (tabla 2.8), que no lo trae. CAT-EC v05.0, apartado 3 (columna cp); aislantes ligeros, HIP\xD3TESIS.",
    brickR: {
      metrico: {
        hueco: [
          {
            cm: 4,
            r: 0.07
          },
          {
            cm: 5.3,
            r: 0.11
          },
          {
            cm: 9,
            r: 0.18
          },
          {
            cm: 11.5,
            r: 0.23
          },
          {
            cm: 24,
            r: 0.49
          },
          {
            cm: 36,
            r: 0.74
          },
          {
            cm: 49,
            r: 1
          }
        ],
        perforado: [
          {
            cm: 4,
            r: 0.05
          },
          {
            cm: 5.3,
            r: 0.07
          },
          {
            cm: 9,
            r: 0.12
          },
          {
            cm: 11.5,
            r: 0.15
          },
          {
            cm: 24,
            r: 0.32
          },
          {
            cm: 36,
            r: 0.47
          },
          {
            cm: 49,
            r: 0.65
          }
        ],
        macizo: [
          {
            cm: 4,
            r: 0.04
          },
          {
            cm: 5.3,
            r: 0.06
          },
          {
            cm: 9,
            r: 0.1
          },
          {
            cm: 11.5,
            r: 0.13
          },
          {
            cm: 24,
            r: 0.27
          },
          {
            cm: 36,
            r: 0.41
          },
          {
            cm: 49,
            r: 0.56
          }
        ]
      },
      catalan: {
        hueco: [
          {
            cm: 4,
            r: 0.07
          },
          {
            cm: 6.5,
            r: 0.13
          },
          {
            cm: 9,
            r: 0.18
          },
          {
            cm: 14,
            r: 0.28
          },
          {
            cm: 19,
            r: 0.39
          },
          {
            cm: 29,
            r: 0.59
          },
          {
            cm: 44,
            r: 0.89
          }
        ],
        perforado: [
          {
            cm: 4,
            r: 0.05
          },
          {
            cm: 6.5,
            r: 0.09
          },
          {
            cm: 9,
            r: 0.12
          },
          {
            cm: 14,
            r: 0.18
          },
          {
            cm: 19,
            r: 0.25
          },
          {
            cm: 29,
            r: 0.39
          },
          {
            cm: 44,
            r: 0.58
          }
        ],
        macizo: [
          {
            cm: 4,
            r: 0.04
          },
          {
            cm: 6.5,
            r: 0.07
          },
          {
            cm: 9,
            r: 0.1
          },
          {
            cm: 14,
            r: 0.16
          },
          {
            cm: 19,
            r: 0.22
          },
          {
            cm: 29,
            r: 0.34
          },
          {
            cm: 44,
            r: 0.5
          }
        ]
      }
    },
    brickDensity: {
      hueco: 1200,
      perforado: 1600,
      macizo: 1800
    },
    slabR: {
      ceramica_1_hilada: {
        "<45": {
          "8": 0.08,
          "12": 0.11
        },
        "45-65": {
          "8": 0.11,
          "12": 0.14
        },
        ">65": {
          "8": 0.12,
          "12": 0.16
        }
      },
      ceramica_2_hiladas: {
        "<45": {
          "12": 0.13,
          "16": 0.17,
          "20": 0.21,
          "25": 0.25
        },
        "45-65": {
          "12": 0.19,
          "16": 0.23,
          "20": 0.26,
          "25": 0.31
        },
        ">65": {
          "12": 0.23,
          "16": 0.27,
          "20": 0.3,
          "25": 0.34
        }
      },
      hormigon_1_hilada: {
        "<65": {
          "12": 0.11,
          "16": 0.13,
          "20": 0.15,
          "25": 0.18
        },
        ">=65": {
          "12": 0.12,
          "16": 0.14,
          "20": 0.16,
          "25": 0.19
        }
      },
      hormigon_2_hiladas: {
        "<65": {
          "20": 0.22,
          "25": 0.25
        },
        ">=65": {
          "20": 0.23,
          "25": 0.27
        }
      }
    },
    windowK: [
      {
        glass: "sencillo",
        gapMm: null,
        frame: "madera",
        kVertical: 5,
        kInclined: 5.5
      },
      {
        glass: "sencillo",
        gapMm: null,
        frame: "metalica",
        kVertical: 5.8,
        kInclined: 6.5
      },
      {
        glass: "doble",
        gapMm: 6,
        frame: "madera",
        kVertical: 3.3,
        kInclined: 3.5
      },
      {
        glass: "doble",
        gapMm: 6,
        frame: "metalica",
        kVertical: 4,
        kInclined: 4.3
      },
      {
        glass: "doble",
        gapMm: 9,
        frame: "madera",
        kVertical: 3.1,
        kInclined: 3.3
      },
      {
        glass: "doble",
        gapMm: 9,
        frame: "metalica",
        kVertical: 3.9,
        kInclined: 4.2
      },
      {
        glass: "doble",
        gapMm: 12,
        frame: "madera",
        kVertical: 2.9,
        kInclined: 3.1
      },
      {
        glass: "doble",
        gapMm: 12,
        frame: "metalica",
        kVertical: 3.7,
        kInclined: 4
      },
      {
        glass: "doble_ventana",
        gapMm: 30,
        frame: "madera",
        kVertical: 2.6,
        kInclined: 2.7
      },
      {
        glass: "doble_ventana",
        gapMm: 30,
        frame: "metalica",
        kVertical: 3,
        kInclined: 3.2
      },
      {
        glass: "hormigon_translucido",
        gapMm: null,
        frame: null,
        kVertical: 3.5,
        kInclined: 3.7
      }
    ]
  },
  occupancy: {
    _source: "CTE DB SI, SI 3, apartado 2, tabla 2.1 (densidades para evacuaci\xF3n: del lado de la seguridad)",
    uses: {
      vivienda: {
        use: "Residencial Vivienda",
        zone: "Plantas de vivienda",
        m2PerPerson: 20
      },
      hotel_habitacion: {
        use: "Residencial P\xFAblico",
        zone: "Zonas de alojamiento",
        m2PerPerson: 20
      },
      oficina: {
        use: "Administrativo",
        zone: "Plantas o zonas de oficinas",
        m2PerPerson: 10
      },
      oficina_publico: {
        use: "Administrativo",
        zone: "Vest\xEDbulos generales y zonas de uso p\xFAblico",
        m2PerPerson: 2
      },
      aula: {
        use: "Docente",
        zone: "Aulas (excepto de escuelas infantiles)",
        m2PerPerson: 1.5
      },
      aula_infantil: {
        use: "Docente",
        zone: "Aulas de escuelas infantiles y salas de lectura de bibliotecas",
        m2PerPerson: 2
      },
      docente_otros: {
        use: "Docente",
        zone: "Locales diferentes de aulas: laboratorios, talleres, gimnasios\u2026",
        m2PerPerson: 5
      },
      consulta: {
        use: "Hospitalario",
        zone: "Servicios ambulatorios y de diagn\xF3stico",
        m2PerPerson: 10
      },
      sala_espera: {
        use: "Hospitalario",
        zone: "Salas de espera",
        m2PerPerson: 2
      },
      comercio_planta_baja: {
        use: "Comercial",
        zone: "\xC1reas de ventas en plantas de s\xF3tano, baja y entreplanta",
        m2PerPerson: 2
      },
      comercio_otras_plantas: {
        use: "Comercial",
        zone: "\xC1reas de ventas en plantas diferentes de las anteriores",
        m2PerPerson: 3
      },
      comercio_baja_afluencia: {
        use: "Comercial",
        zone: "\xC1reas de venta sin gran afluencia (muebles, veh\xEDculos\u2026)",
        m2PerPerson: 5
      },
      bar_de_pie: {
        use: "P\xFAblica concurrencia",
        zone: "Zonas de p\xFAblico de pie en bares, cafeter\xEDas, etc.",
        m2PerPerson: 1
      },
      restaurante: {
        use: "P\xFAblica concurrencia",
        zone: "Zonas de p\xFAblico sentado en bares, cafeter\xEDas, restaurantes",
        m2PerPerson: 1.5
      },
      comida_rapida: {
        use: "P\xFAblica concurrencia",
        zone: "Zonas de p\xFAblico en restaurantes de comida r\xE1pida",
        m2PerPerson: 1.2
      },
      gimnasio_aparatos: {
        use: "P\xFAblica concurrencia",
        zone: "Zonas de p\xFAblico en gimnasios con aparatos",
        m2PerPerson: 5
      },
      gimnasio_sin_aparatos: {
        use: "P\xFAblica concurrencia",
        zone: "Zonas de p\xFAblico en gimnasios sin aparatos",
        m2PerPerson: 1.5
      },
      exposicion: {
        use: "P\xFAblica concurrencia",
        zone: "Museos, galer\xEDas de arte, ferias y exposiciones",
        m2PerPerson: 2
      },
      cocina_servicio: {
        use: "P\xFAblica concurrencia",
        zone: "Zonas de servicio de bares, restaurantes, cafeter\xEDas",
        m2PerPerson: 10
      },
      almacen: {
        use: "Archivos, almacenes",
        zone: "Archivos y almacenes",
        m2PerPerson: 40
      },
      aseo: {
        use: "Cualquiera",
        zone: "Aseos de planta",
        m2PerPerson: 3
      }
    }
  },
  constants: {
    _source: "Aire: \u03C1\xB7cp/3600 y \u03C1\xB7hfg/3600 con \u03C1 1,2 kg/m\xB3, cp 1005 J/kg\xB7K y hfg 2501 kJ/kg. Iluminaci\xF3n: toda la potencia el\xE9ctrica acaba como calor en el local (LED, sin reactancia).",
    airSensible: 0.34,
    airLatent: 0.83,
    lighting: {
      led: 1
    }
  },
  defaults: {
    _source: "Decisi\xF3n del usuario, 2026-10-12",
    bypassFactor: 0,
    safetyFactor: 1.1,
    ledLightingFactor: 1
  },
  catalog: {
    _source: "Cat\xE1logo de envolvente por \xE9poca de construcci\xF3n, para el modo r\xE1pido.",
    eras: [
      {
        key: "pre1980",
        label: "Antes de 1980",
        from: null,
        to: 1979
      },
      {
        key: "nbe",
        label: "1980 a 2006 (NBE-CT-79)",
        from: 1980,
        to: 2006
      },
      {
        key: "cte2006",
        label: "2007 a 2019 (CTE 2006/2013)",
        from: 2007,
        to: 2019
      },
      {
        key: "cte2019",
        label: "Desde 2020 (CTE 2019)",
        from: 2020,
        to: null
      }
    ],
    wallDensity: 240,
    roofDensity: 333,
    densitySource: "CAT-EC v05.0: fachada F 1.2, m medio 240 kg/m\xB2; cubierta = forjado unidireccional cer\xE1mico de 300 mm, 333 kg/m\xB2 (3.18.1)",
    crossCheckWall: {
      layers: [
        {
          kind: "resistance",
          name: "Ladrillo perforado \xBD pie 11,5 cm (NBE T. 2.9)",
          r: 0.15
        },
        {
          kind: "material",
          name: "Enfoscado de mortero de cemento 1,5 cm",
          lambda: 1.4,
          thicknessM: 0.015
        },
        {
          kind: "airGap",
          thicknessCm: 5,
          ventilation: "none"
        },
        {
          kind: "resistance",
          name: "Ladrillo hueco 7 cm (NBE T. 2.9, interpolado)",
          r: 0.14216216216216215
        },
        {
          kind: "material",
          name: "Enlucido de yeso 1,5 cm",
          lambda: 0.3,
          thicknessM: 0.015
        }
      ],
      rTotal: 0.7028764478764479,
      catecR: 0.71
    },
    cities: {
      Albacete: {
        map2: "Z",
        pre1980: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC F 1.2 sin aislante: U = 1/0,71"
          },
          roof: {
            u: 1.7543859649122808,
            source: "CAT-EC C 1.1 (forjado con bovedilla cer\xE1mica) sin aislante: U = 1/0,57"
          },
          window: {
            u: 5.8,
            g: "sencillo",
            source: "NBE-CT-79 Tabla 2.12, sencillo, met\xE1lica"
          }
        },
        nbe: {
          wall: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, fachada pesada, zona Z (K m\xE1ximo)"
          },
          roof: {
            u: 0.7,
            source: "NBE-CT-79 Tabla 2, cubierta, zona Z (K m\xE1ximo)"
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica"
          }
        },
        cte2006: {
          wall: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, fachada pesada, zona Z (K m\xE1ximo) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          roof: {
            u: 0.7,
            source: "NBE-CT-79 Tabla 2, cubierta, zona Z (K m\xE1ximo) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          }
        },
        cte2019: {
          wall: {
            u: 0.41,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona D"
          },
          roof: {
            u: 0.35,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona D"
          },
          window: {
            u: 1.8,
            g: "doble",
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, huecos, zona D"
          }
        }
      },
      Alicante: {
        map2: "W",
        pre1980: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC F 1.2 sin aislante: U = 1/0,71"
          },
          roof: {
            u: 1.7543859649122808,
            source: "CAT-EC C 1.1 (forjado con bovedilla cer\xE1mica) sin aislante: U = 1/0,57"
          },
          window: {
            u: 5.8,
            g: "sencillo",
            source: "NBE-CT-79 Tabla 2.12, sencillo, met\xE1lica"
          }
        },
        nbe: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona W (1.8)"
          },
          roof: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, cubierta, zona W (K m\xE1ximo)"
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica"
          }
        },
        cte2006: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona W (1.8) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          roof: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, cubierta, zona W (K m\xE1ximo) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          }
        },
        cte2019: {
          wall: {
            u: 0.56,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona B"
          },
          roof: {
            u: 0.44,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona B"
          },
          window: {
            u: 2.3,
            g: "doble",
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, huecos, zona B"
          }
        }
      },
      Barcelona: {
        map2: "W",
        pre1980: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC F 1.2 sin aislante: U = 1/0,71"
          },
          roof: {
            u: 1.7543859649122808,
            source: "CAT-EC C 1.1 (forjado con bovedilla cer\xE1mica) sin aislante: U = 1/0,57"
          },
          window: {
            u: 5.8,
            g: "sencillo",
            source: "NBE-CT-79 Tabla 2.12, sencillo, met\xE1lica"
          }
        },
        nbe: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona W (1.8)"
          },
          roof: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, cubierta, zona W (K m\xE1ximo)"
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica"
          }
        },
        cte2006: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona W (1.8) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          roof: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, cubierta, zona W (K m\xE1ximo) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          }
        },
        cte2019: {
          wall: {
            u: 0.49,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona C"
          },
          roof: {
            u: 0.4,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona C"
          },
          window: {
            u: 2.1,
            g: "doble",
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, huecos, zona C"
          }
        }
      },
      Bilbao: {
        map2: "W",
        pre1980: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC F 1.2 sin aislante: U = 1/0,71"
          },
          roof: {
            u: 1.7543859649122808,
            source: "CAT-EC C 1.1 (forjado con bovedilla cer\xE1mica) sin aislante: U = 1/0,57"
          },
          window: {
            u: 5.8,
            g: "sencillo",
            source: "NBE-CT-79 Tabla 2.12, sencillo, met\xE1lica"
          }
        },
        nbe: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona W (1.8)"
          },
          roof: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, cubierta, zona W (K m\xE1ximo)"
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica"
          }
        },
        cte2006: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona W (1.8) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          roof: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, cubierta, zona W (K m\xE1ximo) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          }
        },
        cte2019: {
          wall: {
            u: 0.49,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona C"
          },
          roof: {
            u: 0.4,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona C"
          },
          window: {
            u: 2.1,
            g: "doble",
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, huecos, zona C"
          }
        }
      },
      Burgos: {
        map2: "Z",
        pre1980: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC F 1.2 sin aislante: U = 1/0,71"
          },
          roof: {
            u: 1.7543859649122808,
            source: "CAT-EC C 1.1 (forjado con bovedilla cer\xE1mica) sin aislante: U = 1/0,57"
          },
          window: {
            u: 5.8,
            g: "sencillo",
            source: "NBE-CT-79 Tabla 2.12, sencillo, met\xE1lica"
          }
        },
        nbe: {
          wall: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, fachada pesada, zona Z (K m\xE1ximo)"
          },
          roof: {
            u: 0.7,
            source: "NBE-CT-79 Tabla 2, cubierta, zona Z (K m\xE1ximo)"
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica"
          }
        },
        cte2006: {
          wall: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, fachada pesada, zona Z (K m\xE1ximo) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          roof: {
            u: 0.7,
            source: "NBE-CT-79 Tabla 2, cubierta, zona Z (K m\xE1ximo) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          }
        },
        cte2019: {
          wall: {
            u: 0.37,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona E"
          },
          roof: {
            u: 0.33,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona E"
          },
          window: {
            u: 1.8,
            g: "doble",
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, huecos, zona E"
          }
        }
      },
      C\u00E1ceres: {
        map2: "X",
        pre1980: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC F 1.2 sin aislante: U = 1/0,71"
          },
          roof: {
            u: 1.7543859649122808,
            source: "CAT-EC C 1.1 (forjado con bovedilla cer\xE1mica) sin aislante: U = 1/0,57"
          },
          window: {
            u: 5.8,
            g: "sencillo",
            source: "NBE-CT-79 Tabla 2.12, sencillo, met\xE1lica"
          }
        },
        nbe: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona X (1.6)"
          },
          roof: {
            u: 1.2,
            source: "NBE-CT-79 Tabla 2, cubierta, zona X (K m\xE1ximo)"
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica"
          }
        },
        cte2006: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona X (1.6) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          roof: {
            u: 1.2,
            source: "NBE-CT-79 Tabla 2, cubierta, zona X (K m\xE1ximo) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          }
        },
        cte2019: {
          wall: {
            u: 0.49,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona C"
          },
          roof: {
            u: 0.4,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona C"
          },
          window: {
            u: 2.1,
            g: "doble",
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, huecos, zona C"
          }
        }
      },
      "Ciudad Real": {
        map2: "Y",
        pre1980: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC F 1.2 sin aislante: U = 1/0,71"
          },
          roof: {
            u: 1.7543859649122808,
            source: "CAT-EC C 1.1 (forjado con bovedilla cer\xE1mica) sin aislante: U = 1/0,57"
          },
          window: {
            u: 5.8,
            g: "sencillo",
            source: "NBE-CT-79 Tabla 2.12, sencillo, met\xE1lica"
          }
        },
        nbe: {
          wall: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, fachada pesada, zona Y (K m\xE1ximo)"
          },
          roof: {
            u: 0.9,
            source: "NBE-CT-79 Tabla 2, cubierta, zona Y (K m\xE1ximo)"
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica"
          }
        },
        cte2006: {
          wall: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, fachada pesada, zona Y (K m\xE1ximo) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          roof: {
            u: 0.9,
            source: "NBE-CT-79 Tabla 2, cubierta, zona Y (K m\xE1ximo) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          }
        },
        cte2019: {
          wall: {
            u: 0.41,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona D"
          },
          roof: {
            u: 0.35,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona D"
          },
          window: {
            u: 1.8,
            g: "doble",
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, huecos, zona D"
          }
        }
      },
      C\u00F3rdoba: {
        map2: "X",
        pre1980: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC F 1.2 sin aislante: U = 1/0,71"
          },
          roof: {
            u: 1.7543859649122808,
            source: "CAT-EC C 1.1 (forjado con bovedilla cer\xE1mica) sin aislante: U = 1/0,57"
          },
          window: {
            u: 5.8,
            g: "sencillo",
            source: "NBE-CT-79 Tabla 2.12, sencillo, met\xE1lica"
          }
        },
        nbe: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona X (1.6)"
          },
          roof: {
            u: 1.2,
            source: "NBE-CT-79 Tabla 2, cubierta, zona X (K m\xE1ximo)"
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica"
          }
        },
        cte2006: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona X (1.6) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          roof: {
            u: 1.2,
            source: "NBE-CT-79 Tabla 2, cubierta, zona X (K m\xE1ximo) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          }
        },
        cte2019: {
          wall: {
            u: 0.56,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona B"
          },
          roof: {
            u: 0.44,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona B"
          },
          window: {
            u: 2.3,
            g: "doble",
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, huecos, zona B"
          }
        }
      },
      Ibiza: {
        map2: "W",
        pre1980: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC F 1.2 sin aislante: U = 1/0,71"
          },
          roof: {
            u: 1.7543859649122808,
            source: "CAT-EC C 1.1 (forjado con bovedilla cer\xE1mica) sin aislante: U = 1/0,57"
          },
          window: {
            u: 5.8,
            g: "sencillo",
            source: "NBE-CT-79 Tabla 2.12, sencillo, met\xE1lica"
          }
        },
        nbe: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona W (1.8)"
          },
          roof: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, cubierta, zona W (K m\xE1ximo)"
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica"
          }
        },
        cte2006: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona W (1.8) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          roof: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, cubierta, zona W (K m\xE1ximo) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          }
        },
        cte2019: {
          wall: {
            u: 0.56,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona B"
          },
          roof: {
            u: 0.44,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona B"
          },
          window: {
            u: 2.3,
            g: "doble",
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, huecos, zona B"
          }
        }
      },
      Jerez: {
        map2: "W",
        pre1980: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC F 1.2 sin aislante: U = 1/0,71"
          },
          roof: {
            u: 1.7543859649122808,
            source: "CAT-EC C 1.1 (forjado con bovedilla cer\xE1mica) sin aislante: U = 1/0,57"
          },
          window: {
            u: 5.8,
            g: "sencillo",
            source: "NBE-CT-79 Tabla 2.12, sencillo, met\xE1lica"
          }
        },
        nbe: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona W (1.8)"
          },
          roof: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, cubierta, zona W (K m\xE1ximo)"
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica"
          }
        },
        cte2006: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona W (1.8) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          roof: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, cubierta, zona W (K m\xE1ximo) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          }
        },
        cte2019: {
          wall: {
            u: 0.7,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona A"
          },
          roof: {
            u: 0.5,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona A"
          },
          window: {
            u: 2.7,
            g: "doble",
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, huecos, zona A"
          }
        }
      },
      "La Coru\xF1a": {
        map2: "W",
        pre1980: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC F 1.2 sin aislante: U = 1/0,71"
          },
          roof: {
            u: 1.7543859649122808,
            source: "CAT-EC C 1.1 (forjado con bovedilla cer\xE1mica) sin aislante: U = 1/0,57"
          },
          window: {
            u: 5.8,
            g: "sencillo",
            source: "NBE-CT-79 Tabla 2.12, sencillo, met\xE1lica"
          }
        },
        nbe: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona W (1.8)"
          },
          roof: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, cubierta, zona W (K m\xE1ximo)"
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica"
          }
        },
        cte2006: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona W (1.8) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          roof: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, cubierta, zona W (K m\xE1ximo) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          }
        },
        cte2019: {
          wall: {
            u: 0.49,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona C"
          },
          roof: {
            u: 0.4,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona C"
          },
          window: {
            u: 2.1,
            g: "doble",
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, huecos, zona C"
          }
        }
      },
      "Las Palmas": {
        map2: "V",
        pre1980: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC F 1.2 sin aislante: U = 1/0,71"
          },
          roof: {
            u: 1.7543859649122808,
            source: "CAT-EC C 1.1 (forjado con bovedilla cer\xE1mica) sin aislante: U = 1/0,57"
          },
          window: {
            u: 5.8,
            g: "sencillo",
            source: "NBE-CT-79 Tabla 2.12, sencillo, met\xE1lica"
          }
        },
        nbe: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona V (1.8)"
          },
          roof: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, cubierta, zona V (K m\xE1ximo)"
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica"
          }
        },
        cte2006: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona V (1.8) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          roof: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, cubierta, zona V (K m\xE1ximo) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          }
        },
        cte2019: {
          wall: {
            u: 0.8,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona \u03B1"
          },
          roof: {
            u: 0.55,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona \u03B1"
          },
          window: {
            u: 3.2,
            g: "doble",
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, huecos, zona \u03B1"
          }
        }
      },
      Logro\u00F1o: {
        map2: "X",
        pre1980: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC F 1.2 sin aislante: U = 1/0,71"
          },
          roof: {
            u: 1.7543859649122808,
            source: "CAT-EC C 1.1 (forjado con bovedilla cer\xE1mica) sin aislante: U = 1/0,57"
          },
          window: {
            u: 5.8,
            g: "sencillo",
            source: "NBE-CT-79 Tabla 2.12, sencillo, met\xE1lica"
          }
        },
        nbe: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona X (1.6)"
          },
          roof: {
            u: 1.2,
            source: "NBE-CT-79 Tabla 2, cubierta, zona X (K m\xE1ximo)"
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica"
          }
        },
        cte2006: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona X (1.6) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          roof: {
            u: 1.2,
            source: "NBE-CT-79 Tabla 2, cubierta, zona X (K m\xE1ximo) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          }
        },
        cte2019: {
          wall: {
            u: 0.41,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona D"
          },
          roof: {
            u: 0.35,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona D"
          },
          window: {
            u: 1.8,
            g: "doble",
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, huecos, zona D"
          }
        }
      },
      Madrid: {
        map2: "Y",
        pre1980: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC F 1.2 sin aislante: U = 1/0,71"
          },
          roof: {
            u: 1.7543859649122808,
            source: "CAT-EC C 1.1 (forjado con bovedilla cer\xE1mica) sin aislante: U = 1/0,57"
          },
          window: {
            u: 5.8,
            g: "sencillo",
            source: "NBE-CT-79 Tabla 2.12, sencillo, met\xE1lica"
          }
        },
        nbe: {
          wall: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, fachada pesada, zona Y (K m\xE1ximo)"
          },
          roof: {
            u: 0.9,
            source: "NBE-CT-79 Tabla 2, cubierta, zona Y (K m\xE1ximo)"
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica"
          }
        },
        cte2006: {
          wall: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, fachada pesada, zona Y (K m\xE1ximo) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          roof: {
            u: 0.9,
            source: "NBE-CT-79 Tabla 2, cubierta, zona Y (K m\xE1ximo) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          }
        },
        cte2019: {
          wall: {
            u: 0.41,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona D"
          },
          roof: {
            u: 0.35,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona D"
          },
          window: {
            u: 1.8,
            g: "doble",
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, huecos, zona D"
          }
        }
      },
      Mah\u00F3n: {
        map2: "W",
        pre1980: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC F 1.2 sin aislante: U = 1/0,71"
          },
          roof: {
            u: 1.7543859649122808,
            source: "CAT-EC C 1.1 (forjado con bovedilla cer\xE1mica) sin aislante: U = 1/0,57"
          },
          window: {
            u: 5.8,
            g: "sencillo",
            source: "NBE-CT-79 Tabla 2.12, sencillo, met\xE1lica"
          }
        },
        nbe: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona W (1.8)"
          },
          roof: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, cubierta, zona W (K m\xE1ximo)"
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica"
          }
        },
        cte2006: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona W (1.8) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          roof: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, cubierta, zona W (K m\xE1ximo) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          }
        },
        cte2019: {
          wall: {
            u: 0.56,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona B"
          },
          roof: {
            u: 0.44,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona B"
          },
          window: {
            u: 2.3,
            g: "doble",
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, huecos, zona B"
          }
        }
      },
      M\u00E1laga: {
        map2: "W",
        pre1980: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC F 1.2 sin aislante: U = 1/0,71"
          },
          roof: {
            u: 1.7543859649122808,
            source: "CAT-EC C 1.1 (forjado con bovedilla cer\xE1mica) sin aislante: U = 1/0,57"
          },
          window: {
            u: 5.8,
            g: "sencillo",
            source: "NBE-CT-79 Tabla 2.12, sencillo, met\xE1lica"
          }
        },
        nbe: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona W (1.8)"
          },
          roof: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, cubierta, zona W (K m\xE1ximo)"
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica"
          }
        },
        cte2006: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona W (1.8) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          roof: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, cubierta, zona W (K m\xE1ximo) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          }
        },
        cte2019: {
          wall: {
            u: 0.7,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona A"
          },
          roof: {
            u: 0.5,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona A"
          },
          window: {
            u: 2.7,
            g: "doble",
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, huecos, zona A"
          }
        }
      },
      Oviedo: {
        map2: "X",
        pre1980: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC F 1.2 sin aislante: U = 1/0,71"
          },
          roof: {
            u: 1.7543859649122808,
            source: "CAT-EC C 1.1 (forjado con bovedilla cer\xE1mica) sin aislante: U = 1/0,57"
          },
          window: {
            u: 5.8,
            g: "sencillo",
            source: "NBE-CT-79 Tabla 2.12, sencillo, met\xE1lica"
          }
        },
        nbe: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona X (1.6)"
          },
          roof: {
            u: 1.2,
            source: "NBE-CT-79 Tabla 2, cubierta, zona X (K m\xE1ximo)"
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica"
          }
        },
        cte2006: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona X (1.6) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          roof: {
            u: 1.2,
            source: "NBE-CT-79 Tabla 2, cubierta, zona X (K m\xE1ximo) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          }
        },
        cte2019: {
          wall: {
            u: 0.41,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona D"
          },
          roof: {
            u: 0.35,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona D"
          },
          window: {
            u: 1.8,
            g: "doble",
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, huecos, zona D"
          }
        }
      },
      "Palma de Mallorca": {
        map2: "W",
        pre1980: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC F 1.2 sin aislante: U = 1/0,71"
          },
          roof: {
            u: 1.7543859649122808,
            source: "CAT-EC C 1.1 (forjado con bovedilla cer\xE1mica) sin aislante: U = 1/0,57"
          },
          window: {
            u: 5.8,
            g: "sencillo",
            source: "NBE-CT-79 Tabla 2.12, sencillo, met\xE1lica"
          }
        },
        nbe: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona W (1.8)"
          },
          roof: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, cubierta, zona W (K m\xE1ximo)"
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica"
          }
        },
        cte2006: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona W (1.8) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          roof: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, cubierta, zona W (K m\xE1ximo) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          }
        },
        cte2019: {
          wall: {
            u: 0.56,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona B"
          },
          roof: {
            u: 0.44,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona B"
          },
          window: {
            u: 2.3,
            g: "doble",
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, huecos, zona B"
          }
        }
      },
      Salamanca: {
        map2: "Z",
        pre1980: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC F 1.2 sin aislante: U = 1/0,71"
          },
          roof: {
            u: 1.7543859649122808,
            source: "CAT-EC C 1.1 (forjado con bovedilla cer\xE1mica) sin aislante: U = 1/0,57"
          },
          window: {
            u: 5.8,
            g: "sencillo",
            source: "NBE-CT-79 Tabla 2.12, sencillo, met\xE1lica"
          }
        },
        nbe: {
          wall: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, fachada pesada, zona Z (K m\xE1ximo)"
          },
          roof: {
            u: 0.7,
            source: "NBE-CT-79 Tabla 2, cubierta, zona Z (K m\xE1ximo)"
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica"
          }
        },
        cte2006: {
          wall: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, fachada pesada, zona Z (K m\xE1ximo) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          roof: {
            u: 0.7,
            source: "NBE-CT-79 Tabla 2, cubierta, zona Z (K m\xE1ximo) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          }
        },
        cte2019: {
          wall: {
            u: 0.41,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona D"
          },
          roof: {
            u: 0.35,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona D"
          },
          window: {
            u: 1.8,
            g: "doble",
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, huecos, zona D"
          }
        }
      },
      Santander: {
        map2: "W",
        pre1980: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC F 1.2 sin aislante: U = 1/0,71"
          },
          roof: {
            u: 1.7543859649122808,
            source: "CAT-EC C 1.1 (forjado con bovedilla cer\xE1mica) sin aislante: U = 1/0,57"
          },
          window: {
            u: 5.8,
            g: "sencillo",
            source: "NBE-CT-79 Tabla 2.12, sencillo, met\xE1lica"
          }
        },
        nbe: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona W (1.8)"
          },
          roof: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, cubierta, zona W (K m\xE1ximo)"
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica"
          }
        },
        cte2006: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona W (1.8) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          roof: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, cubierta, zona W (K m\xE1ximo) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          }
        },
        cte2019: {
          wall: {
            u: 0.49,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona C"
          },
          roof: {
            u: 0.4,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona C"
          },
          window: {
            u: 2.1,
            g: "doble",
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, huecos, zona C"
          }
        }
      },
      Santiago: {
        map2: "W",
        pre1980: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC F 1.2 sin aislante: U = 1/0,71"
          },
          roof: {
            u: 1.7543859649122808,
            source: "CAT-EC C 1.1 (forjado con bovedilla cer\xE1mica) sin aislante: U = 1/0,57"
          },
          window: {
            u: 5.8,
            g: "sencillo",
            source: "NBE-CT-79 Tabla 2.12, sencillo, met\xE1lica"
          }
        },
        nbe: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona W (1.8)"
          },
          roof: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, cubierta, zona W (K m\xE1ximo)"
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica"
          }
        },
        cte2006: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona W (1.8) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          roof: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, cubierta, zona W (K m\xE1ximo) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          }
        },
        cte2019: {
          wall: {
            u: 0.41,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona D"
          },
          roof: {
            u: 0.35,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona D"
          },
          window: {
            u: 1.8,
            g: "doble",
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, huecos, zona D"
          }
        }
      },
      Sevilla: {
        map2: "W",
        pre1980: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC F 1.2 sin aislante: U = 1/0,71"
          },
          roof: {
            u: 1.7543859649122808,
            source: "CAT-EC C 1.1 (forjado con bovedilla cer\xE1mica) sin aislante: U = 1/0,57"
          },
          window: {
            u: 5.8,
            g: "sencillo",
            source: "NBE-CT-79 Tabla 2.12, sencillo, met\xE1lica"
          }
        },
        nbe: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona W (1.8)"
          },
          roof: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, cubierta, zona W (K m\xE1ximo)"
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica"
          }
        },
        cte2006: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona W (1.8) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          roof: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, cubierta, zona W (K m\xE1ximo) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          }
        },
        cte2019: {
          wall: {
            u: 0.56,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona B"
          },
          roof: {
            u: 0.44,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona B"
          },
          window: {
            u: 2.3,
            g: "doble",
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, huecos, zona B"
          }
        }
      },
      Teruel: {
        map2: "Z",
        pre1980: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC F 1.2 sin aislante: U = 1/0,71"
          },
          roof: {
            u: 1.7543859649122808,
            source: "CAT-EC C 1.1 (forjado con bovedilla cer\xE1mica) sin aislante: U = 1/0,57"
          },
          window: {
            u: 5.8,
            g: "sencillo",
            source: "NBE-CT-79 Tabla 2.12, sencillo, met\xE1lica"
          }
        },
        nbe: {
          wall: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, fachada pesada, zona Z (K m\xE1ximo)"
          },
          roof: {
            u: 0.7,
            source: "NBE-CT-79 Tabla 2, cubierta, zona Z (K m\xE1ximo)"
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica"
          }
        },
        cte2006: {
          wall: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, fachada pesada, zona Z (K m\xE1ximo) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          roof: {
            u: 0.7,
            source: "NBE-CT-79 Tabla 2, cubierta, zona Z (K m\xE1ximo) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          }
        },
        cte2019: {
          wall: {
            u: 0.41,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona D"
          },
          roof: {
            u: 0.35,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona D"
          },
          window: {
            u: 1.8,
            g: "doble",
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, huecos, zona D"
          }
        }
      },
      Valencia: {
        map2: "W",
        pre1980: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC F 1.2 sin aislante: U = 1/0,71"
          },
          roof: {
            u: 1.7543859649122808,
            source: "CAT-EC C 1.1 (forjado con bovedilla cer\xE1mica) sin aislante: U = 1/0,57"
          },
          window: {
            u: 5.8,
            g: "sencillo",
            source: "NBE-CT-79 Tabla 2.12, sencillo, met\xE1lica"
          }
        },
        nbe: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona W (1.8)"
          },
          roof: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, cubierta, zona W (K m\xE1ximo)"
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica"
          }
        },
        cte2006: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona W (1.8) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          roof: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, cubierta, zona W (K m\xE1ximo) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          }
        },
        cte2019: {
          wall: {
            u: 0.56,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona B"
          },
          roof: {
            u: 0.44,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona B"
          },
          window: {
            u: 2.3,
            g: "doble",
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, huecos, zona B"
          }
        }
      },
      Valladolid: {
        map2: "Y",
        pre1980: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC F 1.2 sin aislante: U = 1/0,71"
          },
          roof: {
            u: 1.7543859649122808,
            source: "CAT-EC C 1.1 (forjado con bovedilla cer\xE1mica) sin aislante: U = 1/0,57"
          },
          window: {
            u: 5.8,
            g: "sencillo",
            source: "NBE-CT-79 Tabla 2.12, sencillo, met\xE1lica"
          }
        },
        nbe: {
          wall: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, fachada pesada, zona Y (K m\xE1ximo)"
          },
          roof: {
            u: 0.9,
            source: "NBE-CT-79 Tabla 2, cubierta, zona Y (K m\xE1ximo)"
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica"
          }
        },
        cte2006: {
          wall: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, fachada pesada, zona Y (K m\xE1ximo) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          roof: {
            u: 0.9,
            source: "NBE-CT-79 Tabla 2, cubierta, zona Y (K m\xE1ximo) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          }
        },
        cte2019: {
          wall: {
            u: 0.41,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona D"
          },
          roof: {
            u: 0.35,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona D"
          },
          window: {
            u: 1.8,
            g: "doble",
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, huecos, zona D"
          }
        }
      },
      Vigo: {
        map2: "W",
        pre1980: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC F 1.2 sin aislante: U = 1/0,71"
          },
          roof: {
            u: 1.7543859649122808,
            source: "CAT-EC C 1.1 (forjado con bovedilla cer\xE1mica) sin aislante: U = 1/0,57"
          },
          window: {
            u: 5.8,
            g: "sencillo",
            source: "NBE-CT-79 Tabla 2.12, sencillo, met\xE1lica"
          }
        },
        nbe: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona W (1.8)"
          },
          roof: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, cubierta, zona W (K m\xE1ximo)"
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica"
          }
        },
        cte2006: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona W (1.8) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          roof: {
            u: 1.4,
            source: "NBE-CT-79 Tabla 2, cubierta, zona W (K m\xE1ximo) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          }
        },
        cte2019: {
          wall: {
            u: 0.49,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona C"
          },
          roof: {
            u: 0.4,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona C"
          },
          window: {
            u: 2.1,
            g: "doble",
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, huecos, zona C"
          }
        }
      },
      Zaragoza: {
        map2: "X",
        pre1980: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC F 1.2 sin aislante: U = 1/0,71"
          },
          roof: {
            u: 1.7543859649122808,
            source: "CAT-EC C 1.1 (forjado con bovedilla cer\xE1mica) sin aislante: U = 1/0,57"
          },
          window: {
            u: 5.8,
            g: "sencillo",
            source: "NBE-CT-79 Tabla 2.12, sencillo, met\xE1lica"
          }
        },
        nbe: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona X (1.6)"
          },
          roof: {
            u: 1.2,
            source: "NBE-CT-79 Tabla 2, cubierta, zona X (K m\xE1ximo)"
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica"
          }
        },
        cte2006: {
          wall: {
            u: 1.4084507042253522,
            source: "CAT-EC sin aislante: ya cumple el K m\xE1ximo NBE-CT-79 de la zona X (1.6) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          roof: {
            u: 1.2,
            source: "NBE-CT-79 Tabla 2, cubierta, zona X (K m\xE1ximo) \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          },
          window: {
            u: 4,
            g: "doble",
            source: "NBE-CT-79 Tabla 2.12, doble 6 mm, met\xE1lica \xB7 PENDIENTE: sustituir por CTE DB HE 2006/2013",
            pending: true
          }
        },
        cte2019: {
          wall: {
            u: 0.49,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona C"
          },
          roof: {
            u: 0.4,
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, zona C"
          },
          window: {
            u: 2.1,
            g: "doble",
            source: "CTE DB HE 2019, tabla 3.1.1.a-HE1, huecos, zona C"
          }
        }
      }
    }
  }
};

// src/core/solar.ts
var S = carrier_tables_default.solarModel;
var THETA_SKY_V = 59.7 - 0.1388 * 90 + 1497e-6 * 90 ** 2;
var THETA_GROUND_V = 90 - 0.5788 * 90 + 2693e-6 * 90 ** 2;

// src/core/wall.ts
var M = carrier_tables_default.wallModel;
var PERIOD_S = 24 * 3600;

// src/core/carrier.ts
var DEFAULTS = carrier_tables_default.defaults;
var A_S = carrier_tables_default.constants.airSensible;
var A_L = carrier_tables_default.constants.airLatent;
var RSI = {
  vertical: carrier_tables_default.cte.surfaceResistance.exterior.vertical.rsi,
  up: carrier_tables_default.cte.surfaceResistance.exterior.techo.rsi,
  down: carrier_tables_default.cte.surfaceResistance.exterior.suelo.rsi
};

// src/core/catalog.ts
var CAT = carrier_tables_default.catalog;

// src/core/glazing.ts
var OP = carrier_tables_default.openings;
var K = OP.physics;
var SURFACE = carrier_tables_default.cte.surfaceResistance.exterior;
var UNCOATED_EMISSIVITY = K.emissivityUncoated;
var LOW_E = OP.lowE;

// src/core/transmittance.ts
var SURFACE2 = carrier_tables_default.cte.surfaceResistance;
var GAP = carrier_tables_default.cte.airGapUnventilated;
var GAP_CM = Object.keys(GAP).map(Number).sort((a, b) => a - b);

// src/visit/calc.ts
var CITIES = carrier_tables_default.climate.map((c) => c.city).filter((c) => c in carrier_tables_default.catalog.cities);

// src/dictation/normalize.ts
var fold = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
var small = Object.fromEntries([
  "cero",
  "uno",
  "dos",
  "tres",
  "cuatro",
  "cinco",
  "seis",
  "siete",
  "ocho",
  "nueve",
  "diez",
  "once",
  "doce",
  "trece",
  "catorce",
  "quince",
  "dieciseis",
  "diecisiete",
  "dieciocho",
  "diecinueve",
  "veinte",
  "veintiuno",
  "veintidos",
  "veintitres",
  "veinticuatro",
  "veinticinco",
  "veintiseis",
  "veintisiete",
  "veintiocho",
  "veintinueve"
].map((s, i) => [s, i]));
Object.assign(small, { un: 1, una: 1, veintiun: 21, veintiuna: 21 });
var tens = { treinta: 30, cuarenta: 40, cincuenta: 50, sesenta: 60, setenta: 70, ochenta: 80, noventa: 90 };
var hundreds = { cien: 100, ciento: 100, doscientos: 200, trescientos: 300, cuatrocientos: 400, quinientos: 500, seiscientos: 600, setecientos: 700, ochocientos: 800, novecientos: 900 };
for (const [word, value] of Object.entries(hundreds)) if (word.endsWith("os")) hundreds[word.slice(0, -2) + "as"] = value;
var ordinals = {};
["primer", "segund", "tercer", "cuart", "quint", "sext", "septim", "octav", "noven", "decim"].forEach((stem, i) => {
  ordinals[stem + "o"] = i + 1;
  ordinals[stem + "a"] = i + 1;
});
Object.assign(ordinals, { primer: 1, tercer: 3 });
var ordinalHints = /* @__PURE__ */ new Set(["piso", "planta", "puerta", "izquierda", "derecha", "dcha", "izq", "escalera"]);
for (const dictionary of [small, tens, hundreds, ordinals]) Object.setPrototypeOf(dictionary, null);
function normalizeDictation(text) {
  const tokens = [...text.matchAll(/\p{L}[\p{L}\p{M}]*|\d+(?:[.,]\d+)?/gu)].map((m) => ({
    raw: m[0],
    key: fold(m[0]),
    start: m.index,
    end: m.index + m[0].length
  }));
  const joins = (i) => i > 0 && i < tokens.length && /^[ \t]+$/.test(text.slice(tokens[i - 1].end, tokens[i].start));
  const key = (i) => tokens[i]?.key ?? "";
  function under100(i) {
    const word = key(i);
    if (/^\d+$/.test(word)) return { value: Number(word), end: i + 1 };
    if (small[word] !== void 0) return { value: small[word], end: i + 1 };
    if (tens[word] === void 0) return null;
    const unit = small[key(i + 2)];
    return joins(i + 1) && key(i + 1) === "y" && joins(i + 2) && unit >= 1 && unit <= 9 ? { value: tens[word] + unit, end: i + 3 } : { value: tens[word], end: i + 1 };
  }
  function under1000(i) {
    const h = hundreds[key(i)];
    if (h === void 0) return under100(i);
    const rest = joins(i + 1) && key(i) !== "cien" ? under100(i + 1) : null;
    return rest && rest.value < 100 ? { value: h + rest.value, end: rest.end } : { value: h, end: i + 1 };
  }
  function integer(i) {
    let first = under1000(i);
    if (key(i) === "mil") first = { value: 1, end: i };
    if (!first) return null;
    if (key(first.end) !== "mil" || first.end !== i && !joins(first.end) || first.value >= 1e3) return first;
    const next = first.end + 1;
    const rest = joins(next) ? under1000(next) : null;
    return { value: first.value * 1e3 + (rest && rest.value < 1e3 ? rest.value : 0), end: rest && rest.value < 1e3 ? rest.end : next };
  }
  function shortYear(i, value) {
    if (value < 10 || value > 99) return false;
    const before = fold(text.slice(Math.max(0, tokens[i].start - 100), tokens[i].start));
    const after = fold(text.slice(tokens[i].end, tokens[i].end + 70));
    const local = before.split(/[,.!?;\n]/).at(-1) + after.split(/[,.!?;\n]/)[0];
    return /\b(construid[oa]|ano|anos|edificio)\b/.test(local) && /\b(del|en|en el|ano|anos|de los anos)[ \t]+$/.test(before);
  }
  const changes = [];
  let result = "", cursor = 0;
  for (let i = 0; i < tokens.length; ) {
    let end = i + 1, to, start = tokens[i].start;
    const n = integer(i);
    if (/^\d+[.,]\d+$/.test(key(i))) to = tokens[i].raw.replace(",", ".");
    else if (ordinals[key(i)] !== void 0 && (joins(i) && ordinalHints.has(key(i - 1)) || joins(i + 1) && ordinalHints.has(key(i + 1)))) {
      to = `${ordinals[key(i)]}${key(i).endsWith("a") ? "\xAA" : "\xBA"}`;
    } else if (n) {
      end = n.end;
      let value = n.value;
      if (shortYear(i, value)) {
        value += 1900;
        if (key(i - 1) === "el" && key(i - 2) === "en" && joins(i) && joins(i - 1)) start = tokens[i - 1].start;
        to = String(value);
      } else {
        let next = end;
        let unit = "";
        if (joins(next) && /^(metro|metros)$/.test(key(next))) {
          unit = text.slice(tokens[end - 1].end, tokens[next].end);
          next++;
        }
        let fraction;
        let fractionEnd = next;
        if (!(joins(i) && key(i - 1) === "las") && joins(next) && key(next) === "y" && joins(next + 1) && /^(medio|media)$/.test(key(next + 1))) {
          fraction = "5";
          fractionEnd = next + 2;
        } else {
          const explicit = joins(next) && (key(next) === "coma" || unit !== "" && key(next) === "con");
          const at = explicit ? next + 1 : next;
          const part = joins(at) ? under100(at) : null;
          if (part && part.value < 100 && (explicit || value >= 1 && value <= 9 && part.value >= 10)) {
            fraction = String(part.value);
            if (!explicit || unit || part.value >= 10) fraction = fraction.padStart(2, "0");
            fractionEnd = part.end;
          }
        }
        if (fraction !== void 0) {
          to = `${value}.${fraction}${unit}`;
          end = fractionEnd;
        } else if (!(end === i + 1 && /^(un|una|uno)$/.test(key(i)))) to = String(value);
      }
    }
    if (to !== void 0) {
      const finish = tokens[end - 1].end;
      const from = text.slice(start, finish);
      if (from !== to) {
        result += text.slice(cursor, start) + to;
        cursor = finish;
        changes.push({ from, to });
      }
    }
    i = end;
  }
  return { text: result + text.slice(cursor), changes };
}
var cityKey = (s) => fold(s.trim()).replace(/[‐‑–—-]/g, " ").replace(/\s+/g, " ");
var cityAliases = /* @__PURE__ */ new Map();
var cityGroups = [
  ["Albacete"],
  ["Alicante", "Alacant"],
  ["Almer\xEDa"],
  ["\xC1vila"],
  ["Badajoz"],
  ["Barcelona", "Barna"],
  ["Bilbao", "Bilbo"],
  ["Burgos"],
  ["C\xE1ceres"],
  ["C\xE1diz"],
  ["Castell\xF3n", "Castell\xF3", "Castell\xF3n de la Plana", "Castell\xF3 de la Plana"],
  ["Ciudad Real"],
  ["C\xF3rdoba"],
  ["La Coru\xF1a", "A Coru\xF1a", "Coru\xF1a"],
  ["Cuenca"],
  ["Gerona", "Girona"],
  ["Granada"],
  ["Guadalajara"],
  ["Huelva"],
  ["Huesca", "Uesca"],
  ["Ja\xE9n"],
  ["Le\xF3n"],
  ["L\xE9rida", "Lleida"],
  ["Logro\xF1o"],
  ["Lugo"],
  ["Madrid"],
  ["M\xE1laga"],
  ["Murcia"],
  ["Orense", "Ourense"],
  ["Oviedo", "Uvi\xE9u"],
  ["Palencia"],
  ["Palma de Mallorca", "Palma"],
  ["Las Palmas", "Las Palmas de Gran Canaria"],
  ["Pamplona", "Iru\xF1a", "Iru\xF1ea", "Pamplona-Iru\xF1a"],
  ["Pontevedra"],
  ["Salamanca"],
  ["San Sebasti\xE1n", "Donostia", "Donostia-San Sebasti\xE1n", "San Sebasti\xE1n-Donostia"],
  ["Santa Cruz de Tenerife"],
  ["Santander"],
  ["Segovia"],
  ["Sevilla"],
  ["Soria"],
  ["Tarragona"],
  ["Teruel"],
  ["Toledo"],
  ["Valencia", "Val\xE8ncia"],
  ["Valladolid"],
  ["Vitoria", "Gasteiz", "Vitoria-Gasteiz"],
  ["Zamora"],
  ["Zaragoza", "Saragossa"],
  ["Ceuta"],
  ["Melilla"],
  ["Mah\xF3n", "Ma\xF3", "Ma\xF3-Mah\xF3n"],
  ["Ibiza", "Eivissa"],
  ["Santiago", "Santiago de Compostela"],
  ["Vigo"],
  ["Jerez", "Jerez de la Frontera"],
  ["Gij\xF3n", "Xix\xF3n"],
  ["Elche", "Elx"],
  ["Cartagena"],
  ["Terrassa", "Tarrasa"],
  ["Sabadell"],
  ["Hospitalet de Llobregat", "L'Hospitalet de Llobregat", "L\u2019Hospitalet de Llobregat"],
  ["Badalona"],
  ["Alcal\xE1 de Henares"],
  ["Fuenlabrada"],
  ["M\xF3stoles"],
  ["Legan\xE9s"],
  ["Getafe"],
  ["Alcorc\xF3n"],
  ["San Crist\xF3bal de La Laguna", "La Laguna"],
  ["Dos Hermanas"],
  ["Marbella"],
  ["Algeciras"],
  ["Reus"],
  ["Matar\xF3"],
  ["Santa Coloma de Gramenet"],
  ["Alcobendas"],
  ["Torrevieja"],
  ["Roquetas de Mar"],
  ["Telde"],
  ["Baracaldo", "Barakaldo"],
  ["Guecho", "Getxo"],
  ["San Baudilio de Llobregat", "Sant Boi de Llobregat"]
];
for (const [name, ...aliases] of cityGroups) for (const alias of [name, ...aliases]) cityAliases.set(cityKey(alias), name);
for (const name of CITIES) cityAliases.set(cityKey(name), name);
function resolveCity(spoken) {
  const name = cityAliases.get(cityKey(spoken));
  return name ? { name, inTables: CITIES.includes(name) } : null;
}
export {
  normalizeDictation,
  resolveCity
};
