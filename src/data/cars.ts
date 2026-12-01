// Türkiye'de satışa sunulan araçların marka/model/motor veritabanı.
// Her motor için gerçek fabrika HP ve tork değeri, yakıt tipi.
// Stage 1 güç artışı, motorun turbo/na (atmosferik) tipine göre hesaplanır.

export type Fuel = "benzin" | "dizel" | "hybrid" | "elektrik";

export interface MotorOption {
  hp: number;
  nm: number; // fabrika tork (Nm)
  fuel: Fuel;
}

export type ModelMap = Record<string, Record<string, MotorOption>>;
export type BrandMap = Record<string, ModelMap>;

function m(hp: number, nm: number, fuel: Fuel): MotorOption {
  return { hp, nm, fuel };
}

export const CAR_DATABASE: BrandMap = {
  "Alfa Romeo": {
    Giulietta: {
      "1.4 TB 120 HP": m(120, 206, "benzin"),
      "1.4 TB 170 HP": m(170, 250, "benzin"),
      "1.6 JTDM 105 HP": m(105, 320, "dizel"),
      "1.6 JTDM 120 HP": m(120, 320, "dizel"),
      "2.0 JTDM 140 HP": m(140, 350, "dizel"),
      "2.0 JTDM 170 HP": m(170, 350, "dizel"),
    },
    Giulia: {
      "2.0 TB 200 HP": m(200, 330, "benzin"),
      "2.0 TB 280 HP": m(280, 400, "benzin"),
      "2.2 D 150 HP": m(150, 450, "dizel"),
      "2.2 D 180 HP": m(180, 430, "dizel"),
      "2.2 D 210 HP": m(210, 470, "dizel"),
      "2.9 V6 510 HP": m(510, 600, "benzin"),
    },
    Stelvio: {
      "2.0 TB 280 HP": m(280, 400, "benzin"),
      "2.2 D 180 HP": m(180, 430, "dizel"),
      "2.2 D 210 HP": m(210, 470, "dizel"),
    },
    Mito: {
      "1.4 TB 140 HP": m(140, 206, "benzin"),
      "1.4 TB 170 HP": m(170, 250, "benzin"),
      "1.3 JTDM 95 HP": m(95, 200, "dizel"),
      "1.6 JTDM 120 HP": m(120, 320, "dizel"),
    },
  },

  Audi: {
    "A1": {
      "1.0 TFSI 95 HP": m(95, 175, "benzin"),
      "1.4 TFSI 125 HP": m(125, 200, "benzin"),
      "1.4 TFSI 150 HP": m(150, 250, "benzin"),
      "1.6 TDI 116 HP": m(116, 250, "dizel"),
      "S1 2.0 TFSI 231 HP": m(231, 380, "benzin"),
    },
    "A3": {
      "1.4 TFSI 125 HP": m(125, 200, "benzin"),
      "1.5 TFSI 150 HP": m(150, 250, "benzin"),
      "1.6 TDI 110 HP": m(110, 250, "dizel"),
      "2.0 TDI 150 HP": m(150, 340, "dizel"),
      "2.0 TDI 184 HP": m(184, 380, "dizel"),
      "2.0 TFSI 190 HP": m(190, 320, "benzin"),
      "S3 2.0 TFSI 310 HP": m(310, 400, "benzin"),
      "RS3 2.5 TFSI 400 HP": m(400, 480, "benzin"),
    },
    "A4": {
      "1.4 TFSI 150 HP": m(150, 250, "benzin"),
      "2.0 TFSI 190 HP": m(190, 320, "benzin"),
      "2.0 TFSI 252 HP": m(252, 370, "benzin"),
      "2.0 TDI 150 HP": m(150, 340, "dizel"),
      "2.0 TDI 190 HP": m(190, 400, "dizel"),
      "3.0 TDI 218 HP": m(218, 500, "dizel"),
      "3.0 TDI 272 HP": m(272, 580, "dizel"),
      "S4 3.0 TFSI 354 HP": m(354, 500, "benzin"),
      "RS4 2.9 TFSI 450 HP": m(450, 600, "benzin"),
    },
    "A5": {
      "2.0 TFSI 190 HP": m(190, 320, "benzin"),
      "2.0 TFSI 252 HP": m(252, 370, "benzin"),
      "2.0 TDI 150 HP": m(150, 340, "dizel"),
      "2.0 TDI 190 HP": m(190, 400, "dizel"),
      "3.0 TDI 218 HP": m(218, 500, "dizel"),
      "S5 3.0 TFSI 354 HP": m(354, 500, "benzin"),
      "RS5 2.9 TFSI 450 HP": m(450, 600, "benzin"),
    },
    "A6": {
      "2.0 TDI 190 HP": m(190, 400, "dizel"),
      "3.0 TDI 218 HP": m(218, 500, "dizel"),
      "3.0 TDI 272 HP": m(272, 580, "dizel"),
      "3.0 TDI 286 HP": m(286, 620, "dizel"),
      "2.0 TFSI 252 HP": m(252, 370, "benzin"),
      "3.0 TFSI 340 HP": m(340, 500, "benzin"),
      "S6 2.9 TFSI 450 HP": m(450, 600, "benzin"),
    },
    "A7": {
      "3.0 TDI 272 HP": m(272, 580, "dizel"),
      "3.0 TDI 286 HP": m(286, 620, "dizel"),
      "3.0 TFSI 340 HP": m(340, 500, "benzin"),
      "RS7 4.0 TFSI 600 HP": m(600, 800, "benzin"),
    },
    "A8": {
      "3.0 TDI 286 HP": m(286, 620, "dizel"),
      "3.0 TFSI 340 HP": m(340, 500, "benzin"),
      "4.0 TFSI 460 HP": m(460, 660, "benzin"),
    },
    "Q2": {
      "1.0 TFSI 116 HP": m(116, 200, "benzin"),
      "1.4 TFSI 150 HP": m(150, 250, "benzin"),
      "1.6 TDI 116 HP": m(116, 250, "dizel"),
    },
    "Q3": {
      "1.4 TFSI 150 HP": m(150, 250, "benzin"),
      "2.0 TFSI 230 HP": m(230, 350, "benzin"),
      "2.0 TDI 150 HP": m(150, 340, "dizel"),
      "RSQ3 2.5 TFSI 400 HP": m(400, 480, "benzin"),
    },
    "Q5": {
      "2.0 TDI 190 HP": m(190, 400, "dizel"),
      "3.0 TDI 218 HP": m(218, 500, "dizel"),
      "2.0 TFSI 252 HP": m(252, 370, "benzin"),
      "SQ5 3.0 TFSI 354 HP": m(354, 500, "benzin"),
    },
    "Q7": {
      "3.0 TDI 218 HP": m(218, 500, "dizel"),
      "3.0 TDI 272 HP": m(272, 580, "dizel"),
      "3.0 TFSI 333 HP": m(333, 440, "benzin"),
      "SQ7 4.0 TDI 435 HP": m(435, 900, "dizel"),
    },
    "Q8": {
      "3.0 TDI 286 HP": m(286, 620, "dizel"),
      "3.0 TFSI 340 HP": m(340, 500, "benzin"),
      "SQ8 4.0 TDI 435 HP": m(435, 900, "dizel"),
    },
    "TT": {
      "1.8 TFSI 180 HP": m(180, 250, "benzin"),
      "2.0 TFSI 230 HP": m(230, 370, "benzin"),
      "2.0 TDI 184 HP": m(184, 380, "dizel"),
      "TTS 2.0 TFSI 310 HP": m(310, 380, "benzin"),
      "TT RS 2.5 TFSI 400 HP": m(400, 480, "benzin"),
    },
  },

  BMW: {
    "1 Serisi": {
      "116d 116 HP": m(116, 260, "dizel"),
      "118d 150 HP": m(150, 330, "dizel"),
      "120d 190 HP": m(190, 400, "dizel"),
      "118i 140 HP": m(140, 220, "benzin"),
      "120i 184 HP": m(184, 300, "benzin"),
      "M135i 306 HP": m(306, 450, "benzin"),
    },
    "2 Serisi": {
      "218d 150 HP": m(150, 330, "dizel"),
      "220d 190 HP": m(190, 400, "dizel"),
      "220i 184 HP": m(184, 300, "benzin"),
      "M240i 374 HP": m(374, 500, "benzin"),
    },
    "3 Serisi": {
      "316d 116 HP": m(116, 260, "dizel"),
      "318d 150 HP": m(150, 330, "dizel"),
      "320d 190 HP": m(190, 400, "dizel"),
      "330d 265 HP": m(265, 580, "dizel"),
      "318i 156 HP": m(156, 250, "benzin"),
      "320i 184 HP": m(184, 300, "benzin"),
      "330i 258 HP": m(258, 400, "benzin"),
      "M340i 374 HP": m(374, 500, "benzin"),
      "M3 480 HP": m(480, 550, "benzin"),
    },
    "4 Serisi": {
      "420d 190 HP": m(190, 400, "dizel"),
      "430d 286 HP": m(286, 580, "dizel"),
      "420i 184 HP": m(184, 300, "benzin"),
      "430i 258 HP": m(258, 400, "benzin"),
      "M440i 374 HP": m(374, 500, "benzin"),
      "M4 510 HP": m(510, 650, "benzin"),
    },
    "5 Serisi": {
      "518d 150 HP": m(150, 330, "dizel"),
      "520d 190 HP": m(190, 400, "dizel"),
      "530d 265 HP": m(265, 580, "dizel"),
      "540d 340 HP": m(340, 700, "dizel"),
      "520i 184 HP": m(184, 300, "benzin"),
      "530i 252 HP": m(252, 350, "benzin"),
      "M550i 462 HP": m(462, 650, "benzin"),
      "M5 600 HP": m(600, 750, "benzin"),
    },
    "7 Serisi": {
      "730d 265 HP": m(265, 580, "dizel"),
      "740d 320 HP": m(320, 680, "dizel"),
      "740i 333 HP": m(333, 450, "benzin"),
      "750i 530 HP": m(530, 730, "benzin"),
    },
    "X1": {
      "sDrive18d 150 HP": m(150, 330, "dizel"),
      "xDrive20d 190 HP": m(190, 400, "dizel"),
      "sDrive18i 136 HP": m(136, 220, "benzin"),
      "xDrive20i 192 HP": m(192, 320, "benzin"),
    },
    "X2": {
      "sDrive18d 150 HP": m(150, 330, "dizel"),
      "xDrive20d 190 HP": m(190, 400, "dizel"),
      "sDrive18i 136 HP": m(136, 220, "benzin"),
    },
    "X3": {
      "xDrive18d 150 HP": m(150, 330, "dizel"),
      "xDrive20d 190 HP": m(190, 400, "dizel"),
      "xDrive30d 265 HP": m(265, 580, "dizel"),
      "xDrive20i 184 HP": m(184, 300, "benzin"),
      "M40i 360 HP": m(360, 500, "benzin"),
    },
    "X4": {
      "xDrive20d 190 HP": m(190, 400, "dizel"),
      "xDrive30d 265 HP": m(265, 580, "dizel"),
      "M40i 360 HP": m(360, 500, "benzin"),
    },
    "X5": {
      "xDrive25d 218 HP": m(218, 450, "dizel"),
      "xDrive30d 265 HP": m(265, 580, "dizel"),
      "xDrive40i 340 HP": m(340, 450, "benzin"),
      "M50i 530 HP": m(530, 730, "benzin"),
    },
    "X6": {
      "xDrive30d 265 HP": m(265, 580, "dizel"),
      "M50i 530 HP": m(530, 730, "benzin"),
    },
    "X7": {
      "xDrive30d 265 HP": m(265, 580, "dizel"),
      "xDrive40i 340 HP": m(340, 450, "benzin"),
    },
  },

  Chevrolet: {
    Cruze: {
      "1.4 Turbo 153 HP": m(153, 240, "benzin"),
      "1.6 124 HP": m(124, 150, "benzin"),
      "1.7 D 131 HP": m(131, 300, "dizel"),
      "2.0 D 163 HP": m(163, 360, "dizel"),
    },
    Aveo: {
      "1.2 86 HP": m(86, 114, "benzin"),
      "1.4 101 HP": m(101, 133, "benzin"),
      "1.3 D 75 HP": m(75, 170, "dizel"),
    },
    Spark: {
      "1.0 68 HP": m(68, 89, "benzin"),
      "1.2 81 HP": m(81, 110, "benzin"),
    },
    Captiva: {
      "2.0 D 150 HP": m(150, 320, "dizel"),
      "2.2 D 184 HP": m(184, 400, "dizel"),
      "2.4 167 HP": m(167, 220, "benzin"),
    },
  },

  Citroën: {
    "C3": {
      "1.2 PureTech 83 HP": m(83, 118, "benzin"),
      "1.2 PureTech 110 HP": m(110, 205, "benzin"),
      "1.5 BlueHDi 100 HP": m(100, 250, "dizel"),
    },
    "C4": {
      "1.2 PureTech 130 HP": m(130, 230, "benzin"),
      "1.5 BlueHDi 130 HP": m(130, 300, "dizel"),
      "1.6 HDi 112 HP": m(112, 270, "dizel"),
      "2.0 HDi 150 HP": m(150, 340, "dizel"),
    },
    "C5 Aircross": {
      "1.5 BlueHDi 130 HP": m(130, 300, "dizel"),
      "2.0 BlueHDi 180 HP": m(180, 400, "dizel"),
      "1.6 PureTech 181 HP": m(181, 250, "benzin"),
    },
    "C-Elysee": {
      "1.2 PureTech 82 HP": m(82, 118, "benzin"),
      "1.6 HDi 92 HP": m(92, 230, "dizel"),
    },
    Jumper: {
      "2.0 BlueHDi 110 HP": m(110, 330, "dizel"),
      "2.2 BlueHDi 140 HP": m(140, 350, "dizel"),
      "2.2 BlueHDi 165 HP": m(165, 370, "dizel"),
    },
    Jumpy: {
      "1.6 HDi 90 HP": m(90, 215, "dizel"),
      "2.0 BlueHDi 122 HP": m(122, 300, "dizel"),
      "2.0 BlueHDi 150 HP": m(150, 370, "dizel"),
    },
  },

  Cupra: {
    "Formentor": {
      "1.5 TSI 150 HP": m(150, 250, "benzin"),
      "2.0 TSI 190 HP": m(190, 320, "benzin"),
      "2.0 TSI 245 HP": m(245, 370, "benzin"),
      "2.0 TSI 300 HP": m(300, 400, "benzin"),
      "2.0 TSI 310 HP": m(310, 400, "benzin"),
      "VZ5 2.5 TFSI 390 HP": m(390, 480, "benzin"),
    },
    "Leon": {
      "1.5 TSI 150 HP": m(150, 250, "benzin"),
      "2.0 TSI 245 HP": m(245, 370, "benzin"),
      "2.0 TSI 300 HP": m(300, 400, "benzin"),
    },
    "Ateca": {
      "2.0 TSI 300 HP": m(300, 400, "benzin"),
    },
  },

  Dacia: {
    Duster: {
      "1.0 TCe 100 HP": m(100, 160, "benzin"),
      "1.3 TCe 130 HP": m(130, 240, "benzin"),
      "1.3 TCe 150 HP": m(150, 250, "benzin"),
      "1.5 dCi 90 HP": m(90, 220, "dizel"),
      "1.5 dCi 115 HP": m(115, 260, "dizel"),
    },
    Sandero: {
      "1.0 SCe 67 HP": m(67, 91, "benzin"),
      "1.0 TCe 90 HP": m(90, 160, "benzin"),
      "1.0 TCe 100 HP": m(100, 160, "benzin"),
      "1.5 dCi 90 HP": m(90, 220, "dizel"),
    },
    Logan: {
      "1.0 SCe 67 HP": m(67, 91, "benzin"),
      "1.0 TCe 90 HP": m(90, 160, "benzin"),
      "1.5 dCi 90 HP": m(90, 220, "dizel"),
    },
    Lodgy: {
      "1.2 TCe 115 HP": m(115, 190, "benzin"),
      "1.5 dCi 110 HP": m(110, 260, "dizel"),
      "1.6 105 HP": m(105, 148, "benzin"),
    },
    Jogger: {
      "1.0 TCe 100 HP": m(100, 160, "benzin"),
      "1.5 Blue dCi 100 HP": m(100, 260, "dizel"),
    },
  },

  DS: {
    "DS 3 Crossback": {
      "1.2 PureTech 100 HP": m(100, 192, "benzin"),
      "1.2 PureTech 130 HP": m(130, 230, "benzin"),
      "1.5 BlueHDi 100 HP": m(100, 250, "dizel"),
    },
    "DS 7 Crossback": {
      "1.6 PureTech 180 HP": m(180, 250, "benzin"),
      "1.6 PureTech 225 HP": m(225, 300, "benzin"),
      "2.0 BlueHDi 180 HP": m(180, 400, "dizel"),
    },
  },

  Fiat: {
    Egea: {
      "1.0 FireFly 100 HP": m(100, 190, "benzin"),
      "1.4 95 HP": m(95, 127, "benzin"),
      "1.3 Multijet 95 HP": m(95, 200, "dizel"),
      "1.6 Multijet 120 HP": m(120, 320, "dizel"),
      "1.6 E-Torq 110 HP": m(110, 152, "benzin"),
    },
    "500": {
      "1.2 69 HP": m(69, 102, "benzin"),
      "0.9 TwinAir 85 HP": m(85, 145, "benzin"),
      "0.9 TwinAir 105 HP": m(105, 155, "benzin"),
      "1.3 Multijet 95 HP": m(95, 200, "dizel"),
      "Abarth 1.4 T-Jet 180 HP": m(180, 250, "benzin"),
    },
    "500L": {
      "1.4 95 HP": m(95, 127, "benzin"),
      "1.3 Multijet 95 HP": m(95, 200, "dizel"),
      "1.6 Multijet 120 HP": m(120, 320, "dizel"),
      "1.4 T-Jet 140 HP": m(140, 215, "benzin"),
    },
    Doblo: {
      "1.3 Multijet 90 HP": m(90, 200, "dizel"),
      "1.6 Multijet 105 HP": m(105, 320, "dizel"),
      "2.0 Multijet 135 HP": m(135, 350, "dizel"),
      "1.4 77 HP": m(77, 107, "benzin"),
    },
    Ducato: {
      "2.3 Multijet 120 HP": m(120, 320, "dizel"),
      "2.3 Multijet 150 HP": m(150, 350, "dizel"),
      "2.3 Multijet 180 HP": m(180, 400, "dizel"),
    },
    Tipo: {
      "1.4 95 HP": m(95, 127, "benzin"),
      "1.6 110 HP": m(110, 152, "benzin"),
      "1.3 Multijet 95 HP": m(95, 200, "dizel"),
      "1.6 Multijet 120 HP": m(120, 320, "dizel"),
    },
    Fiorino: {
      "1.3 Multijet 80 HP": m(80, 190, "dizel"),
      "1.3 Multijet 95 HP": m(95, 200, "dizel"),
      "1.4 77 HP": m(77, 107, "benzin"),
    },
    Panda: {
      "1.2 69 HP": m(69, 102, "benzin"),
      "0.9 TwinAir 85 HP": m(85, 145, "benzin"),
      "1.3 Multijet 95 HP": m(95, 200, "dizel"),
    },
    "Pulse": {
      "1.0 T200 120 HP": m(120, 200, "benzin"),
      "1.3 T200 130 HP": m(130, 200, "benzin"),
    },
  },

  Ford: {
    Fiesta: {
      "1.0 EcoBoost 100 HP": m(100, 170, "benzin"),
      "1.0 EcoBoost 125 HP": m(125, 200, "benzin"),
      "1.5 TDCi 85 HP": m(85, 210, "dizel"),
      "1.5 TDCi 120 HP": m(120, 300, "dizel"),
      "ST 1.5 200 HP": m(200, 290, "benzin"),
    },
    Focus: {
      "1.0 EcoBoost 125 HP": m(125, 200, "benzin"),
      "1.5 EcoBoost 150 HP": m(150, 240, "benzin"),
      "1.5 EcoBoost 182 HP": m(182, 240, "benzin"),
      "1.5 TDCi 95 HP": m(95, 270, "dizel"),
      "1.5 TDCi 120 HP": m(120, 300, "dizel"),
      "2.0 TDCi 150 HP": m(150, 370, "dizel"),
      "ST 2.0 250 HP": m(250, 360, "benzin"),
    },
    Mondeo: {
      "1.5 EcoBoost 160 HP": m(160, 240, "benzin"),
      "2.0 TDCi 150 HP": m(150, 370, "dizel"),
      "2.0 TDCi 180 HP": m(180, 400, "dizel"),
      "2.0 TDCi 210 HP": m(210, 450, "dizel"),
      "2.5 150 HP": m(150, 225, "benzin"),
    },
    Puma: {
      "1.0 EcoBoost 125 HP": m(125, 200, "benzin"),
      "1.0 EcoBoost 155 HP": m(155, 240, "benzin"),
      "1.5 EcoBlue 120 HP": m(120, 300, "dizel"),
    },
    Kuga: {
      "1.5 EcoBoost 150 HP": m(150, 240, "benzin"),
      "2.0 TDCi 150 HP": m(150, 370, "dizel"),
      "2.0 TDCi 180 HP": m(180, 400, "dizel"),
      "2.5 Hybrid 190 HP": m(190, 200, "hybrid"),
    },
    EcoSport: {
      "1.0 EcoBoost 125 HP": m(125, 200, "benzin"),
      "1.5 TDCi 100 HP": m(100, 250, "dizel"),
      "1.5 110 HP": m(110, 150, "benzin"),
    },
    Ranger: {
      "2.0 EcoBlue 130 HP": m(130, 360, "dizel"),
      "2.0 EcoBlue 170 HP": m(170, 400, "dizel"),
      "2.0 EcoBlue 213 HP": m(213, 500, "dizel"),
      "Raptor 2.0 213 HP": m(213, 500, "dizel"),
    },
    Transit: {
      "2.0 EcoBlue 105 HP": m(105, 310, "dizel"),
      "2.0 EcoBlue 130 HP": m(130, 360, "dizel"),
      "2.0 EcoBlue 170 HP": m(170, 405, "dizel"),
      "2.0 EcoBlue 185 HP": m(185, 405, "dizel"),
    },
    "Transit Custom": {
      "2.0 EcoBlue 105 HP": m(105, 310, "dizel"),
      "2.0 EcoBlue 130 HP": m(130, 360, "dizel"),
      "2.0 EcoBlue 170 HP": m(170, 405, "dizel"),
    },
    "Transit Connect": {
      "1.5 TDCi 100 HP": m(100, 250, "dizel"),
      "1.5 TDCi 120 HP": m(120, 270, "dizel"),
    },
  },

  Honda: {
    Civic: {
      "1.0 VTEC Turbo 126 HP": m(126, 200, "benzin"),
      "1.5 VTEC Turbo 182 HP": m(182, 240, "benzin"),
      "1.6 i-DTEC 120 HP": m(120, 300, "dizel"),
      "2.0 i-VTEC 155 HP": m(155, 190, "benzin"),
      "Type R 2.0 320 HP": m(320, 400, "benzin"),
    },
    "CR-V": {
      "1.6 i-DTEC 120 HP": m(120, 300, "dizel"),
      "1.6 i-DTEC 160 HP": m(160, 350, "dizel"),
      "1.5 VTEC Turbo 193 HP": m(193, 243, "benzin"),
      "2.0 i-VTEC 155 HP": m(155, 190, "benzin"),
    },
    "HR-V": {
      "1.5 i-VTEC 130 HP": m(130, 155, "benzin"),
      "1.6 i-DTEC 120 HP": m(120, 300, "dizel"),
      "1.5 Hybrid 131 HP": m(131, 134, "hybrid"),
    },
    "City": {
      "1.5 i-VTEC 121 HP": m(121, 145, "benzin"),
    },
    Jazz: {
      "1.3 i-VTEC 102 HP": m(102, 123, "benzin"),
      "1.5 Hybrid 109 HP": m(109, 134, "hybrid"),
    },
    Accord: {
      "2.0 i-VTEC 156 HP": m(156, 190, "benzin"),
      "2.2 i-DTEC 150 HP": m(150, 350, "dizel"),
    },
  },

  Hyundai: {
    i10: {
      "1.0 67 HP": m(67, 96, "benzin"),
      "1.2 84 HP": m(84, 122, "benzin"),
    },
    i20: {
      "1.0 T-GDi 100 HP": m(100, 172, "benzin"),
      "1.0 T-GDi 120 HP": m(120, 172, "benzin"),
      "1.2 84 HP": m(84, 118, "benzin"),
      "1.5 Diesel 100 HP": m(100, 240, "dizel"),
    },
    i30: {
      "1.0 T-GDi 120 HP": m(120, 172, "benzin"),
      "1.4 T-GDi 140 HP": m(140, 242, "benzin"),
      "1.5 T-GDi 160 HP": m(160, 253, "benzin"),
      "1.6 CRDi 110 HP": m(110, 280, "dizel"),
      "1.6 CRDi 136 HP": m(136, 300, "dizel"),
      "N 2.0 T-GDi 250 HP": m(250, 353, "benzin"),
    },
    Elantra: {
      "1.6 128 HP": m(128, 156, "benzin"),
      "1.6 CRDi 136 HP": m(136, 300, "dizel"),
      "1.6 T-GDi 204 HP": m(204, 265, "benzin"),
    },
    Accent: {
      "1.4 100 HP": m(100, 134, "benzin"),
      "1.6 CRDi 90 HP": m(90, 220, "dizel"),
    },
    Tucson: {
      "1.6 CRDi 115 HP": m(115, 280, "dizel"),
      "1.6 CRDi 136 HP": m(136, 320, "dizel"),
      "2.0 CRDi 185 HP": m(185, 400, "dizel"),
      "1.6 T-GDi 150 HP": m(150, 250, "benzin"),
      "1.6 T-GDi 177 HP": m(177, 265, "benzin"),
    },
    "Santa Fe": {
      "2.2 CRDi 200 HP": m(200, 440, "dizel"),
      "2.4 185 HP": m(185, 241, "benzin"),
      "2.0 T-GDi 232 HP": m(232, 353, "benzin"),
    },
    Bayon: {
      "1.0 T-GDi 100 HP": m(100, 172, "benzin"),
      "1.2 84 HP": m(84, 118, "benzin"),
    },
    Kona: {
      "1.0 T-GDi 120 HP": m(120, 172, "benzin"),
      "1.6 T-GDi 177 HP": m(177, 265, "benzin"),
      "1.6 CRDi 115 HP": m(115, 280, "dizel"),
    },
  },

  Jeep: {
    Renegade: {
      "1.3 Turbo 150 HP": m(150, 250, "benzin"),
      "1.3 Turbo 180 HP": m(180, 270, "benzin"),
      "1.6 Multijet 120 HP": m(120, 320, "dizel"),
      "2.0 Multijet 140 HP": m(140, 350, "dizel"),
      "2.0 Multijet 170 HP": m(170, 350, "dizel"),
    },
    Compass: {
      "1.3 Turbo 150 HP": m(150, 250, "benzin"),
      "1.6 Multijet 120 HP": m(120, 320, "dizel"),
      "2.0 Multijet 140 HP": m(140, 350, "dizel"),
      "2.0 Multijet 180 HP": m(180, 380, "dizel"),
    },
    "Grand Cherokee": {
      "3.0 CRD 250 HP": m(250, 570, "dizel"),
      "3.6 V6 286 HP": m(286, 347, "benzin"),
      "5.7 V8 352 HP": m(352, 520, "benzin"),
    },
    Wrangler: {
      "2.0 Turbo 272 HP": m(272, 400, "benzin"),
      "2.8 CRD 200 HP": m(200, 460, "dizel"),
    },
    Cherokee: {
      "2.0 Multijet 140 HP": m(140, 350, "dizel"),
      "2.0 Multijet 170 HP": m(170, 350, "dizel"),
      "2.4 177 HP": m(177, 229, "benzin"),
    },
  },

  Kia: {
    Picanto: {
      "1.0 67 HP": m(67, 96, "benzin"),
      "1.2 84 HP": m(84, 122, "benzin"),
    },
    Rio: {
      "1.2 84 HP": m(84, 122, "benzin"),
      "1.4 100 HP": m(100, 134, "benzin"),
      "1.5 Diesel 100 HP": m(100, 240, "dizel"),
    },
    Ceed: {
      "1.0 T-GDi 120 HP": m(120, 172, "benzin"),
      "1.4 T-GDi 140 HP": m(140, 242, "benzin"),
      "1.5 T-GDi 160 HP": m(160, 253, "benzin"),
      "1.6 CRDi 115 HP": m(115, 280, "dizel"),
      "1.6 CRDi 136 HP": m(136, 320, "dizel"),
      "GT 1.6 204 HP": m(204, 265, "benzin"),
    },
    Sportage: {
      "1.6 CRDi 115 HP": m(115, 280, "dizel"),
      "1.6 CRDi 136 HP": m(136, 320, "dizel"),
      "2.0 CRDi 185 HP": m(185, 400, "dizel"),
      "1.6 T-GDi 150 HP": m(150, 250, "benzin"),
      "1.6 T-GDi 177 HP": m(177, 265, "benzin"),
    },
    Sorento: {
      "2.2 CRDi 200 HP": m(200, 440, "dizel"),
      "2.4 188 HP": m(188, 241, "benzin"),
    },
    Stonic: {
      "1.0 T-GDi 100 HP": m(100, 172, "benzin"),
      "1.2 84 HP": m(84, 118, "benzin"),
      "1.6 CRDi 110 HP": m(110, 280, "dizel"),
    },
    Niro: {
      "1.6 Hybrid 141 HP": m(141, 265, "hybrid"),
    },
  },

  "Land Rover": {
    "Discovery Sport": {
      "2.0 D 150 HP": m(150, 380, "dizel"),
      "2.0 D 180 HP": m(180, 430, "dizel"),
      "2.0 D 240 HP": m(240, 500, "dizel"),
    },
    "Range Rover Evoque": {
      "2.0 D 150 HP": m(150, 380, "dizel"),
      "2.0 D 180 HP": m(180, 430, "dizel"),
      "2.0 Si4 240 HP": m(240, 340, "benzin"),
    },
    "Range Rover Sport": {
      "3.0 SDV6 258 HP": m(258, 600, "dizel"),
      "3.0 SDV6 306 HP": m(306, 700, "dizel"),
      "5.0 V8 510 HP": m(510, 625, "benzin"),
    },
    Defender: {
      "2.0 D 200 HP": m(200, 430, "dizel"),
      "3.0 D 300 HP": m(300, 650, "dizel"),
      "3.0 P 400 HP": m(400, 550, "benzin"),
    },
    Freelander: {
      "2.2 SD4 190 HP": m(190, 420, "dizel"),
      "2.0 Si4 240 HP": m(240, 340, "benzin"),
    },
  },

  Mazda: {
    "Mazda2": {
      "1.5 Skyactiv-G 90 HP": m(90, 122, "benzin"),
      "1.5 Skyactiv-G 115 HP": m(115, 148, "benzin"),
      "1.5 Skyactiv-D 105 HP": m(105, 270, "dizel"),
    },
    "Mazda3": {
      "1.5 Skyactiv-G 100 HP": m(100, 152, "benzin"),
      "2.0 Skyactiv-G 165 HP": m(165, 213, "benzin"),
      "1.5 Skyactiv-D 150 HP": m(150, 350, "dizel"),
      "2.2 Skyactiv-D 184 HP": m(184, 450, "dizel"),
    },
    "Mazda6": {
      "2.0 Skyactiv-G 165 HP": m(165, 213, "benzin"),
      "2.5 Skyactiv-G 194 HP": m(194, 258, "benzin"),
      "2.2 Skyactiv-D 150 HP": m(150, 380, "dizel"),
      "2.2 Skyactiv-D 184 HP": m(184, 450, "dizel"),
    },
    "CX-3": {
      "1.5 Skyactiv-G 120 HP": m(120, 153, "benzin"),
      "1.5 Skyactiv-D 105 HP": m(105, 270, "dizel"),
    },
    "CX-5": {
      "2.0 Skyactiv-G 165 HP": m(165, 213, "benzin"),
      "2.5 Skyactiv-G 194 HP": m(194, 258, "benzin"),
      "2.2 Skyactiv-D 150 HP": m(150, 380, "dizel"),
      "2.2 Skyactiv-D 175 HP": m(175, 420, "dizel"),
    },
    "CX-30": {
      "2.0 Skyactiv-G 122 HP": m(122, 200, "benzin"),
      "2.0 Skyactiv-G 180 HP": m(180, 224, "benzin"),
      "1.8 Skyactiv-D 116 HP": m(116, 270, "dizel"),
    },
  },

  Mercedes: {
    "A Serisi": {
      "A 180d 116 HP": m(116, 260, "dizel"),
      "A 200d 150 HP": m(150, 320, "dizel"),
      "A 180 136 HP": m(136, 200, "benzin"),
      "A 200 163 HP": m(163, 250, "benzin"),
      "A 250 224 HP": m(224, 350, "benzin"),
      "A 45 AMG 421 HP": m(421, 500, "benzin"),
    },
    "B Serisi": {
      "B 180d 116 HP": m(116, 260, "dizel"),
      "B 200d 150 HP": m(150, 320, "dizel"),
      "B 180 136 HP": m(136, 200, "benzin"),
      "B 200 163 HP": m(163, 250, "benzin"),
    },
    "C Serisi": {
      "C 200d 160 HP": m(160, 360, "dizel"),
      "C 220d 194 HP": m(194, 440, "dizel"),
      "C 300d 245 HP": m(245, 500, "dizel"),
      "C 180 156 HP": m(156, 250, "benzin"),
      "C 200 184 HP": m(184, 300, "benzin"),
      "C 300 258 HP": m(258, 370, "benzin"),
      "C 43 AMG 390 HP": m(390, 520, "benzin"),
      "C 63 AMG 476 HP": m(476, 550, "benzin"),
    },
    "CLA": {
      "CLA 200d 150 HP": m(150, 320, "dizel"),
      "CLA 180 136 HP": m(136, 200, "benzin"),
      "CLA 200 163 HP": m(163, 250, "benzin"),
      "CLA 250 224 HP": m(224, 350, "benzin"),
      "CLA 45 AMG 421 HP": m(421, 500, "benzin"),
    },
    "E Serisi": {
      "E 200d 160 HP": m(160, 360, "dizel"),
      "E 220d 194 HP": m(194, 440, "dizel"),
      "E 300d 245 HP": m(245, 500, "dizel"),
      "E 350d 286 HP": m(286, 600, "dizel"),
      "E 200 197 HP": m(197, 320, "benzin"),
      "E 300 258 HP": m(258, 370, "benzin"),
      "E 53 AMG 435 HP": m(435, 520, "benzin"),
      "E 63 AMG 571 HP": m(571, 850, "benzin"),
    },
    "GLA": {
      "GLA 200d 150 HP": m(150, 320, "dizel"),
      "GLA 180 136 HP": m(136, 200, "benzin"),
      "GLA 250 224 HP": m(224, 350, "benzin"),
      "GLA 45 AMG 421 HP": m(421, 500, "benzin"),
    },
    "GLC": {
      "GLC 220d 194 HP": m(194, 440, "dizel"),
      "GLC 300d 245 HP": m(245, 500, "dizel"),
      "GLC 300 258 HP": m(258, 370, "benzin"),
      "GLC 43 AMG 390 HP": m(390, 520, "benzin"),
      "GLC 63 AMG 476 HP": m(476, 700, "benzin"),
    },
    "GLE": {
      "GLE 300d 245 HP": m(245, 500, "dizel"),
      "GLE 400d 330 HP": m(330, 700, "dizel"),
      "GLE 450 367 HP": m(367, 500, "benzin"),
    },
    "GLS": {
      "GLS 400d 330 HP": m(330, 700, "dizel"),
    },
    "S Serisi": {
      "S 350d 286 HP": m(286, 600, "dizel"),
      "S 400d 330 HP": m(330, 700, "dizel"),
      "S 500 435 HP": m(435, 520, "benzin"),
    },
    Sprinter: {
      "211 CDI 114 HP": m(114, 300, "dizel"),
      "314 CDI 143 HP": m(143, 330, "dizel"),
      "316 CDI 163 HP": m(163, 380, "dizel"),
      "319 CDI 190 HP": m(190, 430, "dizel"),
    },
    Vito: {
      "114 CDI 136 HP": m(136, 330, "dizel"),
      "116 CDI 163 HP": m(163, 380, "dizel"),
      "119 CDI 190 HP": m(190, 430, "dizel"),
    },
    Viano: {
      "220 CDI 163 HP": m(163, 380, "dizel"),
      "250 CDI 190 HP": m(190, 440, "dizel"),
    },
  },

  Mini: {
    "Cooper": {
      "1.5 TwinPower 136 HP": m(136, 220, "benzin"),
      "2.0 TwinPower 178 HP": m(178, 280, "benzin"),
      "2.0 TwinPower 192 HP": m(192, 300, "benzin"),
    },
    "Cooper S": {
      "2.0 TwinPower 192 HP": m(192, 300, "benzin"),
      "2.0 TwinPower 231 HP": m(231, 350, "benzin"),
    },
    "JCW": {
      "2.0 TwinPower 231 HP": m(231, 350, "benzin"),
      "2.0 TwinPower 306 HP": m(306, 450, "benzin"),
    },
    "Cooper D": {
      "1.5 Diesel 116 HP": m(116, 270, "dizel"),
      "2.0 Diesel 150 HP": m(150, 330, "dizel"),
      "2.0 Diesel 190 HP": m(190, 400, "dizel"),
    },
    "Countryman": {
      "1.5 TwinPower 136 HP": m(136, 220, "benzin"),
      "2.0 TwinPower 192 HP": m(192, 300, "benzin"),
      "2.0 Diesel 190 HP": m(190, 400, "dizel"),
    },
  },

  Mitsubishi: {
    ASX: {
      "1.6 DI-D 114 HP": m(114, 300, "dizel"),
      "1.6 117 HP": m(117, 154, "benzin"),
      "2.0 150 HP": m(150, 197, "benzin"),
    },
    L200: {
      "2.2 DI-D 150 HP": m(150, 400, "dizel"),
      "2.2 DI-D 154 HP": m(154, 400, "dizel"),
      "2.4 132 HP": m(132, 194, "benzin"),
    },
    Outlander: {
      "2.0 150 HP": m(150, 197, "benzin"),
      "2.2 DI-D 150 HP": m(150, 380, "dizel"),
      "2.4 PHEV 121 HP": m(121, 190, "hybrid"),
    },
    Colt: {
      "1.1 75 HP": m(75, 100, "benzin"),
      "1.3 95 HP": m(95, 125, "benzin"),
      "1.5 DI-D 95 HP": m(95, 210, "dizel"),
    },
    "Space Star": {
      "1.0 71 HP": m(71, 88, "benzin"),
      "1.2 80 HP": m(80, 106, "benzin"),
    },
  },

  Nissan: {
    Micra: {
      "1.0 73 HP": m(73, 96, "benzin"),
      "0.9 90 HP": m(90, 140, "benzin"),
      "1.5 dCi 90 HP": m(90, 200, "dizel"),
    },
    Qashqai: {
      "1.3 DIG-T 140 HP": m(140, 240, "benzin"),
      "1.3 DIG-T 158 HP": m(158, 270, "benzin"),
      "1.5 dCi 110 HP": m(110, 260, "dizel"),
      "1.7 dCi 150 HP": m(150, 340, "dizel"),
    },
    "X-Trail": {
      "1.3 DIG-T 160 HP": m(160, 270, "benzin"),
      "1.7 dCi 150 HP": m(150, 340, "dizel"),
      "2.0 dCi 177 HP": m(177, 380, "dizel"),
    },
    Juke: {
      "1.0 DIG-T 117 HP": m(117, 180, "benzin"),
      "1.5 dCi 110 HP": m(110, 260, "dizel"),
      "1.6 94 HP": m(94, 140, "benzin"),
    },
    Navara: {
      "2.3 dCi 163 HP": m(163, 403, "dizel"),
      "2.3 dCi 190 HP": m(190, 450, "dizel"),
    },
    Leaf: {
      "40 kWh 150 HP": m(150, 320, "elektrik"),
      "62 kWh 217 HP": m(217, 340, "elektrik"),
    },
    Almera: {
      "1.5 102 HP": m(102, 142, "benzin"),
      "1.5 dCi 82 HP": m(82, 200, "dizel"),
    },
  },

  Opel: {
    Corsa: {
      "1.2 75 HP": m(75, 118, "benzin"),
      "1.2 Turbo 100 HP": m(100, 205, "benzin"),
      "1.2 Turbo 130 HP": m(130, 230, "benzin"),
      "1.3 CDTI 75 HP": m(75, 170, "dizel"),
      "1.3 CDTI 95 HP": m(95, 200, "dizel"),
      "OPC 1.6 207 HP": m(207, 280, "benzin"),
    },
    Astra: {
      "1.0 Turbo 105 HP": m(105, 170, "benzin"),
      "1.4 Turbo 125 HP": m(125, 245, "benzin"),
      "1.4 Turbo 150 HP": m(150, 245, "benzin"),
      "1.6 Turbo 180 HP": m(180, 280, "benzin"),
      "1.6 CDTI 110 HP": m(110, 300, "dizel"),
      "1.6 CDTI 136 HP": m(136, 320, "dizel"),
      "2.0 CDTI 165 HP": m(165, 350, "dizel"),
      "OPC 2.0 280 HP": m(280, 400, "benzin"),
    },
    Insignia: {
      "1.5 Turbo 140 HP": m(140, 245, "benzin"),
      "2.0 Turbo 200 HP": m(200, 350, "benzin"),
      "1.6 CDTI 110 HP": m(110, 300, "dizel"),
      "2.0 CDTI 130 HP": m(130, 300, "dizel"),
      "2.0 CDTI 170 HP": m(170, 400, "dizel"),
      "GSi 2.0 260 HP": m(260, 400, "benzin"),
    },
    Mokka: {
      "1.2 Turbo 130 HP": m(130, 230, "benzin"),
      "1.4 Turbo 140 HP": m(140, 200, "benzin"),
      "1.6 CDTI 110 HP": m(110, 300, "dizel"),
      "1.6 CDTI 136 HP": m(136, 320, "dizel"),
    },
    Zafira: {
      "1.4 Turbo 140 HP": m(140, 200, "benzin"),
      "1.6 CDTI 134 HP": m(134, 300, "dizel"),
      "2.0 CDTI 170 HP": m(170, 400, "dizel"),
    },
    Crossland: {
      "1.2 83 HP": m(83, 121, "benzin"),
      "1.2 Turbo 110 HP": m(110, 205, "benzin"),
      "1.5 Diesel 102 HP": m(102, 250, "dizel"),
    },
    Grandland: {
      "1.2 Turbo 130 HP": m(130, 230, "benzin"),
      "1.5 Diesel 120 HP": m(120, 300, "dizel"),
      "2.0 Diesel 177 HP": m(177, 400, "dizel"),
    },
    Vivaro: {
      "1.6 CDTI 120 HP": m(120, 300, "dizel"),
      "2.0 CDTI 150 HP": m(150, 370, "dizel"),
    },
  },

  Peugeot: {
    "208": {
      "1.2 PureTech 75 HP": m(75, 118, "benzin"),
      "1.2 PureTech 100 HP": m(100, 205, "benzin"),
      "1.2 PureTech 130 HP": m(130, 230, "benzin"),
      "1.5 BlueHDi 100 HP": m(100, 250, "dizel"),
      "GTi 1.6 208 HP": m(208, 300, "benzin"),
    },
    "308": {
      "1.2 PureTech 110 HP": m(110, 205, "benzin"),
      "1.2 PureTech 130 HP": m(130, 230, "benzin"),
      "1.5 BlueHDi 102 HP": m(102, 250, "dizel"),
      "1.5 BlueHDi 130 HP": m(130, 300, "dizel"),
      "2.0 BlueHDi 150 HP": m(150, 370, "dizel"),
      "GTi 1.6 270 HP": m(270, 330, "benzin"),
    },
    "3008": {
      "1.2 PureTech 130 HP": m(130, 230, "benzin"),
      "1.6 PureTech 180 HP": m(180, 250, "benzin"),
      "1.5 BlueHDi 130 HP": m(130, 300, "dizel"),
      "2.0 BlueHDi 150 HP": m(150, 370, "dizel"),
      "2.0 BlueHDi 180 HP": m(180, 400, "dizel"),
    },
    "5008": {
      "1.2 PureTech 130 HP": m(130, 230, "benzin"),
      "1.5 BlueHDi 130 HP": m(130, 300, "dizel"),
      "2.0 BlueHDi 150 HP": m(150, 370, "dizel"),
      "2.0 BlueHDi 180 HP": m(180, 400, "dizel"),
    },
    "2008": {
      "1.2 PureTech 100 HP": m(100, 205, "benzin"),
      "1.2 PureTech 130 HP": m(130, 230, "benzin"),
      "1.5 BlueHDi 100 HP": m(100, 250, "dizel"),
    },
    Boxer: {
      "2.0 BlueHDi 110 HP": m(110, 330, "dizel"),
      "2.0 BlueHDi 130 HP": m(130, 350, "dizel"),
      "2.2 BlueHDi 165 HP": m(165, 370, "dizel"),
    },
    Expert: {
      "1.6 HDi 90 HP": m(90, 215, "dizel"),
      "2.0 BlueHDi 122 HP": m(122, 300, "dizel"),
      "2.0 BlueHDi 150 HP": m(150, 370, "dizel"),
    },
    Partner: {
      "1.6 HDi 75 HP": m(75, 205, "dizel"),
      "1.6 BlueHDi 100 HP": m(100, 250, "dizel"),
      "1.2 PureTech 110 HP": m(110, 205, "benzin"),
    },
  },

  Porsche: {
    "911": {
      "Carrera 3.0 385 HP": m(385, 450, "benzin"),
      "Carrera S 3.0 450 HP": m(450, 530, "benzin"),
      "Turbo 3.7 580 HP": m(580, 750, "benzin"),
      "GT3 4.0 510 HP": m(510, 470, "benzin"),
    },
    "Macan": {
      "2.0 T 245 HP": m(245, 370, "benzin"),
      "S 2.9 380 HP": m(380, 520, "benzin"),
      "GTS 2.9 440 HP": m(440, 550, "benzin"),
      "Turbo 2.9 440 HP": m(440, 550, "benzin"),
    },
    "Cayenne": {
      "3.0 V6 340 HP": m(340, 450, "benzin"),
      "S 2.9 V6 440 HP": m(440, 550, "benzin"),
      "Turbo 4.0 V8 550 HP": m(550, 770, "benzin"),
    },
    "Taycan": {
      "4S 530 HP": m(530, 650, "elektrik"),
      "Turbo 680 HP": m(680, 850, "elektrik"),
    },
    "Panamera": {
      "4 2.9 330 HP": m(330, 450, "benzin"),
      "S 2.9 440 HP": m(440, 550, "benzin"),
      "Turbo 4.0 550 HP": m(550, 770, "benzin"),
    },
  },

  Renault: {
    Clio: {
      "1.0 TCe 90 HP": m(90, 160, "benzin"),
      "1.0 TCe 100 HP": m(100, 160, "benzin"),
      "1.3 TCe 140 HP": m(140, 240, "benzin"),
      "1.5 dCi 85 HP": m(85, 200, "dizel"),
      "1.5 dCi 110 HP": m(110, 260, "dizel"),
      "RS 1.6 220 HP": m(220, 260, "benzin"),
    },
    Megane: {
      "1.3 TCe 115 HP": m(115, 220, "benzin"),
      "1.3 TCe 140 HP": m(140, 240, "benzin"),
      "1.5 dCi 95 HP": m(95, 220, "dizel"),
      "1.5 dCi 110 HP": m(110, 260, "dizel"),
      "1.7 dCi 150 HP": m(150, 340, "dizel"),
      "RS 1.8 280 HP": m(280, 390, "benzin"),
    },
    Talisman: {
      "1.5 dCi 110 HP": m(110, 260, "dizel"),
      "1.6 dCi 160 HP": m(160, 380, "dizel"),
      "1.8 TCe 225 HP": m(225, 300, "benzin"),
    },
    Kadjar: {
      "1.3 TCe 140 HP": m(140, 240, "benzin"),
      "1.5 dCi 115 HP": m(115, 260, "dizel"),
      "1.7 dCi 150 HP": m(150, 340, "dizel"),
    },
    Captur: {
      "1.0 TCe 90 HP": m(90, 160, "benzin"),
      "1.3 TCe 130 HP": m(130, 240, "benzin"),
      "1.5 dCi 90 HP": m(90, 220, "dizel"),
      "1.5 dCi 115 HP": m(115, 260, "dizel"),
    },
    Trafic: {
      "1.6 dCi 115 HP": m(115, 300, "dizel"),
      "1.6 dCi 125 HP": m(125, 320, "dizel"),
      "2.0 dCi 145 HP": m(145, 340, "dizel"),
      "2.0 dCi 170 HP": m(170, 380, "dizel"),
    },
    Master: {
      "2.3 dCi 135 HP": m(135, 350, "dizel"),
      "2.3 dCi 150 HP": m(150, 360, "dizel"),
      "2.3 dCi 165 HP": m(165, 380, "dizel"),
    },
    Symbol: {
      "1.5 dCi 90 HP": m(90, 220, "dizel"),
      "1.2 73 HP": m(73, 107, "benzin"),
    },
    Taliant: {
      "1.0 SCe 65 HP": m(65, 91, "benzin"),
      "1.0 TCe 90 HP": m(90, 160, "benzin"),
    },
    Austral: {
      "1.3 Mild Hybrid 140 HP": m(140, 260, "hybrid"),
      "1.3 Mild Hybrid 160 HP": m(160, 270, "hybrid"),
      "1.2 TCe 130 HP": m(130, 205, "benzin"),
    },
  },

  Seat: {
    Ibiza: {
      "1.0 TSI 95 HP": m(95, 175, "benzin"),
      "1.0 TSI 115 HP": m(115, 200, "benzin"),
      "1.6 TDI 95 HP": m(95, 240, "dizel"),
      "1.6 TDI 115 HP": m(115, 250, "dizel"),
    },
    Leon: {
      "1.4 TSI 125 HP": m(125, 200, "benzin"),
      "1.5 TSI 150 HP": m(150, 250, "benzin"),
      "1.6 TDI 115 HP": m(115, 250, "dizel"),
      "2.0 TDI 150 HP": m(150, 340, "dizel"),
      "FR 2.0 TSI 190 HP": m(190, 320, "benzin"),
      "Cupra 2.0 TSI 300 HP": m(300, 400, "benzin"),
    },
    Ateca: {
      "1.5 TSI 150 HP": m(150, 250, "benzin"),
      "2.0 TDI 150 HP": m(150, 340, "dizel"),
      "2.0 TDI 190 HP": m(190, 400, "dizel"),
      "2.0 TSI 190 HP": m(190, 320, "benzin"),
    },
    Arona: {
      "1.0 TSI 95 HP": m(95, 175, "benzin"),
      "1.0 TSI 115 HP": m(115, 200, "benzin"),
      "1.6 TDI 115 HP": m(115, 250, "dizel"),
    },
    Toledo: {
      "1.4 TSI 125 HP": m(125, 200, "benzin"),
      "1.6 TDI 115 HP": m(115, 250, "dizel"),
    },
  },

  Skoda: {
    Fabia: {
      "1.0 TSI 95 HP": m(95, 175, "benzin"),
      "1.0 TSI 110 HP": m(110, 200, "benzin"),
      "1.4 TDI 90 HP": m(90, 230, "dizel"),
    },
    Octavia: {
      "1.4 TSI 150 HP": m(150, 250, "benzin"),
      "1.5 TSI 150 HP": m(150, 250, "benzin"),
      "1.6 TDI 115 HP": m(115, 250, "dizel"),
      "2.0 TDI 150 HP": m(150, 340, "dizel"),
      "2.0 TDI 190 HP": m(190, 400, "dizel"),
      "RS 2.0 TSI 245 HP": m(245, 370, "benzin"),
    },
    Superb: {
      "1.5 TSI 150 HP": m(150, 250, "benzin"),
      "2.0 TSI 190 HP": m(190, 320, "benzin"),
      "2.0 TSI 280 HP": m(280, 350, "benzin"),
      "2.0 TDI 150 HP": m(150, 340, "dizel"),
      "2.0 TDI 190 HP": m(190, 400, "dizel"),
    },
    Kodiaq: {
      "1.5 TSI 150 HP": m(150, 250, "benzin"),
      "2.0 TDI 150 HP": m(150, 340, "dizel"),
      "2.0 TDI 190 HP": m(190, 400, "dizel"),
      "2.0 TSI 190 HP": m(190, 320, "benzin"),
      "RS 2.0 TSI 245 HP": m(245, 370, "benzin"),
    },
    Karoq: {
      "1.5 TSI 150 HP": m(150, 250, "benzin"),
      "2.0 TDI 150 HP": m(150, 340, "dizel"),
      "2.0 TDI 190 HP": m(190, 400, "dizel"),
    },
    Scala: {
      "1.0 TSI 95 HP": m(95, 175, "benzin"),
      "1.5 TSI 150 HP": m(150, 250, "benzin"),
      "1.6 TDI 115 HP": m(115, 250, "dizel"),
    },
    Kamiq: {
      "1.0 TSI 95 HP": m(95, 175, "benzin"),
      "1.5 TSI 150 HP": m(150, 250, "benzin"),
    },
  },

  SsangYong: {
    "Tivoli": {
      "1.6 128 HP": m(128, 160, "benzin"),
      "1.6 e-XDI 136 HP": m(136, 300, "dizel"),
    },
    "Korando": {
      "1.5 T-GDi 163 HP": m(163, 280, "benzin"),
      "1.6 e-XDI 136 HP": m(136, 300, "dizel"),
    },
    "Rexton": {
      "2.2 e-XDI 202 HP": m(202, 440, "dizel"),
      "2.0 T-GDi 225 HP": m(225, 350, "benzin"),
    },
    "Musso": {
      "2.2 e-XDI 202 HP": m(202, 440, "dizel"),
    },
  },

  Subaru: {
    Impreza: {
      "1.6 114 HP": m(114, 150, "benzin"),
      "2.0 156 HP": m(156, 196, "benzin"),
      "WRX 2.0 268 HP": m(268, 350, "benzin"),
    },
    XV: {
      "1.6 114 HP": m(114, 150, "benzin"),
      "2.0 156 HP": m(156, 196, "benzin"),
      "2.0 D 150 HP": m(150, 350, "dizel"),
    },
    Forester: {
      "2.0 150 HP": m(150, 198, "benzin"),
      "2.0 D 147 HP": m(147, 350, "dizel"),
      "2.5 185 HP": m(185, 239, "benzin"),
    },
    Outback: {
      "2.5 175 HP": m(175, 235, "benzin"),
      "2.0 D 150 HP": m(150, 350, "dizel"),
    },
  },

  Suzuki: {
    Swift: {
      "1.2 83 HP": m(83, 107, "benzin"),
      "1.0 Boosterjet 111 HP": m(111, 170, "benzin"),
      "1.2 Hybrid 83 HP": m(83, 107, "hybrid"),
      "1.3 DDiS 75 HP": m(75, 170, "dizel"),
      "Sport 1.4 140 HP": m(140, 230, "benzin"),
    },
    Vitara: {
      "1.4 Boosterjet 140 HP": m(140, 220, "benzin"),
      "1.6 120 HP": m(120, 151, "benzin"),
      "1.6 DDiS 120 HP": m(120, 320, "dizel"),
    },
    "S-Cross": {
      "1.4 Boosterjet 140 HP": m(140, 220, "benzin"),
      "1.6 120 HP": m(120, 151, "benzin"),
      "1.6 DDiS 120 HP": m(120, 320, "dizel"),
    },
    Baleno: {
      "1.0 Boosterjet 111 HP": m(111, 170, "benzin"),
      "1.4 91 HP": m(91, 120, "benzin"),
      "1.3 DDiS 90 HP": m(90, 210, "dizel"),
    },
    Ignis: {
      "1.2 83 HP": m(83, 107, "benzin"),
      "1.2 Hybrid 83 HP": m(83, 107, "hybrid"),
    },
  },

  Tesla: {
    "Model 3": {
      "Standart Menzil 283 HP": m(283, 450, "elektrik"),
      "Uzun Menzil 435 HP": m(435, 580, "elektrik"),
      "Performance 513 HP": m(513, 660, "elektrik"),
    },
    "Model S": {
      "75D 329 HP": m(329, 525, "elektrik"),
      "100D 423 HP": m(423, 660, "elektrik"),
      "Plaid 1020 HP": m(1020, 1420, "elektrik"),
    },
    "Model Y": {
      "Uzun Menzil 435 HP": m(435, 580, "elektrik"),
      "Performance 513 HP": m(513, 660, "elektrik"),
    },
  },

  Toyota: {
    Corolla: {
      "1.0 72 HP": m(72, 91, "benzin"),
      "1.33 99 HP": m(99, 132, "benzin"),
      "1.6 132 HP": m(132, 160, "benzin"),
      "1.4 D-4D 90 HP": m(90, 205, "dizel"),
      "2.0 D-4D 116 HP": m(116, 280, "dizel"),
      "1.8 Hybrid 122 HP": m(122, 142, "hybrid"),
      "2.0 Hybrid 152 HP": m(152, 190, "hybrid"),
    },
    "C-HR": {
      "1.2 116 HP": m(116, 185, "benzin"),
      "1.8 Hybrid 122 HP": m(122, 142, "hybrid"),
      "2.0 Hybrid 152 HP": m(152, 190, "hybrid"),
    },
    RAV4: {
      "2.0 150 HP": m(150, 187, "benzin"),
      "2.0 D-4D 124 HP": m(124, 340, "dizel"),
      "2.2 D-4D 150 HP": m(150, 340, "dizel"),
      "2.5 Hybrid 218 HP": m(218, 221, "hybrid"),
    },
    HiLux: {
      "2.4 D-4D 150 HP": m(150, 400, "dizel"),
      "2.8 D-4D 204 HP": m(204, 500, "dizel"),
    },
    Proace: {
      "1.6 D 90 HP": m(90, 215, "dizel"),
      "2.0 D 122 HP": m(122, 300, "dizel"),
      "2.0 D 150 HP": m(150, 370, "dizel"),
    },
    Yaris: {
      "1.0 72 HP": m(72, 92, "benzin"),
      "1.5 111 HP": m(111, 136, "benzin"),
      "1.5 Hybrid 100 HP": m(100, 111, "hybrid"),
    },
    Auris: {
      "1.33 99 HP": m(99, 132, "benzin"),
      "1.6 132 HP": m(132, 160, "benzin"),
      "1.4 D-4D 90 HP": m(90, 205, "dizel"),
      "1.8 Hybrid 136 HP": m(136, 180, "hybrid"),
    },
    Avensis: {
      "1.6 132 HP": m(132, 160, "benzin"),
      "1.8 147 HP": m(147, 180, "benzin"),
      "2.0 D-4D 124 HP": m(124, 310, "dizel"),
      "2.2 D-4D 150 HP": m(150, 340, "dizel"),
    },
  },

  Volkswagen: {
    Polo: {
      "1.0 65 HP": m(65, 95, "benzin"),
      "1.0 TSI 95 HP": m(95, 175, "benzin"),
      "1.0 TSI 110 HP": m(110, 200, "benzin"),
      "1.4 TDI 90 HP": m(90, 230, "dizel"),
      "GTI 2.0 TSI 207 HP": m(207, 320, "benzin"),
    },
    Golf: {
      "1.0 TSI 110 HP": m(110, 200, "benzin"),
      "1.4 TSI 125 HP": m(125, 200, "benzin"),
      "1.5 TSI 130 HP": m(130, 200, "benzin"),
      "1.5 TSI 150 HP": m(150, 250, "benzin"),
      "1.6 TDI 115 HP": m(115, 250, "dizel"),
      "2.0 TDI 150 HP": m(150, 340, "dizel"),
      "GTI 2.0 TSI 245 HP": m(245, 370, "benzin"),
      "R 2.0 TSI 320 HP": m(320, 400, "benzin"),
    },
    Jetta: {
      "1.4 TSI 125 HP": m(125, 200, "benzin"),
      "1.5 TSI 150 HP": m(150, 250, "benzin"),
      "1.6 TDI 110 HP": m(110, 250, "dizel"),
      "2.0 TDI 150 HP": m(150, 340, "dizel"),
    },
    Passat: {
      "1.4 TSI 125 HP": m(125, 200, "benzin"),
      "1.5 TSI 150 HP": m(150, 250, "benzin"),
      "2.0 TSI 190 HP": m(190, 320, "benzin"),
      "2.0 TSI 280 HP": m(280, 350, "benzin"),
      "1.6 TDI 120 HP": m(120, 250, "dizel"),
      "2.0 TDI 150 HP": m(150, 340, "dizel"),
      "2.0 TDI 190 HP": m(190, 400, "dizel"),
    },
    Tiguan: {
      "1.4 TSI 150 HP": m(150, 250, "benzin"),
      "1.5 TSI 150 HP": m(150, 250, "benzin"),
      "2.0 TSI 190 HP": m(190, 320, "benzin"),
      "2.0 TSI 240 HP": m(240, 350, "benzin"),
      "2.0 TDI 150 HP": m(150, 340, "dizel"),
      "2.0 TDI 190 HP": m(190, 400, "dizel"),
      "R 2.0 TSI 320 HP": m(320, 420, "benzin"),
    },
    Touareg: {
      "3.0 TDI 231 HP": m(231, 500, "dizel"),
      "3.0 TDI 286 HP": m(286, 600, "dizel"),
      "3.0 TSI 340 HP": m(340, 450, "benzin"),
    },
    "T-Roc": {
      "1.0 TSI 110 HP": m(110, 200, "benzin"),
      "1.5 TSI 150 HP": m(150, 250, "benzin"),
      "2.0 TDI 150 HP": m(150, 340, "dizel"),
      "R 2.0 TSI 300 HP": m(300, 400, "benzin"),
    },
    Taigo: {
      "1.0 TSI 95 HP": m(95, 175, "benzin"),
      "1.5 TSI 150 HP": m(150, 250, "benzin"),
    },
    "T-Cross": {
      "1.0 TSI 95 HP": m(95, 175, "benzin"),
      "1.0 TSI 110 HP": m(110, 200, "benzin"),
    },
    Caddy: {
      "2.0 TDI 102 HP": m(102, 250, "dizel"),
      "2.0 TDI 122 HP": m(122, 320, "dizel"),
      "2.0 TDI 150 HP": m(150, 340, "dizel"),
    },
    Transporter: {
      "2.0 TDI 102 HP": m(102, 250, "dizel"),
      "2.0 TDI 150 HP": m(150, 350, "dizel"),
      "2.0 TDI 204 HP": m(204, 450, "dizel"),
    },
    Crafter: {
      "2.0 TDI 102 HP": m(102, 300, "dizel"),
      "2.0 TDI 140 HP": m(140, 360, "dizel"),
      "2.0 TDI 177 HP": m(177, 410, "dizel"),
    },
    Amarok: {
      "2.0 TDI 163 HP": m(163, 400, "dizel"),
      "3.0 TDI 224 HP": m(224, 550, "dizel"),
      "3.0 TDI 258 HP": m(258, 580, "dizel"),
    },
    Arteon: {
      "1.5 TSI 150 HP": m(150, 250, "benzin"),
      "2.0 TSI 190 HP": m(190, 320, "benzin"),
      "2.0 TDI 150 HP": m(150, 340, "dizel"),
      "2.0 TDI 200 HP": m(200, 400, "dizel"),
    },
  },

  Volvo: {
    "V40": {
      "D2 120 HP": m(120, 280, "dizel"),
      "D3 150 HP": m(150, 320, "dizel"),
      "D4 190 HP": m(190, 400, "dizel"),
      "T2 122 HP": m(122, 220, "benzin"),
      "T3 152 HP": m(152, 250, "benzin"),
      "T5 245 HP": m(245, 350, "benzin"),
    },
    "S60": {
      "D4 190 HP": m(190, 400, "dizel"),
      "T4 190 HP": m(190, 300, "benzin"),
      "T5 254 HP": m(254, 350, "benzin"),
      "T8 390 HP": m(390, 640, "hybrid"),
    },
    "V60": {
      "D4 190 HP": m(190, 400, "dizel"),
      "T4 190 HP": m(190, 300, "benzin"),
      "T5 254 HP": m(254, 350, "benzin"),
      "T8 390 HP": m(390, 640, "hybrid"),
    },
    "XC40": {
      "D4 190 HP": m(190, 400, "dizel"),
      "T3 163 HP": m(163, 265, "benzin"),
      "T4 197 HP": m(197, 300, "benzin"),
      "T5 247 HP": m(247, 350, "benzin"),
    },
    "XC60": {
      "D4 190 HP": m(190, 400, "dizel"),
      "D5 235 HP": m(235, 480, "dizel"),
      "T5 254 HP": m(254, 350, "benzin"),
      "T6 320 HP": m(320, 400, "benzin"),
      "T8 390 HP": m(390, 640, "hybrid"),
    },
    "XC90": {
      "D5 235 HP": m(235, 480, "dizel"),
      "T5 254 HP": m(254, 350, "benzin"),
      "T6 320 HP": m(320, 400, "benzin"),
      "T8 390 HP": m(390, 640, "hybrid"),
    },
    "S90": {
      "D4 190 HP": m(190, 400, "dizel"),
      "T5 254 HP": m(254, 350, "benzin"),
      "T8 390 HP": m(390, 640, "hybrid"),
    },
    "C30": {
      "1.6 D 109 HP": m(109, 240, "dizel"),
      "2.0 D 136 HP": m(136, 320, "dizel"),
      "2.4 D 180 HP": m(180, 400, "dizel"),
      "T5 227 HP": m(227, 320, "benzin"),
    },
  },
};

