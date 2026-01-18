var APP_DATA = {
  "scenes": [
    {
      "id": "0-infirmary-queue-entrance",
      "name": "Infirmary Queue Entrance",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": -0.06756113233527294,
        "pitch": -0.1488382326377753,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 1.3635959307978442,
          "pitch": 0.06402305145351583,
          "rotation": 4.71238898038469,
          "target": "2-infirmary-entrance-gangway"
        },
        {
          "yaw": -0.978209904307743,
          "pitch": -0.11962740226391588,
          "rotation": 2.356194490192345,
          "target": "1-infirmary-queue-stairs"
        },
        {
          "yaw": -0.062298568368671425,
          "pitch": 0.3441363520975109,
          "rotation": 0,
          "target": "3-infirmary-maze-entrance"
        },
        {
          "yaw": -1.7606416474186215,
          "pitch": -0.14563474525098208,
          "rotation": 3.141592653589793,
          "target": "102-bridge"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-infirmary-queue-stairs",
      "name": "Infirmary Queue Stairs",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.3361166333679648,
        "pitch": 0.10762149129191201,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 0.8391595074344842,
          "pitch": 0.08167127095991944,
          "rotation": 10.210176124166829,
          "target": "0-infirmary-queue-entrance"
        },
        {
          "yaw": -0.15979000252659326,
          "pitch": 0.05774322915900498,
          "rotation": 4.71238898038469,
          "target": "2-infirmary-entrance-gangway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-infirmary-entrance-gangway",
      "name": "Infirmary Entrance Gangway",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": -0.6396453296679852,
        "pitch": 0.11961209146068086,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -1.501175562041647,
          "pitch": -0.09996662666865674,
          "rotation": 14.922565104551524,
          "target": "1-infirmary-queue-stairs"
        },
        {
          "yaw": -2.2448870810625046,
          "pitch": -0.13999949022196034,
          "rotation": 8.63937979737193,
          "target": "0-infirmary-queue-entrance"
        },
        {
          "yaw": -0.5402819411621653,
          "pitch": 0.11846852816351827,
          "rotation": 0.7853981633974483,
          "target": "3-infirmary-maze-entrance"
        },
        {
          "yaw": 0.09039853583519886,
          "pitch": 0.05915375799159506,
          "rotation": 5.497787143782138,
          "target": "42-backstage-ex-hall-exit"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-infirmary-maze-entrance",
      "name": "Infirmary Maze Entrance",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.060804272816609384,
        "pitch": 0.2908070083845473,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 0.059139657890572295,
          "pitch": 0.6070817022121844,
          "rotation": 4.71238898038469,
          "target": "4-intake-1"
        },
        {
          "yaw": -2.985303834414168,
          "pitch": 0.2204161423759956,
          "rotation": 3.141592653589793,
          "target": "2-infirmary-entrance-gangway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-intake-1",
      "name": "Intake 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": -1.118054348523847,
        "pitch": 0.246015915485696,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 3.028150264418308,
          "pitch": 0.0390679100052953,
          "rotation": 3.141592653589793,
          "target": "3-infirmary-maze-entrance"
        },
        {
          "yaw": -1.536191583988785,
          "pitch": 0.7084479245670643,
          "rotation": 4.71238898038469,
          "target": "5-intake-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-intake-2",
      "name": "Intake 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.7945487607768822,
        "pitch": 0.4972854472191077,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 0.988519613378541,
          "pitch": 0.6827350299134025,
          "rotation": 2.356194490192345,
          "target": "6-intake-3"
        },
        {
          "yaw": -2.610934035748553,
          "pitch": 0.6782150545338794,
          "rotation": 3.9269908169872414,
          "target": "4-intake-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-intake-3",
      "name": "Intake 3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": -1.7382589583277763,
        "pitch": 0.33934776310461956,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -1.9529598769928675,
          "pitch": 0.5776205099222498,
          "rotation": 7.0685834705770345,
          "target": "7-intake-4"
        },
        {
          "yaw": -0.9890281457678718,
          "pitch": 0.5419720131062356,
          "rotation": 3.141592653589793,
          "target": "5-intake-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-intake-4",
      "name": "Intake 4",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.4245602975159066,
        "pitch": 0.11573994034488955,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 0.4952090355383181,
          "pitch": 0.681661675710977,
          "rotation": 1.5707963267948966,
          "target": "8-intake-5"
        },
        {
          "yaw": 3.11952142398518,
          "pitch": 0.5485265236955428,
          "rotation": 3.141592653589793,
          "target": "6-intake-3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-intake-5",
      "name": "Intake 5",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.013769077290270104,
          "pitch": 0.5291951316718269,
          "rotation": 5.497787143782138,
          "target": "9-intake-6"
        },
        {
          "yaw": 2.8754214926408137,
          "pitch": 0.3006437293831965,
          "rotation": 7.853981633974483,
          "target": "7-intake-4"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-intake-6",
      "name": "Intake 6",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.01377985375402524,
          "pitch": 0.32046697687710335,
          "rotation": 0,
          "target": "10-main-operating-room-door-hallway"
        },
        {
          "yaw": -1.771562970009759,
          "pitch": 0.4028670382658035,
          "rotation": 3.141592653589793,
          "target": "8-intake-5"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-main-operating-room-door-hallway",
      "name": "Main Operating Room Door-Hallway",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 1.4102310823584823,
        "pitch": 0.3470711052211293,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 1.5520730558657299,
          "pitch": 0.4047869994276514,
          "rotation": 5.497787143782138,
          "target": "11-holding-cells-entrance"
        },
        {
          "yaw": -0.2335029289268018,
          "pitch": 0.3674835469014468,
          "rotation": 0,
          "target": "19-main-operating-room-2"
        },
        {
          "yaw": -1.7553030537332646,
          "pitch": 0.3708856750266314,
          "rotation": 3.141592653589793,
          "target": "9-intake-6"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "11-holding-cells-entrance",
      "name": "Holding Cells Entrance",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.13343323636216553,
        "pitch": 0.09388257750999784,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 0.3237638472374602,
          "pitch": 0.6794841351548797,
          "rotation": 5.497787143782138,
          "target": "12-holding-cells-1"
        },
        {
          "yaw": -2.512551972918601,
          "pitch": 0.4695202621592376,
          "rotation": 3.141592653589793,
          "target": "10-main-operating-room-door-hallway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "12-holding-cells-1",
      "name": "Holding Cells 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": -0.07600627387717473,
        "pitch": 0.16486696538336076,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -0.06889094353119773,
          "pitch": 0.5180237701849428,
          "rotation": 0,
          "target": "13-holding-cells-2"
        },
        {
          "yaw": -2.3891563594286715,
          "pitch": 0.5275742022118486,
          "rotation": 3.9269908169872414,
          "target": "11-holding-cells-entrance"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "13-holding-cells-2",
      "name": "Holding Cells 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.01013416985029103,
        "pitch": 0.14883823263776463,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 0.08748666761572466,
          "pitch": 0.47019958949091034,
          "rotation": 4.71238898038469,
          "target": "14-holding-cells-3"
        },
        {
          "yaw": 3.1209452968489977,
          "pitch": 0.397498067062692,
          "rotation": 3.141592653589793,
          "target": "12-holding-cells-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "14-holding-cells-3",
      "name": "Holding Cells 3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.19724002918604988,
        "pitch": 0.20213218779899123,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 0.6710760971449385,
          "pitch": 0.6519583889451965,
          "rotation": 0.7853981633974483,
          "target": "15-operating-room-1-pic-1"
        },
        {
          "yaw": -0.9038095680591915,
          "pitch": 0.591487531225475,
          "rotation": 3.141592653589793,
          "target": "13-holding-cells-2"
        },
        {
          "yaw": -0.8793163553276191,
          "pitch": 0.2566314430374579,
          "rotation": 3.141592653589793,
          "target": "12-holding-cells-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "15-operating-room-1-pic-1",
      "name": "Operating Room 1 Pic 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 1.0279297686127684,
        "pitch": 0.33975130461127634,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 1.4559961843684404,
          "pitch": 0.5311400100681052,
          "rotation": 4.71238898038469,
          "target": "16-operating-room-1-pic-2"
        },
        {
          "yaw": -1.290733046040156,
          "pitch": 0.6485571238739869,
          "rotation": 2.356194490192345,
          "target": "14-holding-cells-3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "16-operating-room-1-pic-2",
      "name": "Operating Room 1 Pic 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.20775048193094925,
        "pitch": 0.2221124394748344,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 0.2355562224946901,
          "pitch": 0.4490273133899194,
          "rotation": 0,
          "target": "17-operating-room-1-pic-3"
        },
        {
          "yaw": 0.7927481368471501,
          "pitch": 0.013928323068240545,
          "rotation": 1.5707963267948966,
          "target": "33-backstage-ex-hall-operating-room-pic-1"
        },
        {
          "yaw": -1.7876575770714904,
          "pitch": 0.6485297950777209,
          "rotation": 3.141592653589793,
          "target": "15-operating-room-1-pic-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "17-operating-room-1-pic-3",
      "name": "Operating Room 1 Pic 3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": -1.0067184296057654,
        "pitch": 0.23126842238303524,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -1.6641921463432574,
          "pitch": 0.5033902926378495,
          "rotation": 0.7853981633974483,
          "target": "18-main-operating-room-1"
        },
        {
          "yaw": 1.7209695067178314,
          "pitch": 0.5266134864792953,
          "rotation": 3.141592653589793,
          "target": "16-operating-room-1-pic-2"
        },
        {
          "yaw": 1.0280850851828376,
          "pitch": 0.13500465539388884,
          "rotation": 4.71238898038469,
          "target": "33-backstage-ex-hall-operating-room-pic-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "18-main-operating-room-1",
      "name": "Main Operating Room 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.005067084925146403,
        "pitch": 0.444224878949651,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -0.8219795163828607,
          "pitch": 0.5949387307679821,
          "rotation": 1.5707963267948966,
          "target": "19-main-operating-room-2"
        },
        {
          "yaw": 1.4040460420824914,
          "pitch": 0.44452964625955715,
          "rotation": 3.141592653589793,
          "target": "17-operating-room-1-pic-3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "19-main-operating-room-2",
      "name": "Main Operating Room 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": -0.19064830290239243,
        "pitch": 0.35560805275682483,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 2.8171104095779924,
          "pitch": 0.2207686174527872,
          "rotation": 0,
          "target": "10-main-operating-room-door-hallway"
        },
        {
          "yaw": 0.9374494444898183,
          "pitch": 0.5709608530252392,
          "rotation": 4.71238898038469,
          "target": "18-main-operating-room-1"
        },
        {
          "yaw": -1.2451302621076845,
          "pitch": 0.5963208450984059,
          "rotation": 7.853981633974483,
          "target": "20-main-operating-room-3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "20-main-operating-room-3",
      "name": "Main Operating Room 3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": -2.5123567805849127,
        "pitch": 0.3006094226719238,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 1.794607684423724,
          "pitch": 0.47014869876541354,
          "rotation": 5.497787143782138,
          "target": "21-sleeping-quarters-1"
        },
        {
          "yaw": -2.307290310742154,
          "pitch": 0.4711704404749142,
          "rotation": 3.9269908169872414,
          "target": "19-main-operating-room-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "21-sleeping-quarters-1",
      "name": "Sleeping Quarters 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.0037549105878849076,
        "pitch": 0.30431241977867174,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -0.12376780614738081,
          "pitch": 0.6259289579019534,
          "rotation": 4.71238898038469,
          "target": "22-sleeping-quarters-2"
        },
        {
          "yaw": -3.0605367027195847,
          "pitch": 0.46174885134317023,
          "rotation": 5.497787143782138,
          "target": "20-main-operating-room-3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "22-sleeping-quarters-2",
      "name": "Sleeping Quarters 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.0168999695326697,
        "pitch": 0.27251472055039017,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -3.122378281526105,
          "pitch": 0.6955512325558644,
          "rotation": 0.7853981633974483,
          "target": "34-backstage-ex-hall-operating-room-pic-2"
        },
        {
          "yaw": -1.6831937427982702,
          "pitch": 0.4663012273276088,
          "rotation": 3.141592653589793,
          "target": "21-sleeping-quarters-1"
        },
        {
          "yaw": 0.17302839737041253,
          "pitch": 0.5767434671045919,
          "rotation": 4.71238898038469,
          "target": "23-sleeping-quarters-3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "23-sleeping-quarters-3",
      "name": "Sleeping Quarters 3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.0016890283083821345,
        "pitch": 0.16944660331068917,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 0.43740077540882893,
          "pitch": 0.6148331523653567,
          "rotation": 7.0685834705770345,
          "target": "24-sleeping-quarters-4"
        },
        {
          "yaw": -1.5202018520212377,
          "pitch": 0.5885269500181174,
          "rotation": 3.141592653589793,
          "target": "22-sleeping-quarters-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "24-sleeping-quarters-4",
      "name": "Sleeping Quarters 4",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": -0.03041905277993706,
        "pitch": 0.20152649648971632,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -0.03562314895343022,
          "pitch": 0.5392751729734311,
          "rotation": 0,
          "target": "25-sleeping-quarters-5"
        },
        {
          "yaw": 1.8909714183327218,
          "pitch": 0.6624362563556794,
          "rotation": 9.42477796076938,
          "target": "23-sleeping-quarters-3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "25-sleeping-quarters-5",
      "name": "Sleeping Quarters 5",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.037158622784403406,
        "pitch": 0.21982262051115953,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 0.15226214671481664,
          "pitch": 0.5634128258921542,
          "rotation": 1.5707963267948966,
          "target": "26-sleeping-quarters-6"
        },
        {
          "yaw": -0.3330960687806357,
          "pitch": 0.2874558573749475,
          "rotation": 4.71238898038469,
          "target": "27-backstage-ex-hall-behind-sleeping-window-1"
        },
        {
          "yaw": 2.9633764331279604,
          "pitch": 0.49075640238273444,
          "rotation": 2.356194490192345,
          "target": "24-sleeping-quarters-4"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "26-sleeping-quarters-6",
      "name": "Sleeping Quarters 6",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.0067561132335267615,
        "pitch": 0.17408000232182985,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 2.606570088377347,
          "pitch": 0.4720147631556273,
          "rotation": 4.71238898038469,
          "target": "27-backstage-ex-hall-behind-sleeping-window-1"
        },
        {
          "yaw": 0.10337363799336607,
          "pitch": 0.4997041603834038,
          "rotation": 0,
          "target": "29-sleeping-quarters-7"
        },
        {
          "yaw": 1.6737801762631266,
          "pitch": 0.46374366362182684,
          "rotation": 3.141592653589793,
          "target": "25-sleeping-quarters-5"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "27-backstage-ex-hall-behind-sleeping-window-1",
      "name": "Backstage Ex Hall Behind Sleeping Window 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": -0.8436232099928329,
        "pitch": 0.29053857718059106,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -0.2927313441223376,
          "pitch": 0.4212658642317191,
          "rotation": 3.9269908169872414,
          "target": "28-backstage-ex-hall-behind-sleeping-window-2"
        },
        {
          "yaw": -1.9669171402688175,
          "pitch": 0.560528181146104,
          "rotation": 0,
          "target": "26-sleeping-quarters-6"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "28-backstage-ex-hall-behind-sleeping-window-2",
      "name": "Backstage Ex Hall Behind Sleeping Window 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": -2.826487366197176,
        "pitch": 0.16842891284768768,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 3.0930939478142747,
          "pitch": 0.33308347484191714,
          "rotation": 8.63937979737193,
          "target": "27-backstage-ex-hall-behind-sleeping-window-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "29-sleeping-quarters-7",
      "name": "Sleeping Quarters 7",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.24889468676772708,
        "pitch": 0.1721186966218724,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 0.49067272063431133,
          "pitch": 0.531431153881897,
          "rotation": 11.780972450961727,
          "target": "30-sleeping-quarters-exit"
        },
        {
          "yaw": 3.123340770562529,
          "pitch": 0.64691020870249,
          "rotation": 3.141592653589793,
          "target": "26-sleeping-quarters-6"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "30-sleeping-quarters-exit",
      "name": "Sleeping Quarters Exit",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.7994425717414,
        "pitch": 0.2099031536982423,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 2.4057320363610195,
          "pitch": 0.3430065209987241,
          "rotation": 0,
          "target": "31-backstage-ex-hall-1"
        },
        {
          "yaw": 0.7413363834007249,
          "pitch": 0.5879941882795272,
          "rotation": 6.283185307179586,
          "target": "50-infirmary-pathway-entrance"
        },
        {
          "yaw": -1.3309025829004302,
          "pitch": 0.5922762373739516,
          "rotation": 3.141592653589793,
          "target": "29-sleeping-quarters-7"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "31-backstage-ex-hall-1",
      "name": "Backstage Ex Hall 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.02245576966319973,
          "pitch": 0.4253140341031436,
          "rotation": 0,
          "target": "32-backstage-ex-hall-2"
        },
        {
          "yaw": 3.122599050785454,
          "pitch": 0.17686623071956475,
          "rotation": 3.141592653589793,
          "target": "30-sleeping-quarters-exit"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "32-backstage-ex-hall-2",
      "name": "Backstage Ex Hall 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.7431151346592735,
        "pitch": 0.3000475543538421,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -2.9606595817503276,
          "pitch": 0.46747437906532774,
          "rotation": 0,
          "target": "31-backstage-ex-hall-1"
        },
        {
          "yaw": 1.7040394142820627,
          "pitch": 0.6307446640097307,
          "rotation": 0,
          "target": "34-backstage-ex-hall-operating-room-pic-2"
        },
        {
          "yaw": 0.0459297808978647,
          "pitch": 0.35262842445526843,
          "rotation": 0,
          "target": "35-backstage-ex-hall-3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "33-backstage-ex-hall-operating-room-pic-1",
      "name": "Backstage Ex Hall Operating Room Pic 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.09289023685513698,
        "pitch": 0.25856833444717964,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 3.096923188083,
          "pitch": 0.7677315557705118,
          "rotation": 3.141592653589793,
          "target": "34-backstage-ex-hall-operating-room-pic-2"
        },
        {
          "yaw": 3.102745044947893,
          "pitch": 0.38107466237812915,
          "rotation": 7.853981633974483,
          "target": "32-backstage-ex-hall-2"
        },
        {
          "yaw": 2.7228250262704403,
          "pitch": 0.5759096813035747,
          "rotation": 5.497787143782138,
          "target": "22-sleeping-quarters-2"
        },
        {
          "yaw": -2.0745481378750625,
          "pitch": 0.9014647946446939,
          "rotation": 1.5707963267948966,
          "target": "16-operating-room-1-pic-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "34-backstage-ex-hall-operating-room-pic-2",
      "name": "Backstage Ex Hall Operating Room Pic 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.91341659580387,
          "pitch": 0.6779551666756021,
          "rotation": 7.853981633974483,
          "target": "32-backstage-ex-hall-2"
        },
        {
          "yaw": -0.13734035477419582,
          "pitch": 0.7007143788427008,
          "rotation": 0,
          "target": "33-backstage-ex-hall-operating-room-pic-1"
        },
        {
          "yaw": 1.665656117906817,
          "pitch": 0.8578412468079435,
          "rotation": 0,
          "target": "22-sleeping-quarters-2"
        },
        {
          "yaw": -0.5542126144829957,
          "pitch": 0.06002539148559549,
          "rotation": 4.71238898038469,
          "target": "16-operating-room-1-pic-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "35-backstage-ex-hall-3",
      "name": "Backstage Ex Hall 3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.26349076135477567,
        "pitch": 0.29767646527553815,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -2.984317238416228,
          "pitch": 0.47435486960821116,
          "rotation": 3.9269908169872414,
          "target": "32-backstage-ex-hall-2"
        },
        {
          "yaw": 0.021763781876469324,
          "pitch": 0.3368357833425062,
          "rotation": 0,
          "target": "36-backstage-ex-hall-4"
        },
        {
          "yaw": 0.6305757943120653,
          "pitch": 0.5012347440018186,
          "rotation": 0.7853981633974483,
          "target": "37-backstage-ex-hall-5"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "36-backstage-ex-hall-4",
      "name": "Backstage Ex Hall 4",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.4531871112527357,
          "pitch": 0.42374178585729716,
          "rotation": 4.71238898038469,
          "target": "37-backstage-ex-hall-5"
        },
        {
          "yaw": 2.927240238016445,
          "pitch": 0.28908219919503075,
          "rotation": 3.141592653589793,
          "target": "35-backstage-ex-hall-3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "37-backstage-ex-hall-5",
      "name": "Backstage Ex Hall 5",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.009134004435155774,
          "pitch": 0.26328181378818805,
          "rotation": 0,
          "target": "38-backstage-ex-hall-6"
        },
        {
          "yaw": -2.5165655199658588,
          "pitch": 0.45100074421777236,
          "rotation": 7.853981633974483,
          "target": "36-backstage-ex-hall-4"
        },
        {
          "yaw": 2.75824153973638,
          "pitch": 0.34477414278909535,
          "rotation": 4.71238898038469,
          "target": "35-backstage-ex-hall-3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "38-backstage-ex-hall-6",
      "name": "Backstage Ex Hall 6",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.005067084925139298,
        "pitch": 0.35492193936696914,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -0.0355785206906134,
          "pitch": 0.4823888568394814,
          "rotation": 1.5707963267948966,
          "target": "39-backstage-ex-hall-7"
        },
        {
          "yaw": -3.1027510521281627,
          "pitch": 0.2454270341099054,
          "rotation": 3.141592653589793,
          "target": "37-backstage-ex-hall-5"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "39-backstage-ex-hall-7",
      "name": "Backstage Ex Hall 7",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": -0.08276238711071571,
        "pitch": 0.25416990496603376,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -0.08865915788990719,
          "pitch": 0.3350035402683744,
          "rotation": 0,
          "target": "40-backstage-ex-hall-8"
        },
        {
          "yaw": 1.5300974830766716,
          "pitch": 0.33932187401281055,
          "rotation": 3.141592653589793,
          "target": "38-backstage-ex-hall-6"
        },
        {
          "yaw": 3.1377664988169114,
          "pitch": 0.18456818035174294,
          "rotation": 0,
          "target": "43-ex-hall-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "40-backstage-ex-hall-8",
      "name": "Backstage Ex Hall 8",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.06601165979969537,
          "pitch": 0.22419875094754538,
          "rotation": 0,
          "target": "41-backstage-ex-hall-9"
        },
        {
          "yaw": -3.094849599661284,
          "pitch": 0.4090935868315704,
          "rotation": 3.141592653589793,
          "target": "39-backstage-ex-hall-7"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "41-backstage-ex-hall-9",
      "name": "Backstage Ex Hall 9",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": -0.2770186023019985,
        "pitch": 0.12822986196484365,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -0.31301149075025236,
          "pitch": -0.0023225202122780786,
          "rotation": 0,
          "target": "42-backstage-ex-hall-exit"
        },
        {
          "yaw": 2.9979658103268196,
          "pitch": 0.2810721789016295,
          "rotation": 3.141592653589793,
          "target": "40-backstage-ex-hall-8"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "42-backstage-ex-hall-exit",
      "name": "Backstage Ex Hall Exit",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.5701913303613448,
        "pitch": 0.35304649731432924,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 3.055920238759919,
          "pitch": -0.003794827752939156,
          "rotation": 0,
          "target": "2-infirmary-entrance-gangway"
        },
        {
          "yaw": -0.171930608697199,
          "pitch": 0.4630202589413912,
          "rotation": 3.141592653589793,
          "target": "41-backstage-ex-hall-9"
        },
        {
          "yaw": 0.3501638359735608,
          "pitch": 0.331860343885241,
          "rotation": 2.356194490192345,
          "target": "45-ex-hall-3"
        },
        {
          "yaw": -2.100547240409819,
          "pitch": 0.12698264026713701,
          "rotation": 0,
          "target": "3-infirmary-maze-entrance"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "43-ex-hall-1",
      "name": "Ex Hall 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": -0.5936166763821333,
        "pitch": 0.18838965110098016,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -0.7035940930537716,
          "pitch": 0.3787052060873535,
          "rotation": 0.7853981633974483,
          "target": "44-ex-hall-2"
        },
        {
          "yaw": 0.20010382003039595,
          "pitch": 0.2090163580041935,
          "rotation": 0,
          "target": "39-backstage-ex-hall-7"
        },
        {
          "yaw": -2.0958035349994297,
          "pitch": 0.22938948973522244,
          "rotation": 3.141592653589793,
          "target": "49-ex-hall-7"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "44-ex-hall-2",
      "name": "Ex Hall 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.049481877317212764,
          "pitch": 0.19207934632728652,
          "rotation": 0,
          "target": "45-ex-hall-3"
        },
        {
          "yaw": 2.941847596049115,
          "pitch": 0.1520877443191022,
          "rotation": 3.141592653589793,
          "target": "43-ex-hall-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "45-ex-hall-3",
      "name": "Ex Hall 3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 3.0763866740065904,
        "pitch": 0.12771280606982316,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 0.27010423974804887,
          "pitch": 0.18842227838460346,
          "rotation": 3.141592653589793,
          "target": "44-ex-hall-2"
        },
        {
          "yaw": -2.5259516086371328,
          "pitch": -0.09663120545248738,
          "rotation": 3.141592653589793,
          "target": "42-backstage-ex-hall-exit"
        },
        {
          "yaw": 2.4606177296498677,
          "pitch": 0.21546952558397336,
          "rotation": 5.497787143782138,
          "target": "46-ex-hall-4"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "46-ex-hall-4",
      "name": "Ex Hall 4",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.5814656259203197,
        "pitch": 0.07669300057884598,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -1.3577495038278293,
          "pitch": 0.19982094905666692,
          "rotation": 4.71238898038469,
          "target": "45-ex-hall-3"
        },
        {
          "yaw": -2.0790443050304823,
          "pitch": -0.1242757755126842,
          "rotation": 0,
          "target": "42-backstage-ex-hall-exit"
        },
        {
          "yaw": 1.1491665614484177,
          "pitch": 0.06383926091966963,
          "rotation": 3.9269908169872414,
          "target": "47-ex-hall-5"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "47-ex-hall-5",
      "name": "Ex Hall 5",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": -0.30740315212548985,
        "pitch": 0.1534178705650895,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -1.3522690335882395,
          "pitch": -0.01489801866595819,
          "rotation": 8.63937979737193,
          "target": "46-ex-hall-4"
        },
        {
          "yaw": 0.6855002750723482,
          "pitch": -0.05053190603446822,
          "rotation": 3.141592653589793,
          "target": "48-ex-hall-6"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "48-ex-hall-6",
      "name": "Ex Hall 6",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": -1.3546315484000804,
        "pitch": 0.19248194894510462,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -0.45340159586588413,
          "pitch": 0.2802257278166067,
          "rotation": 5.497787143782138,
          "target": "49-ex-hall-7"
        },
        {
          "yaw": -2.566499059595639,
          "pitch": 0.13694552567588403,
          "rotation": 8.63937979737193,
          "target": "47-ex-hall-5"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "49-ex-hall-7",
      "name": "Ex Hall 7",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": -0.8667352218699911,
        "pitch": 0.10663224359722179,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -1.0688694344847853,
          "pitch": 0.1784832539429928,
          "rotation": 5.497787143782138,
          "target": "43-ex-hall-1"
        },
        {
          "yaw": 2.3034259116298594,
          "pitch": 0.1465793258196033,
          "rotation": 2.356194490192345,
          "target": "48-ex-hall-6"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "50-infirmary-pathway-entrance",
      "name": "Infirmary Pathway Entrance",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.04729587178961481,
        "pitch": 0.2083735256928705,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -1.3708022041758952,
          "pitch": 0.2975400981164853,
          "rotation": 4.71238898038469,
          "target": "51-backstage-exit-stairwell-1"
        },
        {
          "yaw": 3.0892961355921535,
          "pitch": 0.5746841292893219,
          "rotation": 3.141592653589793,
          "target": "30-sleeping-quarters-exit"
        },
        {
          "yaw": -0.0863201364221986,
          "pitch": 0.3390018298016084,
          "rotation": 5.497787143782138,
          "target": "54-infirmary-pathway-room-1-pic-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "51-backstage-exit-stairwell-1",
      "name": "Backstage Exit Stairwell 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.02876799639358829,
          "pitch": 0.41834597962936293,
          "rotation": 0,
          "target": "52-backstage-exit-stairwell-2"
        },
        {
          "yaw": -1.6531686221595656,
          "pitch": 0.3646365606095401,
          "rotation": 4.71238898038469,
          "target": "50-infirmary-pathway-entrance"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "52-backstage-exit-stairwell-2",
      "name": "Backstage Exit Stairwell 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.02907367366334057,
          "pitch": -0.15049413476443085,
          "rotation": 1.5707963267948966,
          "target": "53-backstage-exit-stairwell-3"
        },
        {
          "yaw": -3.056175170927247,
          "pitch": 0.3020474804343536,
          "rotation": 3.141592653589793,
          "target": "51-backstage-exit-stairwell-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "53-backstage-exit-stairwell-3",
      "name": "Backstage Exit Stairwell 3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 1.2528753407740325,
        "pitch": 0.2990833625914977,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 3.096531688092117,
          "pitch": 0.4210886762099797,
          "rotation": 3.141592653589793,
          "target": "52-backstage-exit-stairwell-2"
        },
        {
          "yaw": 1.3863579140023177,
          "pitch": 0.07788827881802973,
          "rotation": 3.141592653589793,
          "target": "2-infirmary-entrance-gangway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "54-infirmary-pathway-room-1-pic-1",
      "name": "Infirmary Pathway Room 1 Pic 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": -0.5662423249834525,
        "pitch": 0.25803589558398343,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -0.6342029126484192,
          "pitch": 0.3111559894373812,
          "rotation": 0.7853981633974483,
          "target": "55-infirmary-pathway-room-1-pic-2"
        },
        {
          "yaw": -3.124543205430369,
          "pitch": 0.42079724395437523,
          "rotation": 3.141592653589793,
          "target": "50-infirmary-pathway-entrance"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "55-infirmary-pathway-room-1-pic-2",
      "name": "Infirmary Pathway Room 1 Pic 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.01520125477543921,
        "pitch": 0.1786472465736324,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 0.017701333579037026,
          "pitch": 0.2906387203354619,
          "rotation": 0,
          "target": "56-infirmary-pathway-room-1-pic-3"
        },
        {
          "yaw": 2.5632603072287052,
          "pitch": 0.35372166004050953,
          "rotation": 3.141592653589793,
          "target": "54-infirmary-pathway-room-1-pic-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "56-infirmary-pathway-room-1-pic-3",
      "name": "Infirmary Pathway Room 1 Pic 3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.9436517305316574,
        "pitch": 0.35404219726552455,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 0.9359196028002614,
          "pitch": 0.466370426291947,
          "rotation": 5.497787143782138,
          "target": "57-infirmary-pathway-room-1-pic-4"
        },
        {
          "yaw": -3.0378580852334043,
          "pitch": 0.4072409017406091,
          "rotation": 3.141592653589793,
          "target": "55-infirmary-pathway-room-1-pic-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "57-infirmary-pathway-room-1-pic-4",
      "name": "Infirmary Pathway Room 1 Pic 4",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": -0.9212334992398183,
        "pitch": 0.3938488617491913,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -0.8512162536750836,
          "pitch": 0.3975068766274781,
          "rotation": 0.7853981633974483,
          "target": "58-infirmary-pathway-room-1-pic-5"
        },
        {
          "yaw": -2.378900195849967,
          "pitch": 0.5353673671671046,
          "rotation": 3.141592653589793,
          "target": "56-infirmary-pathway-room-1-pic-3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "58-infirmary-pathway-room-1-pic-5",
      "name": "Infirmary Pathway Room 1 Pic 5",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.028713481242496286,
        "pitch": 0.3411830255850319,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 0.08550247227391061,
          "pitch": 0.3796869731804886,
          "rotation": 0,
          "target": "59-infirmary-pathway-room-2-pic-1"
        },
        {
          "yaw": 1.933855304362143,
          "pitch": 0.43529558944458024,
          "rotation": 9.42477796076938,
          "target": "57-infirmary-pathway-room-1-pic-4"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "59-infirmary-pathway-room-2-pic-1",
      "name": "Infirmary Pathway Room 2 Pic 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": -0.03378373586549621,
        "pitch": 0.24729615090951462,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -0.0951489794077034,
          "pitch": 0.40269684199724765,
          "rotation": 0,
          "target": "60-infirmary-pathway-room-3-pic-1"
        },
        {
          "yaw": -3.076690416348006,
          "pitch": 0.49651727067588425,
          "rotation": 3.141592653589793,
          "target": "58-infirmary-pathway-room-1-pic-5"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "60-infirmary-pathway-room-3-pic-1",
      "name": "Infirmary Pathway Room 3 Pic 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.1655814565806235,
        "pitch": 0.254169904966032,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 0.07614842516543874,
          "pitch": 0.36528176320250694,
          "rotation": 0,
          "target": "61-infirmary-pathway-room-3-pic-2"
        },
        {
          "yaw": -3.0376750204678054,
          "pitch": 0.3972803474655269,
          "rotation": 3.141592653589793,
          "target": "59-infirmary-pathway-room-2-pic-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "61-infirmary-pathway-room-3-pic-2",
      "name": "Infirmary Pathway Room 3 Pic 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.3243034609468438,
        "pitch": 0.23128530724135032,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 0.5149613391458576,
          "pitch": 0.24764831562582756,
          "rotation": 0,
          "target": "62-infirmary-pathway-room-3-pic-3"
        },
        {
          "yaw": 3.1159007078923064,
          "pitch": 0.3079286377283097,
          "rotation": 3.141592653589793,
          "target": "60-infirmary-pathway-room-3-pic-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "62-infirmary-pathway-room-3-pic-3",
      "name": "Infirmary Pathway Room 3 Pic 3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.35640032054919146,
        "pitch": 0.30683574113015766,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 0.517034584304545,
          "pitch": 0.432117686476305,
          "rotation": 0.7853981633974483,
          "target": "63-infirmary-pathway-room-3-pic-4"
        },
        {
          "yaw": -2.4163484436245923,
          "pitch": 0.3578819805568827,
          "rotation": 2.356194490192345,
          "target": "61-infirmary-pathway-room-3-pic-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "63-infirmary-pathway-room-3-pic-4",
      "name": "Infirmary Pathway Room 3 Pic 4",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": -0.0015804525083442655,
        "pitch": 0.28393755149358313,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 0.07933910873205896,
          "pitch": 0.37334142647384994,
          "rotation": 0.7853981633974483,
          "target": "64-infirmary-pathway-room-3-pic-5"
        },
        {
          "yaw": -2.876213648026857,
          "pitch": 0.519493975461959,
          "rotation": 3.141592653589793,
          "target": "62-infirmary-pathway-room-3-pic-3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "64-infirmary-pathway-room-3-pic-5",
      "name": "Infirmary Pathway Room 3 Pic 5",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": -0.4301798729202577,
        "pitch": 0.36982973655256046,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -0.9527535515868522,
          "pitch": 0.6766519128669088,
          "rotation": 5.497787143782138,
          "target": "65-infirmary-pathway-room-4-pic-1"
        },
        {
          "yaw": 2.50287409848055,
          "pitch": 0.35798636200770595,
          "rotation": 2.356194490192345,
          "target": "63-infirmary-pathway-room-3-pic-4"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "65-infirmary-pathway-room-4-pic-1",
      "name": "Infirmary Pathway Room 4 Pic 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.03546959447601772,
        "pitch": 0.22669207740213082,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -0.028260141457478127,
          "pitch": 0.339902768742391,
          "rotation": 0,
          "target": "66-infirmary-pathway-room-4-pic-2"
        },
        {
          "yaw": -2.8686218088172843,
          "pitch": 0.5327012170627015,
          "rotation": 3.9269908169872414,
          "target": "64-infirmary-pathway-room-3-pic-5"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "66-infirmary-pathway-room-4-pic-2",
      "name": "Infirmary Pathway Room 4 Pic 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.3665225011084292,
        "pitch": 0.30914236224429814,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 1.1871372438506533,
          "pitch": 0.26847217919349653,
          "rotation": 0.7853981633974483,
          "target": "67-fathom-6-hallway-2"
        },
        {
          "yaw": 0.12180225703793113,
          "pitch": 0.4203269011088473,
          "rotation": 5.497787143782138,
          "target": "70-infirmary-pathway-room-5-pic-1"
        },
        {
          "yaw": -3.05953854111255,
          "pitch": 0.3042157487463264,
          "rotation": 3.141592653589793,
          "target": "65-infirmary-pathway-room-4-pic-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "67-fathom-6-hallway-2",
      "name": "Fathom 6 Hallway 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.9054787594548372,
        "pitch": 0.19904291168107235,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 1.7944086785158273,
          "pitch": 0.27761405050099697,
          "rotation": 3.9269908169872414,
          "target": "68-fathom-6-hallway-1"
        },
        {
          "yaw": 0.14042169968108986,
          "pitch": 0.49257095656143335,
          "rotation": 5.497787143782138,
          "target": "66-infirmary-pathway-room-4-pic-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "68-fathom-6-hallway-1",
      "name": "Fathom 6 Hallway 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 3.1178603024949076,
        "pitch": 0.46877538113387374,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -2.475806555546466,
          "pitch": 0.16455378411280996,
          "rotation": 1.5707963267948966,
          "target": "69-fathom-6-entrance"
        },
        {
          "yaw": 2.387314205720454,
          "pitch": 0.33932555418169486,
          "rotation": 3.9269908169872414,
          "target": "67-fathom-6-hallway-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "69-fathom-6-entrance",
      "name": "Fathom 6 Entrance",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.7529558729887622,
          "pitch": 0.23340952744581678,
          "rotation": 3.9269908169872414,
          "target": "68-fathom-6-hallway-1"
        },
        {
          "yaw": -1.6070104635204778,
          "pitch": 0.32339758812481634,
          "rotation": 0,
          "target": "70-infirmary-pathway-room-5-pic-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "70-infirmary-pathway-room-5-pic-1",
      "name": "Infirmary Pathway Room 5 Pic 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.4202740382462302,
        "pitch": 0.22692707900337084,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 0.8970677495199624,
          "pitch": 0.3354448768840026,
          "rotation": 0.7853981633974483,
          "target": "71-infirmary-pathway-room-6-pic-1"
        },
        {
          "yaw": -2.8227940150652557,
          "pitch": 0.10667842884837597,
          "rotation": 4.71238898038469,
          "target": "69-fathom-6-entrance"
        },
        {
          "yaw": -1.69204408923685,
          "pitch": 0.301098611713984,
          "rotation": 3.9269908169872414,
          "target": "66-infirmary-pathway-room-4-pic-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "71-infirmary-pathway-room-6-pic-1",
      "name": "Infirmary Pathway Room 6 Pic 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": -0.13174848032474173,
        "pitch": 0.20379388776554563,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -0.1169581563259463,
          "pitch": 0.2742825296384712,
          "rotation": 0,
          "target": "72-infirmary-pathway-room-6-pic-2"
        },
        {
          "yaw": 2.0065624598040595,
          "pitch": 0.3014537097885288,
          "rotation": 3.9269908169872414,
          "target": "70-infirmary-pathway-room-5-pic-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "72-infirmary-pathway-room-6-pic-2",
      "name": "Infirmary Pathway Room 6 Pic 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": -0.07744734364978711,
        "pitch": 0.3711187510472431,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -0.16121415204256806,
          "pitch": 0.22178006612216095,
          "rotation": 0,
          "target": "73-infirmary-pathway-room-6-pic-3"
        },
        {
          "yaw": 2.9927051786015815,
          "pitch": 0.2442489742521552,
          "rotation": 3.141592653589793,
          "target": "71-infirmary-pathway-room-6-pic-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "73-infirmary-pathway-room-6-pic-3",
      "name": "Infirmary Pathway Room 6 Pic 3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": -0.012221770499969864,
        "pitch": 0.310263633425496,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -0.03428033960259036,
          "pitch": 0.28200936094323126,
          "rotation": 0,
          "target": "74-infirmary-pathway-room-7-pic-1"
        },
        {
          "yaw": 3.112783279657407,
          "pitch": 0.2105490859661856,
          "rotation": 3.141592653589793,
          "target": "72-infirmary-pathway-room-6-pic-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "74-infirmary-pathway-room-7-pic-1",
      "name": "Infirmary Pathway Room 7 Pic 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.2280466228728013,
        "pitch": 0.23586749159153797,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 0.2535648808384394,
          "pitch": 0.37368776893555733,
          "rotation": 0.7853981633974483,
          "target": "75-infirmary-pathway-room-7-pic-2"
        },
        {
          "yaw": -3.0241520369008157,
          "pitch": 0.2587409605687725,
          "rotation": 3.141592653589793,
          "target": "73-infirmary-pathway-room-6-pic-3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "75-infirmary-pathway-room-7-pic-2",
      "name": "Infirmary Pathway Room 7 Pic 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": -0.057426962484985467,
        "pitch": 0.1946242611126081,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -2.822667445187765,
          "pitch": 0.43089314480923413,
          "rotation": 3.141592653589793,
          "target": "74-infirmary-pathway-room-7-pic-1"
        },
        {
          "yaw": -0.02139501021997603,
          "pitch": 0.38354953887177246,
          "rotation": 0,
          "target": "76-infirmary-pathway-room-7-pic-3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "76-infirmary-pathway-room-7-pic-3",
      "name": "Infirmary Pathway Room 7 Pic 3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.6958912859204727,
        "pitch": 0.0709843878734091,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 0.1239955230943508,
          "pitch": 0.3392027449931003,
          "rotation": 0,
          "target": "77-infirmary-pathway-room-7-pic-4"
        },
        {
          "yaw": 1.278630165767959,
          "pitch": -0.21108805265704333,
          "rotation": 0.7853981633974483,
          "target": "79-infirmary-pathway-room-8-pic-1"
        },
        {
          "yaw": -2.727108746118258,
          "pitch": 0.3631889261684744,
          "rotation": 3.9269908169872414,
          "target": "75-infirmary-pathway-room-7-pic-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "77-infirmary-pathway-room-7-pic-4",
      "name": "Infirmary Pathway Room 7 Pic 4",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.06925016064366041,
        "pitch": 0.06869456890973069,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 0.030411056966521244,
          "pitch": 0.2894116399657367,
          "rotation": 0,
          "target": "78-backstage-bathroom-hallway"
        },
        {
          "yaw": 2.2973584979760577,
          "pitch": -0.18919478164436754,
          "rotation": 5.497787143782138,
          "target": "79-infirmary-pathway-room-8-pic-1"
        },
        {
          "yaw": -2.9181136287718097,
          "pitch": 0.21173489954116143,
          "rotation": 3.141592653589793,
          "target": "76-infirmary-pathway-room-7-pic-3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "78-backstage-bathroom-hallway",
      "name": "Backstage Bathroom-Hallway",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": -0.3389109576220726,
        "pitch": 0.28237913397932246,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -3.0530303225321873,
          "pitch": 0.21827787490213524,
          "rotation": 0,
          "target": "77-infirmary-pathway-room-7-pic-4"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "79-infirmary-pathway-room-8-pic-1",
      "name": "Infirmary Pathway Room 8 Pic 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.16677040422135292,
        "pitch": 0.23354087954981395,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -0.3946130606283944,
          "pitch": 0.39758449256286355,
          "rotation": 5.497787143782138,
          "target": "80-infirmary-pathway-room-8-pic-2"
        },
        {
          "yaw": 1.4380245279117876,
          "pitch": 0.16959457157296143,
          "rotation": 1.5707963267948966,
          "target": "81-command-center"
        },
        {
          "yaw": -3.0755402946436696,
          "pitch": 0.4233866173118255,
          "rotation": 3.141592653589793,
          "target": "76-infirmary-pathway-room-7-pic-3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "80-infirmary-pathway-room-8-pic-2",
      "name": "Infirmary Pathway Room 8 Pic 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 1.464547227852682,
        "pitch": 0.2399614535342245,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 1.7246757315033578,
          "pitch": 0.3370548068310377,
          "rotation": 0,
          "target": "82-infirmary-pathway-room-8-stairwell"
        },
        {
          "yaw": -0.07048974423926424,
          "pitch": 0.5250821763045508,
          "rotation": 3.9269908169872414,
          "target": "79-infirmary-pathway-room-8-pic-1"
        },
        {
          "yaw": -0.5210585966623835,
          "pitch": 0.05630431693998972,
          "rotation": 1.5707963267948966,
          "target": "81-command-center"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "81-command-center",
      "name": "Command Center",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.9535081853793788,
          "pitch": -0.024552454200078344,
          "rotation": 0.7853981633974483,
          "target": "79-infirmary-pathway-room-8-pic-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "82-infirmary-pathway-room-8-stairwell",
      "name": "Infirmary Pathway Room 8 Stairwell",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.09458558526939065,
        "pitch": 0.08930293958265878,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 0.27415546034821503,
          "pitch": -0.3936219450968341,
          "rotation": 1.5707963267948966,
          "target": "83-infirmary-pathway-room-9-entrance"
        },
        {
          "yaw": -3.117200754971769,
          "pitch": 0.37314890280070756,
          "rotation": 3.141592653589793,
          "target": "80-infirmary-pathway-room-8-pic-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "83-infirmary-pathway-room-9-entrance",
      "name": "Infirmary Pathway Room 9 Entrance",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.14863449113759764,
        "pitch": 0.3045459221665041,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 0.24476517174287515,
          "pitch": 0.37840790378872313,
          "rotation": 0.7853981633974483,
          "target": "84-infirmary-pathway-room-9-pic-1"
        },
        {
          "yaw": 1.6154741522424647,
          "pitch": 0.51591231230163,
          "rotation": 3.141592653589793,
          "target": "82-infirmary-pathway-room-8-stairwell"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "84-infirmary-pathway-room-9-pic-1",
      "name": "Infirmary Pathway Room 9 Pic 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 1.2763883613856137,
        "pitch": 0.1584740303330392,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -0.8868518165069901,
          "pitch": 0.35318502997139944,
          "rotation": 0.7853981633974483,
          "target": "86-infirmary-pathway-room-9-backstage-1"
        },
        {
          "yaw": 2.1224918385821594,
          "pitch": 0.3768858302151781,
          "rotation": 11.780972450961727,
          "target": "85-infirmary-pathway-room-9-pic-2"
        },
        {
          "yaw": -2.6459445057194912,
          "pitch": 0.2561731374385303,
          "rotation": 2.356194490192345,
          "target": "83-infirmary-pathway-room-9-entrance"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "85-infirmary-pathway-room-9-pic-2",
      "name": "Infirmary Pathway Room 9 Pic 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": -0.04560719755693654,
        "pitch": 0.3343182231314916,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -0.06915945683611824,
          "pitch": 0.48704611448717117,
          "rotation": 5.497787143782138,
          "target": "96-infirmary-pathway-room-10-pic-1"
        },
        {
          "yaw": -2.2869394670949976,
          "pitch": 0.313489384996112,
          "rotation": 14.922565104551524,
          "target": "84-infirmary-pathway-room-9-pic-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "86-infirmary-pathway-room-9-backstage-1",
      "name": "Infirmary Pathway Room 9 Backstage 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 2.3121138827487115,
        "pitch": 0.009180172319647184,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -0.07042830954249268,
          "pitch": 0.45626644207407807,
          "rotation": 4.71238898038469,
          "target": "87-infirmary-pathway-room-9-backstage-2"
        },
        {
          "yaw": 2.8520415774969337,
          "pitch": 0.4085815276528262,
          "rotation": 5.497787143782138,
          "target": "84-infirmary-pathway-room-9-pic-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "87-infirmary-pathway-room-9-backstage-2",
      "name": "Infirmary Pathway Room 9 Backstage 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.6181234883373818,
          "pitch": 0.6192181864215698,
          "rotation": 0.7853981633974483,
          "target": "86-infirmary-pathway-room-9-backstage-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "88-infirmary-pathway-room-10-backstage-1",
      "name": "Infirmary Pathway Room 10 Backstage 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.09289655696101029,
        "pitch": 0.21066334465651337,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -0.00856227245301433,
          "pitch": 0.46623588016556283,
          "rotation": 0,
          "target": "89-infirmary-pathway-room-10-backstage-2"
        },
        {
          "yaw": 3.1169171433913707,
          "pitch": 0.183860445062626,
          "rotation": 0,
          "target": "96-infirmary-pathway-room-10-pic-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "89-infirmary-pathway-room-10-backstage-2",
      "name": "Infirmary Pathway Room 10 Backstage 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.10640878342804783,
        "pitch": 0.3961386807128058,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 0.20672936148936216,
          "pitch": 0.36477827374606875,
          "rotation": 1.5707963267948966,
          "target": "90-infirmary-pathway-room-10-backstage-3"
        },
        {
          "yaw": -3.0459040510060085,
          "pitch": 0.12815764819974085,
          "rotation": 3.141592653589793,
          "target": "88-infirmary-pathway-room-10-backstage-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "90-infirmary-pathway-room-10-backstage-3",
      "name": "Infirmary Pathway Room 10 Backstage 3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": -0.01013416985029103,
        "pitch": 0.33889320662137123,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 0.06238958860773991,
          "pitch": 0.29424156540957114,
          "rotation": 0,
          "target": "91-infirmary-pathway-room-10-backstage-4"
        },
        {
          "yaw": 1.6378993364883971,
          "pitch": 0.186421235958111,
          "rotation": 3.141592653589793,
          "target": "89-infirmary-pathway-room-10-backstage-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "91-infirmary-pathway-room-10-backstage-4",
      "name": "Infirmary Pathway Room 10 Backstage 4",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.111475868353196,
        "pitch": 0.44422653752341645,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 0.16828652926569454,
          "pitch": 0.46591804936020154,
          "rotation": 0.7853981633974483,
          "target": "92-infirmary-pathway-room-10-backstage-5"
        },
        {
          "yaw": -3.1228700476924534,
          "pitch": 0.22608029380961447,
          "rotation": 3.141592653589793,
          "target": "90-infirmary-pathway-room-10-backstage-3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "92-infirmary-pathway-room-10-backstage-5",
      "name": "Infirmary Pathway Room 10 Backstage 5",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": -0.7761297407997638,
        "pitch": 0.4983278401261195,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 2.4471201351829412,
          "pitch": 0.6120647484356194,
          "rotation": 2.356194490192345,
          "target": "91-infirmary-pathway-room-10-backstage-4"
        },
        {
          "yaw": 0.10449384421067798,
          "pitch": 0.4108784439293771,
          "rotation": 0,
          "target": "94-infirmary-pathway-room-10-backstage-7"
        },
        {
          "yaw": -1.6107487779668084,
          "pitch": 0.5558103215337482,
          "rotation": 0,
          "target": "93-infirmary-pathway-room-10-backstage-6"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "93-infirmary-pathway-room-10-backstage-6",
      "name": "Infirmary Pathway Room 10 Backstage 6",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.2665379162765049,
        "pitch": 0.18558438056250637,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 2.807396357380643,
          "pitch": 0.27112296256349566,
          "rotation": 4.71238898038469,
          "target": "94-infirmary-pathway-room-10-backstage-7"
        },
        {
          "yaw": -2.2007753651349375,
          "pitch": 0.2508041577619089,
          "rotation": 5.497787143782138,
          "target": "92-infirmary-pathway-room-10-backstage-5"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "94-infirmary-pathway-room-10-backstage-7",
      "name": "Infirmary Pathway Room 10 Backstage 7",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.13850032128729772,
        "pitch": 0.24730044807503404,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -3.0050534897675334,
          "pitch": 0.21348743324117336,
          "rotation": 3.141592653589793,
          "target": "92-infirmary-pathway-room-10-backstage-5"
        },
        {
          "yaw": -2.4432704746205527,
          "pitch": 0.2672242282541628,
          "rotation": 9.42477796076938,
          "target": "93-infirmary-pathway-room-10-backstage-6"
        },
        {
          "yaw": 0.1739748008220907,
          "pitch": 0.1875338657519645,
          "rotation": 0,
          "target": "95-infirmary-pathway-room-10-backstage-8"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "95-infirmary-pathway-room-10-backstage-8",
      "name": "Infirmary Pathway Room 10 Backstage 8",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.21281756685608322,
        "pitch": 0.14425859471044333,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 0.20773264194259866,
          "pitch": 0.08067306659993356,
          "rotation": 4.71238898038469,
          "target": "98-infirmary-pathway-exit"
        },
        {
          "yaw": -3.0136347185136945,
          "pitch": 0.21382411260944778,
          "rotation": 3.141592653589793,
          "target": "94-infirmary-pathway-room-10-backstage-7"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "96-infirmary-pathway-room-10-pic-1",
      "name": "Infirmary Pathway Room 10 Pic 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": -0.7988591109245995,
        "pitch": 0.2641250826554522,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 2.262946549040854,
          "pitch": -0.06859794275990971,
          "rotation": 0,
          "target": "98-infirmary-pathway-exit"
        },
        {
          "yaw": 0.1980766480421643,
          "pitch": 0.7998049626809234,
          "rotation": 0,
          "target": "88-infirmary-pathway-room-10-backstage-1"
        },
        {
          "yaw": -1.6212606556711329,
          "pitch": 0.36379980829189584,
          "rotation": 0,
          "target": "97-infirmary-pathway-room-10-pic-2"
        },
        {
          "yaw": 2.503761699983528,
          "pitch": 0.42634785262231567,
          "rotation": 0.7853981633974483,
          "target": "85-infirmary-pathway-room-9-pic-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "97-infirmary-pathway-room-10-pic-2",
      "name": "Infirmary Pathway Room 10 Pic 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.0760062738771925,
        "pitch": 0.251880086002382,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -3.084601696069303,
          "pitch": 0.45294794485425527,
          "rotation": 0,
          "target": "96-infirmary-pathway-room-10-pic-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "98-infirmary-pathway-exit",
      "name": "Infirmary Pathway Exit",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -3.0934046295007427,
          "pitch": 0.24385278614926698,
          "rotation": 6.283185307179586,
          "target": "96-infirmary-pathway-room-10-pic-1"
        },
        {
          "yaw": 0.04478608663165673,
          "pitch": 0.2695999871588235,
          "rotation": 0,
          "target": "99-infirmary-pathway-exit-gangway"
        },
        {
          "yaw": -2.219380760850962,
          "pitch": 0.2504599598829369,
          "rotation": 0.7853981633974483,
          "target": "95-infirmary-pathway-room-10-backstage-8"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "99-infirmary-pathway-exit-gangway",
      "name": "Infirmary Pathway Exit Gangway",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": -0.021956802449901502,
        "pitch": 0.23127171532941837,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 0.011174065635319863,
          "pitch": 0.17149299498517578,
          "rotation": 4.71238898038469,
          "target": "100-infirmary-pathway-exit-gangway-2"
        },
        {
          "yaw": 3.1397351155103,
          "pitch": 0.185588480561103,
          "rotation": 3.141592653589793,
          "target": "98-infirmary-pathway-exit"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "100-infirmary-pathway-exit-gangway-2",
      "name": "Infirmary Pathway Exit Gangway 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": -0.8259572540624198,
        "pitch": 0.23905831839397607,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -1.5096253946430203,
          "pitch": 0.4546157851938357,
          "rotation": 7.0685834705770345,
          "target": "101-infirmary-exit-stairs"
        },
        {
          "yaw": -3.075874525626624,
          "pitch": 0.07911817091499707,
          "rotation": 3.141592653589793,
          "target": "99-infirmary-pathway-exit-gangway"
        },
        {
          "yaw": -0.6034396549374357,
          "pitch": -0.06973422841375765,
          "rotation": 3.141592653589793,
          "target": "102-bridge"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "101-infirmary-exit-stairs",
      "name": "Infirmary Exit Stairs",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.5589371878464693,
        "pitch": -0.026775886313060937,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": 1.403189737421549,
          "pitch": -0.44946126562618893,
          "rotation": 3.141592653589793,
          "target": "100-infirmary-pathway-exit-gangway-2"
        },
        {
          "yaw": -0.010158628225092059,
          "pitch": -0.34171259118016195,
          "rotation": 3.141592653589793,
          "target": "102-bridge"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "102-bridge",
      "name": "Bridge",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": -1.0730718666656163,
        "pitch": 0.14302646810625674,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -0.8811065532736713,
          "pitch": 0.12755568939831186,
          "rotation": 3.9269908169872414,
          "target": "103-harbor-exit"
        },
        {
          "yaw": -3.116407737291018,
          "pitch": 0.20475867382386959,
          "rotation": 3.141592653589793,
          "target": "101-infirmary-exit-stairs"
        },
        {
          "yaw": 2.3971492095613005,
          "pitch": -0.05595821375888477,
          "rotation": 3.141592653589793,
          "target": "100-infirmary-pathway-exit-gangway-2"
        },
        {
          "yaw": -1.5744971292349845,
          "pitch": -0.12504675374899854,
          "rotation": 3.141592653589793,
          "target": "0-infirmary-queue-entrance"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "103-harbor-exit",
      "name": "Harbor Exit",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": -0.4955244886382797,
        "pitch": 0.1856234176077649,
        "fov": 1.444875766068201
      },
      "linkHotspots": [
        {
          "yaw": -1.1296758639030209,
          "pitch": -0.23889764619541154,
          "rotation": 3.141592653589793,
          "target": "102-bridge"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Infirmary",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
