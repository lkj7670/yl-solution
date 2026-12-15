/* YL솔루션 — 오프라인 캐시 (v48)
 *
 * v48에서 바뀐 것 (2026-12-15 밤)
 *  「장사의 비서」 체험판 첫 화면을 손봤다.
 *  ① 첫 화면을 한 장으로 합쳤다 — 업종 버튼이 곧 시작 버튼(1탭), 가격 약속 3줄은 [요금·약속]으로 옮기고
 *     첫 화면에는 '광고 없음 · 매일 쓰는 핵심은 계속 무료' 한 줄만 남겼다. 맨 위에 '체험판 화면입니다' 띠.
 *  ② '예시 가게부터 둘러볼게요'(?demo=1) — 가상 분식집 장부가 채워진 화면. 저장소를 yls_boss_v3_demo로
 *     따로 써서 실제 장부와 섞이지 않고, 예시에서는 백업·내보내기·잠금을 숨긴다. 띠의 [내 가게로 시작]으로 나간다.
 *  ③ 접속 계측을 7칸 사다리로 늘렸다(열림·3초·시작누름·업종선택·홈도착·첫기록·예시보기) — 12-13 판올림 때
 *     지워졌던 업종선택 호출(window.__lcPick)을 되살렸다. 한 탭에서 같은 칸은 한 번만 센다.
 *  ④ 저장소 열기에 3초 제한 — 응답이 없는 브라우저(카톡 인앱 등)에서도 첫 화면이 뜬다.
 *  ⑤ 카톡 미리보기(og) 4줄을 넣어 링크가 카드로 뜬다.
 *  화면을 새 판으로 갈아타도록 캐시 이름을 v48로 올렸다.
 *
 * v47에서 바뀐 것 (2026-12-15)
 *  점검 보고서(2026-12-15)에서 나온 치명 오류·약관 불일치·화면 가림을 한 번에 고쳤다.
 *  ① 부가세: 간이과세 납부세액을 법정식(공급대가 × 업종 부가가치율 × 10%)으로 고쳤고(이전엔 10배 과대),
 *     신고 기한 D-day 계산을 dday() 하나로 통일했다(이전 기한·알림 화면에 D+66처럼 지난 것처럼 보였음).
 *  ② 임금명세서: [지급하고 명세서 만들기]는 '만든 시각'만 남기고, 직원에게 보낸 뒤 [보냈어요]를 눌러야
 *     교부 기록이 남는다(이전엔 보내기 전에 교부 기록이 먼저 생겼음).
 *  ③ 외상: 결제수단을 '외상'으로 고른 매출이 받을 돈 목록·홈 '받을 돈'·[입금 확인]으로 이어진다.
 *  ④ 약관·처리방침: 설정>고지의 '약관·이용안내'가 실제 legal/terms.html·legal/privacy.html로 열린다.
 *     약관 제3조(무료)·제11조(손해배상)를 공정위 표준약관 구조로 정리하고, 방침에 익명 접속 카운터·6자리 PIN을 반영.
 *  ⑤ 화면: 하단 저장 바·탭에 가려지던 안내 띠와 세무 경고창을 위로 올리고(z-index), 입력 오류는 칸을 빨갛게 표시한다.
 *     390px에서 3.3% vs 4대보험 비교표 첫 열이 쪼개지지 않게 고쳤고, '포스'를 '거래처 명세서(매입)'로 바꿨다.
 *  화면을 새 판으로 갈아타도록 캐시 이름을 v47로 올렸다.
 *
 *  「장사의 비서」 첫 화면을 가리던 '먼저 읽어 주세요' 팝업을 앱을 열 때 자동으로 띄우지 않는다.
 *  세무대리 아님·최종 판단과 책임·세무사법 제20조 제3항·근로기준법 제48조 안내는 설정 > 고지 카드와
 *  화면 맨 아래 작은 안내문에만 두고, '약관·이용안내 전문 보기'로 필요할 때 연다.
 *  손해 보상 문장("계산 오류로 손해가 발생한 경우 … 보상합니다")은 지웠다.
 *  화면을 새 판으로 갈아타도록 캐시 이름을 v46으로 올렸다.
 *
 * v45에서 바뀐 것 (2026-12-13)
 *  「장사의 비서」 완전판(2026-12-13c)을 올렸다. 한 화면에 몰아넣었던 것을 사장님 동선으로 다시 짰다.
 *  ① 첫 화면은 요약 3장 + 큰 기능 메뉴 6칸(매출·지출 기록 / 시재·마감 / 포스·거래명세표 / 인원 관리 /
 *     달력·보고서 / 백업·설정). 위에 '← 이전'·'🔄 새로고침', 아래에 5탭(홈·장부·기록·시재·마감·인원·전체메뉴).
 *  ② 인원 관리: 직원 명부(시급·일급·월급·프리랜서), 주간·월간 근무일정표, 카톡 대타 링크 → 사장님 1탭 승인,
 *     근무시간·주휴·월 급여 정산과 임금명세서 6항목, 3.3% vs 4대보험 비교, 퇴직금, 일용·원천세 신고일.
 *  ③ 시재·마감: 전일 이월부터 '있어야 할 현금'까지, 센 돈은 기본 '안 셈', 차액이 나면 사유 고르기,
 *     영수증 사진 1장. 포스·거래명세표는 4칸 입력 + 3만원 초과 적격증빙 경고 + 월말 3숫자 대조.
 *  ④ 기록마다 수정·삭제(사유·이력 보존)와 5초 되돌리기를 넣었고, 12-08b에 저장해 둔 기록은 그대로 옮겼다.
 *  ⑤ 저장은 폰 안(IndexedDB)에만 하고 PIN 6자리로 잠근다. 서버로 보내지 않으며 JSON으로 백업·복원한다.
 *  화면을 새 판으로 갈아타도록 캐시 이름을 v45로 올렸다.
 *
 * v44에서 바뀐 것 (2026-12-13)
 *  한글 공부방에 '급여(시급) 계산기' 독립 페이지(hangeul/pay/index.html)를 붙였다.
 *  ① 단계 지도와 5단계 '직장(안전·급여)'에서 계산기로 들어가는 입구를 두었다(학습 흐름은 그대로).
 *  ② 계산기는 시급·일급, 주휴수당(4주 평균 15시간·개근), 연장·야간·휴일 가산(5인 이상),
 *     4대보험·일용·프리랜서 3.3%·공제 없음, 2026·2027년 최저임금과 미달 경고, 6개 언어 고지를 담았다.
 *  ③ 개인정보 0건 — 입력값은 기기 저장(hangeul.pay.v1)만 하고 서버로 보내지 않는다.
 *  계산기 화면도 오프라인에서 열리도록 사전 캐시에 넣고, 캐시 이름을 v44로 올렸다.
 *
 *  홈 화면을 기업(B2B) 방문자 기준으로 정돈했다. ① 업무 앱을 '기업·현장 업무 솔루션' 5종과
 *  '시니어·생활 서비스' 3종으로 나뀔 탭을 두고 기본 화면은 기업·현장 5종만 보이게 했다.
 *  ② 허어로와 소개 문구를 '인력 도급 · 현장·매장 업무 솔루션 전문'으로 정돈했다.
 *  ③ 모바일 헤더에 1탭 전화 상담 버튼(tel:)을 넣었다.
 *  ④ 공유 썸네일(og-image.png 1200×630)과 og:url·twitter:card를 더했다.
 *  ⑤ 문의 폼 문구를 실제 폼(성함·연락처·문의 유형 필수)에 맞취고 개인정보처리방침 표도 고쳤다.
 *  홈 화면·한글 공부방 화면을 새 판으로 바꾸도록 캐시 이름을 v43으로 올렸다. 수록 목록에는
 *  사내 자료나 내부 문서를 다시 넣지 않았다.
 *
 * v42에서 바뀐 것 (2026-12-12)
 *  사내 자료 공개를 막았다. 작업장 자료 파일과 내부 기획문서 7종을 공개 저장소에서 내리고,
 *  작업장 주소는 '내부 전용으로 이전됨' 안내 화면으로 바꿨다. 사전 캐시에서 작업장 화면·
 *  자료 파일·아이콘·매니페스트를 빼고, 오프라인 안내에서 작업장 링크를 지웠다. 이미 각 기기에
 *  저장돼 있던 작업장 자료도 지워지도록 캐시 이름을 v42로 올렸다.
 *
 * v41에서 바뀐 것 (2026-12-12)
 *  한글 공부방 1차 업그레이드 P2 묶음을 반영했다. ① 입국 첫 주 생존 6팩(숫자·병원·편의점·교통카드·
 *  은행·긴급 번호, 6개 언어) ② 자모 합치기 미니 보드(자음·모음·7대표 받침) ③ 자모 글리프와 따라쓰기
 *  가이드를 인쇄체 비율·평평한 끝으로 통일(획순 시작점·방향 화살표, 중심선) ④ 홈 화면 설치 지원
 *  (hangeul/manifest.json·아이콘 3종·설치 안내·오프라인 안내) ⑤ 단계 지도 1줄 목록과 진도 표기
 *  통일 ⑥ 문화에 '생활 문화' 8항목 추가·국악기 57종 표기 정정·영어 설명 EN 표시 ⑦ 정부 번호 출처 표기.
 *  홈 화면 아이콘과 manifest도 저장되도록 사전 캐시에 넣고, 캐시 이름을 v41로 올렸다.
 *
 * v40에서 바뀐 것 (2026-12-12)
 *  한글 공부방 1차 업그레이드 P1 8묶음을 반영했다. ① 소리 속도 0.65x/0.9x/1.1x 설정과
 *  인앱 브라우저·무음 환경의 1줄 안내 배너 ② 로마자 표기 전역 ON/OFF ③ 첫 화면 위에
 *  '오늘 이어하기' 카드 고정 + 색 대비 WCAG AA(안내문·주 버튼·무료/준비 칩) ④ 문제 수
 *  10/20/50 선택과 이어풀기 ⑤ 오답노트 단계·유형 거르기, 틀린 것 10문항, 2회 연속 정답 시
 *  자동 졸업 ⑥ 다음 단계 버튼 ⑦ 이름·전화·IP 없는 0원 익명 사용 횟수(기기 저장·JSON 내려받기)
 *  ⑧ 생활 단어 7범주 70개, 회화 3상황 18줄, 조사 4·문형 5 추가, 문제 50문항 1줄 해설,
 *  문화 (자료 준비 중) 배지 정리·지도 안내. 약관·개인정보에 마이크 녹음·지도·지원 언어 범위를
 *  적었다. 저장해 둔 화면도 새 판으로 바뀌도록 캐시 이름을 v40으로 올렸다.
 *
 * v39에서 바뀐 것 (2026-12-12)
 *  한글 공부방 1차 업그레이드 P0 5건을 반영했다. ① 첫 방문에 문화 탭 이름과 문화 화면
 *  제목·안내문이 빈칸으로 남던 문제 ② 문제 탭을 눌러도 풀던 세트가 지워지지 않고 홈에
 *  '이어서 풀기'로 남는 문제 ③ 단계를 열어 보기만 해도 '10% 배움'으로 오르던 진도 표시
 *  ④ 6단계 '면접·이력서' 라벨과 베트남·공장 취업 서사 예문을 6개 언어에서 중립 표현으로
 *  교체 ⑤ 이용약관·개인정보 처리방침에 '한글 공부방'과 학습 기록(localStorage) 조항 추가.
 *  저장해 둔 화면도 새 판으로 바뀌도록 캐시 이름을 v39로 올렸다.
 *
 * v38에서 바뀐 것 (2026-12-11)
 *  한글 공부방이 접속한 사람의 언어로 먼저 열린다. 주소에 ?lang=th 처럼 언어를 붙이면
 *  그 언어로 바로 열리고, 없으면 이 기기에 저장해 둔 언어, 그것도 없으면 브라우저 언어를
 *  따라간다(태국어·베트남어·인도네시아어·네팔어·영어·한국어, 필리핀어·힌디어는 영어).
 *  번역문이나 화면 모양은 바꾸지 않았다. 저장해 둔 한글 공부방 화면도 새 판으로 바뀌도록
 *  캐시 이름을 v38로 올렸다.
 *
 * v37에서 바뀐 것 (2026-12-08)
 *  한글 공부방 메인(단계 지도) 아래에 「한국 문화·관광」 8개 버튼을 2열 격자로 내려 놓았다.
 *  사진과 긴 설명 빼고 선 그림 아이콘·짧은 이름·항목 수만 담았고, 누르면 문화 화면에서
 *  그 갈래가 펼쳐진 채로 바로 내려간다. 문화 화면의 8개 버튼도 같은 모양으로 다듬었다.
 *  이름과 설명은 6개 언어로 바뀐다. 저장해 둔 화면이 새 모습으로 바뀌도록 캐시를 v37로 올렸다.
 *
 * v36에서 바뀐 것 (2026-12-08)
 *  위 v35에서 넣은 상단 버튼을 조금 키워(34×38) 손가락으로 누르기 쉽게 다듬었다.
 *  저장해 둔 화면이 이 다듬은 모습으로 바뀌도록 캐시 이름을 v36으로 올렸다.
 *
 * v35에서 바뀐 것 (2026-12-08)
 *  한글 공부방 상단에 「이전 · 새로고침 · 공유」 버튼을 넣었다. 휴대폰 인앱 브라우저나
 *  홈화면 앱으로 열면 뒤로 가기·새로고침·공유를 할 수 없어서다. 이전은 앱 안의 지난 화면으로
 *  돌아가고, 첫 화면이면 들어온 곳 또는 YL솔루션 홈으로 간다. 공유는 휴대폰 공유창을 쓰고,
 *  못 쓰는 브라우저에서는 주소를 복사해 알려 준다. 버튼 이름은 6개 언어로 바뀐다.
 *  저장해 둔 한글 공부방 화면도 새 내용으로 바뀌도록 캐시 이름을 v35로 올렸다.
 *
 * v34에서 바뀐 것 (2026-12-08)
 *  한글 공부방에 「한국 문화·관광」 화면을 넣었다. 배우·관광·명소·문화재·드라마·케이팝·
 *  전통문화(국악기 55종)·한국사 8시대를 한 화면 버튼으로 열어 보고, 각 항목은 공식 페이지로
 *  연결한다. 사진·음원·영상은 넣지 않았다. 저장해 둔 한글 공부방 화면도 새 내용으로 바뀌도록
 *  캐시 이름을 v34로 올렸다.
 *
 * v33에서 바뀐 것 (2026-12-08)
 *  장사의 비서: 「부가세 미리보기」를 넣었다. 지출 기록에 증빙 칩 3개(세금계산서·현금영수증 /
 *  카드·간이영수증만 / 못 받음·모름)를 더하고, 첫 화면 시재 마감 아래에 부가세 D-day 카드를 놓았다.
 *  설정에서 과세유형(일반·간이·모름)·간이 업종 부가율·개업일을 고르면 예상 납부액을 계산한다.
 *  계산만 하고 신고·납부 대행은 하지 않는다. 저장해 둔 장사의 비서 화면도 새 내용으로
 *  바뀌도록 캐시 이름을 v33으로 올렸다.
 *
 * v32에서 바뀐 것 (2026-12-08)
 *  장사의 비서: 「지난 기록」에서 이번 달·지난달·전체를 골라 보고 들어온 돈·나간 돈 합계를 본다.
 *  시재 마감: 「지난 마감 전체 보기」로 그동안 마감한 날을 모두 본다.
 *  설정: 「문의·도움」에 전화 상담(010-8222-4086 · 010-8119-5113)과 회사 홈페이지 링크를 넣었다.
 *  오프라인일 때는 접속 카운터를 보내지 않는다(쓸모없는 실패 요청을 남기지 않기 위해).
 *  저장해 둔 장사의 비서 화면도 새 내용으로 바뀌도록 캐시 이름을 v32로 올렸다.
 *
 * v31에서 바뀐 것 (2026-12-06)
 *  장사의 비서에 「오늘 시재 마감」을 넣었다. 홈 버튼 메뉴에서 바로 들어가고,
 *  시작 시재·현금 매출·카드·이체 매출·금고에서 나간 돈을 적으면
 *  금고에 있어야 할 현금과 과부족, 지난주 같은 요일 대비를 보여 준다.
 *  마감 기록은 날짜별로 폰에 저장되고(3년 보관), 백업 파일에도 함께 담긴다.
 *  저장해 둔 장사의 비서 화면도 새 내용으로 바뀌도록 캐시 이름을 v31로 올렸다.
 *
 * v30에서 바뀐 것 (2026-12-06)
 *  전화 상담 표시 순서를 덕환 님 번호(010-8222-4086)가 앞으로 오게 바꿨다.
 *  홈 문의 영역 버튼·회사 정보 표와 약관·개인정보 문의처 모두 010-8222-4086 · 010-8119-5113 순서다.
 *  저장해 둔 홈·약관 화면도 새 내용으로 바뀌도록 캐시 이름을 v30으로 올렸다.
 *
 * v29에서 바뀐 것 (2026-12-06)
 *  홈 문의 영역: 상단 '도입 문의' 버튼을 폼 대신 #contact로 연결하고,
 *  문의 폼을 YL솔루션 도입·도급 상담 전용 구글 폼으로 바꿨다.
 *  전화 상담 번호 2개를 눌러 걸 수 있게 넣었다.
 *  저장해 둔 홈·약관 화면도 새 내용으로 바뀌도록 캐시 이름을 v29로 올렸다.
 *
 * v28에서 바뀐 것 (2026-12-06)
 *  YL 작업장 아이디어 목록 맨 앞에 「여성 안심 귀가(미니앱 초안 · 추후 출시 예정)」 카드를 넣었다.
 *  저장해 둔 작업장 화면도 새 목록으로 바뀌도록 캐시 이름을 v28로 올렸다.
 *
 * v27에서 바뀐 것 (2026-12-05)
 *  홈 index.html에 「한글 공부방」 큰 배너를 넣고, 한글 공부방 설명을 1~6단계 전체 무료로 맞췄다.
 *  저장해 둔 홈 화면도 새 배너로 바뀌도록 캐시 이름을 v27로 올렸다.
 *
 * v26에서 바뀐 것 (2026-12-05)
 *  v25까지는 화면을 하나도 저장하지 않고, 활성화될 때 **같은 출처의 모든 캐시를 지웠다**.
 *  그래서 장사의 비서(company.html)·한글 공부방을 한 번 열면
 *  딜러리 작업실 쪽에 저장해 둔 캐시(Dealer-studio)까지 사라져,
 *  오프라인에서 작업실 앱들이 하얀 화면이 됐다.
 *  1) 장사의 비서·한글 공부방·YL 작업장·약관을 사전 캐시에 넣었다.
 *  2) 설치 실패가 전체를 죽이지 않게 파일마다 따로 넣는다.
 *  3) 캐시 청소는 이 서비스워커 이름표(yl-site-)로 시작하는 것만.
 *  4) 오프라인 화면 폴백: 정확히 일치 → 쿼리 무시 → '/hangeul' ↔ 'hangeul/index.html' → 루트 index.
 */