// --- Stage 1 güç artışı hesaplama ---
// Motor tipini version adından tespit eder:
//   TURBO işaretleri: T, TSI, TFSI, T-GDi, TB, Turbo, TCe, TwinAir, Boosterjet, DIG-T, EcoBoost,
//     JTDM, Multijet, TDI, CRDi, dCi, DI-D, D-4D, i-DTEC, EcoBlue, BlueHDi, HDi, e-XDI, Multijet
//   NATURALLY ASPIRATED (atmosferik): bu işaretleri içermeyen benzin motorları
//
// Yakıt + turbo durumuna göre gerçekçi Stage 1 aralıkları (endüstri ortalaması, gerçek dyno sonuçları):
//   - Turbo Dizel: %20–35 (en yüksek kazanç, dizel turbo en iyi yanıt verir)
//   - Turbo Benzin: %18–30
//   - Atmosferik Benzin: %5–10 (çok düşük, genelde egzoz/intake ile birlikte)
//   - Hibrit (turbo benzin tabanlı): %10–18
//   - Elektrik: yazılım yapılmaz (0)

const TURBO_MARKERS = [
  "t", "tsi", "tfsi", "t-gdi", "t-gdi", "tb", "turbo", "tce", "twinair", "boosterjet",
  "dig-t", "ecoboost", "jtdm", "multijet", "tdi", "crdi", "dci", "di-d", "d-4d",
  "i-dtec", "ecoblue", "bluehdi", "hdi", "e-xdi", "cdti", "jtd", "si4", "sdv6",
  "sd4", "t-jet", "firefly", "vz5", "m135i", "m140i", "m240i", "m340i", "m440i",
  "m3 ", "m4 ", "m5 ", "amg", "rs", "s3", "s4", "s5", "s6", "s8", "sq", "gti",
  "r 2.0", "jcw", "cooper s", "stype", "fr ", "cupra", "gsi", "v6", "v8",
  "twinturbo", "twinpower", "bi-turbo", "biturbo",
];

