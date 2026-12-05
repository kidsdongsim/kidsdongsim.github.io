(() => {
const AREAS = [
  ['사회정서','images/area-01.png'],['영어','images/area-02.png'],['독서','images/area-03.png'],['과학','images/area-04.png'],['미술','images/area-05.png'],['음악','images/area-14.png'],['영아반','images/area-06.png'],
  ['생태','images/area-09.png'],['디지털·AI','images/area-10.png'],['PBL프로젝트','images/area-11.png'],['한글·수','images/area-12.png'],['AI관찰플랫폼','images/area-13.png']
];
const PROGRAMS = [
  {area:'사회정서', name:'셀업키즈 (SEL UP)', vendor:'신한에듀', target:'유아반전용', ages:['유아'], intro:'K-SEL 5대 역량을 놀이로 키우는 사회정서학습 프로그램입니다.', points:['K-SEL 5대 핵심역량 중심','1~3단계 사회정서 성장','SEL 그림책·게임·마음 일기장','매일 아침 클래스 타임 카드']},
  {area:'사회정서', name:'아이마이미', vendor:'신한에듀', target:'영아반전용', ages:['영아'], intro:'영아의 스스로 하는 힘을 키우는 그림책·놀이교구 프로그램입니다.', points:['감정과 관계를 다루는 그림책','이음 놀이교구와 안전교육','클래식 명화·뮤지컬 명작','말하는 자동차 사운드 토이']},
  {area:'사회정서', name:'품품스쿨', vendor:'한국프로젝트출판사', target:'영아·유아', ages:['영아','유아'], isNew:true, intro:'생활습관과 사회정서역량을 길러 성품·인품·기품을 키우는 SEL 기반 사회정서교육 프로그램입니다.', points:['만 2~3세 Challenge-up: 인사·규칙·정리 등 기본생활습관 기르기','만 4~5세 Mind-up: 경청·배려·자신감·감사 등 월별 마음 주제로 사회정서 역량 키우기','미션 편지 → 수첩·놀이 → 생활 속 실천 → 월말 주제 파티로 이어지는 한 달 흐름','Home-up 부모 저널·영상편지·가족 마음 미션으로 가정 연계','교사 지침서·수업 참고 영상·교육계획안과 연 2회 대면 교사교육 지원']},
  {area:'영어', name:'잉글리시 크레용', vendor:'키즈엠', target:'영아·유아', ages:['영아','유아'], isNew:true, intro:'매월 그림책 이야기에 몰입하며 영어와 친해지는 그림책 중심 유아 영어 프로그램입니다.', points:['쉽고(Easy) 즐겁게(Buzzy) 영어에 열광하는(Crazy) 아이','해외 그림책 작가·뮤지컬 배우 등 전문가 참여 콘텐츠','그림책 독후 게임 활동 자료 제공','Level별 파닉스(GoGo Phonics·Alphabet·Sound)']},
  {area:'영어', name:'레디셋 잉글리시', vendor:'키즈엠', target:'영아·유아', ages:['영아','유아'], isNew:true, intro:'매일 10분 체계적인 말하기 연습으로 영어를 능동적으로 말하게 하는 영어 말하기 프로그램입니다.', points:['그림책 기반 매일 10분 말하기 루틴','아이캔스피크 북으로 주요 문장 집중 발화','Level B 알파벳 · C 음가 · D 워드 패밀리 단계 구성','영상 콘텐츠와 연계한 독후 활동']},
  {area:'영어', name:'튼튼영어', vendor:'튼튼영어', target:'영아·유아', ages:['영아','유아'], isNew:true, intro:'35년 전통 유아영어 전문 브랜드 튼튼영어의 기관 맞춤 프로그램(튼튼영어 프리스쿨)입니다. 1~5세 연령별 커리큘럼으로 듣기·말하기·읽기·쓰기를 즐겁게 익힙니다.', points:['1~2세: Gyuri the Superhero(영어+인성), Music Fun(노래·챈트로 첫 영어)','3~5세: English Bus(생활 의사소통), I&I(논픽션·픽션 듀얼 리딩), The Story Zoo(뮤지컬 영어동화)','Learn to Read 단계별 파닉스로 읽기 자신감 키우기','데일리튼튼·Replay·교재 QR 영상으로 교실과 가정에서 매일 영어 노출','전문 강사진 수업과 발표회에 쓰는 뮤지컬 콘텐츠 지원']},
  {area:'독서', name:'책보플러스', vendor:'키즈엠', target:'만 2~5세', ages:['영아','유아'], intro:'그림책 한 권을 읽고, 말하고, 만들며 문해 놀이로 깊이 만납니다.', points:['매월 그림책 2권·놀이책·말잼 키트','표지·그림·어휘를 살피는 단계별 읽기','말잼 챈트·카드로 어휘 말하기','흥미→이해→표현→확장 4단계 수업','연령별 연간 구성과 교실용 놀이 자료']},
  {area:'독서', name:'이야기모자', vendor:'키즈엠', target:'만 2~5세', ages:['영아','유아'], intro:'아이가 책 속 주인공이 되어 이야기를 몸과 말로 경험하는 독서 프로그램입니다.', points:['만 2세 감각부터 5세 표현 독서까지','주 1회 마음 읽기·문해·몸·퀴즈 놀이','월 그림책 3권 (만 2세는 2권)','매일 독서 E-Book 17권과 가정 연계','안전·전래·사회정서·역사·직업 주제']},
  {area:'독서', name:'그림책 읽는 아이들', vendor:'한국프로젝트출판사', target:'영아·유아', ages:['영아','유아'], isNew:true, intro:'그림책 한 권을 깊이 읽고 생각·단어·표현 활동으로 이어 가며 문해력과 사고력을 키우는 그림책 문해 프로그램입니다.', points:['빅북·단어카드·스토리 게임·싱킹루틴 게임·단어 게임·평가 게임 학급자료','이야기 톡톡: 듣기 → 함께 읽기 → 다시 읽기 3단계 깊이 읽기','생각 톡톡: 탐구 사이클로 그림책 속 중심 개념을 찾고 생활에 적용','단어 톡톡·표현 톡톡으로 어휘와 말하기·쓰기 표현 확장','\'냄새 값, 소리 값\'·\'삼 년 고개\' 등 전래 그림책으로 만나는 우리 이야기']},
  {area:'독서', name:'책톡톡', vendor:'키즈엠', target:'만 3~5세', ages:['유아'], isNew:true, intro:'좋은 그림책을 읽고 공감하고 내 생각을 말하는 독서 놀이에, 한글 놀이까지 함께 담은 독서·한글 문해력 패키지 프로그램입니다.', points:['매월 그림책 2권과 한글 언어 그림책 2권','공감톡 놀이판: 주인공이 되어 이야기에 공감하며 말하기','생각톡 놀이판: 친구와 질문을 주고받으며 생각 나누기','어휘톡 카드·낱말 카드로 자연스러운 한글 익히기','1~3단계 연간 구성과 워크북으로 단계별 문해력 쌓기']},
  {area:'과학', name:'도대체과학연구소', vendor:'키즈엠', target:'유아 · STEP 1~3', ages:['유아'], intro:'변인 모둠 재료로 스스로 차이를 발견하는 유아 과학 프로그램입니다.', points:['재료를 바꿔 보는 변인 실험','젤리아이 디지털 실험실','원리·생물·실험 연구소','매월 사이언스 데이 행사']},
  {area:'과학', name:'탐구교실', vendor:'신한에듀', target:'유아반', ages:['유아'], isNew:true, intro:'생활주제 속 과학 원리를 놀이와 실험으로 탐구하는 유아 과학 프로그램입니다.', points:['매월 놀이북·과학 놀이시트·실험교구 구성','기초실험·자연생태·공작놀이·관찰놀이 활동','이야기로 시작하는 스토리 과학 수업','\'그림으로 보는 과학\' 백과사전으로 원리 정리','주차별 한 달 수업 흐름 제공']},
  {area:'미술', name:'드아트빌', vendor:'신한에듀', target:'유아', ages:['유아'], intro:'생각하고 표현하는 디자인 미술 놀이 프로그램입니다.', points:['다양한 유형의 화지 활동','스스로 고른 재료로 표현','나만의 작품 만들기']},
  {area:'미술', name:'프레아트빌', vendor:'신한에듀', target:'만1~2세', ages:['영아'], intro:'색을 만지고 마음을 표현하는 만1~2세 영아 미술입니다.', points:['색과 재료를 손으로 만지는 감각 표현','소리·움직임과 함께하는 표현','결과보다 과정을 즐기는 미술']},
  {area:'미술', name:'쁘띠모아', vendor:'에코키즈랩', target:'영아반', ages:['영아'], isNew:true, intro:'만 1·2세를 위한 아뜰리에 모아의 참여형 감각 미술 프로그램입니다.', points:['아티스트 콜라주 · 감각놀이 드로잉','꼬마 아티스트 · 미술 놀이터 활동','웰컴백과 아티스트 탐험장비 제공','월별 미술 여정과 연간 예술 탐험 구성']},
  {area:'미술', name:'그랑모아', vendor:'에코키즈랩', target:'유아반', ages:['유아'], isNew:true, intro:'만 3·4·5세를 위한 아뜰리에 모아의 참여형 아트 워크숍 프로그램입니다.', points:['콜라주 메이커 · 상상탐험 드로잉','꼬마 아티스트 · 뮤지엄 아트 활동','세계 명화와 함께하는 특별한 날 예술 탐험','연간 3단계 예술 탐험 커리큘럼']},
  {area:'음악', name:'아이드럼', vendor:'아이맘컴퍼니', target:'영아·유아', ages:['영아','유아'], isNew:true, intro:'놀이와 게임으로 배우는 유아 전용 드럼 연주 프로그램입니다.', points:['영상 속 아이드럼 선생님과 함께하는 놀이식 드럼 수업','유아교육·영상·음향·작곡·드럼 전문가가 만든 연주 콘텐츠','리듬감·집중력·자신감·협동심을 키우는 연주 활동','교실에서 쓰기 좋은 접이식 유아 전용 연주드럼']},
  {area:'영아반', name:'오플레이', vendor:'신한에듀', target:'만 1~2세', ages:['영아'], intro:'두뇌 발달과 오감 자극을 돕는 영아 첫놀이 프로그램입니다.', points:['Step별 오감 놀잇감','모양 블록 넣기·끌차 놀이','톱니바퀴책 등 놀이 그림책','말놀이 그림책·자연친구책·안전화보']},
  {area:'영아반', name:'플레이콩', vendor:'키즈엠', target:'만 1~2세', ages:['영아'], intro:'영아의 진짜 놀이를 지원하는 오감과 상상 놀이 프로그램입니다.', points:['만 1세 알콩이 오감놀이','만 2세 달콩이 상상놀이','놀이 그림책·실사책·퍼포먼스 DAY','매월 플라스틱 없는 놀잇감 3종','기본생활·안전교육 카드']},
  {area:'생태', name:'문화놀이터', vendor:'에코키즈랩', target:'영아·유아', ages:['영아','유아'], isNew:true, intro:'기후·생태환경, 세계 다문화, 전통·역사문화를 놀이로 만나는 문화 체험 프로그램입니다.', points:['기후·생태환경교육: 실천하는 환경 교육','세계 다문화 이해교육: 차이를 존중하는 경험','전통·역사문화교육: 놀이로 만나는 우리 문화','만 1~5세 연령별 월별 프로그램 물품 구성','누리과정과 교육정책에 연결된 활동']},
  {area:'디지털·AI', name:'테비박스', vendor:'에듀앤플레이', target:'유아 기관', ages:['유아'], intro:'놀이 중심 유아기관 통합 디지털 플랫폼입니다.', points:['매월 무료 콘텐츠 업데이트','누리과정·에듀·아트 BOX','AR 동물랜드 카드','테비홈 가정 연계']},
  {area:'디지털·AI', name:'젤리아이', vendor:'키즈엠', target:'유아', ages:['유아'], intro:'오프라인과 AI 디지털을 잇는 유아 통합 플랫폼입니다.', points:['온·오프라인 블렌디드 학습','독서·한글·수학·영어·과학','한글·수학 어드벤처와 연동','젤리홈 가정 연계']},
  {area:'PBL프로젝트', name:'한국프로젝트', vendor:'한국프로젝트출판사', target:'만 2~5세', ages:['영아','유아'], intro:'아이가 직접 질문하고 탐구하며 생각을 나누는 프로젝트 수업입니다.', points:['연 5회 주제 프로젝트','기대해·가게놀이·화가·동시·마무리','주제별 4주 수업 분량','온라인 교사 교육과 교사 지원 자료']},
  {area:'한글·수', label:'한글', name:'한글어드벤처', vendor:'키즈엠', target:'만 3~5세', ages:['유아'], intro:'자음 모음 캐릭터 스토리로 배우는 한글 수업입니다.', points:['매일 10분 데일리 콘텐츠','소리 중심 파닉스 커리큘럼','자음 모음 캐릭터 스토리','TV조선 3년간 전국 방영']},
  {area:'한글·수', label:'수학', name:'수학어드벤쳐', vendor:'키즈엠', target:'유아', ages:['유아'], intro:'AI 교구로 배우는 초등 연계 수학 프로그램입니다.', points:['2022 개정 초등과정 연계','수와 연산 등 5개 영역','초등 1·2학년 과정까지','실생활 수학 토핑']},
  {area:'한글·수', name:'두더러닝', vendor:'신한에듀', target:'유아반', ages:['유아'], isNew:true, intro:'한글·수셈·국어·수학을 함께 배우며 문해력까지 키우는 초등 연계 처음 공부 프로그램입니다.', points:['한글·수셈·국어·수학 4 in one 구성','챈트·노래·신체로 익히는 파닉스 한글','수학 개념 동화로 개념과 수학 어휘 학습','전략적 수세기로 연산 원리 스스로 깨치기','영상 콘텐츠로 재미있게 이어가는 학습']},
  {area:'한글·수', name:'슈츠파', vendor:'씨투엠에듀', target:'유아반', ages:['유아'], isNew:true, intro:'세상에서 가장 재미있는 유아 놀이수학 프로그램입니다. 슈루·츠키·파오 캐릭터 이야기와 실물 교구로 초등 1~2학년 교과와 이어지는 첫 수학을 경험합니다.', points:['A·B·C 3단계, 매 단계 새로운 디자인의 36종 실물 교구','수와 연산·공간과 도형·기초 측정·규칙성·속성과 통계를 고루 다루는 커리큘럼','이야기·게임·협동 활동으로 사고력과 도전하는 태도(후츠파 정신)를 키움','대형 화면 온라인 수학 게임과 디지털 교안·지도서 패키지 제공','연간·월간 계획표에 따른 진도 관리와 활동 결과 기반 성장 확인']},
  {area:'AI관찰플랫폼', name:'킨더로그', vendor:'', target:'영아·유아', ages:['영아','유아'], isNew:true, intro:'아이의 하루를 기록하고 교사·부모·기관을 연결하는 AI 관찰·업무 시스템입니다.', points:['1분 단위 관찰로 좋은 순간을 놓치지 않는 기록','사진 자동 정리와 관찰 기록 초안 작성','감정 날씨·놀이 성향 등 아이별 하루 리포트','AI가 기록하고 결정은 선생님이','부모 상담용 성장 기록과 리포트']}
];
const MEDIA = {"셀업키즈 (SEL UP)":[["2027 카탈로그","1hXRvcCWgInTzqo6lfmiLSWs2e5r8w2u2"],["노래 영상","1W70y34-LYfWkhrrmWknHCSMPvwdKLkAk"]],"아이마이미":[["2027 연간자료 (3세)","1xeRFpemiG29XikuvgO0UuaZSUuHDwe8E"],["2027 연간자료 (4세)","1wWd57UqiOJ92HWl4qovXPG9RAxVVUROT"],["2027 OT 영상","1yKrbuB5ahIYyR70cfhwKnwcOkFiEjGkW"]],"윙스 (WINGS)":[["프로그램 소개 PPT","1M6_SCENFmsdzoZ3m6J9qe1Vd9Yn0G_SE"],["홍보 영상","1aDTa3gcPeir1_9KI9IYsmwm08858unmi"]],"점핑잉글리시":[["카탈로그","18yDKMSeF3-BSeY4yItbtyNaMgWEYKkYL"]],"책보플러스":[["홍보 영상","1IBUEb7HvGTQlUld2dzcmNVs6jQmYkxzl"],["브로슈어","1xVhRrUhkB0FCdpJPpmkJ-5lSDBN17Vef"]],"이야기모자":[["소개 영상","1iHcszw4YtKG_fAQVOH6b7Vqw8HOeyE5h"],["2027 브로슈어","1nt1f8h60VivIof4CCOK1DnOvFSUfM3J8"]],"세힘":[["소개 영상 (2024)","1Y5FPSnaftjO_m5tL0lFja_JDwWCqm5Dt"],["소개 PPT (2025)","1lWwmtYOgTGlrWoOAEWpOhZESlBSham7R"]],"도대체과학연구소":[["홍보 영상","1q3huxk9Pv-FDZPDMKFjq_RAGlf0aDgwz"],["2027 브로슈어","1i7cxz8JtoIPVNjyHpu30Yk0PYyol5o68"]],"엉뚱한 과학":[["홍보 영상","17sLXJm06FdkKLKP1LzfLx7v6-n5Umovx"],["카탈로그","1F53ooKsAvqAba3gFxYehkQ05DK0er9pK"]],"꼬모아르떼":[["소개 영상 (2024)","115ceZwp8vnUr56SBKiRZ_ZTC56iGhOVI"],["카탈로그","1cSRF7zrXo1Ogv2a4k_B9Dg94m6TW-21x"]],"오플레이":[["OT 영상","1syDTOwyPH3ksydRx16jSyVazKV_mT4q5"],["OT 자료 PPT","1RBBt8Msgd_S4KVv_9Tk5sd4yEzJQKZ-x"],["2027 연간자료","1uxqsb6_97F9AR59uiyBJSvpAQwDM90wu"]],"플레이콩":[["홍보 영상","1cXOqIiinyIBpRAcDpIiPzWnafqRenk9A"],["2027 브로슈어","100GvMk2TkpUJ0pCFi2c_I_iktfWydLZ-"]],"하임슐레":[["소개 영상 (2024)","1SXFF783VoZHN979I7Gs5jiVWj9K68wHW"],["카탈로그","1HKxLCU6vSX3N5KRMc6tSTm_8gNkpP5dk"]],"챗키드로":[["코딩 소개 이미지 (2026)","1nPUXA_LFU_324Ue8CrGEPtsvQd-6eRrL"]],"누리과정 플러스":[["프로그램 소개 PPT","1zq3Vy-IJxe_rX3XBLLRz93rLRoFO9rYw"]],"초록별 도보미":[["소개 영상","13vpSpqmKM9EEEFy9_JtLAoT_jVzzhkBl"],["2027 브로슈어","1L-8cUPqDU66Y39YjuisDpDG5vUdba-0J"]],"테비박스":[["OT 자료 PDF (2026)","1nQmHKYBktSr_H2gO60xC5WASH0IfPtUo"]],"젤리아이":[["홍보 영상","1HJQBG7ft_wJCw1upQy4aiNbAz_wve5HZ"],["2027 브로슈어","1FgSuwIZVFUoKlNSjpG0SRyFaZwJlaoKN"]],"나은프로젝트":[["연간교육계획안 (2026)","1uRL6BWOq9VlD7RiGYfe0rqLlKEylKxxq"]],"한글어드벤처":[["홍보 영상","12JTJVDtR-aO5G8AMKToN270TyXecd70p"],["2027 브로슈어","1h7UxDbVmSIzXzlClUcSgksrOxXAvlPwA"]],"매쓰캥거루":[["홍보 영상","1HEyh_eBYmnzhZ1Ks0Ylor9vRMFAssJ24"],["2027 브로셔","1_yxOOtLTpncX5X6xbDbcyiFGz0MopQvb"]],"까르르한글수학":[["홍보 영상","1LOJR27wiyrTp2jl9KbyyGkC-oVGQ6O7Q"],["영업용 PPT","1Yi9yeapp0_ytoR4Ju7NIrN9HcnoFLq6s"]],"수학어드벤쳐":[["홍보 영상","1ZtpRV0IOfezQ140lnESzNlO730V8aJ9g"],["2027 브로슈어","1z2fkfWlXmDEZy9m6lIAel1OziBgjoGp_"]]};
const TEL = '01062680245', KAKAO = '';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const page = document.body.dataset.page || 'home';
const icon = a => AREAS.find(x => x[0] === a)[1];
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const q = new URLSearchParams(location.search);

// 메뉴 표시
$$('[data-p]').forEach(a => a.classList.toggle('on', a.dataset.p === page || a.dataset.p2 === page));
$$('[data-n="areas"]').forEach(e => e.textContent = AREAS.length);
$$('[data-n="programs"]').forEach(e => e.textContent = PROGRAMS.length);

// 메인: 영역 타일, 프로그램 이름 띠
const tiles = $('#areaTiles');
if (tiles) {
  tiles.innerHTML = AREAS.map(([n, img]) => `<a class="atile" href="programs.html?area=${encodeURIComponent(n)}" data-area="${n}" aria-haspopup="dialog" aria-label="${n} 프로그램 자료 미리보기"><img src="${img}" alt="" loading="lazy"><b>${n}</b><span>${PROGRAMS.filter(p => p.area === n).length ? PROGRAMS.filter(p => p.area === n).length + '개 프로그램 · 자료 보기' : '새 프로그램 준비 중'}</span></a>`).join('');
  const areaGuide = document.createElement('dialog');
  areaGuide.className = 'area-guide';
  areaGuide.setAttribute('aria-labelledby', 'area-guide-title');
  areaGuide.innerHTML = '<div class="area-guide-head"><span>2027 교육 프로그램 자료 미리보기</span><button type="button" class="area-guide-close" aria-label="팝업 닫기">×</button></div><div class="area-guide-body"></div>';
  document.body.append(areaGuide);
  const openAreaGuide = n => {
    const list = PROGRAMS.filter(p => p.area === n);
    areaGuide.querySelector('.area-guide-body').innerHTML = `
      <div class="area-guide-title"><img src="${icon(n)}" alt=""><div><small>키즈동심 자체 요약 자료</small><h2 id="area-guide-title">${esc(n)} 프로그램</h2><p>${list.length}개 프로그램을 한눈에 비교해 보세요.</p></div></div>
      <div class="area-guide-list">${list.map(p => `<article><div class="area-guide-meta"><span>${esc(p.target)}</span>${p.vendor ? `<span>${esc(p.vendor)}</span>` : ''}</div><h3>${esc(p.name)}</h3>${p.intro ? `<p>${esc(p.intro)}</p>` : ''}<ul>${p.points.map(t => `<li>${esc(t)}</li>`).join('')}</ul><div class="area-guide-media">${(CARD_LINKS[p.name] || []).map(([t, id]) => cardLinkHtml(p.name, t, id, n)).join('')}</div><a href="contact.html?area=${encodeURIComponent(n)}&program=${encodeURIComponent(p.name)}">이 프로그램 상담하기 →</a></article>`).join('')}</div>
      <section class="area-media-viewer" hidden aria-label="원본 자료 미리보기"></section>
      <p class="area-guide-note">프로그램 요약은 키즈동심이 작성했습니다. 카탈로그와 제품영상은 누구나 바로 볼 수 있어요. 연도가 표시된 구자료는 최신 구성과 다를 수 있습니다.</p>
      <a class="area-guide-all" href="programs.html?area=${encodeURIComponent(n)}">${esc(n)} 프로그램 페이지 전체 보기 →</a>`;
    areaGuide.showModal();
  };
  tiles.addEventListener('click', e => { const tile = e.target.closest('.atile'); if (!tile) return; e.preventDefault(); openAreaGuide(tile.dataset.area); });
  areaGuide.addEventListener('click', e => {
    const button = e.target.closest('.area-media-open'); if (!button) return;
    const id = button.dataset.fileId, label = button.dataset.label;
    const viewer = areaGuide.querySelector('.area-media-viewer');
    viewer.hidden = false;
    viewer.innerHTML = `<div class="area-media-head"><h3>${esc(label)}</h3><button type="button" class="area-media-hide" aria-label="자료 미리보기 닫기">×</button></div><iframe title="${esc(label)} 미리보기" src="https://drive.google.com/file/d/${id}/preview" loading="lazy" allow="autoplay; fullscreen"></iframe><p>접근 권한이 있는 Google 계정에서 보입니다. <a href="https://drive.google.com/file/d/${id}/view" target="_blank" rel="noopener noreferrer">새 창에서 열기</a></p>`;
    viewer.scrollIntoView({behavior:'smooth',block:'start'});
  });
  areaGuide.addEventListener('click', e => { if (e.target.closest('.area-media-hide')) { const viewer = areaGuide.querySelector('.area-media-viewer'); viewer.hidden = true; viewer.innerHTML = ''; } });
  areaGuide.querySelector('.area-guide-close').addEventListener('click', () => areaGuide.close());
  areaGuide.addEventListener('click', e => { if (e.target === areaGuide) areaGuide.close(); });
  // 첫 화면 인포그래픽의 그림 9곳과 영역 배지도 동일한 자료 팝업을 연다.
  const heroArt = $('.hero-art');
  if (heroArt) {
    /* 2026-12-05: 첫 화면 그림이 12개 영역 원형 배치로 바뀌어 클릭 영역을 그림의 각 과목(아이콘+이름) 위치에 다시 맞춤 */
    const hotspots = [
      ['영아반', '17.4%', '15.6%', '13%', '17.0%'],
      ['독서', '34.0%', '6.9%', '13%', '17.0%'],
      ['영어', '53.0%', '6.4%', '13%', '17.0%'],
      ['과학', '69.6%', '16.7%', '13%', '17.0%'],
      ['음악', '79.1%', '33.0%', '13%', '17.0%'],
      ['사회정서', '7.9%', '33.3%', '13%', '17.0%'],
      ['미술', '79.1%', '52.3%', '13%', '17.0%'],
      ['디지털·AI', '7.9%', '53.0%', '13%', '17.0%'],
      ['생태', '69.6%', '69.1%', '13%', '17.0%'],
      ['PBL프로젝트', '17.4%', '70.2%', '13%', '17.0%'],
      ['한글·수', '34.0%', '79.3%', '13%', '17.0%'],
      ['AI관찰플랫폼', '53.0%', '79.8%', '13%', '17.0%']
    ];
    heroArt.insertAdjacentHTML('beforeend', hotspots.map(([n, left, top, width, height]) => `<a class="hero-hotspot" href="programs.html?area=${encodeURIComponent(n)}" data-area="${n}" aria-label="${n} 프로그램 자료 팝업 열기" aria-haspopup="dialog" style="left:${left};top:${top};width:${width};height:${height}"></a>`).join(''));
    $$('.pin-link', heroArt).forEach(a => { a.dataset.area = a.textContent.trim(); a.setAttribute('aria-haspopup', 'dialog'); a.setAttribute('aria-label', a.dataset.area + ' 프로그램 자료 팝업 열기'); });
    heroArt.addEventListener('click', e => { const hit = e.target.closest('.hero-hotspot,.pin-link'); if (!hit) return; e.preventDefault(); openAreaGuide(hit.dataset.area); });
  }
}
const tk = $('#ticker');
if (tk) { const h = PROGRAMS.map(p => `<span><img src="${icon(p.area)}" alt="">${esc(p.name)}</span>`).join(''); tk.innerHTML = h + h; }

// 프로그램 페이지
// 프로그램 카드 자료 버튼 (Google Drive 원본 링크)
const CARD_LINKS = {'책톡톡':[['카탈로그 보기','mm']],'품품스쿨':[['카탈로그 보기','mm'],['제품영상 보기','mm']],'그림책 읽는 아이들':[['카탈로그 보기','mm'],['제품영상 보기','mm']],'슈츠파':[['자세히 보기','https://ssutzpah.com/'],['제품영상 보기','mm']],'잉글리시 크레용':[['카탈로그 보기','mm'],['제품영상 보기','mm']],'레디셋 잉글리시':[['카탈로그 보기','mm'],['제품영상 보기','mm']],'두더러닝':[['카탈로그 보기','mm'],['제품영상 보기','mm']],'쁘띠모아':[['카탈로그 보기','mm'],['제품영상 보기','mm']],'그랑모아':[['카탈로그 보기','mm'],['제품영상 보기','mm']],'아이드럼':[['카탈로그 보기','mm'],['제품영상 보기','mm']],'튼튼영어':[['자세히 보기','https://tuntunpreschool.com/'],['제품영상 보기','mm']],'탐구교실':[['카탈로그 보기','mm'],['제품영상 보기','mm']],'문화놀이터':[['카탈로그 보기','mm'],['제품영상 보기','mm']],'킨더로그':[['카탈로그 보기','mm'],['제품영상 보기','mm']],'셀업키즈 (SEL UP)':[['카탈로그 보기','1hXRvcCWgInTzqo6lfmiLSWs2e5r8w2u2'],['제품영상 보기','yt']],'아이마이미':[['카탈로그 보기','1fMsLGsw9QpVTlD4GhS7E7y2iaF42Na3w'],['제품영상 보기','14jgHUO4UqF5-_2C5w2FUCDsSyAq7xNzn']],'윙스 (WINGS)':[['카탈로그 보기','1M6_SCENFmsdzoZ3m6J9qe1Vd9Yn0G_SE'],['제품영상 보기','1aDTa3gcPeir1_9KI9IYsmwm08858unmi'],['윙스 전용 홈페이지','https://www.visangwings.com/']],'티키토키':[['카탈로그 보기','mm'],['제품영상 보기','mm'],['티키토키 전용 홈페이지','https://tikitoki.ebsnurisam.com/']],'점핑잉글리시':[['카탈로그 보기','18yDKMSeF3-BSeY4yItbtyNaMgWEYKkYL'],['제품영상 보기','yt'],['점핑 전용 홈페이지','http://www.jumpingenglish.com/']],'책보플러스':[['카탈로그 보기','1xVhRrUhkB0FCdpJPpmkJ-5lSDBN17Vef'],['제품영상 보기','1IBUEb7HvGTQlUld2dzcmNVs6jQmYkxzl']],'이야기모자':[['카탈로그 보기','1nt1f8h60VivIof4CCOK1DnOvFSUfM3J8'],['제품영상 보기','1iHcszw4YtKG_fAQVOH6b7Vqw8HOeyE5h']],'세힘':[['카탈로그 보기','1lWwmtYOgTGlrWoOAEWpOhZESlBSham7R'],['제품영상 보기','1Y5FPSnaftjO_m5tL0lFja_JDwWCqm5Dt']],'도대체과학연구소':[['카탈로그 보기','1i7cxz8JtoIPVNjyHpu30Yk0PYyol5o68'],['제품영상 보기','1q3huxk9Pv-FDZPDMKFjq_RAGlf0aDgwz']],'엉뚱한 과학':[['카탈로그 보기','1F53ooKsAvqAba3gFxYehkQ05DK0er9pK'],['제품영상 보기','17sLXJm06FdkKLKP1LzfLx7v6-n5Umovx']],'오플레이':[['카탈로그 보기','1RBBt8Msgd_S4KVv_9Tk5sd4yEzJQKZ-x'],['제품영상 보기','1syDTOwyPH3ksydRx16jSyVazKV_mT4q5']],'플레이콩':[['카탈로그 보기','100GvMk2TkpUJ0pCFi2c_I_iktfWydLZ-'],['제품영상 보기','1cXOqIiinyIBpRAcDpIiPzWnafqRenk9A']],'하임슐레':[['카탈로그 보기','1HKxLCU6vSX3N5KRMc6tSTm_8gNkpP5dk'],['제품영상 보기','1SXFF783VoZHN979I7Gs5jiVWj9K68wHW']],'챗키드로':[['카탈로그 보기','1nPUXA_LFU_324Ue8CrGEPtsvQd-6eRrL'],['제품영상 보기','yt']],'누리과정 플러스':[['카탈로그 보기','1zq3Vy-IJxe_rX3XBLLRz93rLRoFO9rYw'],['제품영상 보기','yt']],'초록별 도보미':[['카탈로그 보기','1L-8cUPqDU66Y39YjuisDpDG5vUdba-0J'],['제품영상 보기','13vpSpqmKM9EEEFy9_JtLAoT_jVzzhkBl']],'테비박스':[['카탈로그 보기','1nQmHKYBktSr_H2gO60xC5WASH0IfPtUo'],['제품영상 보기','https://www.youtube.com/watch?v=1xMreF0I3_M']],'젤리아이':[['카탈로그 보기','1FgSuwIZVFUoKlNSjpG0SRyFaZwJlaoKN'],['제품영상 보기','1HJQBG7ft_wJCw1upQy4aiNbAz_wve5HZ']],'꼬모아르떼':[['카탈로그 보기','1cSRF7zrXo1Ogv2a4k_B9Dg94m6TW-21x'],['제품영상 보기','115ceZwp8vnUr56SBKiRZ_ZTC56iGhOVI']],'드아트빌':[['카탈로그 보기','cat'],['제품영상 보기','yt']],'프레아트빌':[['카탈로그 보기','cat'],['제품영상 보기','yt']],'나은프로젝트':[['카탈로그 보기','cat'],['연간주제 보기','topic'],['제품영상 보기','yt']],'한국프로젝트':[['카탈로그 보기','cat'],['연간주제 보기','topic'],['제품영상 보기','yt']],'한글어드벤처':[['카탈로그 보기','1h7UxDbVmSIzXzlClUcSgksrOxXAvlPwA'],['제품영상 보기','12JTJVDtR-aO5G8AMKToN270TyXecd70p']],'수학어드벤쳐':[['카탈로그 보기','1z2fkfWlXmDEZy9m6lIAel1OziBgjoGp_'],['제품영상 보기','1ZtpRV0IOfezQ140lnESzNlO730V8aJ9g']],'매쓰캥거루':[['카탈로그 보기','1_yxOOtLTpncX5X6xbDbcyiFGz0MopQvb'],['제품영상 보기','1HEyh_eBYmnzhZ1Ks0Ylor9vRMFAssJ24']],'까르르한글수학':[['카탈로그 보기','1Yi9yeapp0_ytoR4Ju7NIrN9HcnoFLq6s'],['제품영상 보기','1LOJR27wiyrTp2jl9KbyyGkC-oVGQ6O7Q']],'원어민 영어수업':[['상담 문의','contact.html?area=%EC%98%81%EC%96%B4&program=%EC%9B%90%EC%96%B4%EB%AF%BC%20%EC%98%81%EC%96%B4%EC%88%98%EC%97%85']]};
const cardHref = id => id.startsWith('http') ? [id, ' target="_blank" rel="noopener noreferrer"'] : id.includes('.html') ? [id, ''] : [`https://drive.google.com/file/d/${id}/view`, ' target="_blank" rel="noopener noreferrer"'];

const mmKind = t => /영상/.test(t) ? 'video' : /주제/.test(t) ? 'topic' : 'cat';
const mmOk = (name, t) => { const L = (window.JBMedia && window.JBMedia.lib) || {}; const it = L[name]; if (!it) return false; const k = mmKind(t); return k === 'video' ? !!(it.yt || it.mp4) : k === 'topic' ? !!it.topic : !!it.cat; };
const cardLinkHtml = (name, t, id, area) => (!/^https?:/.test(id) || /youtu/.test(id)) && !/\.html/.test(id) ? (mmOk(name, t) ? `<button type="button" class="card-link" data-mm-prog="${esc(name)}" data-mm-kind="${mmKind(t)}"${area ? ` data-mm-area="${esc(area)}"` : ''}>${t}</button>` : '') : (() => { const [h, x] = cardHref(id); return `<a class="card-link" href="${h}"${x}>${t}</a>`; })();
const cards = $('#cards');
if (cards) {
  let age = 'all', area = AREAS.some(a => a[0] === q.get('area')) ? q.get('area') : 'all';
  const areaBtns = $('#areaBtns');
  areaBtns.innerHTML = AREAS.map(([n, img]) => `<button type="button" data-area="${n}"><img src="${img}" alt="">${n}</button>`).join('');
  const render = () => {
    const list = PROGRAMS.filter(p => (age === 'all' || p.ages.includes(age)) && (area === 'all' || p.area === area));
    $('#count').innerHTML = `<b>${list.length}</b>개 프로그램` + (area !== 'all' ? ` · ${area} <a href="#" id="clr" style="text-decoration:underline; margin-left:6px">영역 전체 보기</a>` : '');
    cards.innerHTML = list.map(p => `
      <article class="pcard">
        <div class="hd"><img src="${icon(p.area)}" alt=""><div><span class="chip">${esc(p.label || p.area)}</span><h3>${esc(p.name)}</h3></div>${(() => { const L = (window.JBMedia && window.JBMedia.lib) || {}; const it = L[p.name]; const EX = {'튼튼영어':'tunteun','슈츠파':'shutzpa','드아트빌':'artvillage','프레아트빌':'preartvillage','나은프로젝트':'naun','한국프로젝트':'kproject','원어민 영어수업':'native'}; if (it && it.cat) return `<button type="button" class="pthumb" data-mm-prog="${esc(p.name)}" data-mm-kind="cat" aria-label="${esc(p.name)} 카탈로그 보기"><img src="images/cover-${it.cat[0]}.jpg" alt="${esc(p.name)} 카탈로그 표지" loading="lazy"></button>`; const ex = EX[p.name]; return ex ? `<span class="pthumb pthumb-${ex}" aria-hidden="true"><img src="images/cover-${ex}.jpg" alt="" loading="lazy"></span>` : ''; })()}</div>
        <div class="meta"><span class="chip age">${esc(p.target)}</span>${p.vendor ? `<span class="chip ven">${esc(p.vendor)}</span>` : ''}${CARD_LINKS[p.name] ? `<span class="card-links">${CARD_LINKS[p.name].map(([t, id]) => cardLinkHtml(p.name, t, id)).join('')}</span>` : ''}</div>
        ${p.intro ? `<p class="pintro">${esc(p.intro)}</p>` : ''}
        <ul>${p.points.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      </article>`).join('') || '<p style="color:var(--muted)">' + (area !== 'all' ? '이 영역의 새 프로그램을 준비하고 있습니다. 궁금하신 점은 상담으로 문의해 주세요.' : '해당하는 프로그램이 없습니다.') + '</p>';
    $$('#ageSeg button').forEach(b => b.classList.toggle('on', b.dataset.age === age));
    $$('button', areaBtns).forEach(b => b.classList.toggle('on', b.dataset.area === area));
  };
  $('#ageSeg').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { age = b.dataset.age; render(); } });
  areaBtns.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { area = area === b.dataset.area ? 'all' : b.dataset.area; render(); } });
  // 위 그림의 영역 이름을 누르면 해당 영역 프로그램으로 바로 이동
  document.addEventListener('click', e => { const j = e.target.closest('[data-area-jump]'); if (!j) return; const n = j.dataset.areaJump; if (!AREAS.some(a => a[0] === n)) return; e.preventDefault(); area = n; age = 'all'; render(); if (history.replaceState) history.replaceState(null, '', 'programs?area=' + encodeURIComponent(n) + '#areaBtns'); areaBtns.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  document.addEventListener('click', e => { if (e.target.id === 'clr') { e.preventDefault(); area = 'all'; render(); } });
  const guide = document.createElement('dialog');
  guide.className = 'program-guide';
  guide.id = 'selup-guide';
  guide.setAttribute('aria-labelledby', 'selup-guide-title');
  guide.innerHTML = `<div class="guide-head"><span>2027 프로그램 안내</span><button type="button" class="guide-close" aria-label="닫기">×</button></div>
    <div class="guide-body"><span class="chip">사회정서 · 유아반전용</span><h2 id="selup-guide-title">셀업키즈 (SEL UP)</h2><p class="guide-sub">2027 신한에듀 카탈로그와 프로그램 요약을 확인해 보세요.</p>
    <section class="guide-file" aria-label="2027 셀업 카탈로그"><h3>2027 셀업 카탈로그</h3><iframe title="2027 셀업 카탈로그 PDF" src="https://drive.google.com/file/d/1hXRvcCWgInTzqo6lfmiLSWs2e5r8w2u2/preview" loading="lazy" allow="fullscreen"></iframe><p>미리보기가 보이지 않으면 <a href="https://drive.google.com/file/d/1hXRvcCWgInTzqo6lfmiLSWs2e5r8w2u2/view" target="_blank" rel="noopener noreferrer">새 창에서 카탈로그 열기</a></p></section>
    <h3>아이의 마음에서 관계로</h3><p>감정을 알아차리고 표현하는 일에서 시작해 친구의 생각을 살피고, 함께 해결하며 스스로 선택하는 연습으로 이어집니다.</p>
    <div class="guide-steps"><div><b>1 · 나</b><span>내 감정과 행동 이해하기</span></div><div><b>2 · 우리</b><span>공감·소통·협력하기</span></div><div><b>3 · 성장</b><span>긍정적으로 생각하고 조절하기</span></div></div>
    <h3>교실에서의 활용</h3><ul><li>SEL 그림책과 놀이·게임으로 마음과 관계를 이야기합니다.</li><li>마음 일기장과 아침 클래스 타임 카드로 일상에 연결합니다.</li><li>활동 범위와 교구 구성은 2027학년도 최신 공급사 자료로 확인합니다.</li></ul>
    <p class="guide-note">위 프로그램 요약은 키즈동심이 작성했습니다. 카탈로그의 내용과 실제 공급 범위는 최신 안내를 확인해 주세요.</p>
    <a class="guide-contact" href="contact.html?area=%EC%82%AC%ED%9A%8C%EC%A0%95%EC%84%9C&program=%EC%85%80%EC%97%85%ED%82%A4%EC%A6%88%20(SEL%20UP)">상담·샘플 요청하기</a></div>`;
  document.body.append(guide);
  cards.addEventListener('click', e => { if (e.target.closest('.guide-link')) { e.preventDefault(); guide.showModal(); } });
  guide.querySelector('.guide-close').addEventListener('click', () => guide.close());
  guide.addEventListener('click', e => { if (e.target === guide) guide.close(); });
  render();
}

// 상담 신청서
const form = $('#form');
if (form) {
  const extra = ['원내행사', '부모교육행사', '원 운영 지원'];
  $('#checks').innerHTML = AREAS.map(a => a[0]).concat(extra).map(n => `<label><input type="checkbox" name="area" value="${n}">${n}</label>`).join('');
  const pre = q.get('area'); if (pre) { const c = $$('#checks input').find(i => i.value === pre); if (c) c.checked = true; }
  if (q.get('program')) form.msg.value = q.get('program') + ' 자료를 받아 보고 싶습니다.';
  let text = '';
  form.addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(form), err = $('#err');
    if (!String(f.get('name')).trim() || !String(f.get('tel')).trim()) { err.style.display = 'block'; err.textContent = '성함과 연락처를 적어 주세요.'; return; }
    err.style.display = 'none';
    text = ['[키즈동심 상담 신청]', '구분: ' + f.get('who'), '원 유형: ' + f.get('type'), '원 이름: ' + (f.get('org') || '-'), '성함: ' + f.get('name'), '연락처: ' + f.get('tel'), '관심 영역: ' + (f.getAll('area').join(', ') || '-'), '문의: ' + (f.get('msg') || '-')].join('\n');
    $('#outText').textContent = text;
    const r = $('#result'), btn = $('#sendBtn'), title = $('#resultTitle'), btns = r.querySelector('.btns');
    if (f.get('website')) return;
    // 접수 서버(구글 Apps Script) → 키즈동심 담당자 카카오톡 '나와의 채팅'으로 알림 (실패 시 이메일)
    const FORM_API = 'https://script.google.com/macros/s/AKfycbyqeGsLjIj_nRtGitFGEgWzRRolF9qtGjvKImLU6_lmCDqnDQMgTon6oWq5ELwOgOEZGA/exec';
    const body = new URLSearchParams({ who: f.get('who') || '', type: f.get('type') || '', org: f.get('org') || '', name: f.get('name') || '', tel: f.get('tel') || '', area: f.getAll('area').join(', '), msg: f.get('msg') || '' });
    const show = ok => { if (title) title.textContent = ok ? '신청 내용이 전송되었습니다. 확인 후 빠르게 연락드리겠습니다.' : '전송이 잘 되지 않았습니다. 아래 내용을 복사해 두시고 대표(010-6268-0245)나 사무실(053-942-2855)로 전화 주세요.'; if (btns) btns.style.display = ok ? 'none' : ''; r.hidden = false; r.scrollIntoView({ behavior: 'smooth', block: 'center' }); };
    if (btn) { btn.disabled = true; btn.textContent = '전송 중…'; }
    fetch(FORM_API, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString() })
      .then(res => res.json()).then(d => { show(!!(d && d.ok)); if (d && d.ok) { form.reset(); } })
      .catch(() => show(false))
      .finally(() => { if (btn) { btn.disabled = false; btn.textContent = '신청 내용 전송하기'; } });
  });
  const copy = async () => { try { await navigator.clipboard.writeText(text); $('#copied').textContent = '내용을 복사했습니다. 붙여넣기 하시면 됩니다.'; } catch (e) { $('#copied').textContent = '복사가 막혀 있습니다. 위 내용을 길게 눌러 복사해 주세요.'; } };
  $('#copyBtn').addEventListener('click', copy);
}

