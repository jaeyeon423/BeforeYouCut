import type { Designer, DesignerNotice, HairWork, LoungePost } from "@/types/hair";

export const MOKDONG_DESIGNERS: Designer[] = [
  {
    id: "designer-seoyoon",
    name: "서윤",
    title: "원장 · 반곱슬/볼륨매직 전담",
    area: "오목교역",
    salonName: "아틀리에 목동 (1인 공유살롱)",
    careerYears: 9,
    verified: true,
    specialties: ["반곱슬 100% 핸드드라이", "가는모 뿌리볼륨", "단발 태슬컷"],
    bio: "고데기 없이 집에서 털어 말렸을 때의 실루엣을 기준으로 자릅니다. 시술 전 모질 진단과 예상 유지 기간을 먼저 안내드려요.",
    naverBookingUrl: "https://booking.naver.com/",
    avatarColor: "#C85A32",
    followerCount: 184,
    factReport: {
      sampleCount: 42,
      reproducibilityPct: 94,
      priceTransparencyPct: 98,
      consultativeStylePct: 88,
      revisitRatePct: 86,
    },
    notices: [
      {
        id: "notice-sy-1",
        designerId: "designer-seoyoon",
        type: "open_slot",
        title: "이번 주 목요일 오후 3시 빈 타임 오픈",
        body: "커트 또는 볼륨매직 1타임 가능합니다. 탈색·블랙 염색 이력이 있으시면 사전 문의 카드로 먼저 알려주세요.",
        dateLabel: "오늘 10:15",
      },
      {
        id: "notice-sy-2",
        designerId: "designer-seoyoon",
        type: "relocation",
        title: "오목교역 3번 출구 공유살롱으로 이전했어요",
        body: "기존 목동 대형 매장에서 1인 예약제 스튜디오로 옮겼습니다. 기존 단골분들 시술 이력은 그대로 이어서 관리해 드려요.",
        dateLabel: "5일 전",
      },
    ],
  },
  {
    id: "designer-dohyun",
    name: "도현",
    title: "실장 · 숱 많은 모발·레이어드",
    area: "목동역",
    salonName: "살롱 드 파리 목동점",
    careerYears: 7,
    verified: true,
    specialties: ["다모량 질감정리", "빌드펌·CS컬", "남성 리프컷"],
    bio: "숱이 많아 삼각김밥처럼 뜨는 모발을 무작정 숱가위로 치지 않고, 두상 곡선에 맞춰 가볍게 떨어지게 설계합니다.",
    naverBookingUrl: "https://booking.naver.com/",
    avatarColor: "#2C5E4F",
    followerCount: 142,
    factReport: {
      sampleCount: 31,
      reproducibilityPct: 91,
      priceTransparencyPct: 95,
      consultativeStylePct: 79,
      revisitRatePct: 83,
    },
    notices: [
      {
        id: "notice-dh-1",
        designerId: "designer-dohyun",
        type: "day_off",
        title: "다음 주 화·수 정기 휴무 안내",
        body: "15일(화)~16일(수) 휴무입니다. 주말 펌 예약 원하시는 분은 사전 문의 카드로 모질 사진/이력 먼저 주시면 빠르게 안내드릴게요.",
        dateLabel: "어제",
      },
    ],
  },
  {
    id: "designer-harin",
    name: "하린",
    title: "디자이너 · 탈색모 복구·컬러",
    area: "신목동·파리공원",
    salonName: "결 스튜디오",
    careerYears: 6,
    verified: true,
    specialties: ["극손상 약산성 복구매직", "물빠짐 예쁜 애쉬", "잔머리 페이스라인컷"],
    bio: "탈색·잦은 염색으로 녹거나 끊어진 모발은 무리한 펌 대신 복구와 커트 선으로 3개월 뒤까지 버티는 방향을 제안합니다.",
    naverBookingUrl: "https://booking.naver.com/",
    avatarColor: "#3949AB",
    followerCount: 119,
    factReport: {
      sampleCount: 27,
      reproducibilityPct: 92,
      priceTransparencyPct: 97,
      consultativeStylePct: 93,
      revisitRatePct: 81,
    },
    notices: [
      {
        id: "notice-hr-1",
        designerId: "designer-harin",
        type: "open_slot",
        title: "토요일 오전 11시 취소분 1자리",
        body: "복구 클리닉 또는 톤다운 염색 시술 가능 시간입니다. 기장 추가 없이 안내드린 예상 견적 그대로 진행합니다.",
        dateLabel: "2시간 전",
      },
    ],
  },
  {
    id: "designer-jihoo",
    name: "지후",
    title: "수석 · 직모·얇은 모발 볼륨",
    area: "목동 로데오",
    salonName: "무드 오브 목동",
    careerYears: 11,
    verified: true,
    specialties: ["가는 직모 뿌리펌", "허쉬·레이어드컷", "미디엄 기장 거지존 탈출"],
    bio: "축 가라앉는 얇은 직모가 오후까지 볼륨을 유지하도록 뿌리 방향부터 교정합니다. 집에서 롤빗 없이 말리는 법까지 알려드려요.",
    naverBookingUrl: "https://booking.naver.com/",
    avatarColor: "#7A5230",
    followerCount: 205,
    factReport: {
      sampleCount: 38,
      reproducibilityPct: 89,
      priceTransparencyPct: 94,
      consultativeStylePct: 85,
      revisitRatePct: 88,
    },
    notices: [
      {
        id: "notice-jh-1",
        designerId: "designer-jihoo",
        type: "general",
        title: "장마·환절기 거지존 20분 손질 가이드",
        body: "어깨 닿는 기장에서 뻗치기 시작할 때는 안으로 말지 말고 뒤쪽만 바깥으로 살짝 털어 말리시는 게 훨씬 자연스럽습니다.",
        dateLabel: "3일 전",
      },
    ],
  },
  {
    id: "designer-minseo",
    name: "민서",
    title: "디자이너 · 1인 맞춤 커트",
    area: "오목교역",
    salonName: "스튜디오 루아",
    careerYears: 4,
    verified: true,
    specialties: ["턱선 보브컷", "자연스러운 톤다운", "두상 맞춤 사이드뱅"],
    bio: "오목교역 인근에 합류한 지 얼마 안 된 4년차 디자이너입니다. 차분한 1:1 상담을 좋아하시는 분들께 잘 맞습니다.",
    naverBookingUrl: "https://booking.naver.com/",
    avatarColor: "#8C4A63",
    followerCount: 34,
    factReport: {
      sampleCount: 3,
      reproducibilityPct: 0,
      priceTransparencyPct: 0,
      consultativeStylePct: 0,
      revisitRatePct: 0,
    },
    notices: [
      {
        id: "notice-ms-1",
        designerId: "designer-minseo",
        type: "open_slot",
        title: "평일 저녁 7시 이후 커트 예약 가능",
        body: "직장인분들 퇴근 후 편하게 오실 수 있도록 화·목 저녁 슬롯 열어두었습니다.",
        dateLabel: "1일 전",
      },
    ],
  },
];