const NA_EXCEPTIONS = [
  // Belirli atmosferik işaretleri (turbo işareti taşımayanlar)
  "skyactiv-g", "i-vtec", "vtec", "scе", "sce", "fire", "twinspark",
];

function isTurbo(version: string): boolean {
  const v = version.toLowerCase();
  // Dizel ise turbo kabul et (modern dizellerin tamamı turbo)
  // Ama "D" harfi tek başına turbo anlamına gelmez, dizel kodları control et
  // Turbo işaretlerinden herhangi biri varsa
  for (const marker of TURBO_MARKERS) {
    if (v.includes(marker)) return true;
  }
  return false;
}

export interface CalcResult {
  gain: number;
  after: number;
  pct: number;
  nmGain: number;
  nmAfter: number;
}

export function calcStage1(hp: number, nm: number, fuel: Fuel, version: string): CalcResult {
  if (fuel === "elektrik") {
    return { gain: 0, after: hp, pct: 0, nmGain: 0, nmAfter: nm };
  }

  const turbo = isTurbo(version);
  let pct: number;
  let nmPct: number;

  if (fuel === "dizel") {
    // Tüm modern dizeller turbo — gerçekçi endüstri ortalaması: +%28-40 HP
    // Küçük motorda mutlak kazanım düşük, büyük motorda yüksek ama yüzde sabit kalır
    pct = Math.max(28, Math.min(38, 30 + (hp - 100) * 0.02));
    nmPct = Math.max(25, Math.min(38, 28 + (hp - 100) * 0.02));
  } else if (fuel === "benzin") {
    if (turbo) {
      // Turbo benzin: +%20-35 HP
      pct = Math.max(20, Math.min(32, 24 + (hp - 150) * 0.02));
      nmPct = Math.max(18, Math.min(30, 20 + (hp - 150) * 0.02));
    } else {
      // Atmosferik benzin: %5-10
      pct = Math.max(5, Math.min(10, 6 + (hp - 80) * 0.03));
      nmPct = Math.max(4, Math.min(8, 5 + (hp - 80) * 0.02));
    }
  } else {
    // Hibrit — turbo benzin tabanlı: %10-18
    pct = Math.max(10, Math.min(18, 12 + (hp - 120) * 0.02));
    nmPct = Math.max(8, Math.min(15, 10 + (hp - 120) * 0.02));
  }

  const gain = Math.round(hp * (pct / 100));
  const nmGain = Math.round(nm * (nmPct / 100));

  return {
    gain,
    after: hp + gain,
    pct: Math.round(pct),
    nmGain,
    nmAfter: nm + nmGain,
  };
}

export const BRANDS = Object.keys(CAR_DATABASE).sort((a, b) => a.localeCompare(b, "tr"));