var CACHE = 'yl-site-v48';
var FILES = [
  './',
  'index.html',
  'company.html',
  'hangeul/index.html',
  'hangeul/pay/index.html',
  'hangeul/manifest.json',
  'hangeul/icon-192.png',
  'hangeul/icon-512.png',
  'hangeul/icon-maskable-512.png',
  'hangeul/apple-touch-icon-180.png',
  'legal/terms.html',
  'legal/privacy.html'
];

var BASE = (function () {
  try { return new URL('./', self.location).pathname; } catch (err) { return '/'; }
})();

var OFFLINE_HTML = '<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8">'
  + '<meta name="viewport" content="width=device-width,initial-scale=1">'
  + '<title>오프라인 — YL솔루션</title>'
  + '<style>body{margin:0;padding:28px 20px;font-family:"Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif;'
  + 'background:#0a1730;color:#eef3ff;line-height:1.7}'
  + 'h1{font-size:1.2rem;margin:0 0 6px}p{color:#a9b8d4;margin:0 0 18px;font-size:.95rem}'
  + 'a{display:block;padding:14px 16px;margin:0 0 10px;background:#122449;border:1px solid #24406e;border-radius:12px;'
  + 'color:#8fc0ff;font-weight:700;text-decoration:none}</style></head><body>'
  + '<h1>인터넷이 끊겨 있어요</h1>'
  + '<p>이 화면은 아직 폰에 저장되지 않았습니다. 아래 저장된 화면은 그대로 열립니다.</p>'
  + '<a href="' + BASE + 'company.html">💼 장사의 비서</a>'
  + '<a href="' + BASE + 'hangeul/">ㄱ 한글 공부방</a>'
  + '<a href="' + BASE + 'hangeul/pay/">💰 급여 계산기</a>'
  + '<a href="' + BASE + '">🏢 YL솔루션 홈</a>'
  + '</body></html>';

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return Promise.all(FILES.map(function (u) {
        /* 파일마다 따로: 하나가 404여도 설치 전체가 죽지 않는다. */
        return c.add(new Request(u, { cache: 'reload' }))['catch'](function () { /* 무시 */ });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) {
        /* 내 이름표(yl-site-)와, v25까지 쓰던 작업장 캐시(yl-studio-)만 정리.
           Dealer-studio 쪽 캐시는 절대 건드리지 않는다. */
        return (k.indexOf('yl-site-') === 0 || k.indexOf('yl-studio-') === 0) && k !== CACHE;
      }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

function offlineNavigate(req) {
  var cands = [];
  function add(p) { if (p && cands.indexOf(p) < 0) cands.push(p); }
  try {
    var path = new URL(req.url).pathname;
    add(path);
    if (path.charAt(path.length - 1) === '/') {
      add(path + 'index.html');
    } else if (!/\.[a-zA-Z0-9]+$/.test(path)) {
      add(path + '/');
      add(path + '/index.html');
    }
  } catch (err) { /* 주소를 못 읽으면 기본 후보만 */ }
  add(BASE + 'index.html');
  add(BASE);

  return caches.open(CACHE).then(function (c) {
    return c.match(req, { ignoreSearch: true }).then(function (hit) {
      var i = 0;
      function step() {
        if (i >= cands.length) return null;
        var key = cands[i++];
        return c.match(key, { ignoreSearch: true }).then(function (h) { return h || step(); });
      }
      return hit || step();
    }).then(function (res) {
      if (res) return res;
      return new Response(OFFLINE_HTML, {
        status: 200,
        headers: { 'Content-Type': 'text/html; charset=utf-8' }
      });
    });
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var same = false, isLive = false;
  try {
    var u = new URL(req.url);
    same = u.origin === self.location.origin;
    /* 장사의 비서 공지·버전은 배포하자마자 반영돼야 하므로 캐시를 끼우지 않는다. */
    isLive = /\/company-(version|notices)\.json$/.test(u.pathname);
  } catch (err) { same = false; }
  if (!same) return;

  if (isLive) {
    e.respondWith(fetch(req, { cache: 'no-store' })['catch'](function () {
      return caches.match(req, { ignoreSearch: true }).then(function (hit) {
        return hit || new Response('{}', { status: 200, headers: { 'Content-Type': 'application/json' } });
      });
    }));
    return;
  }

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(function (res) {
        if (res && res.ok && res.type === 'basic') {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      })['catch'](function () { return offlineNavigate(req); })
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(function (hit) {
      return hit || caches.match(req, { ignoreSearch: true });
    }).then(function (hit) {
      var net = fetch(req).then(function (res) {
        if (res && res.ok && res.type === 'basic') {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      })['catch'](function () { return hit || Response.error(); });
      return hit || net;
    })
  );
});
