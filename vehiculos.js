const vehicles = [
  {
    "name": "'63 Volkswagen 1300 Beetle",
    "mod": "'63 Volkswagen 1300 Beetle",
    "id": "63beetle",
    "speed": 93,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3005903549",
    "img": "https://images.steamusercontent.com/ugc/2005840939251698565/F827CA3BE62FC93F2057EA7D3A6905155CC2E705/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'63 Volkswagen Beetle Dune Buggy",
    "mod": "'63 Volkswagen 1300 Beetle",
    "id": "63beetleBuggy",
    "speed": 109,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3005903549",
    "img": "https://images.steamusercontent.com/ugc/2005840939251698565/F827CA3BE62FC93F2057EA7D3A6905155CC2E705/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'63 Volkswagen Beetle High Performance",
    "mod": "'63 Volkswagen 1300 Beetle",
    "id": "63beetleHP",
    "speed": 124,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3005903549",
    "img": "https://images.steamusercontent.com/ugc/2005840939251698565/F827CA3BE62FC93F2057EA7D3A6905155CC2E705/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'65 Pontiac Banshee Sprint",
    "mod": "'65 Pontiac Banshee",
    "id": "65bansheeSprint",
    "speed": 133,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3566868353",
    "img": ""
  },
  {
    "name": "'65 Pontiac Banshee 400",
    "mod": "'65 Pontiac Banshee",
    "id": "65banshee400",
    "speed": 142,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3566868353",
    "img": ""
  },
  {
    "name": "'65 Pontiac Banshee Experimental",
    "mod": "'65 Pontiac Banshee",
    "id": "65bansheeXP",
    "speed": 162,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3566868353",
    "img": ""
  },
  {
    "name": "'67 Shelby GT500",
    "mod": "'67 Shelby GT500 + Eleanor",
    "id": "67gt500",
    "speed": 156,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3026723485",
    "img": "https://images.steamusercontent.com/ugc/2005844571125338398/D1D841FD62F24D287B4DC9B28DF6AFE410C65888/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'67 Shelby GT500 Eleanor",
    "mod": "'67 Shelby GT500 + Eleanor",
    "id": "67gt500e",
    "speed": 160,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3026723485",
    "img": "https://images.steamusercontent.com/ugc/2005844571125338398/D1D841FD62F24D287B4DC9B28DF6AFE410C65888/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'69 Chevrolet Camaro SS\\/RS",
    "mod": "'69 Chevrolet Camaro",
    "id": "69camaroRS",
    "speed": 129,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2991201484",
    "img": "https://images.steamusercontent.com/ugc/2010342134966247928/1E04E836E41C6AE81E2DF8693EADCA7E837ECCAC/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'69 Chevrolet Camaro SS",
    "mod": "'69 Chevrolet Camaro",
    "id": "69camaroSS",
    "speed": 139,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2991201484",
    "img": "https://images.steamusercontent.com/ugc/2010342134966247928/1E04E836E41C6AE81E2DF8693EADCA7E837ECCAC/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'69 Chevrolet Camaro SS - The Big Bad Wolf",
    "mod": "'69 Chevrolet Camaro",
    "id": "69camaroSSnomad",
    "speed": 163,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2991201484",
    "img": "https://images.steamusercontent.com/ugc/2010342134966247928/1E04E836E41C6AE81E2DF8693EADCA7E837ECCAC/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'69 Dodge Charger 440 Pro Touring",
    "mod": "'69 Dodge Charger",
    "id": "69charger440",
    "speed": 129,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3631989559",
    "img": "https://images.steamusercontent.com/ugc/11443403421001564463/29E91DAA4277691234284BC656AC1A0A1BAE8E4B/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'69 Dodge Charger Demon Love Child",
    "mod": "'69 Dodge Charger",
    "id": "69chargerDemon",
    "speed": 136,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3631989559",
    "img": "https://images.steamusercontent.com/ugc/11443403421001564463/29E91DAA4277691234284BC656AC1A0A1BAE8E4B/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'69 Dodge Charger RT",
    "mod": "'69 Dodge Charger",
    "id": "69chargerRT",
    "speed": 153,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3631989559",
    "img": "https://images.steamusercontent.com/ugc/11443403421001564463/29E91DAA4277691234284BC656AC1A0A1BAE8E4B/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'69 Dodge HEMI Charger 500",
    "mod": "'69 Dodge Charger",
    "id": "69charger500",
    "speed": 180,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3631989559",
    "img": "https://images.steamusercontent.com/ugc/11443403421001564463/29E91DAA4277691234284BC656AC1A0A1BAE8E4B/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'69 Dodge Charger Daytona",
    "mod": "'69 Dodge Charger",
    "id": "69chargerDaytona",
    "speed": 200,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3631989559",
    "img": "https://images.steamusercontent.com/ugc/11443403421001564463/29E91DAA4277691234284BC656AC1A0A1BAE8E4B/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'69 Ford Mustang BOSS 302",
    "mod": "'69 Ford Mustang",
    "id": "69fordMustangBoss302",
    "speed": 130,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3756938756",
    "img": ""
  },
  {
    "name": "'69 Ford Mustang Exposed V6",
    "mod": "'69 Ford Mustang",
    "id": "69fordMustangEV6",
    "speed": 135,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3756938756",
    "img": ""
  },
  {
    "name": "'69 Ford Mustang MACH 1",
    "mod": "'69 Ford Mustang",
    "id": "69fordMustangMach1",
    "speed": 145,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3756938756",
    "img": ""
  },
  {
    "name": "'69 Ford Mustang BOSS 429",
    "mod": "'69 Ford Mustang",
    "id": "69fordMustangBoss429",
    "speed": 160,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3756938756",
    "img": ""
  },
  {
    "name": "'69 Ford Mustang The Big Chief ",
    "mod": "'69 Ford Mustang",
    "id": "69fordMustangTBC",
    "speed": 168,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3756938756",
    "img": ""
  },
  {
    "name": "'69 Ford Mustang Ultimate Big Chief",
    "mod": "'69 Ford Mustang",
    "id": "69fordMustangUBC",
    "speed": 182,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3756938756",
    "img": ""
  },
  {
    "name": "'70 Buick GS 455",
    "mod": "'70 Buick GS/X 455",
    "id": "70buickGS455",
    "speed": 134,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3846879969",
    "img": ""
  },
  {
    "name": "'70 Buick GSX 455",
    "mod": "'70 Buick GS/X 455",
    "id": "70buickGSX455",
    "speed": 161,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3846879969",
    "img": ""
  },
  {
    "name": "'70 Dodge Challenger Black Ghost",
    "mod": "'70 Dodge Challenger",
    "id": "70dodgeBG",
    "speed": 130,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2873290424",
    "img": "https://images.steamusercontent.com/ugc/1799775776169107343/40797401338F3379A5AD865AA5FA684B5E876962/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'70 Dodge Challenger R\\/T",
    "mod": "'70 Dodge Challenger",
    "id": "70dodgeRT",
    "speed": 138,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2873290424",
    "img": "https://images.steamusercontent.com/ugc/1799775776169107343/40797401338F3379A5AD865AA5FA684B5E876962/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'70 Dodge Challenger T\\/A",
    "mod": "'70 Dodge Challenger",
    "id": "70dodgeTA",
    "speed": 158,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2873290424",
    "img": "https://images.steamusercontent.com/ugc/1799775776169107343/40797401338F3379A5AD865AA5FA684B5E876962/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'70 Dodge Challenger O\\/P",
    "mod": "'70 Dodge Challenger",
    "id": "70dodgeOP",
    "speed": 166,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2873290424",
    "img": "https://images.steamusercontent.com/ugc/1799775776169107343/40797401338F3379A5AD865AA5FA684B5E876962/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'70 Dodge Challenger Police",
    "mod": "'70 Dodge Challenger",
    "id": "70dodgePD",
    "speed": 164,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2873290424",
    "img": "https://images.steamusercontent.com/ugc/1799775776169107343/40797401338F3379A5AD865AA5FA684B5E876962/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'77 Pontiac Firebird Esprit",
    "mod": "'77 Pontiac Firebird",
    "id": "77firebirdES",
    "speed": 128,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3346905070",
    "img": "https://images.steamusercontent.com/ugc/2493396646169206573/6E166E357D2CD5B148A5E79F57CBC0145A6AF2FB/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'77 Pontiac Firebird",
    "mod": "'77 Pontiac Firebird",
    "id": "77firebird",
    "speed": 137,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3346905070",
    "img": "https://images.steamusercontent.com/ugc/2493396646169206573/6E166E357D2CD5B148A5E79F57CBC0145A6AF2FB/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'77 Pontiac Firebird Formula",
    "mod": "'77 Pontiac Firebird",
    "id": "77firebirdFR",
    "speed": 143,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3346905070",
    "img": "https://images.steamusercontent.com/ugc/2493396646169206573/6E166E357D2CD5B148A5E79F57CBC0145A6AF2FB/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'77 Pontiac Firebird Trans Am",
    "mod": "'77 Pontiac Firebird",
    "id": "77firebirdTA",
    "speed": 169,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3346905070",
    "img": "https://images.steamusercontent.com/ugc/2493396646169206573/6E166E357D2CD5B148A5E79F57CBC0145A6AF2FB/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'78 AM General M62 Wrecker",
    "mod": "'78 AM General M35 Series Trucks",
    "id": "78amgeneralM62",
    "speed": 71,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2799152995",
    "img": "https://images.steamusercontent.com/ugc/2022723703329740953/E2F66C3E5572340BDACB6980BBA905D39A9D89C6/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'78 AM General M35A2",
    "mod": "'78 AM General M35 Series Trucks",
    "id": "78amgeneralM35A2",
    "speed": 76,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2799152995",
    "img": "https://images.steamusercontent.com/ugc/2022723703329740953/E2F66C3E5572340BDACB6980BBA905D39A9D89C6/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'78 AM General M49A2C Fuel Tanker",
    "mod": "'78 AM General M35 Series Trucks",
    "id": "78amgeneralM49A2C",
    "speed": 76,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2799152995",
    "img": "https://images.steamusercontent.com/ugc/2022723703329740953/E2F66C3E5572340BDACB6980BBA905D39A9D89C6/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'78 AM General M50A3 Water Tanker",
    "mod": "'78 AM General M35 Series Trucks",
    "id": "78amgeneralM50A3",
    "speed": 79,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2799152995",
    "img": "https://images.steamusercontent.com/ugc/2022723703329740953/E2F66C3E5572340BDACB6980BBA905D39A9D89C6/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'79 Lamborghini Countach LP400S",
    "mod": "'78 Lamborghini Countach",
    "id": "78lamboCountachLP400Scb",
    "speed": 190,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3726526329",
    "img": ""
  },
  {
    "name": "'78 Lamborghini Countach LP400S",
    "mod": "'78 Lamborghini Countach",
    "id": "78lamboCountachLP400S",
    "speed": 200,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3726526329",
    "img": ""
  },
  {
    "name": "'78 Lamborghini Countach LP400",
    "mod": "'78 Lamborghini Countach",
    "id": "78lamboCountachLP400",
    "speed": 200,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3726526329",
    "img": ""
  },
  {
    "name": "'80 MAN KAT1",
    "mod": "'80 MAN KAT1",
    "id": "80manKat1",
    "speed": 78,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3248388837",
    "img": "https://images.steamusercontent.com/ugc/2461858129073560277/23C818A52212842836B91525A5163C4CE8079C69/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'81 DeLorean DMC-12",
    "mod": "'81 DeLorean DMC-12",
    "id": "81deloreanDMC12",
    "speed": 125,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3253385114",
    "img": "https://images.steamusercontent.com/ugc/2461858768670855403/E79D290977C03B2859949D5BA4A79D0C29FD3A9B/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "Time Machine",
    "mod": "'81 DeLorean DMC-12",
    "id": "81deloreanDMC12BTTF",
    "speed": 160,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3253385114",
    "img": "https://images.steamusercontent.com/ugc/2461858768670855403/E79D290977C03B2859949D5BA4A79D0C29FD3A9B/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "M127 Stake Trailer",
    "mod": "'82 Oshkosh M911",
    "id": "TrailerM127stake",
    "speed": 60,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2618213077",
    "img": "https://images.steamusercontent.com/ugc/1754734980975942757/CBC6EBD45C12EE1ED3EAE299506DCCB2D5C2C3D6/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "M128 Van Trailer",
    "mod": "'82 Oshkosh M911",
    "id": "TrailerM128van",
    "speed": 60,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2618213077",
    "img": "https://images.steamusercontent.com/ugc/1754734980975942757/CBC6EBD45C12EE1ED3EAE299506DCCB2D5C2C3D6/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "M129 Van Trailer",
    "mod": "'82 Oshkosh M911",
    "id": "TrailerM129van",
    "speed": 60,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2618213077",
    "img": "https://images.steamusercontent.com/ugc/1754734980975942757/CBC6EBD45C12EE1ED3EAE299506DCCB2D5C2C3D6/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "M747 Lowbed Trailer",
    "mod": "'82 Oshkosh M911",
    "id": "TrailerM747lowbed",
    "speed": 60,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2618213077",
    "img": "https://images.steamusercontent.com/ugc/1754734980975942757/CBC6EBD45C12EE1ED3EAE299506DCCB2D5C2C3D6/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "M967 Tanker Trailer",
    "mod": "'82 Oshkosh M911",
    "id": "TrailerM967tanker",
    "speed": 60,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2618213077",
    "img": "https://images.steamusercontent.com/ugc/1754734980975942757/CBC6EBD45C12EE1ED3EAE299506DCCB2D5C2C3D6/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'82 Oshkosh M911",
    "mod": "'82 Oshkosh M911",
    "id": "82oshkoshM911",
    "speed": 77,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2618213077",
    "img": "https://images.steamusercontent.com/ugc/1754734980975942757/CBC6EBD45C12EE1ED3EAE299506DCCB2D5C2C3D6/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'82 Oshkosh M911 Black",
    "mod": "'82 Oshkosh M911",
    "id": "82oshkoshM911B",
    "speed": 83,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2618213077",
    "img": "https://images.steamusercontent.com/ugc/1754734980975942757/CBC6EBD45C12EE1ED3EAE299506DCCB2D5C2C3D6/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'82 Porsche 911SC",
    "mod": "'82 Porsche 911",
    "id": "82porsche911sc",
    "speed": 137,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3379334330",
    "img": "https://images.steamusercontent.com/ugc/54702617429256582/D5D690AB82284F56B40FDF25E4320F51D3E6182F/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'82 Porsche 911SC Targa",
    "mod": "'82 Porsche 911",
    "id": "82porsche911targa",
    "speed": 141,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3379334330",
    "img": "https://images.steamusercontent.com/ugc/54702617429256582/D5D690AB82284F56B40FDF25E4320F51D3E6182F/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'82 Porsche 911 Turbo",
    "mod": "'82 Porsche 911",
    "id": "82porsche911turbo",
    "speed": 170,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3379334330",
    "img": "https://images.steamusercontent.com/ugc/54702617429256582/D5D690AB82284F56B40FDF25E4320F51D3E6182F/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'82 Porsche 911 RWB",
    "mod": "'82 Porsche 911",
    "id": "82porsche911rwb",
    "speed": 190,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3379334330",
    "img": "https://images.steamusercontent.com/ugc/54702617429256582/D5D690AB82284F56B40FDF25E4320F51D3E6182F/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'84 Cadillac Gage LAV-300 APC",
    "mod": "'84 Cadillac Gage LAV-300",
    "id": "84gageV300apc",
    "speed": 120,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3171184800",
    "img": "https://images.steamusercontent.com/ugc/2440458973134911054/0AA8BC63A62D910101BA83D27FC98B52B7B1EC16/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'84 Cadillac Gage LAV-300 FSV",
    "mod": "'84 Cadillac Gage LAV-300",
    "id": "84gageV300fsv",
    "speed": 81,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3171184800",
    "img": "https://images.steamusercontent.com/ugc/2440458973134911054/0AA8BC63A62D910101BA83D27FC98B52B7B1EC16/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'84 Chevrolet Corvette C4",
    "mod": "'84 Chevrolet Corvette",
    "id": "84corvetteC4",
    "speed": 155,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3684254299",
    "img": "https://images.steamusercontent.com/ugc/15894830179120663673/DB476D6D603437E4973A5A9C337683D1E0489CC4/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'93 Chevrolet Corvette C4",
    "mod": "'84 Chevrolet Corvette",
    "id": "93corvetteC4",
    "speed": 180,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3684254299",
    "img": "https://images.steamusercontent.com/ugc/15894830179120663673/DB476D6D603437E4973A5A9C337683D1E0489CC4/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'87 Ford B700 School Bus",
    "mod": "'87 Ford B700/F700 Trucks",
    "id": "87fordB700school",
    "speed": 68,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3110911330",
    "img": "https://images.steamusercontent.com/ugc/2495646454754760552/BCC881708A819402E1C641A6A20BFDC660D5C1DF/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'87 Ford B700 Prison Bus",
    "mod": "'87 Ford B700/F700 Trucks",
    "id": "87fordB700prison",
    "speed": 70,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3110911330",
    "img": "https://images.steamusercontent.com/ugc/2495646454754760552/BCC881708A819402E1C641A6A20BFDC660D5C1DF/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'87 Ford B700 Military Bus",
    "mod": "'87 Ford B700/F700 Trucks",
    "id": "87fordB700military",
    "speed": 71,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3110911330",
    "img": "https://images.steamusercontent.com/ugc/2495646454754760552/BCC881708A819402E1C641A6A20BFDC660D5C1DF/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'87 Ford F700 Armored Truck",
    "mod": "'87 Ford B700/F700 Trucks",
    "id": "87fordF700bank",
    "speed": 74,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3110911330",
    "img": "https://images.steamusercontent.com/ugc/2495646454754760552/BCC881708A819402E1C641A6A20BFDC660D5C1DF/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'87 Ford F700 Box Truck",
    "mod": "'87 Ford B700/F700 Trucks",
    "id": "87fordF700box",
    "speed": 75,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3110911330",
    "img": "https://images.steamusercontent.com/ugc/2495646454754760552/BCC881708A819402E1C641A6A20BFDC660D5C1DF/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'87 Ford F700 SWAT Van",
    "mod": "'87 Ford B700/F700 Trucks",
    "id": "87fordF700swat",
    "speed": 78,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3110911330",
    "img": "https://images.steamusercontent.com/ugc/2495646454754760552/BCC881708A819402E1C641A6A20BFDC660D5C1DF/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'92 M101A3 Cargo Trailer",
    "mod": "'92 AM General M998 + M101A3 Trailer",
    "id": "TrailerM101A3cargo",
    "speed": 70,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2642541073",
    "img": ""
  },
  {
    "name": "'92 AM General M998 HMMWV",
    "mod": "'92 AM General M998 + M101A3 Trailer",
    "id": "92amgeneralM998",
    "speed": 97,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2642541073",
    "img": ""
  },
  {
    "name": "'92 Jeep Wrangler YJ JP18",
    "mod": "'92 Jeep Wrangler YJ",
    "id": "92jeepYJjp",
    "speed": 96,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3287727378",
    "img": "https://images.steamusercontent.com/ugc/2514780592696458392/2FA7BC474668B4D8081787133F80DAB799510A54/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'92 Jeep Wrangler YJ Ranger",
    "mod": "'92 Jeep Wrangler YJ",
    "id": "92jeepYJranger",
    "speed": 99,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3287727378",
    "img": "https://images.steamusercontent.com/ugc/2514780592696458392/2FA7BC474668B4D8081787133F80DAB799510A54/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'92 Jeep Wrangler YJ S",
    "mod": "'92 Jeep Wrangler YJ",
    "id": "92jeepYJs",
    "speed": 103,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3287727378",
    "img": "https://images.steamusercontent.com/ugc/2514780592696458392/2FA7BC474668B4D8081787133F80DAB799510A54/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'92 Jeep Wrangler YJ SE",
    "mod": "'92 Jeep Wrangler YJ",
    "id": "92jeepYJse",
    "speed": 107,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3287727378",
    "img": "https://images.steamusercontent.com/ugc/2514780592696458392/2FA7BC474668B4D8081787133F80DAB799510A54/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'92 NISSAN Skyline GT-R (R32) Converted",
    "mod": "'92 NISSAN Skyline GT-R (R32)",
    "id": "92nissanGTRlhd",
    "speed": 150,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2846036306",
    "img": "https://images.steamusercontent.com/ugc/1903353113601622415/A28BB1AC9352F6BAB133C28F5C558B7141F31179/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'92 NISSAN Skyline GT-R (R32) Imported",
    "mod": "'92 NISSAN Skyline GT-R (R32)",
    "id": "92nissanGTR",
    "speed": 160,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2846036306",
    "img": "https://images.steamusercontent.com/ugc/1903353113601622415/A28BB1AC9352F6BAB133C28F5C558B7141F31179/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'93 Mazda RX-7 (JM1FD) Base",
    "mod": "'93 Mazda RX-7 (JM1FD)",
    "id": "kg93rx7fdbase",
    "speed": 143,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2913313821",
    "img": "https://images.steamusercontent.com/ugc/2056489234183986875/9762E80F4A37AA1BE05361CF094D2B9156A7B1CA/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'93 Mazda RX-7 (JM1FD)",
    "mod": "'93 Mazda RX-7 (JM1FD)",
    "id": "kg93rx7fd",
    "speed": 180,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2913313821",
    "img": "https://images.steamusercontent.com/ugc/2056489234183986875/9762E80F4A37AA1BE05361CF094D2B9156A7B1CA/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "'95 Subaru Impreza WRX STI Converted",
    "mod": "'95 Subaru Impreza WRX STI",
    "id": "95imprezalhd",
    "speed": 145,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3647735736",
    "img": ""
  },
  {
    "name": "'95 Subaru Impreza WRX STI Imported",
    "mod": "'95 Subaru Impreza WRX STI",
    "id": "95impreza",
    "speed": 165,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3647735736",
    "img": ""
  },
  {
    "name": "'96 Mitsubishi Lancer EVO IV Converted",
    "mod": "'96 Mitsubishi Lancer EVO IV",
    "id": "96lancerEVOlhd",
    "speed": 144,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3647736504",
    "img": ""
  },
  {
    "name": "'96 Mitsubishi Lancer EVO IV Imported",
    "mod": "'96 Mitsubishi Lancer EVO IV",
    "id": "96lancerEVO",
    "speed": 180,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3647736504",
    "img": ""
  },
  {
    "name": "Yamama Waveruiner 650TL",
    "mod": "Autotsar Motorclub",
    "id": "AMC_Waverunner",
    "speed": 60,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3404737883",
    "img": "https://images.steamusercontent.com/ugc/47950207615515272/139A3819BF66CF7A4D790182A6F707BE9578A4D8/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "Yamama Waveruiner 650TL",
    "mod": "Autotsar Motorclub",
    "id": "AMC_Waverunner_Ground",
    "speed": 60,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3404737883",
    "img": "https://images.steamusercontent.com/ugc/47950207615515272/139A3819BF66CF7A4D790182A6F707BE9578A4D8/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "Autotsar Mototrailer-2M",
    "mod": "Autotsar Motorclub",
    "id": "TrailerAMC",
    "speed": 70,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3404737883",
    "img": "https://images.steamusercontent.com/ugc/47950207615515272/139A3819BF66CF7A4D790182A6F707BE9578A4D8/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "Autotsar Watertrailer-3M",
    "mod": "Autotsar Motorclub",
    "id": "TrailerAMCWaverunner",
    "speed": 70,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3404737883",
    "img": "https://images.steamusercontent.com/ugc/47950207615515272/139A3819BF66CF7A4D790182A6F707BE9578A4D8/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "Yamama Waveruiner 650TL",
    "mod": "Autotsar Motorclub",
    "id": "TrailerAMCWaverunnerWithBody",
    "speed": 70,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3404737883",
    "img": "https://images.steamusercontent.com/ugc/47950207615515272/139A3819BF66CF7A4D790182A6F707BE9578A4D8/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "Suvzuki Quadruiner",
    "mod": "Autotsar Motorclub",
    "id": "AMC_quad",
    "speed": 82,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3404737883",
    "img": "https://images.steamusercontent.com/ugc/47950207615515272/139A3819BF66CF7A4D790182A6F707BE9578A4D8/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "BWM R80/7 Classic",
    "mod": "Autotsar Motorclub",
    "id": "AMC_bmw_classic",
    "speed": 109,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3404737883",
    "img": "https://images.steamusercontent.com/ugc/47950207615515272/139A3819BF66CF7A4D790182A6F707BE9578A4D8/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "Xarley-Davitsan Sportstep '86",
    "mod": "Autotsar Motorclub",
    "id": "AMC_harley",
    "speed": 112,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3404737883",
    "img": "https://images.steamusercontent.com/ugc/47950207615515272/139A3819BF66CF7A4D790182A6F707BE9578A4D8/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "BWM R80/7 Custom",
    "mod": "Autotsar Motorclub",
    "id": "AMC_bmw_custom",
    "speed": 119,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3404737883",
    "img": "https://images.steamusercontent.com/ugc/47950207615515272/139A3819BF66CF7A4D790182A6F707BE9578A4D8/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false"
  },
  {
    "name": "NSR500",
    "mod": "nSR500 ",
    "id": "nSR500",
    "speed": 139,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3813727376",
    "img": ""
  },
  {
    "name": "NSR500 Early Kit",
    "mod": "nSR500 ",
    "id": "nSR500early",
    "speed": 145,
    "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3813727376",
    "img": ""
  }
];
