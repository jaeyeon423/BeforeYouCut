import type {
  CustomerPersona,
  Designer,
  DesignerNotice,
  DesignerVisitSummary,
  DirectMessage,
  HairWork,
  LoungePost,
} from "@/types/hair";

export const CURRENT_CUSTOMER_ID = "cust-yuna";

export const MOKDONG_CUSTOMERS: CustomerPersona[] = [
  {
    id: "cust-yuna",
    name: "유나",
    tag: "오목교 출근러",
    area: "오목교역",
    hairProfile: {
      curl: "wavy",
      thickness: "thin",
      density: "medium",
      damage: "processed",
    },
    avatarBg: "#C85A32",
    oneLiner: "비 오는 날 출근길 고데기 없이 5분 만에 단발 말리는 게 목표",
  },
  {
    id: "cust-minho",
    name: "민호",
    tag: "목동역 곱슬생존자",
    area: "목동역",
    hairProfile: {
      curl: "curly",
      thickness: "thick",
      density: "high",
      damage: "healthy",
    },
    avatarBg: "#2C5E4F",
    oneLiner: "자르고 2주면 버섯 되던 옆머리를 드디어 탈출한 3년차 직딩",
  },
  {
    id: "cust-jimin",
    name: "지민",
    tag: "거지존 45일차",
    area: "신목동·파리공원",
    hairProfile: {
      curl: "straight",
      thickness: "medium",
      density: "medium",
      damage: "processed",
    },
    avatarBg: "#A86416",
    oneLiner: "쇄골 닿을 때마다 오른쪽만 바깥으로 뻗쳐서 맨날 단발병 도짐",
  },
  {
    id: "cust-soyul",
    name: "소율",
    tag: "파리공원 탈색유목민",
    area: "신목동·파리공원",
    hairProfile: {
      curl: "wavy",
      thickness: "thin",
      density: "low",
      damage: "bleached",
    },
    avatarBg: "#3949AB",
    oneLiner: "탈색 2회 후 빗질 공포증 극복하고 집 손질 루틴 정착 중",
  },
  {
    id: "cust-taeo",
    name: "태오",
    tag: "오후2시 정수리실종",
    area: "목동 로데오",
    hairProfile: {
      curl: "straight",
      thickness: "thin",
      density: "low",
      damage: "healthy",
    },
    avatarBg: "#7A5230",
    oneLiner: "롤빗 없이 드라이기 찬바람 3초로 뿌리 볼륨 지키는 실험가",
  },
];

