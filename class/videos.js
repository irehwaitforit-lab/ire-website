/*
 * Lily쌤 수업 영상 설정 파일
 * 새 영상을 추가할 때는 이 파일만 고치면 돼요.
 *
 * - endpoint : 시청 기록을 받는 구글 Apps Script 주소
 * - classes  : 학생이 고를 학년 목록 (비워 두면 직접 입력)
 * - videos   : 영상 목록
 *     id          : 영상 구분용 짧은 이름 (영문·숫자, 주소에 쓰임 → ?v=u01-basic1)
 *     course      : 어느 수업(과정) 영상인지 (courses의 id)
 *     unit        : 목록에서 묶어 보여 줄 묶음 이름 (내신대비는 "중2 1세트"처럼)
 *     title       : 학생과 시트에 보이는 제목
 *     youtube     : 유튜브 영상 ID (youtu.be/여기부분)
 *     checkpoints : (선택) 정해진 시간에 낼 확인 문제 — 안 쓰면 [] 로 두기
 *         time    : 몇 초에 멈출지 (3분 20초 → 200)
 *         question: 문제
 *         sentence: (선택) 문제에 같이 보여 줄 영어 문장
 *         choices : 보기
 *         answer  : 정답 보기 번호 (첫 번째 보기가 0)
 *         hint    : 틀렸을 때 보여 줄 힌트
 */
