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
  updatedAt: "2026-11-30T22:10:00+09:00",
  version: "1.6",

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
    head: "YL솔루션 할 일 총정리 (5단계)",
    sub: "법인 등기·행정 → 도메인·인프라 → 스토어 출시 → 결제·세무·법무 → 지식재산·영업 순서입니다.",

    /* 1순위 — 이번 최우선 목표. 할 일 목록 맨 첫 번째에 황금 카드로 섭니다. */
    top: {
      badge: "1순위 · 최우선",
      title: "🥇 급여앱·사내앱 1호 사장님 만들기 (그 첫 디딤)",
      sub: "기능을 더 붙이는 일보다, 실제 사장님 한 분이 급여앱·사내앱을 쓰기 시작하게 만드는 것이 이번 최우선 목표입니다.",
      steps: [
        {
          no: "1", when: "이번 주",
          t: "법적 급한 5가지 수정 + 사내앱 3차 단순 시안 반영",
          d: "약관 · 개인정보처리방침 · 법조항 오타 · 타사명 · 홈페이지 표기 5가지를 정리하고, 사내앱은 50~60대 사장님용 3차 단순 시안을 반영한 뒤 잠금을 정리합니다."
        },
        {
          no: "2", when: "다음 주",
          t: "아시는 사장님 1~3곳 실전 테스트 · 업종 맞춤 세팅",
          d: "아는 사장님 가게에 직접 세팅(직군·시급·품목·명세서)하고 실제로 쓰게 해서, 쓰면서 나온 불편을 바로 고칩니다."
        },
        {
          no: "3", when: "12월 중순",
          t: "서버 동기화 + 법인 통신판매업 신고 후 첫 월 유지보수·구독 시작",
          d: "법인 명의 통신판매업 신고를 마치고 서버 동기화를 붙여, 첫 달 유지보수·구독료를 받는 단계입니다."
        }
      ],
      note: "이 카드의 3단계가 끝나면 '1호 사장님'이 생깁니다."
    },

    /* 전체 보고서 — 상단 카드와 자료실에서 바로 열립니다 */
    report: {
      title: "📋 YL솔루션 할 일 총정리 보고서",
      file: "docs/yl-master-checklist.html",
      updated: "2026-11-29",
      summary: "전체 57개 항목을 5단계로 나눠 담당(법인 직접 / 피클 지원)·예상 비용·선행 조건·현재 상태까지 표로 정리했습니다. 마스터 체크리스트와 인쇄·PDF 저장도 포함합니다.",
      tags: ["5단계", "57개 항목", "담당 구분", "인쇄·PDF"]
    },

    stages: [
      {
        no: "1",
        title: "법인 등기·행정",
        note: "가장 먼저 — 등기 목적이 뒤 순서를 결정합니다",
        items: [
          {
            t: "등기부 '사업목적' 확인",
            d: "등기사항전부증명서(말소사항 포함) 1,400원 발급 → 소프트웨어·정보통신·전자상거래 문구 확인. 없으면 정관 변경·2주 내 변경등기.",
            own: "co", state: "진행 중", tone: "soon"
          },
          {
            t: "주주명부·임원 정비 + 수익·성과 배분 약정서",
            d: "사내이사·감사 등재 확인, 주주 현황 정리 후 법인 인감으로 약정서 날인.",
            own: "both", state: "진행 중", tone: "soon"
          },
          {
            t: "사업자등록증 업종 추가(정보통신업)",
            d: "홈택스·세무서 정정신고. 등기 목적이 받쳐 줘야 수리됩니다.",
            own: "co", state: "대기", tone: "hold"
          },
          {
            t: "통신판매업 신고",
            d: "평택시청 신고 · 등록면허세 12,000원(고덕면 읍·면 기준) · 구매안전서비스 확인증 첨부.",
            own: "co", state: "대기", tone: "hold"
          },
          {
            t: "영문 사업자등록증명 · 법인 통장 · 공동인증서",
            d: "D-U-N-S·스토어 계정·PG 가맹에 공통으로 쓰는 법인 기본 서류입니다.",
            own: "co", state: "대기", tone: "hold"
          }
        ]
      },
      {
        no: "2",
        title: "도메인·회사 메일·인프라",
        note: "애플 조직 계정의 숨은 관문",
        items: [
          {
            t: "회사 도메인 법인 명의 등록",
            d: "ylsolutions.co.kr 등 가용성 확인 → 연 12,540~24,200원 · 2년차 연장가 확인.",
            own: "both", state: "대기", tone: "hold"
          },
          {
            t: "홈페이지 연결 + 회사 메일",
            d: "GitHub Pages에 DNS 연결(0원), 도메인 메일·SPF 설정. 애플 필수 요건입니다.",
            own: "pk", state: "대기", tone: "hold"
          },
          {
            t: "스토어 필수 페이지 3종 게시",
            d: "개인정보처리방침·이용약관·고객지원 페이지 + 홈페이지 사업자 정보 표시.",
            own: "pk", state: "초안 보유", tone: "soon"
          },
          {
            t: "저장소 비공개 · 2단계 인증",
            d: "코드 저장소 비공개 전환, 2단계 인증과 복구코드 보관.",
            own: "pk", state: "대기", tone: "hold"
          }
        ]
      },
      {
        no: "3",
        title: "스토어 출시",
        note: "D-U-N-S가 가장 오래 걸립니다",
        items: [
          {
            t: "D-U-N-S 번호 무료 신청",
            d: "영문 상호·주소 일치 · 애플 최대 5영업일 / 구글 최대 30일.",
            own: "co", state: "대기", tone: "soon"
          },
          {
            t: "구글·애플 조직 계정",
            d: "구글 25달러 1회 · 애플 99달러/년 · 대표자 확인 전화 응대.",
            own: "co", state: "대기", tone: "hold"
          },
          {
            t: "앱 포장 · 등록물 준비",
            d: ".aab/.ipa · 아이콘·스크린샷·소개문·심사용 계정.",
            own: "pk", state: "대기", tone: "hold"
          },
          {
            t: "심사 제출",
            d: "데이터 안전·콘텐츠 등급 작성 후 제출. 구글 3~7일 · 애플 1~3일(보장 아님).",
            own: "pk", state: "대기", tone: "hold"
          }
        ]
      },
      {
        no: "4",
        title: "결제·세무·법무",
        note: "기능마다 신고 대상인지 먼저 확인",
        items: [
          {
            t: "PG 가맹 · 결제 연동",
            d: "가입 0원 · 카드 2~3%대 · 법인 통장·통신판매업 신고증 필요.",
            own: "both", state: "대기", tone: "hold"
          },
          {
            t: "세무 기장 · 3.3% 원천징수",
            d: "법인세·부가세·원천세·지급명세서. 월 10~20만 원대(견적).",
            own: "co", state: "대기", tone: "hold"
          },
          {
            t: "개인정보 · AI 고지",
            d: "처리방침 공개, 동의 항목 분리, AI 사용 고지와 결과 표시.",
            own: "pk", state: "초안 보유", tone: "soon"
          },
          {
            t: "기능별 규제 점검(위치·선불·구인)",
            d: "위치 수집 시 신고, 선불충전·직업 알선 기능은 넣지 않기로 유지.",
            own: "both", state: "점검 완료", tone: "live"
          }
        ]
      },
      {
        no: "5",
        title: "지식재산·영업·정산",
        note: "권리를 회사 것으로",
        items: [
          {
            t: "앱 권리 귀속 정리",
            d: "업무상저작물 확인·양도 계약 후 법인 명의로 등록.",
            own: "both", state: "초안 필요", tone: "soon"
          },
          {
            t: "프로그램 저작권 등록",
            d: "한국저작권위원회 CROS · 53,600원/건 · 심사 약 7일.",
            own: "co", state: "대기", tone: "hold"
          },
          {
            t: "선행상표 조사 · 출원",
            d: "키프리스 조사 후 지식재산처 출원. 3류 기준 약 741,000원.",
            own: "co", state: "대기", tone: "hold"
          },
          {
            t: "실기기 검증 · B2B 영업 · 정산",
            d: "급여앱·사내앱·쉬운표를 현장 폰에서 확인 후 무료 배포 → 유료화.",
            own: "co", state: "진행 중", tone: "soon"
          }
        ]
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
      },
      {
        title: "회사 도메인·회사 메일",
        state: "이름 확정 대기",
        tone: "soon",
        lines: [
          "ylsolutions.co.kr 후보",
          "법인 명의 등록·DNS 연결",
          "애플 조직 계정 필수 요건"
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
  },

  /* ============================================================
     아이디어 — 만들기 전에 정리해 둔 구상
     (name, date, badge, tone, summary, points[], risks[])
     ============================================================ */
  ideas: [
    {
      icon: "🧾",
      name: "디지털 전단지 (동네 실시간 전단)",
      date: "2026-11-29 구상 · 11-30 정리",
      badge: "기획 중",
      tone: "soon",
      summary: "동네 식당·가게가 오늘의 홍보·행사를 사진 한 장과 한 줄로 올리면, 근처 사람이 앱을 켜자마자 보고 찾아가는 위치기반 전단지. 종이 전단 대신 오늘 것만 떠 있는 살아 있는 전단.",
      points: [
        "사장님 10초 등록 — 사진 1장 + 한 줄 + 마감 시간",
        "마감·자정이 지나면 자동으로 사라져 오늘 것만 남음",
        "손님은 반경 500m~3km로 골라 보기 + 마감 임박 타임세일 알림",
        "무료로 열어 두고 상단 고정·푸시권만 월정액"
      ],
      risks: [
        "이미 있는 서비스 — 헤이온(안산 파일럿 20여 매장), 마감히어로(전국 700여 가게·다운로드 10만), 토마토(마트 전단), EYEVACS(아파트 단지당 월 2~15만원)",
        "카카오 동네소식·당근 비즈프로필이 같은 일을 무료로 함 — 대기업과 정면으로 붙는 자리",
        "초기 '빈 가게' 문제 — 아는 동네(음성 대소·진천 이월) 한 곳부터 시작",
        "위치정보법상 위치기반서비스사업 신고 — 처음엔 GPS 없이 '동네 직접 선택' 방식"
      ]
    }
  ]
};