export const MOKDONG_DESIGNERS: Designer[] = [
  {
    id: "designer-seoyoon",
    name: "서윤",
    title: "원장 · 반곱슬 핸드드라이 단발",
    area: "오목교역",
    salonName: "아틀리에 목동 (1인 공유살롱)",
    careerYears: 9,
    verified: true,
    avatarUrl: "/illustrations/designer-seoyoon.jpg",
    avatarColor: "#C85A32",
    specialties: ["고데기X 태슬보브", "귀옆 잔머리 볼륨매직", "거지존 탈출"],
    customerPitch:
      "비만 오면 귀 옆이 부풀고, 매직하면 정수리가 딱 달라붙어 실패했던 분께 딱 맞아요.",
    recommendFor: [
      "아침에 고데기 없이 5분 털어 말리고 싶은 반곱슬",
      "단발 자르고 싶은데 삼각김밥 될까 망설이는 분",
    ],
    bio: "집에서 털어 말렸을 때의 실루엣을 기준으로 자릅니다. 시술 전 예상 유지 기간과 기장 추가 없는 견적을 먼저 알려드려요.",
    naverBookingUrl: "https://booking.naver.com/",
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
        title: "목요일 오후 3시 빈 타임 1자리",
        body: "커트 또는 볼륨매직 가능합니다. 탈색·셀프염색 이력이 있으면 사전 문의 카드로 먼저 알려주세요.",
        dateLabel: "오늘 10:15",
      },
      {
        id: "notice-sy-2",
        designerId: "designer-seoyoon",
        type: "relocation",
        title: "오목교역 3번 출구 1인 살롱으로 옮겼어요",
        body: "조용한 1:1 공간에서 차분히 모질 상담해 드립니다. 기존 단골분들 시술 기록 그대로 이어서 봐드려요.",
        dateLabel: "5일 전",
      },
    ],
  },
  {
    id: "designer-dohyun",
    name: "도현",
    title: "실장 · 숱많은 곱슬 질감정리",
    area: "목동역",
    salonName: "살롱 드 파리 목동점",
    careerYears: 7,
    verified: true,
    avatarUrl: "/illustrations/designer-dohyun.jpg",
    avatarColor: "#2C5E4F",
    specialties: ["다모량 레이어드", "남성 리프컷", "무게감 덜어내기"],
    customerPitch:
      "숱가위로 무작정 치다가 지저분해졌던 두꺼운 곱슬·다모량 고민을 두상 맞춤 커트로 풀어드립니다.",
    recommendFor: [
      "자르고 2주면 옆머리가 버섯처럼 뜨는 분",
      "긴 머리 숱이 너무 많아 드라이만 20분 걸리는 분",
    ],
    bio: "두상 곡선과 모류 방향을 먼저 읽고 최소한의 질감 정리로 가볍고 오래가는 실루엣을 만듭니다.",
    naverBookingUrl: "https://booking.naver.com/",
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
        body: "15일(화)~16일(수) 휴무입니다. 주말 펌 예약 전 사전 문의 카드 남겨주시면 순차 안내드릴게요.",
        dateLabel: "어제",
      },
    ],
  },
  {
    id: "designer-harin",
    name: "하린",
    title: "디자이너 · 탈색모 복구 & 가는모 볼륨",
    area: "신목동·파리공원",
    salonName: "결 스튜디오",
    careerYears: 6,
    verified: true,
    avatarUrl: "/illustrations/designer-harin.jpg",
    avatarColor: "#3949AB",
    specialties: ["약산성 결 복구", "가는모 허쉬·볼륨", "물빠짐 예쁜 톤다운"],
    customerPitch:
      "탈색·염색으로 매직을 거절당했거나, 얇고 힘없는 머리가 축 처지는 분들께 현실적인 대안을 드려요.",
    recommendFor: [
      "탈색 후 엉킴·부스스함 때문에 묶고만 다니는 분",
      "펌 없이 커트 선만으로 뿌리 볼륨을 살리고 싶은 가는모",
    ],
    bio: "지금 당장 예쁜 사진보다 3개월 뒤 머릿결이 버틸 수 있는 안전한 레시피를 최우선으로 둡니다.",
    naverBookingUrl: "https://booking.naver.com/",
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
        body: "복구 케어 또는 커트·톤다운 가능 시간입니다. 안내드린 예상 금액에서 변동 없이 진행합니다.",
        dateLabel: "2시간 전",
      },
    ],
  },
];

