// ============================================================
// MASTER HYUNDAI AVANTE MD 1.6L GAMMA GDI (G4FD) DATABASE
// Complete 78 Components: Exterior (#01-#52) + Hidden (#53-#69) + Additional Real Sensors/Valves (#70-#78)
// ============================================================
window.G4FD_CATS = {
  ALL:    { name: '전체 (78)', color: '#38bdf8' },
  SENSOR: { name: '센서만', color: '#10b981' },
  VALVE:  { name: '밸브만', color: '#f43f5e' },
  A:      { name: '본체·밸브', color: '#2563eb' },
  B:      { name: 'GDI·연료', color: '#dc2626' },
  C:      { name: '흡기·스로틀', color: '#059669' },
  D:      { name: '점화·전장', color: '#d97706' },
  E:      { name: '냉각·히터', color: '#0891b2' },
  F:      { name: '공조·제동', color: '#7c3aed' },
  H:      { name: '비가시(투시)', color: '#ec4899' }
};

window.G4FD_PARTS = [
  // ---- A. 엔진 본체 · 밸브트레인 · 마운트 ----
  { id: 1,  cat: 'A', ko: '알루미늄 로커 커버 (22410-2B610)', en: 'Die-Cast Aluminum Rocker Cover', oem: '22410-2B610', hidden: false, loc: '엔진 최상단 실린더 헤드 위', desc: '상단에 22410 2B610 양각 품번이 각인된 다이캐스팅 알루미늄 헤드 커버로 캠샤프트와 밸브 기구를 밀폐 보호합니다.', pos: [0.18, 1.56, 0.44], explode: [0, 1.6, 0] },
  { id: 2,  cat: 'A', ko: '엔진 오일 주입구 캡', en: 'Engine Oil Filler Cap', oem: '26510-26620', hidden: false, loc: '로커 커버 좌측 상단', desc: '엔진 오일 보충구 기밀 유지 캡입니다.', pos: [-1.18, 1.72, 0.18], explode: [-0.2, 2.25, 0] },
  { id: 3,  cat: 'A', ko: '엔진 오일 딥스틱 (ENG OIL)', en: 'Engine Oil Dipstick', oem: '26611-2B610', hidden: false, loc: '흡기 매니폴드 좌측 하단', desc: '노란색 ENG OIL T-손잡이가 달린 엔진 오일 레벨 점검 게이지입니다.', pos: [-1.02, 0.02, 1.64], explode: [-0.4, 0.8, 0.6] },
  { id: 4,  cat: 'A', isValve: true, ko: '배기 CVVT 오일 컨트롤 밸브 (OCV)', en: 'Exhaust OCV Solenoid', oem: '24375-2B610', hidden: false, loc: '로커 커버 좌상단 (오일 캡 왼쪽 위)', desc: '10mm 볼트와 2핀 커넥터로 장착되어 배기 캠축 위상을 유압으로 연속 가변 제어합니다.', pos: [-1.62, 1.62, -0.32], explode: [-0.9, 1.85, -0.3] },
  { id: 5,  cat: 'A', isValve: true, ko: '흡기 CVVT 오일 컨트롤 밸브 (OCV)', en: 'Intake OCV Solenoid', oem: '24355-2B600', hidden: false, loc: '헤드 좌측 전면 (행거 아래·알터네이터 위)', desc: '실린더 헤드 전면 좌측에 비스듬히 장착되어 흡기 캠축 위상을 가변 제어합니다.', pos: [-1.70, 0.82, 0.80], explode: [-1.2, 0.5, 0.5] },
  { id: 6,  cat: 'A', isSensor: true, ko: '배기 캠샤프트 포지션 센서 (CMP)', en: 'Exhaust CMP Sensor (3-Pin)', oem: '39350-2B030', hidden: false, loc: '헤드 우측 후단 (고압펌프 아래 노란 씰)', desc: '홀(Hall) 소자로 배기 캠축 회전 위상각을 검출해 CVVT 피드백 및 점화 시기를 연산합니다.', pos: [2.04, 1.12, -0.48], explode: [1.1, 0.9, -0.4] },
  { id: 7,  cat: 'A', isSensor: true, ko: '흡기 캠샤프트 포지션 센서 (CMP)', en: 'Intake CMP Sensor (3-Pin)', oem: '39350-2B030', hidden: false, loc: '헤드 우측 전단 (브리더 호스 안쪽)', desc: '흡기 캠축 회전을 감지해 GDI 고압 분사 동기화 및 기통 판별 신호를 ECU에 전달합니다.', pos: [2.02, 1.08, 0.24], explode: [1.1, 0.9, 0.3] },
  { id: 8,  cat: 'A', ko: '우측 유압식 엔진 마운트', en: 'RH Hydraulic Engine Mount', oem: '21810-3X000', hidden: false, loc: '엔진 좌측(조수석) 차체 프레임', desc: '현대·기아 양각 더스트 캡과 Y자 브래킷, 유압 봉입 부싱으로 엔진 진동을 절연합니다.', pos: [-2.68, 1.32, 0.18], explode: [-1.4, 0.4, 0] },
  { id: 9,  cat: 'A', ko: '엔진 리프팅 행거 브래킷', en: 'Engine Lifting Hanger', oem: '21950-2B000', hidden: false, loc: '헤드 좌측 전면', desc: '엔진 탈거·장착 시 호이스트 체인을 거는 강철 인양 고리입니다.', pos: [-1.96, 1.38, 0.56], explode: [-0.9, 0.9, 0.4] },
  { id: 10, cat: 'A', ko: '엔진 커버 마운팅 볼 스터드 (x4)', en: 'Engine Cover Ball Studs', oem: '29243-2B000', hidden: false, loc: '로커 커버 후단 2개 + 흡기 매니폴드 상단 2개', desc: '탈거된 상단 어쿠스틱 디자인 커버의 고무 그로밋이 체결되는 금속 볼 스터드 4개소입니다.', pos: [-0.88, 1.66, -0.58], explode: [0, 2.0, -0.2] },

  // ---- B. GDI 고압 연료 · 증발가스 ----
  { id: 11, cat: 'B', ko: 'GDI 고압 연료 펌프 (HPFP)', en: 'High-Pressure Fuel Pump', oem: '35320-2B130', hidden: false, loc: '로커 커버 우측 후단 상부', desc: '배기 캠축 3각 로브로 구동되어 연료를 최대 150 bar 이상 고압 압축해 직분사 레일로 송출합니다.', pos: [1.56, 2.02, -0.56], explode: [0.6, 2.2, -0.5] },
  { id: 12, cat: 'B', isValve: true, ko: '고압펌프 유량 제어(스필) 밸브', en: 'HPFP Spill Control Valve', oem: '35320-2B130(일체)', hidden: false, loc: '고압펌프 좌측 (노란 방수씰 커넥터)', desc: 'ECU PWM 신호로 고압 연료 레일 목표 압력과 토출 유량을 정밀 조절하는 비례 솔레노이드 밸브입니다.', pos: [1.10, 1.78, -0.56], explode: [0.4, 2.2, -0.5] },
  { id: 13, cat: 'B', ko: '저압 연료 공급 라인 & 퀵 커넥터', en: 'Low-Pressure Fuel Feed Quick-Connect', oem: '31310-3X000', hidden: false, loc: '고압펌프 우측 입구 (회색 안전 퀵 슬리브)', desc: '연료탱크 내 저압 연료펌프(~4~5 bar) 연료를 HPFP 입구로 공급하는 안전 퀵 커넥터 배관입니다.', pos: [2.04, 1.78, -0.56], explode: [1.1, 2.1, -0.5] },
  { id: 14, cat: 'B', ko: '고압 연료 공급 파이프', en: 'High-Pressure Fuel Delivery Pipe', oem: '35305-2B000', hidden: false, loc: 'HPFP 전면 플레어 너트 → 고압 연료 레일', desc: 'HPFP 토출구에서 흡기 매니폴드 하단 고압 연료 레일로 연결되는 고압 스테인리스 강관입니다.', pos: [1.56, 1.62, -0.05], explode: [0.7, 1.6, 0.3] },
  { id: 15, cat: 'B', isValve: true, ko: '퍼지 컨트롤 솔레노이드 밸브 (PCSV)', en: 'EVAP Purge Control Solenoid Valve', oem: '28910-2B000', hidden: false, loc: '흡기 매니폴드 우측 상단', desc: '활성탄 캐니스터에 포집된 연료 증발가스를 흡기 매니폴드로 보내 재연소시키는 전자 밸브입니다.', pos: [1.76, 1.05, 0.92], explode: [0.8, 0.8, 0.9] },

  // ---- C. 흡기 · 전자식 스로틀 · 환기 ----
  { id: 16, cat: 'C', ko: '4기통 플라스틱 흡기 매니폴드', en: '4-Runner PA66-GF30 Intake Manifold', oem: '28310-2B600', hidden: false, loc: '엔진 전면부 (1~4번 곡선 러너)', desc: '보강 리브와 등길이 곡선형 러너가 성형된 경량 수지 흡기 다기관입니다.', pos: [-0.36, 0.36, 1.66], explode: [0, 0.1, 1.85] },
  { id: 17, cat: 'C', isSensor: true, ko: '맵 센서 (MAP / IAT 통합)', en: 'MAP / IAT Combo Sensor (4-Pin)', oem: '39300-2B000', hidden: false, loc: '흡기 매니폴드 우측 하단 (스로틀 인근)', desc: '흡기 절대압력(부압)과 흡입 공기 온도를 동시 계측해 공기 유량을 산출합니다. (G4FD는 MAF 없이 MAP 방식)', pos: [1.48, -0.45, 1.72], explode: [0.7, -0.3, 2.1] },
  { id: 18, cat: 'C', isValve: true, ko: '전자식 스로틀 바디 (ETC 밸브)', en: 'Electronic Throttle Body', oem: '35100-2B150', hidden: false, loc: '흡기 매니폴드 우측 입구', desc: '액셀 페달 신호에 따라 DC 모터로 버터플라이 스로틀 밸브 개도를 전자 제어합니다.', pos: [2.12, -0.18, 1.48], explode: [1.3, 0.1, 1.6] },
  { id: 19, cat: 'C', ko: '에어 인테이크 주름 호스', en: 'Corrugated Air Intake Duct', oem: '28138-3X000', hidden: false, loc: '스로틀 바디 ↔ 에어클리너 사이', desc: '보강 링이 성형된 90° 엘보우 흡기 덕트로 엔진 거동 변위를 흡수합니다.', pos: [3.15, -0.10, 1.44], explode: [1.9, 0.1, 1.5] },
  { id: 20, cat: 'C', ko: '에어클리너 박스 (필터 하우징)', en: 'Air Cleaner Filter Housing', oem: '28110-3X000', hidden: false, loc: '엔진룸 우측 전방', desc: '건식 부직포 에어필터 엘리먼트를 내장해 연소실 유입 공기의 미세먼지를 여과합니다.', pos: [4.52, 0.56, 1.72], explode: [2.4, 0.2, 1.5] },
  { id: 21, cat: 'C', ko: '전면 외기 흡입 덕트 (스노클)', en: 'Fresh-Air Intake Snorkel', oem: '28210-3X000', hidden: false, loc: '에어클리너 전면 → 라디에이터 상단', desc: '엔진룸 열기를 피해 차가운 고밀도 외기를 에어클리너로 유도하는 전면 인렛 덕트입니다.', pos: [3.35, 0.24, 2.94], explode: [1.6, 0.3, 2.4] },
  { id: 22, cat: 'C', ko: '블로바이 가스 브리더 호스', en: 'Crankcase Breather Hose (Foam)', oem: '26720-2B600', hidden: false, loc: '로커 커버 우상단 → 흡기 주름관 대각선', desc: '단열 스펀지 피복 호스로 스로틀 전단 신기 공급 및 고부하 블로바이 가스를 순환시킵니다.', pos: [2.12, 1.16, 0.55], explode: [0.9, 1.4, 0.6] },
  { id: 23, cat: 'C', isValve: true, ko: 'PCV 밸브 & 블로바이 환기 호스', en: 'PCV Valve & Ventilation Hose', oem: '26710-2B600', hidden: false, loc: '헤드 전면 → 흡기 매니폴드 2·3번 사이', desc: '크랭크케이스 내 블로바이 가스를 흡기 부압으로 일방향 강제 흡입·재연소시키는 체크 밸브 라인입니다.', pos: [0.08, 0.65, 1.66], explode: [0, 0.5, 1.9] },

  // ---- D. 점화 · 발전 · 전장 · ECU ----
  { id: 24, cat: 'D', ko: '직접 점화 코일 #1~#4 (COP)', en: 'Stick Ignition Coils (x4)', oem: '27301-2B100', hidden: false, loc: '로커 커버 중앙 밸리 (4기통)', desc: '각 기통 점화플러그 상단에 직결된 독립 점화 코일로 1-3-4-2 순서로 고전압 불꽃을 생성합니다.', pos: [0.0, 1.58, -0.04], explode: [0, 2.4, 0] },
  { id: 25, cat: 'D', ko: '메인 엔진 와이어링 프로텍터', en: 'Engine Wiring Harness Trough', oem: '39610-2B600', hidden: false, loc: '로커 커버 전면부 가로 배선 덕트', desc: '점화 코일·OCV·인젝터 배선을 엔진 고열과 진동 마모로부터 보호하는 내열 수지 하네스 가이드입니다.', pos: [0.35, 1.48, 0.78], explode: [0, 1.9, 0.5] },
  { id: 26, cat: 'D', ko: '산소센서 & 인젝터 서브 커넥터', en: 'HO2S & GDI Injector Sub-Harness', oem: '35341-2B100', hidden: false, loc: '배선 덕트 바로 아래 전면 2열 중계 커넥터', desc: '배기 산소센서 및 매니폴드 하단 GDI 고압 인젝터 배선(흰색 바코드 테이프 주름관 포함)을 중계합니다.', pos: [-0.42, 1.28, 0.98], explode: [-0.3, 1.5, 1.1] },
  { id: 27, cat: 'D', ko: '발전기 (알터네이터)', en: 'Ventilated Alternator (12V 90A)', oem: '37300-2B510', hidden: false, loc: '엔진 좌측 전면 중단', desc: '방열 슬롯 내부 구리 스테이터 코일과 LIN/AMS 전압 레귤레이터, 장력 볼트를 갖춘 교류 발전기입니다.', pos: [-1.62, 0.14, 1.36], explode: [-1.4, 0.2, 0.9] },
  { id: 28, cat: 'D', ko: '6PK 서펜타인 액세서리 벨트', en: 'Serpentine V-Ribbed Belt', oem: '25212-2B020', hidden: false, loc: '엔진 좌측(조수석) 풀리 면', desc: '크랭크 풀리 동력을 워터펌프·발전기·에어컨 컴프레서에 단일 루프로 전달합니다.', pos: [-2.16, -0.35, 0.55], explode: [-1.9, 0, 0.2] },
  { id: 29, cat: 'D', ko: '12V 배터리 & 양극(+) 단자 커버', en: '12V Battery & (+) Red Cap', oem: '37110-2V480', hidden: false, loc: '엔진룸 우측 후방', desc: '단열 펠트 재킷과 적색 + 양극 단자 보호 커버가 적용된 시동 및 전장 전원 배터리입니다.', pos: [3.95, 1.24, -0.45], explode: [2.2, 0.4, -0.6] },
  { id: 30, cat: 'D', ko: '엔진룸 퓨즈 & 릴레이 정션 박스', en: 'Engine Room Fuse & Relay Box', oem: '91951-3X000', hidden: false, loc: '배터리 우측(휀더 쪽)', desc: '메인 멀티 퓨즈, ECU·연료펌프·냉각팬·에어컨 릴레이가 집약된 방수 정션 박스입니다.', pos: [5.48, 0.92, -0.18], explode: [2.9, 0.5, -0.3] },
  { id: 31, cat: 'D', ko: '차체 메인 접지 단자 (G01)', en: 'Main Chassis Ground Point', oem: '차체 어스(G01)', hidden: false, loc: '좌측 은색 스트럿 타워 전면 볼트', desc: '엔진·전장계 귀환 전류를 차체에 저저항 연결해 센서 기준 전위를 안정화하는 접지 포인트입니다.', pos: [-3.95, 1.48, -1.22], explode: [-2.2, 0.5, -0.6] },
  { id: 32, cat: 'D', ko: '도난경보용 보조 혼', en: 'Burglar Alarm Auxiliary Horn', oem: '96610-3X200', hidden: false, loc: '좌측 휀더 내측 (엔진 마운트 뒤)', desc: '비정상 도어·후드 개방 시 BCM 신호로 경보음을 울리는 원반형 보안 경적기입니다.', pos: [-3.62, 1.28, -0.95], explode: [-2.0, 0.4, -0.5] },
  { id: 46, cat: 'D', ko: 'ECU / PCM 파워트레인 제어유닛', en: 'ECU / PCM (Kefico MEG17.9.12)', oem: '39110-2B612', hidden: false, loc: '배터리·고압펌프 사이 청록색 커넥터', desc: '청록색 방수 대형 커넥터가 특징인 Kefico 엔진·변속기 통합 제어 컴퓨터입니다.', pos: [2.94, 1.28, -0.82], explode: [1.4, 0.8, -0.8] },

  // ---- E. 냉각 · 히터 계통 ----
  { id: 33, cat: 'E', isValve: true, ko: '라디에이터 압력 캡 & 필러 넥', en: 'Radiator Pressure Relief Cap (1.1 bar)', oem: '25330-1P000', hidden: false, loc: '스로틀 바디 전방 알루미늄 넥', desc: '과압/진공 릴리프 밸브가 내장되어 냉각 계통 압력을 1.1 bar로 유지하고 비등점을 높입니다.', pos: [2.02, 0.48, 2.02], explode: [1.0, 0.7, 2.4] },
  { id: 34, cat: 'E', ko: '라디에이터 상·하부 EPDM 호스', en: 'Radiator Upper / Lower Hoses', oem: '25411-3X100', hidden: false, loc: '라디에이터 캡 양측 & 하부 좌측', desc: '품번이 인쇄된 직조 EPDM 냉각수 순환 호스와 스프링 텐션 클램프입니다.', pos: [2.35, 0.48, 1.48], explode: [1.2, 0.5, 2.0] },
  { id: 35, cat: 'E', ko: '냉각수 보조 탱크 & COOLANT 캡', en: 'Coolant Expansion Reservoir', oem: '25430-3X000', hidden: false, loc: '엔진 전면 중앙 라디에이터 뒤', desc: '냉각수 열팽창 오버플로 유량을 수용하고 냉간 시 진공으로 라디에이터에 자동 역보충합니다.', pos: [-0.10, 0.40, 2.58], explode: [0, 0.5, 2.7] },
  { id: 36, cat: 'E', ko: '라디에이터 코어 & 전동 냉각팬', en: 'Radiator Core & Cooling Fan', oem: '25380-3X100', hidden: false, loc: '엔진룸 최전면', desc: '알루미늄 핀 방열 코어와 ECU 수온·에어컨 압력 연동 7엽 전동 냉각팬 어셈블리입니다.', pos: [0.85, 0.45, 3.22], explode: [0, 0, 2.8] },
  { id: 37, cat: 'E', ko: '실내 히터 코어 입·출수 호스', en: 'Heater Core Inlet/Outlet Hoses', oem: '97311-3X000', hidden: false, loc: '방화벽 우상단 (고압펌프 뒤)', desc: '고온 엔진 냉각수를 방화벽 너머 실내 공조기 히터 코어로 순환시키는 트윈 호스입니다.', pos: [1.38, 1.82, -1.95], explode: [0.6, 0.8, -1.4] },
  { id: 50, cat: 'E', ko: '기계식 워터펌프 & 풀리', en: 'Water Pump & Pulley', oem: '25100-2B700', hidden: false, loc: '엔진 좌측면 중앙 풀리', desc: '겉벨트 구동 원심식 냉각수 순환 펌프입니다.', pos: [-2.16, -0.25, 0.32], explode: [-1.5, -0.1, 0.2] },

  // ---- F. 공조(A/C) · 제동(ABS/ESC) · 워셔 ----
  { id: 38, cat: 'F', ko: '에어컨 컴프레서 & 클러치', en: 'A/C Refrigerant Compressor', oem: '97701-3X600', hidden: false, loc: '알터네이터 바로 아래', desc: '벨트 구동 냉매 압축기로 저온·저압 기체 냉매를 고온·고압으로 압축해 콘덴서로 송출합니다.', pos: [-1.54, -0.96, 1.28], explode: [-1.4, -0.7, 0.8] },
  { id: 39, cat: 'F', isSensor: true, ko: '에어컨 냉매 압력 센서 (APT)', en: 'A/C Pressure Transducer (3-Pin)', oem: '97721-3K000', hidden: false, loc: '좌측 전방 고압 알루미늄 배관 수직 체결', desc: '고압 냉매 배관 압력을 선형 전압으로 계측해 과압/저압 시 컴프레서 보호 차단 및 냉각팬 단수를 제어합니다.', pos: [-2.68, 0.16, 1.62], explode: [-1.6, 0.2, 1.4] },
  { id: 40, cat: 'F', isValve: true, ko: '에어컨 고압 서비스 포트 (H)', en: 'A/C High-Side Service Valve (H)', oem: '97812-22100', hidden: false, loc: '전면 좌측 하단 녹색 H 캡', desc: '고압측 냉매 압력 진단 및 냉매 회수·충전용 슈레이더 체크 밸브 포트입니다.', pos: [-1.82, -0.50, 2.68], explode: [-1.1, -0.3, 2.2] },
  { id: 41, cat: 'F', isValve: true, ko: '에어컨 저압 머플러 & 포트 (L)', en: 'A/C Suction Muffler & Low-Side Valve', oem: '97730-3X000', hidden: false, loc: '방화벽 상단 중앙 알루미늄 팽창실', desc: '저압 흡입 냉매 맥동 소음을 저감하는 공명실과 청록색 L 저압 충전 슈레이더 밸브입니다.', pos: [-0.30, 1.72, -2.22], explode: [-0.2, 0.8, -1.5] },
  { id: 42, cat: 'F', isValve: true, ko: '에어컨 감온 팽창 밸브 (TXV)', en: 'Thermal Expansion Valve', oem: '97626-3X000', hidden: false, loc: '방화벽 증발기(에바) 입구 블록', desc: '고압 액체 냉매를 교축·단열 팽창시켜 증발기로 저온 안개 분사하는 정밀 유량 조절 밸브입니다.', pos: [0.35, 1.98, -2.52], explode: [0.2, 0.9, -1.6] },
  { id: 43, cat: 'F', isValve: true, ko: 'ABS / ESC 유압 모듈 (MD ESC S40)', en: 'HECU Solenoid Block · MD ESC(LHD) S40', oem: '58920-3X100', hidden: false, loc: '방화벽 좌측(조수석 뒤)', desc: '녹색 MD ESC(LHD) S40 라벨 펌프 모터와 4륜 브레이크 유압 솔레노이드 밸브 블록, 4계통 강관입니다.', pos: [-1.72, 1.56, -2.35], explode: [-1.2, 0.6, -1.6] },
  { id: 44, cat: 'F', ko: '브레이크 부스터 & 마스터 실린더', en: 'Brake Booster & DOT4 Reservoir', oem: '58510-3X100', hidden: false, loc: '방화벽 우측(운전석 뒤)', desc: '흡기 진공 배력식 부스터와 답력을 유압으로 변환하는 탠덤 마스터 실린더 및 DOT4 탱크입니다.', pos: [2.95, 2.08, -2.18], explode: [1.2, 0.6, -1.6] },
  { id: 45, cat: 'F', ko: '워셔액 주입구 캡 (WASHER ONLY)', en: 'Windshield Washer Fluid Cap', oem: '98623-3X000', hidden: false, loc: '엔진룸 좌측 전방', desc: '와이퍼 아이콘과 WASHER ONLY가 각인된 청색 주입구 캡과 반투명 넥입니다.', pos: [-3.35, 0.42, 1.82], explode: [-1.6, 0.4, 1.4] },

  // ---- 삼면도 엔진 본체 하부/측면 (#47-#52) ----
  { id: 47, cat: 'A', ko: '엔진 오일 팬', en: 'Engine Oil Sump / Pan', oem: '21510-2B020', hidden: false, loc: '엔진 최하단 크랭크케이스 아래', desc: '순환 엔진 오일을 저장하고 방열하는 하부 오일 팬입니다.', pos: [0, -1.55, 0], explode: [0, -1.4, 0] },
  { id: 48, cat: 'A', ko: '알루미늄 실린더 블록', en: 'Open-Deck Aluminum Cylinder Block', oem: '21100-2B600', hidden: false, loc: '실린더 헤드 하부 엔진 코어', desc: '4기통 실린더 라이너와 워터 재킷, 크랭크케이스를 지지하는 다이캐스팅 실린더 블록입니다.', pos: [0.0, -0.42, -0.68], explode: [0, -0.2, 0] },
  { id: 49, cat: 'A', ko: '배기 매니폴드 플랜지 (후면)', en: 'Rear Exhaust Manifold Flange', oem: '28510-2B800', hidden: false, loc: '실린더 헤드 후면(방화벽 방향)', desc: '4개 실린더 배기 포트와 촉매 일체형 배기 매니폴드가 결합되는 후면 플랜지입니다.', pos: [-0.85, 0.68, -0.92], explode: [-0.4, 0.2, -1.2] },
  { id: 51, cat: 'A', ko: '크랭크샤프트 댐퍼 풀리', en: 'Crankshaft Harmonic Balancer', oem: '23124-2B020', hidden: false, loc: '엔진 좌측면 하단 중앙', desc: '크랭크축 비틀림 진동을 감쇠하며 6PK 벨트를 구동하는 메인 풀리입니다.', pos: [-2.16, -0.92, 0.0], explode: [-1.5, -0.4, 0] },
  { id: 52, cat: 'A', ko: '타이밍 체인 프론트 커버', en: 'Timing Chain Front Cover', oem: '21350-2B600', hidden: false, loc: '엔진 좌측면(조수석 측) 전면 케이스', desc: '사일런트 타이밍 체인과 유압 텐셔너, 듀얼 CVVT 스프로킷을 밀폐·윤활하는 알루미늄 커버입니다.', pos: [-2.04, 0.38, -0.18], explode: [-1.3, 0.1, 0] },

  // ---- H. 가려진 / 내부 부품 & 핵심 센서 (#53-#69) ----
  { id: 53, cat: 'H', isSensor: true, ko: '노킹 센서 (KS) [비가시]', en: 'Knock Sensor · Behind Intake Manifold', oem: '39250-2B000(참고)', hidden: true, loc: '실린더 블록 전면 2·3번 기통 사이', desc: '흡기 매니폴드 뒤에 숨겨진 압전(Piezo) 진동 센서입니다. 이상 연소(노킹)를 감지해 점화 시기를 즉시 지각 보정합니다.', pos: [0.0, -0.22, 0.72], explode: [0, -0.1, 0.68] },
  { id: 54, cat: 'H', ko: 'GDI 고압 인젝터 #1~#4 [비가시]', en: 'GDI Direct Fuel Injectors (x4)', oem: '35310-2B110(참고)', hidden: true, loc: '실린더 헤드 흡기측 (매니폴드 러너 아래)', desc: '연소실 내부로 최대 150 bar 고압 연료를 직접 분사하는 4개 직분사 인젝터입니다.', pos: [-0.40, 0.44, 0.76], explode: [0, 0.45, 0.95] },
  { id: 55, cat: 'H', ko: '고압 연료 레일 (딜리버리 파이프) [비가시]', en: 'High-Pressure Fuel Delivery Rail', oem: '35340-2B100(참고)', hidden: true, loc: '인젝터 상부 가로 배치 (매니폴드 뒤)', desc: 'HPFP에서 가압된 초고압 연료를 4개 GDI 인젝터에 균일하게 분배하는 단조 강철 레일입니다.', pos: [0.45, 0.62, 0.84], explode: [0.2, 0.65, 1.15] },
  { id: 56, cat: 'H', isSensor: true, ko: '연료 레일 압력 센서 (RPS) [비가시]', en: 'Fuel Rail Pressure Sensor', oem: '35340-2G710(참고)', hidden: true, loc: '고압 연료 레일 우측 끝단', desc: '고압 연료 레일 내부의 실시간 압력(20~150+ bar)을 계측해 ECU가 스필 밸브(#12)를 정밀 피드백 제어하게 합니다.', pos: [1.48, 0.62, 0.84], explode: [0.7, 0.65, 1.25] },
  { id: 57, cat: 'H', isSensor: true, ko: '크랭크샤프트 포지션 센서 (CKP) [비가시]', en: 'Crankshaft Position Sensor', oem: '39180-2B000(참고)', hidden: true, loc: '블록 하단 변속기 플라이휠 결합부', desc: '크랭크축 회전수(RPM)와 상사점(TDC)을 검출하는 핵심 센서로 고장 시 시동 불능 및 주행 중 시동 꺼짐이 발생합니다.', pos: [1.92, -0.95, 0.42], explode: [1.1, -0.7, 0.4] },
  { id: 58, cat: 'H', isSensor: true, ko: '냉각수온 센서 (ECTS) [부분 가시]', en: 'Engine Coolant Temp Sensor', oem: '39220-38030(참고)', hidden: true, loc: '라디에이터 캡 아래 워터 아웃렛 하우징', desc: '부특성 서미스터(NTC)로 냉각수 온도를 계측해 연료 분사량, 점화 시기, 냉각팬 구동 및 계기판 수온계를 제어합니다.', pos: [1.85, 0.36, 1.12], explode: [1.0, 0.4, 1.3] },
  { id: 59, cat: 'H', isSensor: true, ko: '전방 산소센서 (B1S1) [비가시]', en: 'Upstream Heated O2 Sensor (B1S1)', oem: '39210-2B210(참고)', hidden: true, loc: '실린더 헤드 뒤 배기 매니폴드 촉매 앞', desc: '촉매 전단 배기가스의 산소 농도를 검출해 ECU가 이론공연비(14.7:1) 폐루프 연료 보정을 수행합니다.', pos: [0.24, 0.18, -1.42], explode: [0.2, 0.2, -1.75] },
  { id: 60, cat: 'H', isSensor: true, ko: '후방 산소센서 (B1S2) [하부]', en: 'Downstream O2 Sensor (B1S2)', oem: '39210-2B220(참고)', hidden: true, loc: '촉매 컨버터 하단 배기 파이프 뒤쪽', desc: '촉매 후단 잔존 산소량을 감시해 삼원촉매 정화 효율 저하(P0420) 여부를 진단합니다.', pos: [0.22, -1.28, -1.36], explode: [0.2, -0.6, -1.8] },
  { id: 61, cat: 'H', ko: '촉매 일체형 배기 매니폴드 (WCC) [비가시]', en: 'Warm-Up Catalytic Converter Manifold', oem: '28510-2B800', hidden: true, loc: '실린더 헤드 후면 (방화벽 측)', desc: '냉간 시동 직후 촉매를 빠르게 활성화해 유해 배기가스를 정화하는 매니폴드 일체형 촉매 컨버터입니다.', pos: [0.0, -0.45, -1.28], explode: [0, -0.1, -1.65] },
  { id: 62, cat: 'H', ko: '점화 플러그 & 피스톤 1-3-4-2 [내부]', en: 'Spark Plugs & Reciprocating Pistons', oem: '18846-10060(플러그)', hidden: true, loc: '실린더 블록 내부 (X-Ray 투시)', desc: 'X-Ray 투시 모드에서 4개 이리듐 점화플러그 불꽃과 피스톤·커넥팅로드·크랭크축·듀얼 캠축의 실시간 구동을 확인하세요.', pos: [-0.4, 0.22, 0.0], explode: [0, 0, 0] },
  { id: 63, cat: 'H', ko: '타이밍 체인 & 듀얼 CVVT 페이저 [내부]', en: 'Timing Chain & Dual CVVT Phasers', oem: '24321-2B620(체인)', hidden: true, loc: '타이밍 체인 커버 내부 (좌측면)', desc: '크랭크축과 흡·배기 캠축을 2:1 비율로 동기 구동하는 사일런트 타이밍 체인과 유압 CVVT 페이저입니다.', pos: [-1.84, 0.55, 0.0], explode: [-1.0, 0.3, 0] },
  { id: 64, cat: 'H', ko: '엔진 오일 필터 [하부]', en: 'Spin-On Engine Oil Filter', oem: '26300-35505', hidden: true, loc: '실린더 블록 전면 좌하단 (매니폴드 아래)', desc: '순환 엔진 오일 속 금속 마모분과 슬러지를 여과하는 스핀온 카트리지 필터입니다.', pos: [-0.85, -1.06, 0.86], explode: [-0.5, -0.9, 1.1] },
  { id: 65, cat: 'H', isSensor: true, ko: '엔진 오일 압력 스위치 (OPS) [하부]', en: 'Oil Pressure Switch (1-Pin)', oem: '94750-37100', hidden: true, loc: '오일 필터 바로 옆 실린더 블록', desc: '엔진 윤활 유압이 기준치 이하로 저하되면 접점이 닫혀 계기판 적색 오일 경고등을 점등시킵니다.', pos: [-0.42, -1.04, 0.82], explode: [-0.2, -0.9, 1.05] },
  { id: 66, cat: 'H', ko: '스타터 모터 & 솔레노이드 [하부]', en: 'Starter Motor & Solenoid', oem: '36100-2B102', hidden: true, loc: '변속기 벨하우징 전면 하단', desc: '시동 시 배터리 대전류로 피니언 기어를 밀어 플라이휠(링기어)을 회전시키는 시동 전동기입니다.', pos: [1.05, -0.95, 0.86], explode: [0.6, -0.8, 1.15] },
  { id: 67, cat: 'H', isValve: true, ko: '서모스탯 & 워터 인렛 [하부]', en: 'Wax-Pellet Thermostat Valve', oem: '25500-2B000', hidden: true, loc: '라디에이터 하부 호스 엔진 결합부', desc: '냉각수 온도(~82°C)에 따라 왁스 펠릿이 팽창해 라디에이터 순환 통로를 자동 개폐하는 기계식 온도 밸브입니다.', pos: [-0.85, -0.78, 1.52], explode: [-0.6, -0.6, 1.8] },
  { id: 68, cat: 'H', ko: '에어컨 콘덴서 & 리시버 드라이어', en: 'A/C Condenser & Receiver Drier', oem: '97606-3X000', hidden: true, loc: '라디에이터 바로 앞(전면 범퍼 측)', desc: '컴프레서에서 압축된 고온·고압 기체 냉매를 주행풍으로 방열·액화시키는 전면 열교환기입니다.', pos: [-0.45, -0.18, 3.68], explode: [0, 0, 3.4] },
  { id: 69, cat: 'H', ko: '변속기 (6단 트랜스액슬) [하부]', en: '6-Speed Transaxle (A6GF1)', oem: '파워트레인', hidden: true, loc: '엔진 우측 배터리·에어클리너 하단', desc: '엔진 크랭크축과 직결되어 구동력을 6단 자동/수동 변속해 전륜 드라이브샤프트로 전달합니다.', pos: [3.25, -0.55, 0.0], explode: [1.8, -0.3, 0] },

  // ---- 추가 정밀 실차 센서 & 제어 밸브 (#70 ~ #78) ----
  { id: 70, cat: 'D', isSensor: true, ko: '배터리 센서 (IBS · AMS 충전제어)', en: 'Intelligent Battery Sensor (Negative Clamp)', oem: '37180-3X001', hidden: false, loc: '12V 배터리 음극(-) 단자 클램프 일체형', desc: '배터리 전압·전류·온도를 실시간 측정해 ECU가 발전기 충전 전압을 지능형 제어(AMS)하도록 합니다.', pos: [4.55, 1.24, -0.12], explode: [2.5, 0.6, -0.4] },
  { id: 71, cat: 'F', isSensor: true, ko: '브레이크액 레벨 센서', en: 'Brake Fluid Level Sensor', oem: '58510-3X(일체)', hidden: false, loc: '브레이크액 리저버 탱크 하단 측면 커넥터', desc: '리저버 내부 플로트(부표) 높이를 리드 스위치로 감지해 브레이크액 부족 시 계기판 경고등을 점등합니다.', pos: [2.68, 1.78, -2.18], explode: [1.1, 0.6, -1.5] },
  { id: 72, cat: 'D', isSensor: true, ko: '전면 충돌 감지 센서 (FIS · 에어백)', en: 'Front Impact Crash Sensor (Yellow Plug)', oem: '95930-3X000', hidden: false, loc: '전면 라디에이터 코어 서포트 상단/내측', desc: '전면 충돌 가속도(G)를 1ms 이내 감지해 에어백 제어모듈(ACU)로 전개 신호를 전송하는 안전 센서입니다.', pos: [1.95, 1.06, 3.45], explode: [0.8, 0.5, 3.1] },
  { id: 73, cat: 'F', isSensor: true, ko: '외기 온도 센서 (AAT)', en: 'Ambient Air Temperature Sensor', oem: '96985-3X000', hidden: true, loc: '에어컨 콘덴서 전면 중앙 브래킷', desc: '외부 대기 온도를 계측해 계기판 외기온 표시 및 풀오토 에어컨(FATC) 공조 연산에 사용합니다.', pos: [0.35, -0.58, 3.86], explode: [0.1, -0.2, 3.7] },
  { id: 74, cat: 'D', isSensor: true, ko: '후드 열림 감지 스위치', en: 'Hood Open / Security Switch', oem: '93880-3X000', hidden: false, loc: '전면 코어 서포트 후드 래치 인근', desc: '보닛(후드) 개폐 상태를 감지해 주행 중 경고 및 도난경보기 보안 트리거 역할을 수행합니다.', pos: [-2.18, 1.14, 3.45], explode: [-1.2, 0.5, 3.0] },
  { id: 75, cat: 'H', isSensor: true, ko: '변속기 인히비터 & 입·출력 속도 센서', en: 'Transaxle Inhibitor Switch & Speed Sensors', oem: '42700-26000', hidden: true, loc: '변속기(트랜스액슬) 상단 케이스', desc: 'P-R-N-D 기어 레인지 위치(인히비터)와 입력축/출력축 회전 속도를 계측해 TCU 변속 시점을 제어합니다.', pos: [3.15, 0.14, 0.05], explode: [1.8, 0.2, 0] },
  { id: 76, cat: 'F', isValve: true, ko: '브레이크 부스터 진공 체크 밸브', en: 'Brake Booster Vacuum Check Valve', oem: '59130-3X000', hidden: false, loc: '고압펌프 뒤 브레이크 부스터 진공 호스 중간', desc: '흡기 매니폴드 진공을 부스터로 전달하되 시동 정지 시 진공이 역류해 빠지지 않도록 유지하는 일방향 밸브입니다.', pos: [1.95, 1.72, -1.68], explode: [0.9, 0.7, -1.2] },
  { id: 77, cat: 'F', isValve: true, ko: '에어컨 컴프레서 전자제어 밸브 (ECV)', en: 'A/C Compressor Electronic Control Valve', oem: '97674-3M001', hidden: true, loc: '에어컨 컴프레서 후단(사판 가변 제어)', desc: 'PWM 전류로 컴프레서 내부 사판 각도를 가변시켜 냉방 부하에 맞춰 냉매 토출량을 연속 조절합니다.', pos: [-1.12, -0.96, 1.04], explode: [-1.0, -0.7, 0.8] },
  { id: 78, cat: 'C', isSensor: true, ko: '듀얼 스로틀 포지션 센서 (TPS 1/2)', en: 'Dual Throttle Position Sensor (ETC Cover)', oem: '35100-2B150(일체)', hidden: false, loc: '전자식 스로틀 바디 측면 블랙 하우징', desc: '이중 비접촉 홀 소자로 스로틀 밸브 실제 개도각을 실시간 이중 검증해 안전 페일세이프를 보장합니다.', pos: [2.12, 0.12, 1.04], explode: [1.3, 0.2, 1.4] }
];