export const MOKDONG_WORKS: HairWork[] = [
  {
    id: "work-1",
    designerId: "designer-seoyoon",
    title: "고데기 없는 반곱슬 슬릭 태슬보브",
    category: "매직·복구",
    area: "오목교역",
    isHandDryOnly: true,
    stylingLabel: "100% 핸드드라이 (고데기 X)",
    customerHair: {
      curl: "wavy",
      thickness: "thin",
      density: "medium",
      damage: "processed",
    },
    durationMinutes: 130,
    priceRange: "13만 ~ 15만 원 (기장 추가 없음)",
    beforeConcern:
      "습한 날마다 귀 옆 잔머리가 곱슬거리며 부풀고, 매직하면 딱 달라붙을까 봐 고민이셨어요.",
    procedureSummary:
      "모근 1.5cm는 볼륨을 살리고 귀 옆·네이프 부위만 연화 강도를 낮춰 뻗침 없이 떨어지는 단발 라인으로 정리했습니다.",
    homeCareTip:
      "타올 드라이 후 에센스를 귀 아래쪽만 소량 바르고, 고개 숙여 뿌리부터 앞으로 털어 말리면 일자 라인이 그대로 잡힙니다.",
    visualPreset: "sleek-bob",
    createdDaysAgo: 1,
    savedCount: 64,
  },
  {
    id: "work-2",
    designerId: "designer-dohyun",
    title: "숱 많은 곱슬모 가벼운 레이어드 C컬",
    category: "펌",
    area: "목동역",
    isHandDryOnly: true,
    stylingLabel: "100% 핸드드라이 (고데기 X)",
    customerHair: {
      curl: "curly",
      thickness: "thick",
      density: "high",
      damage: "healthy",
    },
    durationMinutes: 160,
    priceRange: "16만 ~ 18만 원",
    beforeConcern:
      "머리숱이 많고 강한 곱슬이라 미용실만 갔다 오면 삼각김밥처럼 부풀고 손질이 안 된다고 하셨어요.",
    procedureSummary:
      "위쪽 곱슬은 차분히 정돈하는 매직세팅 구조로 잡고, 아래층 무게만 슬라이싱으로 덜어내 묵직하지 않은 C컬을 넣었습니다.",
    homeCareTip:
      "젖은 상태에서 크림 타입 컬 에센스를 주먹 쥐듯 1번만 발라주시고, 반건조 상태에서 자연건조로 마무리해도 뭉치지 않습니다.",
    visualPreset: "layered-wave",
    createdDaysAgo: 2,
    savedCount: 51,
  },
  {
    id: "work-3",
    designerId: "designer-harin",
    title: "탈색 2회 극손상모 약산성 결 복구",
    category: "매직·복구",
    area: "신목동·파리공원",
    isHandDryOnly: true,
    stylingLabel: "100% 핸드드라이 (고데기 X)",
    customerHair: {
      curl: "wavy",
      thickness: "thin",
      density: "low",
      damage: "bleached",
    },
    durationMinutes: 140,
    priceRange: "14만 ~ 16만 원",
    beforeConcern:
      "탈색 2회 후 빗질도 안 되고 끝이 지글거리며 엉켜 매직 자체가 거절됐던 모질입니다.",
    procedureSummary:
      "알칼리 환원제 대신 산성 복구 케어로 내부 단백질 결합을 채운 뒤 저온 프레스로 부스스함만 가볍게 잠재웠습니다.",
    homeCareTip:
      "일주일에 2번 미온수로 트리트먼트 5분 방치 후, 찬바람으로 80% 이상 꼼꼼히 말려주셔야 복구 유지력이 오래갑니다.",
    visualPreset: "recovery-silk",
    createdDaysAgo: 3,
    savedCount: 78,
  },
  {
    id: "work-4",
    designerId: "designer-jihoo",
    title: "가는 직모 뿌리살림 중단발 허쉬컷",
    category: "커트",
    area: "목동 로데오",
    isHandDryOnly: true,
    stylingLabel: "100% 핸드드라이 (고데기 X)",
    customerHair: {
      curl: "straight",
      thickness: "thin",
      density: "low",
      damage: "healthy",
    },
    durationMinutes: 50,
    priceRange: "4만 5천 원",
    beforeConcern:
      "머리숱이 적고 얇은 직모라 정수리가 납작해 보이고, 층을 내면 끝이 너무 날릴까 봐 걱정하셨어요.",
    procedureSummary:
      "겉단 길이는 유지하면서 페이스라인과 탑 볼륨 구간에만 짧고 가벼운 레이어를 배치해 펌 없이도 입체감을 만들었습니다.",
    homeCareTip:
      "정수리 가르마 반대 방향으로 넘겨 30초 말린 뒤 원래 가르마로 돌리면 하루 종일 볼륨이 무너지지 않습니다.",
    visualPreset: "hush-cut",
    createdDaysAgo: 2,
    savedCount: 47,
  },
  {
    id: "work-5",
    designerId: "designer-seoyoon",
    title: "반곱슬·다모량 볼륨매직 + 앞머리 교정",
    category: "매직·복구",
    area: "오목교역",
    isHandDryOnly: true,
    stylingLabel: "100% 핸드드라이 (고데기 X)",
    customerHair: {
      curl: "wavy",
      thickness: "medium",
      density: "high",
      damage: "processed",
    },
    durationMinutes: 150,
    priceRange: "15만 원 (상담 후 변동 없음)",
    beforeConcern:
      "앞머리만 유독 휘어져 아침마다 고데기를 써도 점심이면 갈라지는 고민이 있었습니다.",
    procedureSummary:
      "모발 굵기에 맞춰 열 온도를 이원화하고 앞머리 뿌리 교정까지 함께 잡아 땀·습기에도 갈라지지 않게 시술했습니다.",
    homeCareTip:
      "앞머리는 수건으로 비비지 말고 바로 드라이기 바람을 위에서 아래로 쏘면서 손가락으로 빗어주세요.",
    visualPreset: "volume-magic",
    createdDaysAgo: 4,
    savedCount: 59,
  },
  {
    id: "work-6",
    designerId: "designer-harin",
    title: "붉은기 잡은 쿨 애쉬브라운 톤다운",
    category: "염색",
    area: "신목동·파리공원",
    isHandDryOnly: true,
    stylingLabel: "100% 핸드드라이 (고데기 X)",
    customerHair: {
      curl: "straight",
      thickness: "medium",
      density: "medium",
      damage: "bleached",
    },
    durationMinutes: 90,
    priceRange: "11만 ~ 13만 원",
    beforeConcern:
      "기존 탈색·염색이 빠져 노랗고 붉게 얼룩져 보이지만, 블랙 염색처럼 텁텁해지는 건 싫어하셨습니다.",
    procedureSummary:
      "추후 재염색·펌을 막는 블랙 계열 대신 보색 믹스 레시피로 명도만 차분히 낮춰 물이 빠져도 베이지 톤으로 남게 했습니다.",
    homeCareTip:
      "염색 후 첫 일주일은 뜨거운 물보다 미온수로 샴푸하고 약산성 샴푸를 쓰시면 애쉬빛 유지 기간이 2배 가까이 늘어납니다.",
    visualPreset: "ash-gloss",
    createdDaysAgo: 5,
    savedCount: 43,
  },
  {
    id: "work-7",
    designerId: "designer-dohyun",
    title: "곱슬모 내추럴 다운 + 리프컷",
    category: "커트",
    area: "목동역",
    isHandDryOnly: true,
    stylingLabel: "100% 핸드드라이 (고데기 X)",
    customerHair: {
      curl: "wavy",
      thickness: "thick",
      density: "high",
      damage: "healthy",
    },
    durationMinutes: 45,
    priceRange: "3만 8천 원",
    beforeConcern:
      "옆머리가 너무 떠서 2주만 지나도 버섯 모양이 되고, 다운펌은 금방 풀려 답답한 느낌이 싫다고 하셨습니다.",
    procedureSummary:
      "두상 측두부 모류를 따라 길이 차이를 주는 리프컷 구조로 옆 볼륨을 커트 자체로 눌러주었습니다.",
    homeCareTip:
      "말릴 때 옆머리를 손바닥으로 지긋이 누르며 따뜻한 바람 5초, 식히는 바람 5초만 주면 왁스 없이도 정돈됩니다.",
    visualPreset: "leaf-cut",
    createdDaysAgo: 6,
    savedCount: 36,
  },
  {
    id: "work-8",
    designerId: "designer-jihoo",
    title: "거지존 탈출 S컬 빌드펌 (드라이 스타일링)",
    category: "펌",
    area: "목동 로데오",
    isHandDryOnly: false,
    stylingLabel: "드라이·아이롱 스타일링 포함",
    customerHair: {
      curl: "straight",
      thickness: "medium",
      density: "medium",
      damage: "processed",
    },
    durationMinutes: 150,
    priceRange: "15만 ~ 17만 원",
    beforeConcern:
      "쇄골 기장에서 머리가 제멋대로 뻗쳐 묶고만 다니던 상태에서 풍성한 여신 웨이브 느낌을 원하셨습니다.",
    procedureSummary:
      "실제 펌 컬은 굵은 C+S 믹스 수준으로 잡고, 촬영본은 롤브러시로 겉단 결을 한 번 더 정리한 스타일링 결과입니다.",
    homeCareTip:
      "집에서 핸드드라이만 하시면 사진보다 20% 정도 풀린 내추럴 컬로 나오며, 겉단만 뒤로 돌려 말리면 비슷한 실루엣이 됩니다.",
    visualPreset: "build-perm",
    createdDaysAgo: 3,
    savedCount: 39,
  },
  {
    id: "work-9",
    designerId: "designer-minseo",
    title: "둥근 얼굴형 보완 턱선 보브컷",
    category: "커트",
    area: "오목교역",
    isHandDryOnly: false,
    stylingLabel: "드라이·아이롱 스타일링 포함",
    customerHair: {
      curl: "wavy",
      thickness: "thin",
      density: "medium",
      damage: "healthy",
    },
    durationMinutes: 50,
    priceRange: "4만 원",
    beforeConcern:
      "단발을 자를 때마다 볼살이 부각되고 뒷머리가 무겁게 뭉쳐 보였던 점이 고민이셨습니다.",
    procedureSummary:
      "턱선보다 1cm 길게 떨어지는 라인과 사이드뱅 연결로 얼굴 여백을 줄였고, 촬영 시 끝선만 미니 아이롱으로 살짝 감았습니다.",
    homeCareTip:
      "집에서는 귀 뒤로 살짝 꽂아도 예쁘게 떨어지는 라인이라 별도 고데기 없이 가볍게 털어 말리셔도 충분합니다.",
    visualPreset: "sleek-bob",
    createdDaysAgo: 7,
    savedCount: 22,
  },
  {
    id: "work-10",
    designerId: "designer-jihoo",
    title: "숱 적은 얇은모 엘레강스 물결펌",
    category: "펌",
    area: "목동 로데오",
    isHandDryOnly: false,
    stylingLabel: "드라이·아이롱 스타일링 포함",
    customerHair: {
      curl: "straight",
      thickness: "thin",
      density: "low",
      damage: "processed",
    },
    durationMinutes: 155,
    priceRange: "16만 원",
    beforeConcern:
      "가는 모발이라 펌을 해도 2주면 풀리거나, 반대로 너무 부스스하게 타는 경험이 많으셨어요.",
    procedureSummary:
      "열 보호 전처리 후 탄력을 높이는 롯드 배열로 웨이브를 넣고, 마무리 단계에서 오일 에센스 + 디퓨저로 결을 살렸습니다.",
    homeCareTip:
      "집에서는 오일보다 가벼운 수분 컬 크림을 소량 써야 얇은 모발이 뭉치지 않고 웨이브가 오래 버팁니다.",
    visualPreset: "layered-wave",
    createdDaysAgo: 8,
    savedCount: 29,
  },
];