export const MOKDONG_WORKS: HairWork[] = [
  {
    id: "work-1",
    designerId: "designer-seoyoon",
    title: "비 오는 날도 차분한 반곱슬 슬릭 태슬보브",
    category: "매직·복구",
    area: "오목교역",
    isHandDryOnly: true,
    stylingLabel: "100% 핸드드라이",
    customerHair: {
      curl: "wavy",
      thickness: "thin",
      density: "medium",
      damage: "processed",
    },
    durationMinutes: 130,
    priceRange: "13만 ~ 15만 원",
    recommendedConcern: "귀 옆 잔머리가 습할 때마다 붕 뜨는 반곱슬 단발",
    beforeConcern:
      "습한 날마다 귀 옆이 곱슬거리며 부풀고, 전체 매직을 하면 정수리가 딱 달라붙을까 봐 걱정하셨어요.",
    procedureSummary:
      "모근 1.5cm는 볼륨을 남기고 귀 옆·네이프 부위만 연화 강도를 낮춰 자연스럽게 안으로 떨어지는 단발선으로 정리했습니다.",
    homeCareTip:
      "타올 드라이 후 에센스를 귀 아래쪽만 소량 바르고, 고개 숙여 앞으로 털어 말리면 일자 라인이 그대로 살아납니다.",
    visualPreset: "sleek-bob",
    imageUrl: "/illustrations/work-sleek-bob.jpg",
    relatedStoryId: "post-2",
    customerId: "cust-yuna",
    createdDaysAgo: 1,
    savedCount: 64,
  },
  {
    id: "work-2",
    designerId: "designer-seoyoon",
    title: "어깨 거지존 탈출 S컬 빌드펌",
    category: "펌",
    area: "오목교역",
    isHandDryOnly: false,
    stylingLabel: "드라이 스타일링 포함",
    customerHair: {
      curl: "straight",
      thickness: "medium",
      density: "medium",
      damage: "processed",
    },
    durationMinutes: 150,
    priceRange: "15만 ~ 17만 원",
    recommendedConcern: "쇄골 기장에서 사방으로 뻗치는 거지존을 기르고 싶을 때",
    beforeConcern:
      "기르는 중인데 오른쪽만 자꾸 바깥으로 뻗쳐서 매일 묶고 다니던 상태였습니다.",
    procedureSummary:
      "실제 펌 컬은 굵은 C+S 믹스로 잡고, 촬영본은 롤브러시로 겉단 결을 한 번 더 정리한 스타일링 결과입니다.",
    homeCareTip:
      "집에서 핸드드라이만 하시면 사진보다 20% 풀린 내추럴 컬로 나오며, 겉단만 뒤로 돌려 말리면 자연스럽습니다.",
    visualPreset: "build-perm",
    imageUrl: "/illustrations/work-build-perm.jpg",
    createdDaysAgo: 2,
    savedCount: 48,
  },
  {
    id: "work-3",
    designerId: "designer-dohyun",
    title: "옆머리 버섯 탈출 내추럴 리프컷",
    category: "커트",
    area: "목동역",
    isHandDryOnly: true,
    stylingLabel: "100% 핸드드라이",
    customerHair: {
      curl: "curly",
      thickness: "thick",
      density: "high",
      damage: "healthy",
    },
    durationMinutes: 45,
    priceRange: "3만 8천 원",
    recommendedConcern: "머리숱 많고 강한 곱슬 때문에 2주면 옆머리가 뜰 때",
    beforeConcern:
      "다운펌은 금방 풀리고, 숱가위를 많이 치면 머리가 더 지저분하게 뻗어 고민이셨습니다.",
    procedureSummary:
      "두상 측두부 모류를 따라 길이 단차를 주는 리프컷 설계로 약제 없이 커트만으로 옆 볼륨을 눌러주었습니다.",
    homeCareTip:
      "말릴 때 옆머리를 손바닥으로 지긋이 누르며 따뜻한 바람 5초, 찬바람 5초만 주면 왁스 없이도 정돈됩니다.",
    visualPreset: "leaf-cut",
    imageUrl: "/illustrations/work-leaf-cut.jpg",
    relatedStoryId: "post-3",
    customerId: "cust-minho",
    createdDaysAgo: 1,
    savedCount: 53,
  },
  {
    id: "work-4",
    designerId: "designer-dohyun",
    title: "숱 많은 곱슬모 가벼운 레이어드 C컬",
    category: "펌",
    area: "목동역",
    isHandDryOnly: true,
    stylingLabel: "100% 핸드드라이",
    customerHair: {
      curl: "curly",
      thickness: "thick",
      density: "high",
      damage: "healthy",
    },
    durationMinutes: 160,
    priceRange: "16만 ~ 18만 원",
    recommendedConcern: "삼각김밥처럼 부풀어 오르는 긴 머리 무게감을 줄이고 싶을 때",
    beforeConcern:
      "머리숱이 많고 강한 곱슬이라 미용실만 갔다 오면 부피가 감당 안 되고 말리는 데 20분씩 걸렸어요.",
    procedureSummary:
      "상단 곱슬은 차분히 정돈하고 아래층 무게만 슬라이싱으로 덜어내 가볍게 안기는 C컬을 넣었습니다.",
    homeCareTip:
      "젖은 상태에서 컬 크림을 주먹 쥐듯 1번만 발라주시면 반건조 자연건조로도 뭉치지 않습니다.",
    visualPreset: "layered-wave",
    imageUrl: "/illustrations/work-layered-ccurl.jpg",
    createdDaysAgo: 3,
    savedCount: 51,
  },
  {
    id: "work-5",
    designerId: "designer-harin",
    title: "탈색 2회 극손상모 약산성 결 복구",
    category: "매직·복구",
    area: "신목동·파리공원",
    isHandDryOnly: true,
    stylingLabel: "100% 핸드드라이",
    customerHair: {
      curl: "wavy",
      thickness: "thin",
      density: "low",
      damage: "bleached",
    },
    durationMinutes: 140,
    priceRange: "14만 ~ 16만 원",
    recommendedConcern: "탈색·염색으로 녹고 엉켜 매직을 거절당했던 손상모",
    beforeConcern:
      "탈색 2회 후 빗질도 안 되고 끝이 지글거리며 엉켜 매직 자체가 거절됐던 모질입니다.",
    procedureSummary:
      "알칼리 약제 대신 약산성 단백질 결합 케어로 속을 채운 뒤 저온 프레스로 부스스함만 잠재웠습니다.",
    homeCareTip:
      "젖은 머리엔 리브인 크림 먼저, 90% 말린 뒤 오일 1방울만 발라야 떡지지 않고 윤기가 살아납니다.",
    visualPreset: "recovery-silk",
    imageUrl: "/illustrations/work-recovery-silk.jpg",
    relatedStoryId: "post-4",
    customerId: "cust-soyul",
    createdDaysAgo: 2,
    savedCount: 78,
  },
  {
    id: "work-6",
    designerId: "designer-harin",
    title: "가는 직모 뿌리살림 에어리 허쉬컷",
    category: "커트",
    area: "신목동·파리공원",
    isHandDryOnly: true,
    stylingLabel: "100% 핸드드라이",
    customerHair: {
      curl: "straight",
      thickness: "thin",
      density: "low",
      damage: "healthy",
    },
    durationMinutes: 50,
    priceRange: "4만 5천 원",
    recommendedConcern: "오후 2시만 되면 정수리가 납작하게 꺼지는 얇은 모발",
    beforeConcern:
      "머리숱이 적고 얇은 직모라 정수리가 납작해 보이고, 층을 내면 끝이 너무 날릴까 봐 걱정하셨어요.",
    procedureSummary:
      "아랫단 두께감은 남기고 얼굴선과 탑 볼륨 구간에만 가벼운 레이어를 배치해 펌 없이도 입체감을 살렸습니다.",
    homeCareTip:
      "가르마 반대쪽으로 넘겨 70% 말린 뒤 찬바람 3초 식히고 돌려주면 오후까지 뿌리가 살아있습니다.",
    visualPreset: "hush-cut",
    imageUrl: "/illustrations/work-airy-hush.jpg",
    relatedStoryId: "post-5",
    customerId: "cust-taeo",
    createdDaysAgo: 4,
    savedCount: 47,
  },
];

