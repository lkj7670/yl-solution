/* ============================================================
   YL솔루션 작업장 — 진행 현황 자료
   ------------------------------------------------------------
   이 파일만 고치면 작업장 화면의 카드 내용이 바뀝니다.
   (studio.html 은 이 파일을 읽어서 화면을 그립니다.)

   tone 표시 색
     live = 라이브(초록) · ops = 운영 중(파랑)
     soon = 준비 중(주황) · warn = 개선 중(빨강) · hold = 보류(회색)

   앱 하나에 들어가는 값
     name    앱 이름            file   파일명(작업실 기준)
     icon    아이콘(이모지)      badge  현재 상태 배지 글자
     tone    배지 색             version 버전 표시
     done    완료된 일 [ ]       todo   남은 일 [ ]
     links   바로가기 [{label, url, primary?}]
     note    카드 아래 한 줄 안내
   ============================================================ */
window.STUDIO_DATA = {
  updatedAt: "2026-11-29T21:10:00+09:00",
  version: "1.3",

  home: {
    title: "YL솔루션 공식 홈페이지",
    url: "https://lkj7670.github.io/yl-solution/",
    desc: "현장을 아는 인력 도급·아웃소싱 파트너. 인력을 맡기면 자체 개발한 사내앱·급여앱을 무료로 지원합니다.",
    chips: ["주식회사 와이엘솔루션", "등록번호 743-86-03239", "사내앱·급여앱 무료 지원"]
  },

  shortcuts: [
    { id: "company",   icon: "🏢", name: "사내앱",            badge: "재공개 준비", tone: "soon", url: "https://lkj7670.github.io/Dealer-studio/company.html" },
    { id: "daily-pay", icon: "🧮", name: "일급계산기", badge: "출시 준비", tone: "soon", url: "https://lkj7670.github.io/Dealer-studio/daily-pay.html" },
    { id: "admin",     icon: "📒", name: "입금대장", badge: "출시 준비", tone: "soon", url: "https://lkj7670.github.io/Dealer-studio/daily-pay-admin.html" },
    { id: "haru",      icon: "👵", name: "쉬운비서 하루", badge: "라이브", tone: "live", url: "https://lkj7670.github.io/Dealer-studio/haru/" },
    { id: "tarot",     icon: "🔮", name: "신비의 타로", badge: "라이브", tone: "live", url: "https://lkj7670.github.io/Dealer-studio/tarot.html" },
    { id: "dutch",     icon: "🍻", name: "자동 더치페이", badge: "운영 중", tone: "ops", url: "https://lkj7670.github.io/Dealer-studio/dutch-pay.html" },
    { id: "sheet",     icon: "📊", name: "딜러리 쉬운표", badge: "개선 중", tone: "warn", url: "https://lkj7670.github.io/Dealer-studio/easy-sheet.html" }
  ],

  apps: [
    {
      id: "company",
      icon: "🏢",
      name: "사내앱",
      file: "company.html",
      badge: "재공개 준비",
      tone: "soon",
      version: "2026-11-28f",
      done: [
        "1~3단계 기능 완성",
        "가게 전용 모드",
        "보안표식(워터마크·발급 코드) 완료"
      ],
      todo: [
        "홈페이지에서 보안 정리 후 재공개"
      ],
      links: [
        { label: "사내앱 열기", url: "https://lkj7670.github.io/Dealer-studio/company.html", primary: true }
      ],
      note: "지금은 링크로 바로 열립니다. 홈페이지에는 정리 후 다시 올립니다."
    },
    {
      id: "daily-pay",
      icon: "🧮",
      name: "급여앱",
      file: "daily-pay.html · daily-pay-admin.html",
      badge: "출시 준비",
      tone: "soon",
      version: "직원용 2026-11-28h",
      done: [
        "직원용 일급계산기 — 직군 6종·매출 인센티브·15개 언어",
        "관리자용 입금대장 — 법정 임금명세서 보완 완료"
      ],
      todo: [
        "영업·스토어 출시 준비"
      ],
      links: [
        { label: "직원용 계산기", url: "https://lkj7670.github.io/Dealer-studio/daily-pay.html", primary: true },
        { label: "관리자용 입금대장", url: "https://lkj7670.github.io/Dealer-studio/daily-pay-admin.html" }
      ],
      note: "관리자용(입금대장)은 비밀번호를 넣어야 열립니다."
    },
    {
      id: "haru",
      icon: "👵",
      name: "시니어앱 · 쉬운비서 하루",
      file: "haru/index.html",
      badge: "라이브",
      tone: "live",
      version: "v9",
      done: [
        "쉬운비서 하루 v9 완성",
        "시니어 소통·트렌드 매일 갱신"
      ],
      todo: [
        "사랑의 열매 공모전 결과 대기"
      ],
      links: [
        { label: "하루 열기", url: "https://lkj7670.github.io/Dealer-studio/haru/", primary: true }
      ],
      note: "매일 아침 새 소식으로 갱신됩니다."
    },
    {
      id: "tarot",
      icon: "🔮",
      name: "타로앱 · 신비의 타로",
      file: "tarot.html",
      badge: "라이브",
      tone: "live",
      version: "1.0",
      done: [
        "78장 정통 타로",
        "3장 스토리 풀이"
      ],
      todo: [
        "사주 기능 추가 예정"
      ],
      links: [
        { label: "타로 열기", url: "https://lkj7670.github.io/Dealer-studio/tarot.html", primary: true }
      ],
      note: "국내 전용으로 만든 타로입니다."
    },
    {
      id: "dutch",
      icon: "🍻",
      name: "더치페이앱 · 자동 더치페이",
      file: "dutch-pay.html",
      badge: "운영 중",
      tone: "ops",
      version: "1.0",
      done: [
        "자동 더치페이 라이브 운영 중"
      ],
      todo: [],
      links: [
        { label: "더치페이 열기", url: "https://lkj7670.github.io/Dealer-studio/dutch-pay.html", primary: true }
      ],
      note: "지금은 남은 일이 없습니다."
    },
    {
      id: "sheet",
      icon: "📊",
      name: "쉬운표 앱 · 딜러리 쉬운표",
      file: "easy-sheet.html",
      badge: "개선 중",
      tone: "warn",
      version: "2026-11-29",
      done: [
        "이름 변경·파일 정리 완료(easy-sheet.html)"
      ],
      todo: [
        "편의기능 4종 추가 중"
      ],
      links: [
        { label: "쉬운표 열기", url: "https://lkj7670.github.io/Dealer-studio/easy-sheet.html", primary: true }
      ],
      note: "휴대폰에서 표를 쉽게 쓰는 앱입니다."
    }
  ],

  /* ============================================================
     해야 할 일 — 회사가 함께 보는 공식 등록·출시 절차
     state: 진행 중 / 대기 / 완료 (tone 은 카드 색)
     ============================================================ */
  tasks: {
    head: "YL솔루션 사업자 등록·출시 순서",
    sub: "회사가 함께 확인하고 진행하는 공식 절차입니다.",
    steps: [
      {
        no: 1,
        title: "법인 등기부·주주명부·임원 정비",
        desc: "등기부등본으로 임원(감사) 등재를, 주주명부로 주주 현황을 확인해 법인 서류를 실제와 맞춥니다.",
        state: "진행 중",
        tone: "soon"
      },
      {
        no: 2,
        title: "법인 사업자등록증 업종 추가",
        desc: "정보통신업 등 앱·소프트웨어 매출이 가능한 업종을 추가합니다(홈택스/세무서).",
        state: "대기",
        tone: "hold"
      },
      {
        no: 3,
        title: "통신판매업 신고",
        desc: "평택시청 신고 · 등록면허세 12,000원(평택시 고덕면 읍·면 기준 · 지자체 고지서 최종 확인) · 법인인감·법인인감증명서·대표자 신분증이 필요합니다.",
        state: "대기",
        tone: "hold"
      },
      {
        no: 4,
        title: "구글 플레이 법인 계정 등록",
        desc: "유료화와 정식 앱 출시의 기반이 되는 법인 개발자 계정입니다.",
        state: "대기",
        tone: "hold"
      },
      {
        no: 5,
        title: "앱 저작권 등록",
        desc: "앱 소스·화면·자료의 권리를 회사 명의로 정리해 등록합니다.",
        state: "대기",
        tone: "hold"
      }
    ],
    waits: [
      {
        title: "직원용 급여앱 무료 배포·영업",
        state: "평일 진행",
        tone: "soon",
        lines: [
          "영업 대상 50곳 정리 완료",
          "소개 회신 1곳 대기",
          "평일 하루 최대 20곳씩 소개"
        ]
      },
      {
        title: "사내앱 홈페이지 재공개",
        state: "보안 정리 후",
        tone: "hold",
        lines: [
          "기능·보안표식 완료",
          "홈페이지 게시만 남음"
        ]
      }
    ]
  },

  /* ============================================================
     자료실 — 회사 문서
     ============================================================ */
  docs: {
    main: {
      title: "YL솔루션 기업 성장 사업계획서 (2026~2027)",
      file: "docs/business-plan-2026-2027.html",
      updated: "2026-11-29",
      summary: "6대 앱 포트폴리오와 B2B·B2C 시너지, 3단계 성장 로드맵, 리스크·법적 안전장치, 법인 등록·출시 체크리스트를 담은 회사 공식 사업계획서입니다.",
      tags: ["회사 공식", "2026~2027", "6대 앱"]
    },
    launch: {
      title: "앱스토어 출시 준비 가이드",
      file: "docs/app-store-launch-guide.html",
      updated: "2026-11-29",
      summary: "웹앱(PWA)을 구글 플레이·애플 앱스토어에 법인(조직) 이름으로 올리는 전체 순서를 5단계로 정리했습니다. 국내 행정(업종 추가·통신판매업 신고·영문 사업자등록증명), D-U-N-S 번호, 개발자 계정 비용 비교(구글 25달러·애플 99달러/년), 앱 포장·제출물 체크리스트, 심사·거절 사유, 실행 순서를 담았습니다."
    },
    domain: {
      title: "회사 도메인 · 회사 메일 개설 가이드",
      file: "docs/domain-and-email-guide.html",
      updated: "2026-11-29",
      summary: "회사 도메인을 법인 명의로 사서 기존 홈페이지(GitHub Pages)에 서버비 0원으로 연결하고, 그 도메인으로 회사 메일을 개설하는 전 과정입니다. 끝자리 6종 비교와 2026-11-29 가용성 조회, KRNIC 등록대행자 15곳과 해외 3곳의 3년 총비용·세금계산서 비교, 법인 명의 등록 절차, DNS(A·CNAME·HTTPS) 연결, 무료·유료 메일 8종 비교, MX·SPF·DKIM·DMARC 설정과 함정·절감 팁을 담았습니다."
    },
    guides: {
      title: "앱 7종 쉬운 사용 설명서",
      file: "docs/user-guides.html",
      updated: "2026-11-29",
      summary: "사내앱·일급계산기·입금대장·쉬운비서 하루·신비의 타로·자동 더치페이·딜러리 쉬운표를 처음 쓰는 사람도 그대로 따라 할 수 있게 ①누르기 → ②입력 → ③확인 순서로 정리했습니다. 인쇄·PDF 저장도 됩니다."
    },
    others: [
      { title: "YL솔루션 급여앱 사업계획서", date: "2026-11-26", note: "15쪽 · 급여앱 중심 사업계획" },
      { title: "YL솔루션 앱진행·광고영업 보고서", date: "2026-11-27", note: "8쪽 PDF · 외부 제출용" },
      { title: "사업계획서 목차 초안", date: "2026-11-27", note: "목차·구성 정리" },
      { title: "YL솔루션 실행 보고서", date: "2026-11-28", note: "앱 6종 실행 현황 정리" },
      { title: "앱 사업 법적검토 요약", date: "2026-11-28", note: "사업·법적 검토 요약" }
    ],
    note: "위 자료는 회사 작업 폴더에 보관 중입니다. 자료실에 올릴 자료는 말씀해 주시면 이 화면에 추가합니다."
  }
};