window.LILY_CONFIG = {
  endpoint: "https://script.google.com/macros/s/AKfycby0Q9Z7sPn8ftSGWq8XjbRDrvIJcdPRkJ_EuF5hlrAg-aOzRz83RFfCq4CBeeEkUbsI/exec",
  classes: ["중1", "중2", "중3", "고1", "고2", "고3"],
  completePercent: 90,      // 이 % 이상 보고 문제를 다 풀면 '완료'
  pauseWhenHidden: true,    // 다른 탭·앱으로 가면 영상 자동 일시정지
  presenceChecks: 2,        // 영상 중간 랜덤한 순간에 '자리 확인' 몇 번 띄울지 (0이면 끔)

  // 수업(과정) 목록 — 학생에게는 ?c=수업id 주소를 주면 그 수업 영상만 보여요
  courses: [
    { id: "grammar-bridge", title: "예비고1 문법 브릿지", desc: "유닛별 실전 어법 기본편·도전편 풀이" },
    { id: "naesin", title: "내신대비", desc: "", groups: ["중2 1세트", "중2 2세트"] },
    { id: "spectrum", title: "스펙트럼", desc: "" },
  ],

  videos: [
    { id: "u01-basic1", course: "grammar-bridge", unit: "Unit 01", title: "Unit 01 기본편 1부 (1~5번)", youtube: "-tBAOEncY-E", checkpoints: [] },
    { id: "u01-basic2", course: "grammar-bridge", unit: "Unit 01", title: "Unit 01 기본편 2부 (6~10번)", youtube: "X8e-WOfCcCk", checkpoints: [] },
    { id: "u01-challenge1", course: "grammar-bridge", unit: "Unit 01", title: "Unit 01 도전편 1부 (11~14번)", youtube: "IkN5u1Y1AE8", checkpoints: [] },
    { id: "u01-challenge2", course: "grammar-bridge", unit: "Unit 01", title: "Unit 01 도전편 2부 (15~18번)", youtube: "nOU5Yu4r0DQ", checkpoints: [] },
    { id: "u01-challenge3", course: "grammar-bridge", unit: "Unit 01", title: "Unit 01 도전편 3부 (19~20번)", youtube: "6KrBmGvOs2I", checkpoints: [] },
    { id: "u02-basic1", course: "grammar-bridge", unit: "Unit 02", title: "Unit 02 기본편 1부 (1~5번)", youtube: "v-hFBPF2fwU", checkpoints: [] },
    { id: "u02-basic2", course: "grammar-bridge", unit: "Unit 02", title: "Unit 02 기본편 2부 (6~10번)", youtube: "2uq7_ex8Rsk", checkpoints: [] },
    { id: "u02-challenge1", course: "grammar-bridge", unit: "Unit 02", title: "Unit 02 도전편 1부 (11~14번)", youtube: "ASf_7wcz69Q", checkpoints: [] },
    { id: "u02-challenge2", course: "grammar-bridge", unit: "Unit 02", title: "Unit 02 도전편 2부 (15~19번)", youtube: "igcGRoJI1_A", checkpoints: [] },
    { id: "u02-challenge3", course: "grammar-bridge", unit: "Unit 02", title: "Unit 02 도전편 3부 (20번)", youtube: "S7qAltL8XrI", checkpoints: [] },
    { id: "u03-basic1", course: "grammar-bridge", unit: "Unit 03", title: "Unit 03 기본편 1부 (1~5번)", youtube: "Hs0EGb2V7CI", checkpoints: [] },
    { id: "u03-basic2", course: "grammar-bridge", unit: "Unit 03", title: "Unit 03 기본편 2부 (6~10번)", youtube: "kgzYvFBGAKU", checkpoints: [] },
    { id: "u03-challenge1", course: "grammar-bridge", unit: "Unit 03", title: "Unit 03 도전편 1부 (11~16번)", youtube: "Z1voJGk3y6M", checkpoints: [] },
    { id: "u03-challenge2", course: "grammar-bridge", unit: "Unit 03", title: "Unit 03 도전편 2부 (17~20번)", youtube: "aY4FZ10UDe0", checkpoints: [] },
    { id: "u04-basic1", course: "grammar-bridge", unit: "Unit 04", title: "Unit 04 기본편 1부 (1~5번)", youtube: "wSf5pUWLGX8", checkpoints: [] },
    { id: "u04-basic2", course: "grammar-bridge", unit: "Unit 04", title: "Unit 04 기본편 2부 (6~10번)", youtube: "Vwd15TrkrO4", checkpoints: [] },
    { id: "u04-challenge1", course: "grammar-bridge", unit: "Unit 04", title: "Unit 04 도전편 1부 (11~16번)", youtube: "lyjKfVd-yCc", checkpoints: [] },
    { id: "u04-challenge2", course: "grammar-bridge", unit: "Unit 04", title: "Unit 04 도전편 2부 (17~20번)", youtube: "ydZW0R2lU5k", checkpoints: [] },
    { id: "u05-basic1", course: "grammar-bridge", unit: "Unit 05", title: "Unit 05 기본편 1부 (1~5번)", youtube: "4IqApfqUZ3w", checkpoints: [] },
    { id: "u05-basic2", course: "grammar-bridge", unit: "Unit 05", title: "Unit 05 기본편 2부 (6~10번)", youtube: "qDcWxPJ9lBo", checkpoints: [] },
    { id: "u05-challenge1", course: "grammar-bridge", unit: "Unit 05", title: "Unit 05 도전편 1부 (11~16번)", youtube: "fhTzGZMc-MA", checkpoints: [] },
    { id: "u05-challenge2", course: "grammar-bridge", unit: "Unit 05", title: "Unit 05 도전편 2부 (17~20번)", youtube: "hdPaX2jLpbo", checkpoints: [] },
    { id: "u06-basic1", course: "grammar-bridge", unit: "Unit 06", title: "Unit 06 기본편 1부 (1~5번)", youtube: "PRfMWpwh_FQ", checkpoints: [] },
    { id: "u06-basic2", course: "grammar-bridge", unit: "Unit 06", title: "Unit 06 기본편 2부 (6~10번)", youtube: "-48vVrto_RU", checkpoints: [] },
    { id: "u06-challenge1", course: "grammar-bridge", unit: "Unit 06", title: "Unit 06 도전편 1부 (11~16번)", youtube: "eYo8Nl3ZYdg", checkpoints: [] },
    { id: "u06-challenge2", course: "grammar-bridge", unit: "Unit 06", title: "Unit 06 도전편 2부 (17~20번)", youtube: "n04QuwL-oh4", checkpoints: [] },
    { id: "u07-basic1", course: "grammar-bridge", unit: "Unit 07", title: "Unit 07 기본편 1부 (1~5번)", youtube: "r9az519-a9M", checkpoints: [] },
    { id: "u07-basic2", course: "grammar-bridge", unit: "Unit 07", title: "Unit 07 기본편 2부 (6~10번)", youtube: "qIFnMBG5T9E", checkpoints: [] },
    { id: "u07-challenge1", course: "grammar-bridge", unit: "Unit 07", title: "Unit 07 도전편 1부 (11~16번)", youtube: "xWckwDGh9gU", checkpoints: [] },
    { id: "u07-challenge2", course: "grammar-bridge", unit: "Unit 07", title: "Unit 07 도전편 2부 (17~20번)", youtube: "T73qwGbBXH0", checkpoints: [] },
    { id: "u08-basic1", course: "grammar-bridge", unit: "Unit 08", title: "Unit 08 기본편 1부 (1~5번)", youtube: "6PSVtVoXdys", checkpoints: [] },
    { id: "u08-basic2", course: "grammar-bridge", unit: "Unit 08", title: "Unit 08 기본편 2부 (6~10번)", youtube: "EW67cfLwkwA", checkpoints: [] },
    { id: "u08-challenge1", course: "grammar-bridge", unit: "Unit 08", title: "Unit 08 도전편 1부 (11~16번)", youtube: "iB5WMdQkfY0", checkpoints: [] },
    { id: "u08-challenge2", course: "grammar-bridge", unit: "Unit 08", title: "Unit 08 도전편 2부 (17~20번)", youtube: "FuF_FGCdk9k", checkpoints: [] },
    { id: "u09-basic1", course: "grammar-bridge", unit: "Unit 09", title: "Unit 09 기본편 1부 (1~5번)", youtube: "qMdgI17oh9k", checkpoints: [] },
    { id: "u09-basic2", course: "grammar-bridge", unit: "Unit 09", title: "Unit 09 기본편 2부 (6~10번)", youtube: "bp8lkxtDf44", checkpoints: [] },
    { id: "u09-challenge1", course: "grammar-bridge", unit: "Unit 09", title: "Unit 09 도전편 1부 (11~15번)", youtube: "aANQFVXwkoI", checkpoints: [] },
    { id: "u09-challenge2", course: "grammar-bridge", unit: "Unit 09", title: "Unit 09 도전편 2부 (16~20번)", youtube: "qG5tLZN5SDw", checkpoints: [] },
    { id: "n2s1-01-1", course: "naesin", unit: "중2 1세트", title: "중2 1세트 1~10번 (1부)", youtube: "WWe3hnbEmaI", checkpoints: [] },
    { id: "n2s1-01-2", course: "naesin", unit: "중2 1세트", title: "중2 1세트 1~10번 (2부)", youtube: "tL98gSJcjew", checkpoints: [] },
    { id: "n2s1-11-1", course: "naesin", unit: "중2 1세트", title: "중2 1세트 11~20번 (1부)", youtube: "So3xbM1nFLY", checkpoints: [] },
    { id: "n2s1-11-2", course: "naesin", unit: "중2 1세트", title: "중2 1세트 11~20번 (2부)", youtube: "1jpXvQoXvNs", checkpoints: [] },
    { id: "n2s1-21-1", course: "naesin", unit: "중2 1세트", title: "중2 1세트 21~30번 (1부)", youtube: "h3sdgp4LggE", checkpoints: [] },
    { id: "n2s1-21-2", course: "naesin", unit: "중2 1세트", title: "중2 1세트 21~30번 (2부)", youtube: "10dKd9TCLPM", checkpoints: [] },
    { id: "n2s1-31", course: "naesin", unit: "중2 1세트", title: "중2 1세트 31~40번", youtube: "suYgq1d3O4M", checkpoints: [] },
    { id: "n2s1-41-1", course: "naesin", unit: "중2 1세트", title: "중2 1세트 41~50번 (1부)", youtube: "o6Fx_Y53vGg", checkpoints: [] },
    { id: "n2s1-41-2", course: "naesin", unit: "중2 1세트", title: "중2 1세트 41~50번 (2부)", youtube: "SPG4u0vWQEs", checkpoints: [] },
    { id: "n2s1-51", course: "naesin", unit: "중2 1세트", title: "중2 1세트 51~60번", youtube: "My9_-BEdtws", checkpoints: [] },
    { id: "n2s1-61-1", course: "naesin", unit: "중2 1세트", title: "중2 1세트 61~70번 (1부)", youtube: "aWN0TkY6Cp4", checkpoints: [] },
    { id: "n2s1-61-2", course: "naesin", unit: "중2 1세트", title: "중2 1세트 61~70번 (2부)", youtube: "0NwMEb7GCtc", checkpoints: [] },
    { id: "n2s1-71-1", course: "naesin", unit: "중2 1세트", title: "중2 1세트 71~80번 (1부)", youtube: "FBZRY6U_g2M", checkpoints: [] },
    { id: "n2s1-71-2", course: "naesin", unit: "중2 1세트", title: "중2 1세트 71~80번 (2부)", youtube: "1-P3Qt0PIeU", checkpoints: [] },
  ]
};