export const MOKDONG_LOUNGE_POSTS: LoungePost[] = [
  {
    id: "post-1",
    topic: "머리 고민",
    title: "비 오는 날만 되면 귀 옆 반곱슬이 사자머리처럼 부풀어요",
    body: "전체 매직은 정수리가 너무 딱 붙어서 싫고, 숱이 많은 편도 아닌데 습도만 올라가면 옆머리가 지글거립니다. 오목교 쪽에서 부분 볼륨매직이나 커트로 잡을 수 있을까요?",
    authorAlias: "목동 반곱슬 3년차",
    hairProfile: {
      curl: "wavy",
      thickness: "thin",
      density: "medium",
      damage: "processed",
    },
    createdLabel: "1시간 전",
    likesCount: 18,
    comments: [
      {
        id: "c-101",
        postId: "post-1",
        authorType: "designer",
        authorName: "서윤",
        designerId: "designer-seoyoon",
        body: "전체 매직을 하실 필요 없이, 귀 앞 구레나룻과 겉단 얇은 잔머리 존만 연화 강도를 낮춰 부분 볼륨매직을 하시는 게 가장 안전합니다. 얇은 모발은 정수리 뿌리 2cm를 띄워두고 들어가야 딱 달라붙지 않아요.",
        createdLabel: "42분 전",
      },
      {
        id: "c-102",
        postId: "post-1",
        authorType: "customer",
        authorName: "파리공원 산책러",
        hairProfile: {
          curl: "wavy",
          thickness: "thin",
          density: "medium",
          damage: "processed",
        },
        body: "저도 완전 같은 모질인데 전체 매직했다가 한 달 내내 정수리 붙어서 고생했어요ㅠㅠ 겉단만 가볍게 누르는 게 진짜 답이더라고요.",
        createdLabel: "25분 전",
      },
    ],
  },
  {
    id: "post-2",
    topic: "홈케어·드라이",
    title: "탈색모 말릴 때 오일 먼저 바르시나요, 크림 먼저 바르시나요?",
    body: "미용실 안 간 지 두 달째인데 요즘 끝이 너무 엉켜요. 수분 에센스랑 오일을 같이 쓰는데 순서가 헷갈립니다.",
    authorAlias: "신목동 애쉬러버",
    hairProfile: {
      curl: "wavy",
      thickness: "thin",
      density: "low",
      damage: "bleached",
    },
    createdLabel: "3시간 전",
    likesCount: 24,
    comments: [
      {
        id: "c-201",
        postId: "post-2",
        authorType: "designer",
        authorName: "하린",
        designerId: "designer-harin",
        body: "젖은 상태에서는 반드시 수분 크림(또는 리브인 트리트먼트)을 먼저 발라 속 수분을 가두고, 90% 이상 다 말린 뒤에 오일 1방울만 코팅용으로 쓰시는 걸 권해드려요. 젖은 머리에 오일부터 바르면 오히려 덜 마르고 열 손상이 커질 수 있어요.",
        createdLabel: "2시간 전",
      },
    ],
  },
  {
    id: "post-3",
    topic: "스타일 질문",
    title: "숱 많은 두꺼운 곱슬인데 히피펌 도전하면 후회할까요?",
    body: "인스타에서 본 히피펌이 너무 예뻐서 저장해뒀는데, 다들 고데기 스타일링이라고 해서요. 제 모질에서 100% 핸드드라이로 가능할지 솔직한 의견 부탁드려요!",
    authorAlias: "목동역 숱부자",
    hairProfile: {
      curl: "curly",
      thickness: "thick",
      density: "high",
      damage: "healthy",
    },
    createdLabel: "5시간 전",
    likesCount: 31,
    comments: [
      {
        id: "c-301",
        postId: "post-3",
        authorType: "designer",
        authorName: "도현",
        designerId: "designer-dohyun",
        body: "다모량+두꺼운 곱슬에서는 뿌리부터 강한 히피펌을 넣으면 부피가 예상보다 2배 이상 커져 관리가 정말 어려워집니다. 히피 느낌을 원하시면 층을 넉넉히 낸 뒤 '젤리펌·물결 굵기'로 타협하거나, 상단 5cm는 매직으로 누르고 아래만 컬을 넣는 믹스 설계가 현실적입니다.",
        createdLabel: "4시간 전",
      },
      {
        id: "c-302",
        postId: "post-3",
        authorType: "customer",
        authorName: "로데오 단발",
        hairProfile: {
          curl: "curly",
          thickness: "thick",
          density: "high",
          damage: "processed",
        },
        body: "작년에 저 모질로 히피펌했다가 3주 만에 묶고만 다녔습니다... ㅠㅠ 꼭 위쪽은 매직 섞어서 하시길!",
        createdLabel: "3시간 전",
      },
    ],
  },
  {
    id: "post-4",
    topic: "변신·후기",
    title: "미용실 가기 전 100% 핸드드라이 작업물만 보고 갔더니 실패가 없네요",
    body: "예전엔 인스타 감성 사진 보고 갔다가 집에서 감고 나서 현타 온 적이 많았는데, 이번엔 내 모질이랑 같은 반곱슬·가는모 핸드드라이 사진만 골라 보고 갔어요. 아침 손질 시간이 15분에서 5분으로 줄었습니다.",
    authorAlias: "오목교 아침형인간",
    hairProfile: {
      curl: "wavy",
      thickness: "thin",
      density: "medium",
      damage: "processed",
    },
    createdLabel: "어제",
    likesCount: 42,
    comments: [
      {
        id: "c-401",
        postId: "post-4",
        authorType: "customer",
        authorName: "목동 직모탈출",
        hairProfile: {
          curl: "straight",
          thickness: "thin",
          density: "low",
          damage: "healthy",
        },
        body: "진짜 고데기 안 한 사진인지 구분되는 게 제일 큰 것 같아요! 저도 이번 주말 커트 예약 전에 여기 작업물 비교해 보고 있어요.",
        createdLabel: "20시간 전",
      },
    ],
  },
  {
    id: "post-5",
    topic: "머리 고민",
    title: "어깨 닿는 거지존 45일차... 자를까요, 버틸까요?",
    body: "기르려고 마음먹은 지 두 달 다 돼가는데 매일 오른쪽만 바깥으로 뻗쳐서 스트레스예요. 다듬기만 해도 괜찮아지나요?",
    authorAlias: "거지존 생존기",
    hairProfile: {
      curl: "straight",
      thickness: "medium",
      density: "medium",
      damage: "processed",
    },
    createdLabel: "어제",
    likesCount: 15,
    comments: [
      {
        id: "c-501",
        postId: "post-5",
        authorType: "designer",
        authorName: "지후",
        designerId: "designer-jihoo",
        body: "어깨선에서 오른쪽만 뻗치는 건 모류 방향 때문이라 정상입니다! 기장 자르지 마시고 겉단 무게만 살짝 정리해 주면 C컬이 자연스럽게 꺾여서 한 달은 훨씬 편하게 넘기실 수 있어요.",
        createdLabel: "18시간 전",
      },
    ],
  },
  {
    id: "post-6",
    topic: "홈케어·드라이",
    title: "얇은 직모 뿌리 볼륨, 32mm 롤빗 없이 손으로만 살리는 루틴 공유",
    body: "롤빗 쓰면 자꾸 엉키고 뜯겨서 포기했는데, 드라이할 때 가르마 반대쪽으로 70% 말리고 3초 식힌 다음 넘기니까 오후 4시까지도 덜 죽더라고요.",
    authorAlias: "목동역 뿌리수호",
    hairProfile: {
      curl: "straight",
      thickness: "thin",
      density: "low",
      damage: "healthy",
    },
    createdLabel: "2일 전",
    likesCount: 29,
    comments: [
      {
        id: "c-601",
        postId: "post-6",
        authorType: "customer",
        authorName: "신목동 직장인",
        hairProfile: {
          curl: "straight",
          thickness: "thin",
          density: "low",
          damage: "processed",
        },
        body: "식히는 3초가 핵심인 듯! 오늘 아침에 따라 해보니 진짜 훨씬 덜 가라앉아요.",
        createdLabel: "1일 전",
      },
    ],
  },
  {
    id: "post-7",
    topic: "스타일 질문",
    title: "블랙 염색 8개월 전에 했는데 지금 톤업이나 펌 가능한가요?",
    body: "작년 겨울에 집에서 다크브라운 셀프 염색을 한 번 했는데, 미용실 가면 무조건 안 된다고 할까 봐 미리 여쭤봐요.",
    authorAlias: "로데오 셀프염색후회",
    hairProfile: {
      curl: "wavy",
      thickness: "medium",
      density: "high",
      damage: "processed",
    },
    createdLabel: "3일 전",
    likesCount: 19,
    comments: [
      {
        id: "c-701",
        postId: "post-7",
        authorType: "designer",
        authorName: "하린",
        designerId: "designer-harin",
        body: "셀프 다크브라운은 모발 끝쪽에 잔여 색소가 강하게 남아 있는 경우가 많아 탈색·톤업 시 얼룩이 생길 확률이 높습니다. 대신 신생모(새로 자란 8~10cm)와 끝단 경계를 테스트한 뒤 펌 약제를 나눠 바르는 건 가능하니, 예약 전 사전 문의에 시술 시기를 꼭 적어주세요!",
        createdLabel: "2일 전",
      },
    ],
  },
];

export function getDesignerById(id: string): Designer | undefined {
  return MOKDONG_DESIGNERS.find((designer) => designer.id === id);
}

export function getWorkById(id: string): HairWork | undefined {
  return MOKDONG_WORKS.find((work) => work.id === id);
}

export function getWorksByDesignerId(designerId: string): HairWork[] {
  return MOKDONG_WORKS.filter((work) => work.designerId === designerId);
}

export function getAllNotices(): Array<DesignerNotice & { designer: Designer }> {
  const result: Array<DesignerNotice & { designer: Designer }> = [];

  for (const designer of MOKDONG_DESIGNERS) {
    for (const notice of designer.notices) {
      result.push({ ...notice, designer });
    }
  }

  return result;
}