export const MOKDONG_LOUNGE_POSTS: LoungePost[] = [
  {
    id: "post-1",
    customerId: "cust-jimin",
    mood: "고민·투표",
    topic: "머리 고민",
    title: "거지존 45일차… 오른쪽만 바깥으로 뻗치는데 자를까요 참을까요?",
    body: "쇄골에 닿자마자 오른쪽만 미친 듯이 바깥으로 뻗쳐요. 사진처럼 단발병이 매일 밤 도지는데, 한 달만 더 버티면 길어질까요 아니면 그냥 싹둑 자르는 게 정신건강에 좋을까요? 저랑 비슷한 직모·중간모 분들 골라주세요!",
    illustrationUrl: "/illustrations/story-jimin-dilemma.jpg",
    authorAlias: "지민 · 거지존 45일차",
    hairProfile: {
      curl: "straight",
      thickness: "medium",
      density: "medium",
      damage: "processed",
    },
    createdLabel: "28분 전",
    empathyCount: 41,
    styleLikeCount: 19,
    linkedWorkId: "work-2",
    poll: {
      question: "거지존 45일차 지민, 이번 주말 미용실 가면?",
      optionA: "✂️ 고민 말고 턱선 단발로 싹둑!",
      optionB: "🧘‍♀️ 한 달만 참고 어깨 넘길 때까지 존버",
      votesA: 34,
      votesB: 19,
      hairInsight: "직모·반곱슬 이웃 64%가 '턱선 단발로 싹둑!'을 선택했어요",
    },
    comments: [
      {
        id: "c-101",
        postId: "post-1",
        authorType: "customer",
        customerId: "cust-yuna",
        authorName: "유나",
        hairProfile: {
          curl: "wavy",
          thickness: "thin",
          density: "medium",
          damage: "processed",
        },
        body: "저도 저 단계에서 3일 고민하다 결국 단발로 잘랐는데 아침에 너무 편해져서 후회 1도 없어요 ㅋㅋ",
        createdLabel: "19분 전",
      },
      {
        id: "c-102",
        postId: "post-1",
        authorType: "designer",
        designerId: "designer-seoyoon",
        authorName: "서윤",
        body: "오른쪽만 뻗치는 건 모류 방향 때문이라 정상이에요! 기르고 싶으시면 기장은 그대로 두고 오른쪽 겉단 무게만 1cm 정리해도 한 달은 훨씬 덜 뻗칩니다.",
        createdLabel: "11분 전",
      },
    ],
  },
  {
    id: "post-2",
    customerId: "cust-yuna",
    mood: "변신 성공기",
    topic: "변신·후기",
    title: "비 오는 날 출근길에도 고데기 안 꺼낸 지 3주차 후기 ☔️",
    body: "예전엔 인스타 사진 보고 따라 갔다가 집에서 머리 감고 현타 온 적이 한두 번이 아니었는데, 이번엔 비포유컷에서 저랑 같은 반곱슬·가는모 핸드드라이 사진만 보고 갔어요. 아침에 드라이기로 대충 털어 말리고 그냥 나오는데 5분이면 끝납니다!",
    illustrationUrl: "/illustrations/story-yuna-bob.jpg",
    authorAlias: "유나 · 오목교 출근러",
    hairProfile: {
      curl: "wavy",
      thickness: "thin",
      density: "medium",
      damage: "processed",
    },
    createdLabel: "2시간 전",
    empathyCount: 52,
    styleLikeCount: 64,
    linkedWorkId: "work-1",
    comments: [
      {
        id: "c-201",
        postId: "post-2",
        authorType: "customer",
        customerId: "cust-jimin",
        authorName: "지민",
        hairProfile: {
          curl: "straight",
          thickness: "medium",
          density: "medium",
          damage: "processed",
        },
        body: "안 그래도 단발병 왔는데 유나님 후기 보니까 진짜 바로 자르고 싶어지네요... 비 오는 날 저렇게 떨어지면 대성공이죠!",
        createdLabel: "1시간 전",
      },
      {
        id: "c-202",
        postId: "post-2",
        authorType: "customer",
        customerId: "cust-soyul",
        authorName: "소율",
        hairProfile: {
          curl: "wavy",
          thickness: "thin",
          density: "low",
          damage: "bleached",
        },
        body: "고데기 안 꺼낸 지 3주차라니 너무 부럽다ㅠㅠ 정수리 안 붙은 게 진짜 신의 한 수인 듯",
        createdLabel: "48분 전",
      },
    ],
  },
  {
    id: "post-3",
    customerId: "cust-minho",
    mood: "변신 성공기",
    topic: "변신·후기",
    title: "머리숱+곱슬 때문에 매번 버섯 되던 사람, 커트만으로 탈출한 썰",
    body: "예전엔 미용실 다녀오고 2주만 지나면 옆머리가 버섯처럼 부풀어서 모자만 쓰고 다녔거든요. 숱가위로 막 치지 말고 모류대로 리프컷 하자는 말에 반신반의했는데, 드라이할 때 손바닥으로 5초씩만 눌러주니 왁스도 안 발라요.",
    illustrationUrl: "/illustrations/story-minho-leafcut.jpg",
    authorAlias: "민호 · 목동역 곱슬생존자",
    hairProfile: {
      curl: "curly",
      thickness: "thick",
      density: "high",
      damage: "healthy",
    },
    createdLabel: "5시간 전",
    empathyCount: 68,
    styleLikeCount: 47,
    linkedWorkId: "work-3",
    comments: [
      {
        id: "c-301",
        postId: "post-3",
        authorType: "customer",
        customerId: "cust-taeo",
        authorName: "태오",
        hairProfile: {
          curl: "straight",
          thickness: "thin",
          density: "low",
          damage: "healthy",
        },
        body: "사진 보니까 옆라인 진짜 깔끔하게 눌렸네요ㅋㅋㅋㅋ 숱 많고 곱슬이면 커트 선이 진짜 중요하구나",
        createdLabel: "4시간 전",
      },
      {
        id: "c-302",
        postId: "post-3",
        authorType: "designer",
        designerId: "designer-dohyun",
        authorName: "도현",
        body: "다모량 곱슬모는 숱가위로 중간을 파내면 자라면서 짧은 머리가 긴 머리를 밀어올려 더 버섯처럼 뜹니다. 손바닥 누르기+찬바람 5초 루틴 꼭 이어가세요!",
        createdLabel: "3시간 전",
      },
    ],
  },
  {
    id: "post-4",
    customerId: "cust-soyul",
    mood: "집손질 꿀팁",
    topic: "홈케어·드라이",
    title: "탈색모, 젖은 머리에 오일부터 바르다가 떡졌던 사람 저요 🙋‍♀️",
    body: "미용실 안 간 지 두 달째라 집에서 열심히 관리한다고 젖은 머리에 오일 2펌프 발랐더니 머리는 안 마르고 끝만 뭉치더라고요. 순서 바꿔서 젖었을 땐 수분 리브인 크림, 90% 다 말린 다음 오일 1방울 코팅하니까 빗질이 쑥쑥 내려갑니다.",
    illustrationUrl: "/illustrations/story-soyul-recovery.jpg",
    authorAlias: "소율 · 파리공원 탈색유목민",
    hairProfile: {
      curl: "wavy",
      thickness: "thin",
      density: "low",
      damage: "bleached",
    },
    createdLabel: "어제",
    empathyCount: 44,
    styleLikeCount: 39,
    linkedWorkId: "work-5",
    comments: [
      {
        id: "c-401",
        postId: "post-4",
        authorType: "designer",
        designerId: "designer-harin",
        authorName: "하린",
        body: "정석 루틴입니다! 특히 얇은 탈색모는 오일이 먼저 들어가면 수분 증발·열 전달이 고르지 않아져 꼭 크림 → 건조 → 오일 1방울 순서가 안전해요.",
        createdLabel: "21시간 전",
      },
    ],
  },
  {
    id: "post-5",
    customerId: "cust-taeo",
    mood: "집손질 꿀팁",
    topic: "홈케어·드라이",
    title: "얇은 직모, 롤빗 없이 손가락+찬바람 3초로 오후까지 정수리 살리기",
    body: "롤빗 쓰면 자꾸 엉키고 뜯겨서 포기했는데, 아침에 가르마 반대 방향으로 넘겨서 70% 말리고 찬바람 3초 딱 식힌 다음 넘기니까 오후 2시 회의 때도 정수리가 안 꺼지네요. 가는모 분들 내일 아침 딱 한 번만 해보세요!",
    illustrationUrl: "/illustrations/story-taeo-rootvolume.jpg",
    authorAlias: "태오 · 오후2시 정수리실종",
    hairProfile: {
      curl: "straight",
      thickness: "thin",
      density: "low",
      damage: "healthy",
    },
    createdLabel: "2일 전",
    empathyCount: 37,
    styleLikeCount: 28,
    linkedWorkId: "work-6",
    comments: [
      {
        id: "c-501",
        postId: "post-5",
        authorType: "customer",
        customerId: "cust-minho",
        authorName: "민호",
        hairProfile: {
          curl: "curly",
          thickness: "thick",
          density: "high",
          damage: "healthy",
        },
        body: "찬바람으로 식히는 게 포인트군요? 저는 옆머리 누를 때 찬바람 쓰는데 모질마다 정반대로 써먹는 게 신기하네요 ㅋㅋ",
        createdLabel: "1일 전",
      },
    ],
  },
];