// 등장 효과
const rvSel = '.stat,.menu a,.atile,.bcard,.pcard,.box,.card,.split > *,.proc div,.learn > div,.faq details,.steps3 > div,.quote,.info,.contact,.help,.flow,.panel > h2,.notice .box';
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
  const mark = () => $$(rvSel).forEach((el, i) => { if (el.classList.contains('rv')) return; el.classList.add('rv'); el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });
  mark();
  if (cards) new MutationObserver(mark).observe(cards, { childList: true });
}

// 스크롤 진행 표시
const prog = $('#progress');
if (prog) addEventListener('scroll', () => { const h = document.documentElement; prog.style.width = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight) * 100) + '%'; }, { passive: true });
})();

/* 프로그램 카드 제목: 글자 크기는 모두 같게, 한 줄에 안 들어가면 단어 경계에서 두 줄 */
(function(){ const BR = {'도대체과학연구소':'도대체|과학연구소','까르르한글수학':'까르르|한글수학','점핑잉글리시':'점핑|잉글리시','나은프로젝트':'나은|프로젝트','한국프로젝트':'한국|프로젝트','한글어드벤처':'한글|어드벤처','수학어드벤쳐':'수학|어드벤쳐','매쓰캥거루':'매쓰|캥거루','책보플러스':'책보|플러스','꼬모아르떼':'꼬모|아르떼','프레아트빌':'프레|아트빌','아이마이미':'아이|마이미','드아트빌':'드|아트빌','이야기모자':'이야기|모자','테비박스':'테비|박스','젤리아이':'젤리|아이','챗키드로':'챗|키드로','플레이콩':'플레이|콩','하임슐레':'하임|슐레','오플레이':'오|플레이','셀업키즈':'셀업|키즈'};
  const over = h => h.scrollWidth > h.clientWidth + 1;
  const fit = () => { document.querySelectorAll('.pcard .hd h3').forEach(h => {
    if (!h.dataset.t) { h.dataset.t = h.textContent.trim(); const t = h.dataset.t.replace(/\(([^)]*)\)/g, m => m.replace(/ /g, '\u00a0')); h.textContent = ''; const b = BR[h.dataset.t]; (b ? b.split('|') : [t]).forEach((p,i) => { if (i) h.appendChild(document.createElement('wbr')); h.appendChild(document.createTextNode(p)); }); }
    h.style.whiteSpace = 'nowrap'; h.style.lineHeight = '';
    if (over(h)) { h.style.whiteSpace = 'normal'; h.style.lineHeight = '1.25'; }
  }); };
  const cards = document.getElementById('cards'); if (!cards) return;
  new MutationObserver(() => requestAnimationFrame(fit)).observe(cards, {childList:true});
  let t; window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(fit, 120); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit); requestAnimationFrame(fit); })();

/* 스마트폰 하단 메뉴: 학부모 대신 대표인사말 (PC는 그대로) */
(function(){ const d = document.querySelector('nav.dock'); if (!d || d.querySelector('.dock-about')) return;
  const a = document.createElement('a'); a.className = 'dock-about'; a.dataset.p = 'about'; a.href = 'about'; a.setAttribute('aria-label', '대표인사말');
  a.innerHTML = '<i><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.400 3.600-7 8-7s8 2.600 8 7"/></svg></i>대표인사말';
  if (/^\/about(\.html)?\/?$/.test(location.pathname)) a.classList.add('on');
  d.appendChild(a); })();
