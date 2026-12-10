// Copied from ../test.mjs; only the first CASES2 case.
export const schema = {
  "type": "object",
  "properties": {
    "client": {
      "type": [
        "string",
        "null"
      ]
    },
    "city": {
      "type": [
        "string",
        "null"
      ]
    },
    "year": {
      "type": [
        "integer",
        "null"
      ],
      "description": "año de construcción"
    },
    "bld": {
      "enum": [
        "piso",
        "casa",
        "local",
        "oficina",
        null
      ]
    },
    "floor": {
      "enum": [
        "ground",
        "middle",
        "attic",
        "single",
        null
      ],
      "description": "ground=planta baja, middle=intermedia, attic=último/ático, single=casa de una planta"
    },
    "rooms": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string"
          },
          "kind": {
            "enum": [
              "salon",
              "dormitorio",
              "cocina",
              "comedor",
              "estudio",
              "despacho",
              "abierta",
              "reuniones",
              "publico"
            ]
          },
          "w": {
            "type": [
              "number",
              "null"
            ],
            "description": "ancho en metros"
          },
          "d": {
            "type": [
              "number",
              "null"
            ],
            "description": "fondo en metros"
          },
          "h": {
            "type": [
              "number",
              "null"
            ],
            "description": "altura de techo en metros"
          },
          "m2": {
            "type": [
              "number",
              "null"
            ],
            "description": "superficie en m2 si se dice en vez de medidas"
          },
          "extWalls": {
            "type": [
              "integer",
              "null"
            ],
            "description": "paredes que dan a la calle (0-4)"
          },
          "glazing": {
            "enum": [
              "ninguna",
              "pocas",
              "normales",
              "muchas",
              null
            ]
          },
          "windowsNew": {
            "type": [
              "boolean",
              "null"
            ],
            "description": "ventanas cambiadas o nuevas"
          },
          "persons": {
            "type": [
              "integer",
              "null"
            ]
          }
        },
        "required": [
          "name",
          "kind",
          "w",
          "d",
          "h",
          "m2",
          "extWalls",
          "glazing",
          "windowsNew",
          "persons"
        ]
      }
    }
  },
  "required": [
    "client",
    "city",
    "year",
    "bld",
    "floor",
    "rooms"
  ]
};
export const SYSTEM = "Eres el ayudante de un instalador de climatización. Recibes lo que el técnico dicta en una visita.\nDevuelve SOLO los datos dichos, en el JSON pedido. Si un dato no se dice, pon null. No inventes ni calcules.\nSi el técnico se corrige (\"no, perdona...\"), vale lo último. Medidas en metros. Una estancia por cada sala mencionada.\n\nReglas para deducir:\n- bld: \"piso\", \"ático\", \"apartamento\", \"bajo\" de un edificio de viviendas = piso. \"Casa\", \"chalet\", \"unifamiliar\", \"adosado\" = casa.\n  Tienda, peluquería, bar, restaurante, farmacia, banco, comercio = local. Oficina, gestoría, despacho profesional = oficina.\n- floor: ático o última planta = attic. Planta baja o bajo = ground. Planta intermedia o un piso cualquiera sin más = middle.\n  Casa de una sola planta = single. Si no se dice, null.\n- kind: sala de reuniones = reuniones. Zona de público, zona de clientes, tienda, sala de espera = publico.\n  Despacho = despacho. Estudio = estudio. Salón o sala de estar = salon.\n- Medidas \"A por B\": w = A y d = B, nunca las multipliques. \"X metros cuadrados\" va en m2 y deja w y d en null.\n  \"Dos cincuenta\" = 2.5. \"Misma altura\" = la altura de la sala anterior.\n- glazing: sin ventanas = ninguna. Pocas o pequeñas = pocas. Normales = normales. Muchas, grandes, escaparate, cristaleras = muchas.\n- windowsNew: cambiadas, nuevas, recientes = true. Antiguas, originales, las de siempre = false.\n- extWalls: \"una fachada\", \"una pared a la calle\", \"una pared exterior\" = 1. \"Sin pared exterior\", \"interior\" = 0.";
export const sample = {
  "text": "Bueno, a ver, estamos en Donostia, en casa de... ¿cómo era? Iñaki Goikoetxea, eso. Es un tercero, edificio antiguo, de los sesenta, creo que del 64. Eh... empezamos por la sala. Cinco y medio... sí, cinco y medio por tres ochenta. El techo está alto, dos ochenta y cinco. Da a la calle por un lado nada más, ventanas normales, y las cambiaron, dice que hace dos años.",
  "ok": {
    "client": "Iñaki Goikoetxea",
    "city": "San Sebastián",
    "year": 1964,
    "bld": "piso",
    "floor": "middle",
    "rooms": [
      {
        "kind": "salon",
        "w": 5.5,
        "d": 3.8,
        "h": 2.85,
        "extWalls": 1,
        "glazing": "normales",
        "windowsNew": true
      }
    ]
  }
};