export function getCustomerById(id: string): CustomerPersona | undefined {
  return MOKDONG_CUSTOMERS.find((customer) => customer.id === id);
}

export function getCurrentCustomer(): CustomerPersona {
  return (
    MOKDONG_CUSTOMERS.find((customer) => customer.id === CURRENT_CUSTOMER_ID) ??
    MOKDONG_CUSTOMERS[0]
  );
}

export const MOKDONG_VISIT_SUMMARIES: Record<string, DesignerVisitSummary> = {
  "designer-seoyoon": {
    designerId: "designer-seoyoon",
    visitCount: 3,
    lastVisitLabel: "3주 전 방문",
    lastProcedureTitle: "비 오는 날도 차분한 반곱슬 슬릭 태슬보브",
    hairNote:
      "모근 1.5cm 볼륨매직 + 귀 옆 약산성 정돈 (고데기 없이 앞으로 털어 말리기)",
  },
};

export const INITIAL_DIRECT_MESSAGES: Record<string, DirectMessage[]> = {
  "designer-seoyoon": [
    {
      id: "dm-sy-note",
      designerId: "designer-seoyoon",
      sender: "system",
      kind: "visit_note",
      body: "3주 전 시술 · 반곱슬 슬릭 태슬보브 — 모근 1.5cm 볼륨매직 + 귀 옆 약산성 정돈. 아침에 고개 숙여 앞으로 털어 말리기.",
      createdLabel: "지난 방문 기록",
    },
    {
      id: "dm-sy-1",
      designerId: "designer-seoyoon",
      sender: "designer",
      kind: "text",
      body: "유나님, 지난번 태슬보브 3주차쯤 되셨는데 비 오는 날 귀 옆 뜨는 건 괜찮으세요? 손질하다 헷갈리는 부분 있으면 편하게 톡 남겨주세요.",
      createdLabel: "어제 오후 7:10",
    },
    {
      id: "dm-sy-2",
      designerId: "designer-seoyoon",
      sender: "customer",
      kind: "text",
      body: "네 원장님! 비 오는 날에도 고데기 안 꺼내고 출근 중이에요 ㅎㅎ 다음 주쯤 앞머리랑 잔머리 다듬으러 가려고요!",
      createdLabel: "어제 오후 8:05",
    },
    {
      id: "dm-sy-3",
      designerId: "designer-seoyoon",
      sender: "designer",
      kind: "text",
      body: "다행이에요! 목요일 오후 3시에 빈 타임 1자리 비어 있는데 시간 맞으시면 여기로 먼저 말씀 주세요 :)",
      createdLabel: "오늘 오전 10:20",
    },
  ],
};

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
